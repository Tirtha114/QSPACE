// Antiferromagnets: Néel's two sublattices and their susceptibility, and spins that cannot all be satisfied.
import { C, Plot, bench, button, cols, controls, el, linspace, note, rng, seg, select, slider, stats, tabs, verdict } from "../kit";
import { brillouin } from "../solid";

// S, T_N (K), θ_p (K)
const SALTS: Record<string, [number, number, number]> = { "MnF₂": [2.5, 67, 82], "MnO": [2.5, 116, 610], "FeO": [2, 198, 570], "CoO": [1.5, 291, 330], "NiO": [1, 525, 2000] };
/** Sublattice magnetisation m (0–1) at t = T/T_N, and b = B_S′(x)/B_S′(0). */
export function neel(S: number, t: number): { m: number; b: number } {
  const c = (3 * S) / (S + 1); if (t >= 1) return { m: 0, b: 1 };
  let m = 1; for (let i = 0; i < 400; i++) { const n = brillouin(S, (c * m) / Math.max(t, 1e-3))[0]; if (Math.abs(n - m) < 1e-12) { m = n; break; } m = n; }
  return { m, b: brillouin(S, (c * m) / Math.max(t, 1e-3))[1] * c };
}
/** Susceptibilities in units of C/T_N; f = θ_p/T_N. */
export function chi(S: number, t: number, f: number) { const { b } = neel(S, t); return t >= 1 ? { par: 1 / (t + f), perp: 1 / (t + f) } : { par: b / (t + f * b), perp: 1 / (1 + f) }; }
/** Plane spins on an L × L lattice with antiferromagnetic coupling 1, periodic edges; Metropolis sampling. */
export class Spins {
  L: number; tri: boolean; a: Float64Array; r: () => number;
  constructor(L: number, tri: boolean, seed: number) { this.L = L; this.tri = tri; this.r = rng(seed); this.a = Float64Array.from({ length: L * L }, () => 2 * Math.PI * this.r()); }
  nb(i: number) { const L = this.L, x = i % L, y = (i / L) | 0, at = (p: number, q: number) => ((p + L) % L) + L * ((q + L) % L), n = [at(x + 1, y), at(x - 1, y), at(x, y + 1), at(x, y - 1)]; return this.tri ? [...n, at(x - 1, y + 1), at(x + 1, y - 1)] : n; }
  sweep(T: number, k = 1) { const N = this.a.length; for (let s = 0; s < k * N; s++) { const i = (this.r() * N) | 0, o = this.a[i], w = T < 0.15 && this.r() < 0.5 ? 0.25 : 2.2, n = o + w * (this.r() - 0.5) * 2; let d = 0; for (const j of this.nb(i)) d += Math.cos(n - this.a[j]) - Math.cos(o - this.a[j]); if (d <= 0 || this.r() < Math.exp(-d / T)) this.a[i] = n; } }
  /** energy per bond in units of J */
  energy() { let e = 0, c = 0; for (let i = 0; i < this.a.length; i++) for (const j of this.nb(i)) { e += Math.cos(this.a[i] - this.a[j]); c++; } return e / c; }
}

export function mount(root: HTMLElement) {
  const [p1, p2] = tabs(root, ["Two opposite sublattices", "Frustration"], (i) => { if (i === 1 && !started) start(); });
  {
    const s = { n: "MnF₂", t: 0.6 };
    const rig = bench(p1, () => import("../scenes/spins"), { kind: "cube" as const, n: 5, afm: true, m: 1 }, { title: "An antiferromagnetic crystal", line: "Blue up, pink down, all through the crystal. Warm it and the order shakes loose at T_N." });
    const row = controls(p1);
    select(row, "Compound", Object.keys(SALTS), s.n, (v) => { s.n = v; draw(); });
    slider(row, "Temperature T/T_N", 0.02, 2, 0.01, s.t, (v) => { s.t = v; draw(); }, (v) => v.toFixed(2));
    const [L, R] = cols(p1, [1, 1]), mp = new Plot(L, { w: 420, h: 330, x: [0, 2], y: [-1.1, 1.1], title: "Magnetisation of each sublattice", xLabel: "T / T_N" }), xp = new Plot(R, { w: 420, h: 330, x: [0, 2], y: [0, 1], title: "Susceptibility", xLabel: "T / T_N", yLabel: "χ (relative)" }), st = el("div", "", p1);
    note(p1, "Below the Néel temperature the crystal is ordered, yet a compass sees nothing: the two halves cancel. The susceptibility gives it away. It has a kink at T_N. Along the spin direction it then falls to zero, because spins pinned head to tail cannot be stretched. Across it, it stays flat, because every spin can lean a little. If the measured θ_p is much larger than T_N, something is holding the order back: frustration.");
    const T = linspace(0.02, 2, 240);
    function draw() {
      const [S, TN, th] = SALTS[s.n], f = th / TN, m = T.map((t) => neel(S, t).m), c = T.map((t) => chi(S, t, f)), top = 1 / (1 + f);
      mp.clear(); mp.line(T, m, { color: C.cyan, width: 3 }); mp.line(T, m.map((v) => -v), { color: C.pink, width: 3 }); mp.vline(1, { color: C.amber, label: "T_N" }); const q = neel(S, s.t).m; rig.set({ m: q }); mp.point(s.t, q, { color: C.cyan, size: 6 }); mp.point(s.t, -q, { color: C.pink, size: 6 }); mp.legend([{ label: "up sublattice", color: C.cyan }, { label: "down sublattice", color: C.pink }]);
      xp.setRange([0, 2], [0, 1.35]); xp.clear(); xp.line(T, c.map((v) => v.perp / top), { color: C.green, width: 3 }); xp.line(T, c.map((v) => v.par / top), { color: C.violet, width: 3 }); xp.line(T, c.map((v) => (v.par + 2 * v.perp) / 3 / top), { color: C.amber, width: 2, dash: "5 4" }); xp.vline(1, { color: C.amber }); xp.vline(s.t, { color: C.muted });
      xp.legend([{ label: "field across the spins", color: C.green }, { label: "field along the spins", color: C.violet }, { label: "powder average", color: C.amber, dash: "5 4" }]);
      const h = chi(S, s.t, f);
      stats(st, [["Order at this temperature", `${(100 * q).toFixed(0)} %`, `${(s.t * TN).toFixed(0)} K; T_N = ${TN} K`], ["Powder: χ(0)/χ(T_N)", "2/3", "exact in Néel's theory"], ["θ_p / T_N", f.toFixed(1), f > 3 ? "strongly held back" : "1 if only opposite neighbours matter"], ["χ along / across now", (h.par / h.perp).toFixed(2), "1 above T_N"]]);
    }
    draw();
  }
  let started = false, sp: Spins, seed = 1, hist: number[] = []; const s = { tri: 1, T: 0.05 };
  const rig2 = bench(p2, () => import("../scenes/spins"), { kind: "sheet" as const, n: 12, tri: true, ang: undefined as ArrayLike<number> | undefined }, { title: "Spins on a sheet", line: "Neighbours want to point opposite ways. On triangles they cannot, so they settle at 120°." });
  const row = controls(p2);
  seg(row, "Lattice", [[1, "Triangles"], [0, "Squares"]], s.tri, (v) => { s.tri = v; start(); });
  slider(row, "Temperature T/J", 0.01, 2, 0.01, s.T, (v) => { s.T = v; if (started) { run(s.T, 60); show(); } }, (v) => v.toFixed(2), true);
  button(row, "Cool slowly from hot", () => start(), true);
  const [L, R] = cols(p2, [1.25, 1]), ap = new Plot(L, { w: 480, h: 420, x: [-1, 18], y: [-1, 12], title: "Neighbours want to point opposite ways", xTicks: false, yTicks: false, zero: false, grid: false, margin: { l: 8, r: 8, t: 34, b: 8 } });
  const hp = new Plot(R, { w: 400, h: 270, x: [0, 100], y: [-1.05, 0.2], title: "Energy per bond while cooling", xLabel: "time", yLabel: "energy / J" }), st = el("div", "", R), vd = el("div", "", p2);
  note(p2, "On squares every neighbour can be opposite, so every bond is fully satisfied: energy −1. On a triangle, once two spins are opposite the third cannot oppose both. The best compromise turns each spin by 120° from the next and satisfies every bond only half: energy −1/2. If spins may only point up or down it is worse: 6 of the 8 arrangements of a triangle tie, and disorder survives down to absolute zero.");
  const run = (T: number, k: number) => { for (let i = 0; i < k; i++) { sp.sweep(T); hist.push(sp.energy()); } };
  function start() { started = true; sp = new Spins(12, !!s.tri, seed++); hist = []; for (let i = 0; i < 60; i++) run(2 * (s.T / 2) ** (i / 59), 6); run(s.T, 40); show(); }
  function show() {
    rig2.set({ tri: sp.tri, ang: sp.a }); const N = sp.L, tri = sp.tri, hue = [C.cyan, C.amber, C.pink]; ap.setRange(tri ? [-1, 17.6] : [-2.9, 13.9], tri ? [-3.1, 12.7] : [-1.6, 12.6]); ap.clear();
    const at = (i: number): [number, number] => { const x = i % N, y = (i / N) | 0; return tri ? [x + 0.5 * y, y * 0.866] : [x, y]; };
    for (let i = 0; i < N * N; i++) for (const j of sp.nb(i)) { const [x, y] = at(i), [u, v] = at(j); if (j > i && Math.hypot(x - u, y - v) < 1.1) ap.line([x, u], [y, v], { color: "#e2ddd0", width: 1 }); }
    for (let i = 0; i < N * N; i++) { const [x, y] = at(i), c = Math.cos(sp.a[i]) * 0.4, q = Math.sin(sp.a[i]) * 0.4, lab = tri ? ((i % N) + 2 * ((i / N) | 0)) % 3 : ((i % N) + ((i / N) | 0)) % 2; ap.arrow(x - c, y - q, x + c, y + q, { color: hue[lab === 1 && !tri ? 2 : lab], width: 2, head: 7 }); }
    const shown = hist.slice(-1200), e = hist.slice(-20).reduce((a, b) => a + b, 0) / Math.min(20, hist.length), best = tri ? -0.5 : -1;
    hp.setRange([0, shown.length], [-1.08, 0.2]); hp.clear(); hp.hline(best, { color: C.amber, label: tri ? "best possible: −1/2" : "best possible: −1" }); hp.line(shown.map((_, i) => i), shown, { color: C.cyan, width: 1.8 });
    stats(st, [["Energy per bond", `${e.toFixed(3)} J`.replace("-", "−"), "average of the last steps"], ["Best possible", tri ? "−0.5 J" : "−1 J", tri ? "three spins at 120°" : "up, down, up, down"]]);
    if (tri) verdict(vd, e < -0.45 ? "win" : "info", e < -0.45 ? "<b>A compromise.</b> Colours mark three sublattices; each points about 120° from the others." : "<b>Too warm to settle.</b> Heat keeps the spins turning."); else verdict(vd, e < -0.9 ? "win" : "info", e < -0.9 ? "<b>Everyone is satisfied.</b> Two sublattices point in opposite directions." : "<b>Too warm to settle.</b> Heat keeps the spins turning.");
  }
}
