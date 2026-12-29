// Wave-packet sandbox: fire a Gaussian packet at a potential and watch the Schrödinger equation split, trap or bend it.
// Split-step Fourier method on 1024 points, absorbing edges, and a transfer-matrix cross-check.
import { C, Plot, bench, cols, controls, el, fft, linspace, note, player, select, slider, stats, tabs, verdict } from "../kit";
import { inkColor, phaseColor, transmission, trapz } from "../qm";

const POTS = ["Barrier", "Double barrier", "Step", "Free space", "Harmonic trap", "Uniform force"];
function regions(pot: string, V0: number, w: number): [number[], number[]] | null {
  if (pot === "Barrier") return [[-w / 2, w / 2], [0, V0, 0]];
  if (pot === "Double barrier") { const g = 5; return [[-g / 2 - w, -g / 2, g / 2, g / 2 + w], [0, V0, 0, V0, 0]]; }
  if (pot === "Step") return [[0], [0, V0]];
  return null;
}
function Vat(pot: string, x: number, V0: number, w: number) {
  const reg = regions(pot, V0, w);
  if (reg) { let k = 0; while (k < reg[0].length && x >= reg[0][k]) k++; return reg[1][k]; }
  if (pot === "Harmonic trap") return 0.5 * V0 * V0 * x * x;
  if (pot === "Uniform force") return -V0 * x;
  return 0;
}

function run(pot: string, V0: number, w: number, k0: number, sig: number, x0: number, nf = 81) {
  const N = 1024, L = 160, dx = L / N, x = Array.from({ length: N }, (_, i) => -L / 2 + i * dx);
  const k = Array.from({ length: N }, (_, i) => (2 * Math.PI * (i < N / 2 ? i : i - N)) / L);
  const V = x.map((xx) => { let s = 0; for (let j = 0; j < 16; j++) s += Vat(pot, xx + dx * ((j + 0.5) / 16 - 0.5), V0, w); return s / 16; });
  const re = new Float64Array(N), im = new Float64Array(N), A = (2 * Math.PI * sig * sig) ** -0.25;
  x.forEach((xx, i) => { const m = A * Math.exp(-((xx - x0) ** 2) / (4 * sig * sig)); re[i] = m * Math.cos(k0 * xx); im[i] = m * Math.sin(k0 * xx); });
  const dt = 0.04, tEnd = pot === "Harmonic trap" ? (2 * 2 * Math.PI) / Math.max(V0, 0.02) : pot === "Uniform force" ? 26 : Math.min(95 / Math.max(k0, 0.4), 160);
  const nsteps = Math.round(tEnd / dt), every = Math.max(1, Math.floor(nsteps / (nf - 1)));
  const hvr = V.map((v) => Math.cos(-0.5 * v * dt)), hvi = V.map((v) => Math.sin(-0.5 * v * dt));
  const kr = k.map((kk) => Math.cos(-0.5 * kk * kk * dt)), ki = k.map((kk) => Math.sin(-0.5 * kk * kk * dt));
  const absorb = pot !== "Harmonic trap", str = 3 * Math.max(k0, 0.6);
  const mask = x.map((xx) => { if (!absorb) return 1; const d = Math.max(0, (Math.abs(xx) - 66) / 14); return Math.exp(-str * d * d * dt); });
  let goneL = 0, goneR = 0;
  const frames: Float64Array[] = [], times: number[] = [];
  const snap = (t: number) => { const f = new Float64Array(2 * N); for (let i = 0; i < N; i++) { f[2 * i] = re[i]; f[2 * i + 1] = im[i]; } frames.push(f); times.push(t); };
  const mulV = () => { for (let i = 0; i < N; i++) { const a = re[i], b = im[i]; re[i] = a * hvr[i] - b * hvi[i]; im[i] = a * hvi[i] + b * hvr[i]; } };
  snap(0);
  for (let s = 1; s <= nsteps; s++) {
    mulV(); fft(re, im);
    for (let i = 0; i < N; i++) { const a = re[i], b = im[i]; re[i] = a * kr[i] - b * ki[i]; im[i] = a * ki[i] + b * kr[i]; }
    fft(re, im, true); mulV();
    if (absorb) for (let i = 0; i < N; i++) {
      const d0 = re[i] * re[i] + im[i] * im[i]; re[i] *= mask[i]; im[i] *= mask[i];
      const lost = (d0 - (re[i] * re[i] + im[i] * im[i])) * dx; if (x[i] < 0) goneL += lost; else goneR += lost;
    }
    if (s % every === 0) snap(s * dt);
  }
  const edge = pot === "Barrier" ? w / 2 : pot === "Double barrier" ? 2.5 + w : 0;
  let PR = goneR, PL = goneL;
  for (let i = 0; i < N; i++) { const d = (re[i] * re[i] + im[i] * im[i]) * dx; if (x[i] > edge) PR += d; else if (x[i] < -edge) PL += d; }
  return { x, V, frames, times, PL, PR };
}

export function mount(root: HTMLElement) {
  const [p] = tabs(root, [""]);
  const s = { pot: "Barrier", V0: 1.2, w: 1, k0: 1.5, sig: 4 };
  const rig = bench(p, () => import("../scenes/wave3d"), { x: [] as number[], frames: [] as ArrayLike<number>[], V: [] as number[], amp: 1, fps: 14, loop: false, id: "" }, { title: "The wave itself, in 3D", line: "ψ is a complex number, so at each place it is an arrow. Colour is its phase. Amber: the barrier." });
  const row = controls(p);
  const dyn = controls(p);
  select(row, "Potential", POTS, s.pot, (v) => {
    s.pot = v;
    s.V0 = v === "Harmonic trap" ? 0.12 : v === "Uniform force" ? 0.04 : v === "Double barrier" ? 1.6 : v === "Free space" ? 0 : 1.2;
    s.k0 = v === "Harmonic trap" || v === "Uniform force" ? 0 : 1.5;
    build(); go();
  });
  function build() {
    dyn.innerHTML = "";
    const trapLike = s.pot === "Harmonic trap" || s.pot === "Uniform force";
    if (["Barrier", "Double barrier", "Step"].includes(s.pot)) slider(dyn, "Height V₀", 0, 3, 0.05, s.V0, (v) => { s.V0 = v; go(); }, (v) => v.toFixed(2), true);
    if (s.pot === "Harmonic trap") slider(dyn, "Trap frequency ω", 0.05, 0.3, 0.01, s.V0, (v) => { s.V0 = v; go(); }, (v) => v.toFixed(2), true);
    if (s.pot === "Uniform force") slider(dyn, "Force F", 0, 0.08, 0.005, s.V0, (v) => { s.V0 = v; go(); }, (v) => v.toFixed(3), true);
    if (s.pot === "Barrier" || s.pot === "Double barrier") slider(dyn, "Barrier width", 0.3, 4, 0.1, s.w, (v) => { s.w = v; go(); }, (v) => v.toFixed(1), true);
    slider(dyn, "Momentum k₀", trapLike ? 0 : 0.4, 3, 0.05, s.k0, (v) => { s.k0 = v; go(); }, (v) => v.toFixed(2), true);
    slider(dyn, "Packet width σ", 1, 8, 0.25, s.sig, (v) => { s.sig = v; go(); }, (v) => v.toFixed(2), true);
  }
  const main = new Plot(p, { w: 820, h: 420, x: [-66, 66], y: [0, 1], title: "Density, coloured by phase: press ▶", xLabel: "x", yLabel: "|ψ|²" });
  const pctl = el("div", "", p);
  const [L, R] = cols(p, [1.15, 1]);
  const carpet = new Plot(L, { w: 460, h: 380, x: [-66, 66], y: [0, 1], title: "Space-time picture", xLabel: "x", yLabel: "time" });
  const side = new Plot(R, { w: 420, h: 380, x: [0, 5], y: [0, 1.08], title: "", xLabel: "" });
  const st = el("div", "", p), vd = el("div", "", p), nt = note(p, "");
  let res: ReturnType<typeof run>, Emean = 0, ymax = 1, vtop = 1;
  const play = player(pctl, 81, (i) => frame(i), (i) => `t = ${(res?.times[i] ?? 0).toFixed(1)}`, 16);
  function frame(i: number) {
    const f = res.frames[i], N = res.x.length;
    main.setRange([-66, 66], [0, ymax]); main.clear();
    // V(x) and ⟨E⟩, scaled onto the density axis (energy axis on the right)
    const sc = ymax / vtop, xs: number[] = [], vs: number[] = [];
    res.x.forEach((xx, k) => { if (xx >= -66 && xx <= 66) { xs.push(xx); vs.push(Math.max(0, res.V[k] - (s.pot === "Uniform force" ? Math.min(...res.V) : 0)) * sc); } });
    main.line(xs, vs, { color: C.amber, width: 2.4, fill: "rgba(217,142,43,0.22)" });
    main.hline((Emean - (s.pot === "Uniform force" ? Math.min(...res.V) : 0)) * sc, { color: C.amber, dash: "6 4", label: "packet energy ⟨E⟩", anchor: "end" });
    const dx: number[] = [], dd: number[] = [];
    let mx = 0;
    for (let k = 0; k < N; k += 3) { const d = f[2 * k] ** 2 + f[2 * k + 1] ** 2; dx.push(res.x[k]); dd.push(d); mx = Math.max(mx, d); }
    main.line(dx, dd, { color: C.cyan, width: 2.4, fill: "rgba(31,111,168,0.14)" });
    for (let k = 0; k < N; k += 3) { const d = f[2 * k] ** 2 + f[2 * k + 1] ** 2; if (d > 0.02 * mx) main.point(res.x[k], d, { size: 2.6, color: phaseColor(Math.atan2(f[2 * k + 1], f[2 * k])), stroke: "none" }); }
  }
  function go() {
    const x0 = s.pot === "Harmonic trap" ? -25 : s.pot === "Uniform force" ? -20 : -30;
    res = run(s.pot, s.V0, s.w, s.k0, s.sig, x0);
    Emean = 0.5 * s.k0 ** 2 + 1 / (8 * s.sig ** 2) + (s.pot === "Harmonic trap" ? 0.5 * s.V0 ** 2 * (x0 ** 2 + s.sig ** 2) : 0) + (s.pot === "Uniform force" ? -s.V0 * x0 : 0);
    ymax = Math.max(...res.frames.map((f) => { let m = 0; for (let k = 0; k < f.length; k += 2) m = Math.max(m, f[k] ** 2 + f[k + 1] ** 2); return m; })) * 1.18;
    const vin = res.V.filter((_, k) => Math.abs(res.x[k]) <= 66), vmin = s.pot === "Uniform force" ? Math.min(...vin) : 0;
    vtop = Math.max(Math.max(...vin.map((v) => v - vmin)), Emean - vmin, 1e-3) * 1.25;
    play.reset(res.frames.length);
    { const on: number[] = []; res.x.forEach((v, k) => { if (Math.abs(v) <= 66) on.push(k); }); rig.set({ x: on.map((k) => res.x[k] / 66), frames: res.frames.map((f) => { const o = new Float32Array(2 * on.length); on.forEach((k, i) => { o[2 * i] = f[2 * k]; o[2 * i + 1] = f[2 * k + 1]; }); return o; }), V: on.map((k) => (res.V[k] - vmin) / vtop), amp: Math.sqrt(ymax / 1.18), id: JSON.stringify(s) }); }
    // carpet
    const N = res.x.length, xsub: number[] = [], idx: number[] = [];
    for (let k = 0; k < N; k += 2) if (Math.abs(res.x[k]) <= 66) { xsub.push(res.x[k]); idx.push(k); }
    const Z = res.frames.map((f) => idx.map((k) => Math.sqrt(f[2 * k] ** 2 + f[2 * k + 1] ** 2)));
    carpet.setRange([-66, 66], [0, res.times[res.times.length - 1]]); carpet.clear();
    carpet.heat(xsub, res.times, Z, inkColor);
    const reg = regions(s.pot, s.V0, s.w);
    if (reg && s.V0 > 0) { const edges = [-80, ...reg[0], 80]; reg[1].forEach((v, j) => { if (v > 0) carpet.poly([edges[j], edges[j + 1], edges[j + 1], edges[j]], [0, 0, res.times[res.times.length - 1], res.times[res.times.length - 1]], { fill: "rgba(217,142,43,0.18)" }); }); }
    // side panel
    side.clear();
    let pred: number | null = null;
    if (reg) {
      const Es = linspace(0.005, 5, 400), Tq = Es.map((E) => transmission(E, reg[0], reg[1])), spec = Es.map((E) => Math.exp(-2 * s.sig ** 2 * (Math.sqrt(2 * E) - s.k0) ** 2)), sm = Math.max(...spec);
      const kk = linspace(Math.max(0.01, s.k0 - 4 / s.sig), s.k0 + 4 / s.sig, 500), wk = kk.map((v) => Math.exp(-2 * s.sig ** 2 * (v - s.k0) ** 2));
      pred = trapz(wk.map((v, j) => v * transmission(0.5 * kk[j] ** 2, reg[0], reg[1])), kk) / trapz(wk, kk);
      side.o.title = "Barrier as an energy filter"; side.o.xLabel = "energy E"; side.setRange([0, 5], [0, 1.08]); side.clear();
      side.line(Es, spec.map((v) => v / sm), { color: C.cyan, width: 1.5, fill: "rgba(31,111,168,0.14)" });
      side.line(Es, Tq, { color: C.violet, width: 3 });
      if (s.V0 > 0) side.vline(s.V0, { color: C.amber, label: "V₀" });
      side.legend([{ label: "packet's energies", color: C.cyan }, { label: "T(E), plane waves", color: C.violet }], "tl");
    } else {
      const xm = res.frames.map((f) => { let a = 0, b = 0; res.x.forEach((xx, k) => { const d = f[2 * k] ** 2 + f[2 * k + 1] ** 2; a += xx * d; b += d; }); return a / (b || 1); });
      const T = res.times, xc = T.map((t) => (s.pot === "Harmonic trap" ? x0 * Math.cos(s.V0 * t) + (s.k0 / s.V0) * Math.sin(s.V0 * t) : s.pot === "Uniform force" ? x0 + s.k0 * t + 0.5 * s.V0 * t * t : x0 + s.k0 * t));
      side.o.title = "Centre follows Newton"; side.o.xLabel = "time";
      side.setRange([0, T[T.length - 1]], [Math.min(...xc, ...xm) - 5, Math.max(...xc, ...xm) + 5]); side.clear();
      side.line(T, xc, { color: C.amber, width: 5 }); side.line(T, xm, { color: C.violet, width: 2, dash: "2 3" });
      side.legend([{ label: "Newton", color: C.amber }, { label: "⟨x⟩ quantum", color: C.violet }], "tl");
    }
    const items: [string, string, string?][] = [["Packet energy ⟨E⟩", Emean.toFixed(3), "½k₀² + spread"]];
    if (reg) {
      const trapped = Math.max(0, 1 - res.PL - res.PR);
      items.push(["Transmitted", res.PR.toFixed(3), "probability that got through"], ["Reflected", res.PL.toFixed(3), "probability that bounced" + (s.pot === "Double barrier" && trapped > 0.01 ? `; ${trapped.toFixed(3)} still trapped` : "")], ["Plane-wave prediction", (pred ?? 0).toFixed(3), "T(E) averaged over the packet"]);
    } else items.push(["Norm kept", (res.PL + res.PR).toFixed(3), "unitarity: probability is conserved"]);
    stats(st, items);
    if ((s.pot === "Barrier" || s.pot === "Double barrier") && Emean < s.V0 && res.PR > 0.01) verdict(vd, "win", `<b>Tunnelling.</b> The packet's average energy ${Emean.toFixed(2)} is below the barrier top ${s.V0.toFixed(2)}, yet ${(100 * res.PR).toFixed(1)}% of the probability gets through. Classically: none.`);
    else if (s.pot === "Step" && Emean > s.V0 && s.V0 > 0 && res.PL > 0.01) verdict(vd, "win", `<b>Quantum reflection.</b> The packet has more than enough energy to climb the step, yet ${(100 * res.PL).toFixed(1)}% bounces back. A ball would always go over.`);
    else verdict(vd, "", "");
    nt.innerHTML = s.pot === "Double barrier" ? "Two barriers with a gap make a <b>resonant-tunnelling diode</b>: at special energies the waves bouncing between the barriers add up and the transmission reaches 100% (the sharp violet peaks), even though each barrier on its own lets little through. Narrow the packet's energies (bigger σ) and tune k₀ onto a peak."
      : s.pot === "Free space" ? "Free space: the packet moves at speed k₀ and spreads, because its different wavelengths travel at different speeds. A narrow packet (small σ) contains a wide range of momenta and spreads fast: the uncertainty principle."
      : s.pot === "Harmonic trap" ? "In a harmonic trap the packet swings back and forth like a pendulum and re-forms perfectly every period. If its width equals the trap's ground-state width, √(1/2ω), it never changes shape at all: a coherent state."
      : "The colour of the beads is the phase of ψ. Where the packet moves fast the colours cycle quickly (short wavelength); the colour order shows the direction of motion. In the space-time picture, reflected and transmitted parts separate into two streaks.";
  }
  build(); go();
}
