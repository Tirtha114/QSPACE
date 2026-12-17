// Causality and light cones: one relativistic particle leaks outside its light cone; a quantum field never signals faster than light.
import { C, Plot, cols, controls, el, fft, linspace, note, slider, stats, tabs, verdict } from "../kit";
import { inkColor, signedColor } from "../qm";
import { besselJ0, besselK0 } from "../qft";

/** |ψ(x, t)|² for a sharply localised particle with E = √(p² + m²), on N = 4096 points over L = 80. */
function leakRun(m: number, width = 0.15, tmax = 6, nt = 61) {
  const N = 4096, L = 80, dx = L / N, x = Array.from({ length: N }, (_, i) => -L / 2 + i * dx);
  const re = Float64Array.from(x, (v) => Math.exp((-v * v) / (4 * width * width))), im = new Float64Array(N);
  fft(re, im);
  const E = Array.from({ length: N }, (_, i) => { const p = (2 * Math.PI * (i < N / 2 ? i : i - N)) / L; return Math.sqrt(p * p + m * m); });
  const ts = linspace(0, tmax, nt), dens = ts.map((t) => {
    const a = new Float64Array(N), b = new Float64Array(N);
    for (let k = 0; k < N; k++) { const c = Math.cos(E[k] * t), s = Math.sin(E[k] * t); a[k] = re[k] * c + im[k] * s; b[k] = im[k] * c - re[k] * s; }
    fft(a, b, true);
    const d = Array.from(a, (v, i) => v * v + b[i] * b[i]), tot = d.reduce((q, v) => q + v, 0) * dx;
    return d.map((v) => v / tot);
  });
  return { x, dx, ts, dens };
}

export function mount(root: HTMLElement) {
  const [p1, p2] = tabs(root, ["One particle leaks", "Fields commute outside the cone"], (i) => { if (i === 1) drawComm(); });
  const s = { m: 2, t: 3, m2: 1 };
  const row = controls(p1);
  slider(row, "Mass m (inverse length)", 0.5, 6, 0.1, s.m, (v) => { s.m = v; run(); }, (v) => v.toFixed(1));
  slider(row, "Time t", 0, 6, 0.1, s.t, (v) => { s.t = v; draw(); }, (v) => v.toFixed(1));
  const [L, R] = cols(p1, [1.1, 1]);
  const dp = new Plot(L, { w: 440, h: 420, x: [-8, 8], y: [-16, 1.5], title: "Density at time t (log scale)", xLabel: "x", yLabel: "log₁₀ density" });
  const cp = new Plot(R, { w: 400, h: 420, x: [-9, 9], y: [0, 6], title: "Space-time picture with light cone", xLabel: "x", yLabel: "t" });
  const st = el("div", "", p1);
  note(p1, "A single particle with energy √(p² + m²) starts sharply localised. Its wave spreads at up to the speed of light, but a small exponential tail, falling off like e^(−m·distance), appears outside the light cone at once. In a one-particle theory that is a causality violation. Quantum field theory fixes it: the measurable quantities are fields, and the would-be leak is cancelled by antiparticles (next tab).");
  let r = leakRun(s.m), img: { xs: number[]; z: number[][] } | null = null;
  function run() { r = leakRun(s.m); img = null; draw(); }
  function draw() {
    const i = Math.round((s.t / 6) * (r.ts.length - 1)), t = r.ts[i], d = r.dens[i];
    let out = 0;
    if (t > 0) d.forEach((v, q) => { if (Math.abs(r.x[q]) > t + 0.45) out += v; });
    out *= r.dx;
    const lim = Math.max(8, t + 4), sel = r.x.map((v, q) => [v, q] as [number, number]).filter(([v]) => Math.abs(v) <= lim);
    dp.setRange([-lim, lim], [-16, 1.5]); dp.clear();
    dp.poly([-lim, -t, -t, -lim], [-16, -16, 1.5, 1.5], { fill: "rgba(192,57,43,0.05)" }); dp.poly([t, lim, lim, t], [-16, -16, 1.5, 1.5], { fill: "rgba(192,57,43,0.05)" });
    const ly = sel.map(([, q]) => Math.log10(Math.max(d[q], 1e-30)));
    dp.poly([sel[0][0], ...sel.map((a) => a[0]), sel[sel.length - 1][0]], [-16, ...ly.map((v) => Math.max(v, -16)), -16], { fill: "rgba(122,79,176,0.12)" });
    dp.line(sel.map((a) => a[0]), ly, { color: C.violet, width: 2.6 });
    for (const sg of [-1, 1]) dp.vline(sg * t, { color: C.amber, width: 2 });
    if (!img) {
      const keep = r.x.map((v, q) => [v, q] as [number, number]).filter(([v], q) => v > -9 && v < 9 && q % 2 === 0);
      img = { xs: keep.map((a) => a[0]), z: r.dens.map((row) => keep.map(([, q]) => (Math.log10(Math.max(row[q], 1e-14)) + 14) / 14.5)) };
    }
    cp.clear();
    cp.heat(img.xs, r.ts, img.z, inkColor, 1);
    cp.line([0, 6, NaN, 0, -6], [0, 6, NaN, 0, 6], { color: C.amber, width: 2.4, dash: "6 4" });
    cp.hline(t, { color: C.text, width: 1, dash: "" });
    stats(st, [["Probability outside |x| > ct", out.toExponential(2), "should be zero for a causal theory"], ["Tail decay length", `≈ ${(1 / s.m).toFixed(2)}`, "the Compton wavelength 1/m"], ["Speed limit", "c = 1", "amber dashed lines"]]);
  }
  draw();
  slider(controls(p2), "Mass m", 0.2, 4, 0.1, s.m2, (v) => { s.m2 = v; drawComm(); }, (v) => v.toFixed(1));
  const [L2, R2] = cols(p2, [1.15, 1]);
  const kp = new Plot(L2, { w: 440, h: 440, x: [-8, 8], y: [0, 8], title: "Commutator [φ(x, t), φ(0, 0)] in 1+1 D", xLabel: "x", yLabel: "t" });
  const wp = new Plot(R2, { w: 400, h: 440, x: [0, 8], y: [-0.05, 0.6], title: "Correlated, yet no signal", xLabel: "separation |x| (equal times)" });
  const st2 = el("div", "", p2), vd = el("div", "", p2);
  verdict(vd, "win", "<b>Causality restored.</b> The field commutator vanishes everywhere outside the light cone (white), so no measurement here can affect one over there. The particle's leak is cancelled by the antiparticle part of the field. Yet the vacuum still <i>correlates</i> distant points (blue curve): correlation without signalling, just like entangled pairs.");
  const xs = linspace(-8, 8, 241), tts = linspace(0, 8, 161), rr = linspace(0.02, 8, 400);
  function drawComm() {
    if (!p2.classList.contains("on")) return;
    const m = s.m2, zl = 0.5;
    const Z = tts.map((t) => xs.map((x) => { const tau2 = t * t - x * x; return tau2 > 0 ? 0.5 + (-0.5 * besselJ0(m * Math.sqrt(tau2))) / (2 * zl) : 0.5; }));
    kp.clear();
    kp.heat(xs, tts, Z, signedColor, 1);
    kp.line([-8, 0, 8], [8, 0, 8], { color: C.amber, width: 2.4, dash: "6 4" });
    wp.clear();
    wp.line(rr, rr.map((v) => besselK0(m * v) / (2 * Math.PI)), { color: C.cyan, width: 3, fill: "rgba(31,111,168,0.14)" });
    wp.line(rr, rr.map(() => 0), { color: C.pink, width: 3 });
    wp.legend([{ label: "⟨φ(x)φ(0)⟩ at equal times", color: C.cyan }, { label: "⟨[φ(x), φ(0)]⟩ at equal times", color: C.pink }]);
    stats(st2, [["Commutator outside the cone", "exactly 0", "measurements cannot influence each other"], ["Correlation outside", `${(besselK0(m) / (2 * Math.PI)).toFixed(3)} at |x| = 1`, "K₀(m|x|)/2π: the vacuum is entangled"]]);
  }
}
