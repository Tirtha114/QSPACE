// Ginzburg–Landau theory: one vortex, the energy of a normal–superconducting wall, and the vortex lattice.
import { C, Plot, bench, cols, controls, el, linspace, note, slider, stats, tabs, verdict } from "../kit";
import { inkColor } from "../qm";
import { besselK, solveTri } from "../solid";

/**
 * One vortex in Ginzburg–Landau units: lengths in λ, fields in √2·H_c. f = |ψ|/ψ∞, P = 1 − κ r A.
 * Alternates a Newton step for f with a linear solve for P.
 */
export function vortex(kap: number, n = 1600) {
  const R = Math.max(9, 11 / kap), h = R / n, r = Float64Array.from({ length: n + 1 }, (_, i) => i * h), k2 = kap * kap;
  let f = r.map((x) => Math.tanh((x * kap) / 1.6)), P = r.map((x) => Math.exp(-x));
  const lo = new Float64Array(n + 1), di = new Float64Array(n + 1), up = new Float64Array(n + 1), b = new Float64Array(n + 1);
  for (let it = 0; it < 80; it++) {
    di[0] = 1; up[0] = 0; b[0] = 1; di[n] = 1; lo[n] = 0; b[n] = 0;
    for (let i = 1; i < n; i++) { lo[i] = 1 / (h * h) + 1 / (2 * h * r[i]); up[i] = 1 / (h * h) - 1 / (2 * h * r[i]); di[i] = -2 / (h * h) - f[i] * f[i]; b[i] = 0; }
    P = solveTri(lo, di, up, b);
    di[0] = 1; up[0] = 0; b[0] = -f[0]; di[n] = 1; lo[n] = 0; b[n] = 1 - f[n];
    let big = 0;
    for (let i = 1; i < n; i++) { const a = 1 / (k2 * h * h), c = 1 / (2 * k2 * h * r[i]), q = (P[i] * P[i]) / (k2 * r[i] * r[i]); lo[i] = a - c; up[i] = a + c; di[i] = -2 * a - q + 1 - 3 * f[i] * f[i]; b[i] = -(lo[i] * f[i - 1] - 2 * a * f[i] + up[i] * f[i + 1] - q * f[i] + f[i] - f[i] ** 3); }
    const d = solveTri(lo, di, up, b); for (let i = 0; i <= n; i++) { big = Math.max(big, Math.abs(d[i])); f[i] += d[i]; }
    if (big < 1e-9) break;
  }
  const B = r.map((x, i) => (i === 0 ? 0 : i === n ? 0 : -(P[i + 1] - P[i - 1]) / (2 * h * kap * x))); B[0] = (4 * B[1] - B[2]) / 3;
  let E = 0; for (let i = 1; i < n; i++) { const df = (f[i + 1] - f[i - 1]) / (2 * h); E += ((df * df) / k2 + (f[i] * P[i]) ** 2 / (k2 * r[i] * r[i]) + 0.5 * (1 - f[i] * f[i]) ** 2 + B[i] * B[i]) * 2 * Math.PI * r[i] * h; }
  return { r, f, B, Hc1: (E * kap) / (4 * Math.PI), flux: 2 * Math.PI * B.reduce((s, v, i) => s + v * r[i] * h, 0) };
}
/** Flat wall between normal metal at H_c (left) and superconductor (right): f, B/B_c and the surface energy δ in λ. */
export function wall(kap: number, n = 1200) {
  const L = 7 + 4 / Math.sqrt(kap), Rr = Math.max(9, 9 / kap), h = (L + Rr) / n, x = Float64Array.from({ length: n + 1 }, (_, i) => -L + i * h), m = Math.round(L / h), k2 = kap * kap, bc = Math.SQRT1_2;
  let f = x.map((v) => 0.5 * (1 + Math.tanh((v * Math.min(kap, 1.2)) / 1.3))), A = x.map((v) => (v < 0 ? v * bc - 1 : -Math.exp(-v * 0.8)));
  const lo = new Float64Array(n + 1), di = new Float64Array(n + 1), up = new Float64Array(n + 1), b = new Float64Array(n + 1);
  for (let it = 0; it < 400; it++) {
    di[0] = -1; up[0] = 1; b[0] = h * bc; di[n] = 1; lo[n] = 0; b[n] = 0;
    for (let i = 1; i < n; i++) { lo[i] = up[i] = 1 / (h * h); di[i] = -2 / (h * h) - f[i] * f[i]; b[i] = 0; }
    A = solveTri(lo, di, up, b);
    di[0] = 1; up[0] = 0; b[0] = -f[0]; di[n] = 1; lo[n] = 0; b[n] = 1 - f[n]; let big = 0;
    for (let i = 1; i < n; i++) { const a = 1 / (k2 * h * h); lo[i] = up[i] = a; di[i] = -2 * a - A[i] * A[i] + 1 - 3 * f[i] * f[i]; b[i] = -(a * (f[i - 1] - 2 * f[i] + f[i + 1]) - A[i] * A[i] * f[i] + f[i] - f[i] ** 3); }
    lo[m] = up[m] = 0; di[m] = 1; b[m] = 0.5 - f[m]; // hold the wall in place
    const d = solveTri(lo, di, up, b); for (let i = 0; i <= n; i++) { big = Math.max(big, Math.abs(d[i])); f[i] = Math.max(0, f[i] + 0.7 * d[i]); }
    if (big < 1e-8) break;
  }
  const B = x.map((_, i) => (i === 0 || i === n ? (i ? 0 : 1) : (A[i + 1] - A[i - 1]) / (2 * h) / bc)); let s = 0;
  for (let i = 0; i <= n; i++) s += ((1 - B[i]) ** 2 - f[i] ** 4) * h * (i === 0 || i === n ? 0.5 : 1);
  return { x, f, B, delta: s };
}
/** Abrikosov's lattice near H_c2: |ψ|²/⟨|ψ|²⟩ at (x, y) for one flux quantum per rhombic cell of angle th and side a. */
export function lattice(th: number, a: number) {
  const S = a * a * Math.sin(th), g = (m: number, n: number): [number, number] => [(2 * Math.PI * m) / a, (2 * Math.PI * (n - m * Math.cos(th))) / (a * Math.sin(th))], T: [number, number, number][] = []; let beta = 0;
  for (let m = -4; m <= 4; m++) for (let n = -4; n <= 4; n++) { const [x, y] = g(m, n), q = ((x * x + y * y) * S) / (8 * Math.PI), c = ((m * n + m + n) % 2 === 0 ? 1 : -1) * Math.exp(-q); beta += c * c; if (Math.abs(c) > 1e-6) T.push([x, y, c]); }
  return { beta, at: (x: number, y: number) => T.reduce((s, [p, q, c]) => s + c * Math.cos(p * x + q * y), 0) };
}

export function mount(root: HTMLElement) {
  const [p1, p2, p3] = tabs(root, ["Inside a vortex", "Type I or type II?", "A lattice of vortices"], (i) => { if (i === 1) drawW(); if (i === 2) drawL(); });
  {
    let kap = 5; slider(controls(p1), "Ginzburg–Landau ratio κ = λ/ξ", 0.71, 15, 0.01, kap, (v) => { kap = v; draw(); }, (v) => v.toFixed(2));
    const pl = new Plot(p1, { w: 760, h: 380, x: [0, 5], y: [0, 1.3], title: "One vortex, from its centre outwards", xLabel: "distance r/λ" }), st = el("div", "", p1);
    note(p1, "Superconductivity dies in a narrow core of size ξ, and the magnetic field leaks out over the larger distance λ, carried by a ring of supercurrent. However strong the superconductor, the vortex holds exactly one quantum of flux, h/2e. The dashed curve is London's simple formula, which ignores the core and so blows up at the centre.");
    function draw() {
      const v = vortex(kap), r = Array.from(v.r), b0 = v.B[0], x = linspace(0.03, 5, 300), sc = 1 / b0; pl.clear();
      pl.line(r, Array.from(v.f, (q) => q * q), { color: C.cyan, width: 3 }); pl.line(r, Array.from(v.B, (q) => q * sc), { color: C.pink, width: 3 }); pl.line(x, x.map((q) => (besselK(q)[0] / kap) * sc), { color: C.amber, width: 1.8, dash: "5 4" });
      pl.vline(1 / kap, { color: C.violet, label: "ξ" }); pl.legend([{ label: "superconducting electrons |ψ|²", color: C.cyan }, { label: "magnetic field (scaled)", color: C.pink }, { label: "London: K₀(r/λ)", color: C.amber, dash: "5 4" }]);
      const Hc = Math.SQRT1_2;
      stats(st, [["Flux carried", `${(v.flux / ((2 * Math.PI) / kap)).toFixed(3)} Φ₀`, "always one quantum"], ["First vortex enters at", `${(v.Hc1 / Hc).toFixed(3)} H_c`, "lower critical field H_c1"], ["Superconductivity ends at", `${(kap / Hc).toFixed(2)} H_c`, "H_c2 = √2 κ H_c"], ["Large-κ formula for H_c1", kap > 4 ? `${((Math.log(kap) + 0.497) / (2 * kap) / Hc).toFixed(3)} H_c` : "needs κ above 4", "(ln κ + 0.5)/√2κ"]]);
    }
    draw();
  }
  let k2 = 0.4, curve: [number[], number[]] | null = null;
  slider(controls(p2), "κ (logarithmic)", -1, 1, 0.01, Math.log10(k2), (v) => { k2 = 10 ** v; drawW(); }, (v) => (10 ** v).toFixed(2));
  const [L, R] = cols(p2, [1, 1]), wp = new Plot(L, { w: 420, h: 340, x: [-8, 8], y: [0, 1.3], title: "Wall between normal (left) and superconducting", xLabel: "x/λ" }), ep = new Plot(R, { w: 420, h: 340, x: [0.1, 10], y: [-1.2, 5], xLog: true, title: "Energy of the wall", xLabel: "κ", yLabel: "δ/λ", xTicks: [0.1, 0.2, 0.5, 1, 2, 5, 10].map((v) => ({ v, label: String(v) })) }), st2 = el("div", "", p2), vd2 = el("div", "", p2);
  note(p2, "At the wall two things happen over different distances: the superconductivity builds up over ξ, which costs energy, and the field fades over λ, which gains some back. If ξ wins the wall is expensive and the metal keeps as few as possible: type I, all or nothing. If λ wins, walls lower the energy, so the material fills itself with as much wall as it can: that is what vortices are. The balance tips at exactly κ = 1/√2.");
  function drawW() {
    if (!p2.classList.contains("on")) return;
    if (!curve) { const K = Array.from({ length: 21 }, (_, i) => 10 ** (-1 + i / 10)); curve = [K, K.map((k) => wall(k, 700).delta)]; }
    const w = wall(k2), x = Array.from(w.x), xi = 1 / k2, ext = Math.min(30, Math.max(5, 3 * xi)); wp.setRange([-ext * 0.6, ext], [0, 1.3]); wp.clear(); wp.line(x, Array.from(w.f, (v) => v * v), { color: C.cyan, width: 3 }); wp.line(x, Array.from(w.B), { color: C.pink, width: 3 }); wp.legend([{ label: "|ψ|²", color: C.cyan }, { label: "field B/B_c", color: C.pink }]);
    ep.clear(); ep.hline(0, { color: C.muted, dash: "" }); ep.line(curve[0], curve[1], { color: C.violet, width: 3 }); ep.vline(Math.SQRT1_2, { color: C.amber, label: "1/√2" }); ep.point(k2, w.delta, { color: C.pink, size: 7 });
    stats(st2, [["Wall energy δ", `${w.delta.toFixed(3)} λ`.replace("-", "−"), "in units of μ₀H_c²/2 per area"], ["Coherence length", `ξ = ${xi.toFixed(2)} λ`, "how fast ψ can change"]]);
    if (Math.abs(k2 - Math.SQRT1_2) < 0.012) verdict(vd2, "info", "<b>The dividing line.</b> The wall costs nothing."); else if (w.delta > 0) verdict(vd2, "info", "<b>Type I.</b> Walls cost energy: the field is shut out completely until superconductivity collapses. Lead, tin, aluminium."); else verdict(vd2, "win", "<b>Type II.</b> Walls pay for themselves: the field enters as vortices. Niobium, all magnet wire, all high-temperature superconductors.");
  }
  let B = 1, ang = 60;
  const rig = bench(p3, () => import("../scenes/vortex_slab"), { a: 40, ang: 60, B: 1 }, { title: "Vortices in a superconductor", line: "Each tube carries one flux quantum, with a current round it. More field: more tubes, not bigger ones." });
  const row3 = controls(p3);
  slider(row3, "Magnetic field (tesla)", 0.1, 10, 0.1, B, (v) => { B = v; drawL(); }, (v) => v.toFixed(1)); slider(row3, "Angle of the lattice", 60, 90, 1, ang, (v) => { ang = v; drawL(); }, (v) => `${v}°`);
  const [A2, B2] = cols(p3, [1.1, 1]), hp = new Plot(A2, { w: 440, h: 440, x: [0, 150], y: [0, 150], title: "Superconducting electrons |ψ|² (dark = none)", xLabel: "nanometres", margin: { l: 34, r: 26, t: 34, b: 46 } }), st3 = el("div", "", B2); hp.svg.classList.add("square");
  note(B2, "Each dark hole is a vortex with one flux quantum, so the field alone fixes how many there are. Vortices repel and settle into a regular pattern. The triangular one wins, but only by about 2%, so a crystal's own symmetry can turn it square. This solution holds just below the upper critical field, where Abrikosov found it in 1957.");
  function drawL() {
    if (!p3.classList.contains("on")) return;
    const th = (ang * Math.PI) / 180, a = Math.sqrt(2067.834 / B / Math.sin(th)); rig.set({ a, ang, B }); const l = lattice(th, a), g = linspace(0, 150, 170); const z = g.map((y) => g.map((x) => l.at(x - 40, y - 40))), top = Math.max(...z.map((r) => Math.max(...r)));
    hp.clear(); hp.heat(g, g, z, (v) => inkColor(v * 0.75), top);
    stats(st3, [["Distance between vortices", `${a.toFixed(1)} nm`, "one flux quantum per cell"], ["Vortices in the picture", (22500 / (2067.834 / B)).toFixed(0), "150 nm × 150 nm"], ["Abrikosov's number β", l.beta.toFixed(4), "lowest wins: 1.1596 at 60°, 1.1803 at 90°"]]);
  }
}
