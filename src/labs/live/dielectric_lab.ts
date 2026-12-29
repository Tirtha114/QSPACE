// Polar crystals and light (LO, TO, polaritons, reststrahlen), and ferroelectric Landau theory.
import { C, Plot, bench, cols, controls, el, linspace, note, seg, select, slider, stats, tabs, verdict } from "../kit";
import { bisect } from "../solid";

// ε(0), ε(∞), ω_T and measured ω_L in 10¹³ rad/s
export const POLAR: Record<string, [number, number, number, number]> = { "NaCl": [5.9, 2.25, 3.1, 5.0], "LiF": [8.9, 1.9, 5.8, 12], "MgO": [9.8, 2.95, 7.5, 14], "GaAs": [12.9, 10.9, 5.1, 5.5] };
/** Complex dielectric function (re, im) of a polar crystal; w and damping g in units of ω_T. */
export function epsIon(w: number, e0: number, ei: number, g: number): [number, number] { const a = 1 - w * w, b = -g * w, d = a * a + b * b, s = e0 - ei; return [ei + (s * a) / d, (-s * b) / d]; }
export function reflect(re: number, im: number) { const m = Math.hypot(re, im), n = Math.sqrt((m + re) / 2), k = Math.sqrt(Math.max(0, (m - re) / 2)); return ((n - 1) ** 2 + k * k) / ((n + 1) ** 2 + k * k); }
/** Landau free energy with quadratic coefficient t = a(T − T₀), quartic b, sextic c, field E. */
export const landauF = (P: number, t: number, b: number, c: number, E: number) => 0.5 * t * P * P + 0.25 * b * P ** 4 + (c / 6) * P ** 6 - E * P;
const dF = (P: number, t: number, b: number, c: number, E: number) => t * P + b * P ** 3 + c * P ** 5 - E;
/** All stationary polarisations on [−2.5, 2.5]. */
export function roots(t: number, b: number, c: number, E: number) { const x = linspace(-2.5, 2.5, 2002), out: number[] = []; for (let i = 0; i + 1 < x.length; i++) if (dF(x[i], t, b, c, E) < 0 !== dF(x[i + 1], t, b, c, E) < 0) out.push(bisect((p) => dF(p, t, b, c, E), x[i], x[i + 1], 45)); return out; }
export const ground = (t: number, b: number, c: number, E = 0) => roots(t, b, c, E).concat([0]).filter((p) => Math.abs(dF(p, t, b, c, E)) < 1e-6).reduce((u, w) => (landauF(w, t, b, c, E) < landauF(u, t, b, c, E) - 1e-12 || (Math.abs(landauF(w, t, b, c, E) - landauF(u, t, b, c, E)) < 1e-9 && w > u) ? w : u));
/** Sweep the field up and down, always staying in the nearest valley: the hysteresis loop. */
export function loop(t: number, b: number, c: number, Em: number) {
  const N = 160, Es = [...linspace(-Em, Em, N), ...linspace(Em, -Em, N)]; let P = -2.5;
  const relax = (p: number, E: number) => { const r = roots(t, b, c, E).filter((q) => t + 3 * b * q * q + 5 * c * q ** 4 > 0), down = dF(p, t, b, c, E) > 0; const ok = r.filter((q) => (down ? q <= p + 1e-9 : q >= p - 1e-9)); return ok.length ? (down ? Math.max(...ok) : Math.min(...ok)) : r.reduce((u, w) => (Math.abs(w - p) < Math.abs(u - p) ? w : u), r[0] ?? 0); };
  return { E: Es, P: Es.map((E) => (P = relax(P, E))) };
}

export function mount(root: HTMLElement) {
  const [p1, p2] = tabs(root, ["Light meets lattice", "Ferroelectric switch"]);
  {
    const s = { n: "NaCl", g: 0.03 };
    const row = controls(p1);
    select(row, "Crystal", Object.keys(POLAR), s.n, (v) => { s.n = v; draw(); });
    slider(row, "Damping γ/ω_T", 0.002, 0.3, 0.002, s.g, (v) => { s.g = v; draw(); }, (v) => v.toFixed(3));
    const [L, R] = cols(p1, [1, 1]);
    const dp = new Plot(L, { w: 420, h: 400, x: [0, 4], y: [0, 3], title: "Polaritons: light mixed with vibration", xLabel: "wavevector ck/ω_T", yLabel: "ω / ω_T" });
    const rp = new Plot(R, { w: 420, h: 400, x: [0, 1.05], y: [0, 3], title: "Reflectivity at the same frequencies", xLabel: "reflected fraction", yLabel: "ω / ω_T" });
    const st = el("div", "", p1);
    note(p1, "In a crystal made of ions, infrared light shakes positive and negative ions against each other. Between ω_T and ω_L no wave can travel inside, so almost all the light is thrown back: the shaded band. Reflecting light many times off such a crystal leaves only these residual rays (reststrahlen). The Lyddane–Sachs–Teller relation fixes the width of the band from two dielectric constants alone.");
    function draw() {
      const [e0, ei, wT, wLm] = POLAR[s.n], wL = Math.sqrt(e0 / ei), top = Math.max(2.2, wL * 1.35), w = linspace(0.002, top, 900);
      const k = w.map((v) => { const e = ei + (e0 - ei) / (1 - v * v); return e > 0 ? v * Math.sqrt(e) : NaN; }), km = Math.max(4, top * Math.sqrt(ei) * 1.1);
      dp.setRange([0, km], [0, top]); dp.clear(); dp.poly([0, km, km, 0], [1, 1, wL, wL], { fill: "rgba(217,142,43,.18)" });
      dp.line([0, km], [0, km / Math.sqrt(e0)], { color: C.muted, dash: "3 4", width: 1.3 }); dp.line([0, km], [0, km / Math.sqrt(ei)], { color: C.muted, dash: "3 4", width: 1.3 });
      dp.line(k.map((v, i) => (w[i] < 1 ? v : NaN)), w, { color: C.cyan, width: 3 }); dp.line(k.map((v, i) => (w[i] > 1 ? v : NaN)), w, { color: C.pink, width: 3 });
      dp.hline(1, { color: C.violet, label: "ω_T", anchor: "end" }); dp.hline(wL, { color: C.violet, label: "ω_L", anchor: "end" });
      rp.setRange([0, 1.05], [0, top]); rp.clear(); rp.poly([0, 1.05, 1.05, 0], [1, 1, wL, wL], { fill: "rgba(217,142,43,.18)" }); rp.line(w.map((v) => reflect(...epsIon(v, e0, ei, s.g))), w, { color: C.cyan, width: 2.6 });
      const um = (x: number) => (2 * Math.PI * 2.99792458e8) / (x * wT * 1e13) * 1e6;
      stats(st, [["ω_L/ω_T from √(ε(0)/ε(∞))", wL.toFixed(3), `measured: ${(wLm / wT).toFixed(2)}`], ["Mirror band", `${um(wL).toFixed(0)}–${um(1).toFixed(0)} μm`, "infrared wavelengths"], ["Peak reflectivity", `${(100 * Math.max(...w.map((v) => reflect(...epsIon(v, e0, ei, s.g))))).toFixed(1)} %`, "falls as damping grows"], ["Slow light at small k", `c/${Math.sqrt(e0).toFixed(2)}`, "ions and electrons both respond"]]);
    }
    draw();
  }
  const s = { t: -0.3, kind: "second", E: 0 };
  const rig = bench(p2, () => import("../scenes/ferro"), { P: 0, E: 0, t: s.t }, { title: "A ferroelectric crystal", line: "When cold, the yellow ions sit off centre, all the same way. A strong field pushes them across." });
  const row = controls(p2);
  slider(row, "Temperature (T − T₀, scaled)", -1, 0.6, 0.01, s.t, (v) => { s.t = v; draw(); }, (v) => (v < 0 ? "−" : "+") + Math.abs(v).toFixed(2));
  slider(row, "Electric field E", -0.4, 0.4, 0.01, s.E, (v) => { s.E = v; draw(); }, (v) => v.toFixed(2));
  seg(row, "Kind of transition", [["second", "continuous"], ["first", "sudden"]], s.kind, (v) => { s.kind = v; draw(); });
  const [L, R] = cols(p2, [1, 1]);
  const fp = new Plot(L, { w: 420, h: 320, x: [-1.8, 1.8], y: [-0.4, 0.5], title: "Free energy against polarisation", xLabel: "polarisation P", yLabel: "F" });
  const tp = new Plot(R, { w: 420, h: 320, x: [-1, 0.6], y: [0, 1.6], title: "Polarisation that appears by itself (E = 0)", xLabel: "T − T₀", yLabel: "P" });
  const hp = new Plot(p2, { w: 760, h: 280, x: [-0.6, 0.6], y: [-1.7, 1.7], title: "Sweeping the field back and forth", xLabel: "electric field E", yLabel: "polarisation P" });
  const st = el("div", "", p2), vd = el("div", "", p2);
  note(p2, "Above the transition the energy has one valley, at P = 0. Cool it and two valleys open: the crystal picks a direction and stays polarised with no field at all. A strong enough opposite field removes the valley it sits in, and it flips. That memory is used in ferroelectric RAM. In the sudden kind, three valleys compete near the transition, so P jumps, as in barium titanate.");
  const x = linspace(-1.8, 1.8, 300);
  function draw() {
    const [b, c] = s.kind === "second" ? [1, 0.2] : [-1, 1], tc = s.kind === "second" ? 0 : 3 / 16, P = ground(s.t, b, c, s.E); rig.set({ P, E: s.E, t: s.t }); const y = x.map((p) => landauF(p, s.t, b, c, s.E)), lo = Math.min(...y);
    fp.setRange([-1.8, 1.8], [Math.min(-0.03, lo * 1.25), Math.max(0.1, -lo * 0.8, 0.12)]); fp.clear(); fp.line(x, y, { color: C.cyan, width: 3 }); fp.point(P, landauF(P, s.t, b, c, s.E), { color: C.pink, size: 7 });
    const T = linspace(-1, 0.6, 321); tp.clear(); tp.line(T, T.map((t) => ground(t, b, c)), { color: C.violet, width: 3 }); tp.vline(tc, { color: C.amber, label: "T_c" }); tp.point(s.t, ground(s.t, b, c), { color: C.pink, size: 6 });
    const l = loop(s.t, b, c, 0.6); hp.clear(); hp.line(l.E, l.P, { color: C.cyan, width: 3 }); hp.point(s.E, P, { color: C.pink, size: 6 });
    const flips = l.P.findIndex((p, i) => i > 0 && i < 160 && p - l.P[i - 1] > 0.3 && l.P[i - 1] < 0), Ec = flips > 0 ? l.E[flips] : 0, P0 = ground(s.t, b, c);
    stats(st, [["Spontaneous polarisation", P0.toFixed(3), "with no field"], ["Field needed to flip it", Ec > 0.005 ? Ec.toFixed(2) : "none", "half-width of the loop"], ["Response dP/dE", (() => { const h = 1e-4, q = 1 / (s.t + 3 * b * P * P + 5 * c * P ** 4); return isFinite(q) && Math.abs(q) < 1 / h ? q.toFixed(2) : "huge"; })(), "the dielectric constant peaks at T_c"]]);
    if (P0 > 0) verdict(vd, "win", "<b>Ferroelectric.</b> The crystal keeps a polarisation of its own, and the field can switch its direction."); else verdict(vd, "info", s.kind === "first" && s.t < 0.25 ? "<b>Between two worlds.</b> The unpolarised state wins, but polarised valleys still exist, so a small field can tip it over." : "<b>Paraelectric.</b> No polarisation without a field.");
  }
  draw();
}
