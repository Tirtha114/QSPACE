// Spintronics: magnetoresistance of a spin valve, and switching a magnet with a spin-polarised current.
import { C, Plot, View3D, type V3, bench, button, cols, controls, el, linspace, note, seg, slider, stats, tabs, verdict } from "../kit";
import { SI, sci, simpson } from "../solid";

/** Two-current model of a spin valve with channel resistances r (good) and R (bad) per layer. */
export function gmr(r: number, R: number) { const P = (2 * r * R) / (r + R), AP = (r + R) / 2; return { P, AP, ratio: (AP - P) / P }; }
/** Jullière: TMR ratio of a tunnel junction with polarisations P1, P2. */
export const julliere = (a: number, b: number) => (2 * a * b) / (1 - a * b);
/**
 * Macrospin with easy axis z driven by a spin current polarised along +z. Time in 1/(γμ₀H_k), torque a_J in units of H_k.
 * Returns the path of m, starting `tilt` radians from −z.
 */
export function llg(aJ: number, alpha: number, tilt: number, T: number, dt = 0.05): { t: number[]; m: V3[] } {
  const cr = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], k = 1 / (1 + alpha * alpha);
  const f = (m: V3): V3 => { const h: V3 = [0, 0, m[2]], a = cr(m, h), b = cr(m, a), p: V3 = [0, 0, 1], c = cr(m, p), d = cr(m, c); return [0, 1, 2].map((i) => k * (-a[i] - alpha * b[i] - aJ * d[i] + alpha * aJ * c[i])) as V3; };
  let m: V3 = [Math.sin(tilt), 0, -Math.cos(tilt)]; const out: V3[] = [m], t = [0], n = Math.round(T / dt), ad = (u: V3, v: V3, s: number): V3 => [u[0] + s * v[0], u[1] + s * v[1], u[2] + s * v[2]];
  for (let i = 1; i <= n; i++) { const a = f(m), b = f(ad(m, a, dt / 2)), c = f(ad(m, b, dt / 2)), d = f(ad(m, c, dt)); m = [0, 1, 2].map((j) => m[j] + (dt / 6) * (a[j] + 2 * b[j] + 2 * c[j] + d[j])) as V3; const q = Math.hypot(...m); m = m.map((v) => v / q) as V3; if (i % 4 === 0) { out.push(m); t.push(i * dt); } }
  return { t, m: out };
}

/** Time for the tilt to grow from θ₀ to 90° when dθ/dt = α(i − cos θ) sin θ/(1 + α²), i = current/critical. */
export const flipTime = (i: number, al: number, th0: number) => ((1 + al * al) / al) * simpson((u) => { const th = Math.exp(u); return th / ((i - Math.cos(th)) * Math.sin(th)); }, Math.log(th0), Math.log(Math.PI / 2), 2000);

export function mount(root: HTMLElement) {
  const [p1, p2] = tabs(root, ["Reading: magnetoresistance", "Writing: spin torque"], (i) => { if (i === 1) drawW(); });
  {
    const s = { mode: "gmr", a: 5, P1: 0.5, P2: 0.5, H: -20 };
    const rig = bench(p1, () => import("../scenes/spin_valve"), { f: -1, q: 1, ratio: 0, mode: s.mode, H: s.H }, { title: "A spin valve", line: "Blue and pink electrons have opposite spin. A magnet pointing the wrong way holds one colour up." });
    const row = controls(p1);
    seg(row, "Spacer between the magnets", [["gmr", "metal (GMR)"], ["tmr", "insulator (TMR)"]], s.mode, (v) => { s.mode = v; vis(); draw(); });
    const ca = slider(row, "Resistance of the wrong spin R/r", 1, 20, 0.5, s.a, (v) => { s.a = v; draw(); }, (v) => v.toFixed(1)), c1 = slider(row, "Polarisation of magnet 1", 0, 0.95, 0.01, s.P1, (v) => { s.P1 = v; draw(); }, (v) => v.toFixed(2)), c2 = slider(row, "Polarisation of magnet 2", 0, 0.95, 0.01, s.P2, (v) => { s.P2 = v; draw(); }, (v) => v.toFixed(2));
    slider(row, "Applied field (mT)", -60, 60, 1, s.H, (v) => { s.H = v; draw(); });
    const vis = () => { ca.el.style.display = s.mode === "gmr" ? "" : "none"; for (const c of [c1, c2]) c.el.style.display = s.mode === "gmr" ? "none" : ""; }; vis();
    const [L, R] = cols(p1, [1, 1.5]), dp = new Plot(L, { w: 320, h: 330, x: [-1, 1], y: [0, 3], title: "The stack", xTicks: false, yTicks: false, zero: false, grid: false, margin: { l: 8, r: 8, t: 34, b: 8 } }), rp = new Plot(R, { w: 480, h: 330, x: [-60, 60], y: [0, 1], title: "Resistance as the field is swept", xLabel: "field (mT)", yLabel: "R / R(parallel)" }), st = el("div", "", p1);
    note(p1, "One magnet is pinned; the other is free to follow a small field. Electrons of one spin pass easily through a magnet pointing their way and badly through one pointing the other way. With both magnets parallel, one spin has an easy road all the way. Turn one over and both spins get stuck somewhere, so the resistance rises. A disk's read head is this device: it turns the field of a passing bit into a voltage.");
    function draw() {
      const g = gmr(1, s.a), rat = s.mode === "gmr" ? g.ratio : julliere(s.P1, s.P2), Hc = 5, Hx = 45, free = (H: number, up: boolean) => (H > (up ? Hc : -Hc) ? 1 : -1), pin = (H: number) => (H < -Hx ? -1 : 1), H = linspace(-60, 60, 1201), y = (up: boolean) => H.map((h) => (free(h, up) === pin(h) ? 1 : 1 + rat));
      rp.setRange([-60, 60], [1 - 0.08 * (rat + 0.05), 1 + rat * 1.3 + 0.05]); rp.clear(); rp.line(H, y(true), { color: C.cyan, width: 2.6 }); rp.line(H, y(false), { color: C.pink, width: 2, dash: "6 4" }); rp.legend([{ label: "field rising", color: C.cyan }, { label: "field falling", color: C.pink, dash: "6 4" }]);
      const f = free(s.H, true), q = pin(s.H), hi = f !== q; rig.set({ f, q, ratio: rat, mode: s.mode, H: s.H }); rp.point(s.H, hi ? 1 + rat : 1, { color: C.violet, size: 7 });
      dp.clear(); const box = (y0: number, y1: number, c: string) => dp.poly([-0.8, 0.8, 0.8, -0.8], [y0, y0, y1, y1], { fill: c, color: C.ink2 }); box(0.4, 1.2, "rgba(31,111,168,.16)"); box(1.2, 1.5, s.mode === "gmr" ? "rgba(217,142,43,.3)" : "#ece7dc"); box(1.5, 2.3, "rgba(209,73,91,.16)");
      dp.arrow(-0.5 * q, 0.8, 0.5 * q, 0.8, { color: C.cyan, width: 5 }); dp.arrow(-0.5 * f, 1.9, 0.5 * f, 1.9, { color: C.pink, width: 5 }); dp.text(0, 0.2, "pinned magnet", { size: 13 }); dp.text(0, 1.35, s.mode === "gmr" ? "copper" : "oxide, about 1 nm", { size: 12 }); dp.text(0, 2.5, "free magnet", { size: 13 });
      stats(st, [["Change in resistance", `${(100 * rat).toFixed(1)} %`, s.mode === "gmr" ? "(R − r)²/4rR" : "2P₁P₂/(1 − P₁P₂)"], ["Magnets now", hi ? "opposite" : "parallel", hi ? "high resistance" : "low resistance"], ["Bit read", hi ? "1" : "0", "by the convention used here"]]);
    }
    draw();
  }
  const s = { i: 1.6, al: 0.02 }, row = controls(p2); let anim = 0;
  slider(row, "Current / critical current", 0, 5, 0.1, s.i, (v) => { s.i = v; drawW(); }, (v) => v.toFixed(1));
  slider(row, "Damping α", 0.005, 0.1, 0.005, s.al, (v) => { s.al = v; drawW(); }, (v) => v.toFixed(3));
  button(row, "Watch it move", () => play(), true);
  const [L, R] = cols(p2, [1, 1.2]), v3 = new View3D(L, 400), mp = new Plot(R, { w: 440, h: 330, x: [0, 10], y: [-1.1, 1.1], title: "Height of the magnetisation", xLabel: "time (ns)", yLabel: "m_z" }), st = el("div", "", p2), vd = el("div", "", p2);
  note(p2, "Electrons that have passed a fixed magnet carry spin pointing up. As they enter the free magnet they hand that spin over, which pushes its magnetisation (starting down) towards up. Damping pulls the other way. Below the critical current damping wins and the wobble dies. Above it the wobble grows, turn by turn, until the magnet flips. This writes the bits of MRAM. The starting tilt stands in for thermal jitter: without any tilt nothing would begin.");
  const Bk = 0.3, w0 = ((SI.e * 2.0) / (2 * SI.me)) * Bk; // γμ₀H_k in rad/s
  let res = { t: [0], m: [[0, 0, -1] as V3] };
  function drawW() {
    if (!p2.classList.contains("on")) return; anim++;
    const Tns = 12, T = Tns * 1e-9 * w0; res = llg(s.i * s.al, s.al, 0.05, T); const t = res.t.map((v) => (v / w0) * 1e9), z = res.m.map((m) => m[2]), sw = z[z.length - 1] > 0.5, at = z.findIndex((v) => v > 0);
    mp.setRange([0, Tns], [-1.1, 1.1]); mp.clear(); mp.line(t, z, { color: C.cyan, width: 2.4 }); if (at > 0) mp.vline(t[at], { color: C.amber, label: "flips" }); show(res.m.length - 1);
    const Jc = ((2 * SI.e) / SI.hbar) * (s.al / 0.6) * Bk * 1e6 * 1.5e-9, th = s.i > 1 ? (flipTime(s.i, s.al, 0.05) / w0) * 1e9 : NaN;
    stats(st, [["Critical current density", `${sci(Jc / 1e4)} A/cm²`, "1.5 nm film, μ₀H_k = 0.3 T, 60% spin-polarised"], ["Flips after", at > 0 ? `${t[at].toFixed(1)} ns` : "never", isFinite(th) ? th > 1000 ? "theory: over 1000 ns" : `theory: ${th.toFixed(1)} ns` : "current too small"], ["Precession", `${(w0 / (2 * Math.PI) / 1e9).toFixed(1)} GHz`, "near the easy axis"]]);
    if (sw) verdict(vd, "win", "<b>Written.</b> The current turned the magnet from down to up."); else if (s.i > 1) verdict(vd, "info", "<b>Growing, but too slow.</b> It would flip if the pulse lasted longer."); else verdict(vd, "lose", "<b>Not enough current.</b> Damping brings the magnet back to where it started.");
  }
  function show(k: number) { const m = res.m.slice(0, k + 1); v3.clear(); v3.line(m, C.cyan, 1.4); v3.arrow([0, 0, 0], m[m.length - 1], C.pink, 4, "m"); v3.draw(); }
  function play() { const id = ++anim; let k = 0; const step = () => { if (id !== anim || !p2.classList.contains("on")) return; show(Math.min(k, res.m.length - 1)); k += 6; if (k < res.m.length + 6) requestAnimationFrame(step); }; requestAnimationFrame(step); }
}
