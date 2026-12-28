// Basis sets and pseudopotentials: building an orbital from Gaussians, and replacing a core by something smooth.
import { C, Plot, button, cols, controls, el, linspace, note, select, slider, stats, tabs, toggle, verdict } from "../kit";
import { type Atom, HA, SYMBOL, radialState, solveAtom } from "../chem";
import { symEig } from "../qm";

/** Best energy of hydrogen (hartree) in s-type Gaussians exp(−αr²): generalised eigenproblem. */
export function gaussH(al: number[]): { E: number; c: number[] } {
  const n = al.length, S = al.map((a) => al.map((b) => (Math.PI / (a + b)) ** 1.5)), H = al.map((a) => al.map((b) => (3 * a * b * Math.PI ** 1.5) / (a + b) ** 2.5 - (2 * Math.PI) / (a + b))), nm = al.map((a) => (Math.PI / (2 * a)) ** -0.75);
  const s = symEig(S.map((r, i) => r.map((v, j) => v * nm[i] * nm[j]))), X = s.V.map((r) => r.map((v, k) => v / Math.sqrt(Math.max(s.E[k], 1e-14)))), h = H.map((r, i) => r.map((v, j) => v * nm[i] * nm[j]));
  const hx = h.map((r) => X[0].map((_, k) => r.reduce((t, v, j) => t + v * X[j][k], 0))), M = X[0].map((_, p) => X[0].map((__, q) => X.reduce((t, r, i) => t + r[p] * hx[i][q], 0))), e = symEig(M), v = X.map((r) => r.reduce((t, x, k) => t + x * e.V[k][0], 0)).map((x, i) => x * nm[i]);
  const sg = v.reduce((a, b) => a + b, 0) < 0 ? -1 : 1; return { E: e.E[0], c: v.map((x) => x * sg) };
}
export const evenTempered = (n: number, a0: number, be: number) => Array.from({ length: n }, (_, i) => a0 * be ** i);
/** Best smallest exponent and ratio for n even-tempered Gaussians. */
export function optimise(n: number): [number, number] { let p = [Math.log(n === 1 ? 0.28 : 0.3 / n ** 0.6), Math.log(4.5)], st = 0.4; const f = (q: number[]) => gaussH(evenTempered(n, Math.exp(q[0]), Math.exp(Math.max(0.3, q[1])))).E; let e = f(p); for (let it = 0; it < 400 && st > 1e-5; it++) { let ok = false; for (const d of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, -0.5], [-1, 0.5]]) { const q = [p[0] + st * d[0], p[1] + st * d[1]], v = f(q); if (v < e - 1e-13) { e = v; p = q; ok = true; break; } } if (!ok) st /= 2; } return [Math.exp(p[0]), Math.exp(Math.max(0.3, p[1]))]; }

const VAL: Record<string, number> = { "Lithium 2s": 3, "Carbon 2s": 6, "Sodium 3s": 11, "Aluminium 3s": 13, "Silicon 3s": 14, "Chlorine 3s": 17 };
export interface Pseudo { r: number[]; ae: number[]; ps: number[]; V: Float64Array; Vps: Float64Array; e: number; eps: number; rc: number; norm: number; node: number }
/** Norm-conserving pseudo-orbital r·exp(p(r)), p = ar⁴ + br³ + cr² + d inside r_c (Kerker 1980), and the potential that produces it. */
export function pseudise(A: Atom, rcf: number): Pseudo {
  const o = [...A.orb].filter((q) => q.l === 0).at(-1)!, { r, dx, n } = A.g, sg = Math.sign(o.u[o.u.reduce((m, v, i) => (Math.abs(v) > Math.abs(o.u[m]) ? i : m), 0)]), u = o.u.map((v) => v * sg); let ip = 0, nd = 0; for (let i = 0; i < n; i++) if (u[i] > u[ip]) ip = i; for (let i = 1; i < ip; i++) if (u[i] > 0 && u[i - 1] <= 0) nd = i;
  const rc0 = Math.max(rcf * r[ip], 1.12 * r[nd]); let k = 0; while (k < n - 3 && r[k] < rc0) k++; const rc = r[k], d1 = (-u[k + 2] + 8 * u[k + 1] - 8 * u[k - 1] + u[k - 2]) / (12 * dx * rc), P0 = Math.log(u[k] / rc), P1 = d1 / u[k] - 1 / rc, P2 = 2 * (A.V[k] - o.e) - (d1 / u[k]) ** 2 + 1 / (rc * rc);
  let N = 0; for (let i = 0; i <= k; i++) N += u[i] * u[i] * r[i] * dx * (i === k ? 0.5 : 1);
  const co = (d: number): [number, number, number] => { const y = P0 - d, x = P1 * rc, z = P2 * rc * rc; // A + B + C = y, 4A + 3B + 2C = x, 12A + 6B + 2C = z, scaled by powers of r_c
    const A4 = (z - 4 * x + 6 * y) / 2, B3 = x - 2 * y - 2 * A4, C2 = y - A4 - B3; return [A4 / rc ** 4, B3 / rc ** 3, C2 / rc ** 2]; };
  const norm = (d: number) => { const [a, b, c] = co(d); let s = 0; for (let i = 0; i <= k; i++) { const x = r[i], p = x * Math.exp(a * x ** 4 + b * x ** 3 + c * x * x + d); s += p * p * x * dx * (i === k ? 0.5 : 1); } return s - N; };
  let lo = P0 - 8, hi = P0 + 8, best = NaN; const g = linspace(lo, hi, 161); for (let i = 0; i + 1 < g.length; i++) { if (norm(g[i]) < 0 !== norm(g[i + 1]) < 0 && (Number.isNaN(best) || Math.abs(g[i] - P0) < Math.abs(best - P0))) { lo = g[i]; hi = g[i + 1]; best = g[i]; } }
  const neg = norm(lo) < 0; for (let i = 0; i < 70; i++) { const m = (lo + hi) / 2; if (norm(m) < 0 === neg) lo = m; else hi = m; } const d = (lo + hi) / 2, [a, b, c] = co(d);
  const ps = u.map((v, i) => { const x = r[i]; return i <= k ? x * Math.exp(a * x ** 4 + b * x ** 3 + c * x * x + d) : v; }), Vps = A.V.map((v, i) => { const x = r[i]; if (i > k) return v; const p1 = 4 * a * x ** 3 + 3 * b * x * x + 2 * c * x, p2 = 12 * a * x * x + 6 * b * x + 2 * c; return o.e + 0.5 * (p2 + p1 * p1 + (2 * p1) / x); });
  let nn = 0; for (let i = 0; i < n; i++) nn += ps[i] * ps[i] * r[i] * dx; return { r: Array.from(r), ae: Array.from(u), ps: Array.from(ps), V: A.V, Vps, e: o.e, eps: radialState(A.g, Vps, 1, 0, o.e).e, rc, norm: nn, node: r[nd] };
}
/** Kinetic energy still missing (hartree) when plane waves up to E_cut (rydberg) are kept, for a radial orbital u. */
export function missing(r: number[], u: number[], Ec: number[]): number[] {
  const h = 0.012, m = 2200, x = Array.from({ length: m }, (_, i) => (i + 0.5) * h), y = new Float64Array(m); let j = 0; for (let i = 0; i < m; i++) { while (j < r.length - 2 && r[j + 1] < x[i]) j++; y[i] = u[j] + ((u[j + 1] - u[j]) * (x[i] - r[j])) / (r[j + 1] - r[j]); }
  const Q = 420, qm = Math.sqrt(Ec[Ec.length - 1]) * 1.02, dq = qm / Q, T = new Float64Array(Q + 1); let s = 0; for (let k = 0; k < Q; k++) { const q = (k + 0.5) * dq; let f = 0; for (let i = 0; i < m; i++) f += y[i] * Math.sin(q * x[i]); f *= h * Math.sqrt(2 / Math.PI); s += 0.5 * q * q * f * f * dq; T[k + 1] = s; }
  let tot = 0; for (let i = 1; i < m; i++) tot += (0.5 * (y[i] - y[i - 1]) ** 2) / h; tot += (0.5 * y[0] ** 2) / (0.5 * h); return Ec.map((e) => { const k = Math.min(Q - 1, Math.sqrt(e) / dq), i = Math.floor(k); return Math.max(1e-9, tot - (T[i] + (T[i + 1] - T[i]) * (k - i))); });
}

export function mount(root: HTMLElement) {
  const [p1, p2] = tabs(root, ["Building hydrogen from Gaussians", "Smoothing away the core"], (i) => { if (i === 1) drawP(); });
  {
    const s = { n: 3, a: 0.15, b: 5 }, row = controls(p1);
    slider(row, "Number of Gaussians", 1, 8, 1, s.n, (v) => { s.n = v; best(); }); const ca = slider(row, "Widest one: exponent (logarithmic)", -2.5, 0.5, 0.01, Math.log10(s.a), (v) => { s.a = 10 ** v; draw(); }, (v) => (10 ** v).toFixed(3)), cb = slider(row, "Each next one narrower by", 1.4, 10, 0.05, s.b, (v) => { s.b = v; draw(); }, (v) => `× ${v.toFixed(2)}`); button(row, "Find the best values", () => best(), true);
    const [L, R] = cols(p1, [1.2, 1]), a = new Plot(L, { w: 460, h: 340, x: [0, 4], y: [0, 0.65], title: "Ground state of hydrogen", xLabel: "r (Bohr radii)", yLabel: "ψ(r)" }), b = new Plot(R, { w: 400, h: 340, x: [0.5, 8.5], y: [1e-7, 1], yLog: true, title: "Best error against number of functions", xLabel: "number of Gaussians", yLabel: "error (hartree)", xTicks: 1 }), st = el("div", "", p1);
    note(p1, "The true orbital has a sharp point at the nucleus and a long exponential tail. A Gaussian is flat at the centre and dies too soon, so it gets both ends wrong. But integrals with Gaussians are quick, so chemists add several together: wide ones for the tail, narrow ones for the point. The energy always stays above the exact −0.5 hartree, which makes “lower is better” a safe rule.");
    const bestE: number[] = [];
    function best() { [s.a, s.b] = optimise(s.n); ca.set(Math.log10(s.a)); cb.set(s.b); draw(); }
    function draw() {
      const al = evenTempered(s.n, s.a, s.b), g = gaussH(al), x = linspace(0, 4, 300), f = (r: number) => al.reduce((t, q, i) => t + g.c[i] * Math.exp(-q * r * r), 0); a.clear(); al.forEach((q, i) => a.line(x, x.map((r) => g.c[i] * Math.exp(-q * r * r)), { color: C.grey, width: 1.3 })); a.line(x, x.map((r) => Math.exp(-r) / Math.sqrt(Math.PI)), { color: C.amber, width: 2.4, dash: "6 4" }); a.line(x, x.map(f), { color: C.cyan, width: 3 }); a.legend([{ label: "sum of Gaussians", color: C.cyan }, { label: "exact", color: C.amber, dash: "6 4" }, { label: "each Gaussian", color: C.grey }]);
      if (!bestE.length) for (let n = 1; n <= 8; n++) bestE.push(gaussH(evenTempered(n, ...optimise(n))).E + 0.5); b.clear(); b.line(bestE.map((_, i) => i + 1), bestE, { color: C.violet, width: 2.4 }); bestE.forEach((e, i) => b.point(i + 1, e, { color: C.violet, size: 4 })); b.point(s.n, Math.max(1e-7, g.E + 0.5), { color: C.pink, size: 7 });
      stats(st, [["Energy", `${g.E.toFixed(6)} Ha`.replace("-", "−"), "exact: −0.500000"], ["Error", `${((g.E + 0.5) * HA * 1000).toPrecision(3)} meV`, g.E + 0.5 < 0.0016 ? "within chemical accuracy (43 meV)" : "chemical accuracy is 43 meV"], ["Height at the nucleus", `${((100 * f(0)) / 0.5641896).toFixed(1)} %`, "of the exact value: the hardest part"]]);
    }
    best();
  }
  const s = { n: "Silicon 3s", rc: 1, show: true }, row = controls(p2); select(row, "Valence orbital", Object.keys(VAL), s.n, (v) => { s.n = v; drawP(); }); slider(row, "Matching radius r_c / position of the peak", 0.5, 1.6, 0.01, s.rc, (v) => { s.rc = v; drawP(); }, (v) => v.toFixed(2)); toggle(row, "Show the potentials", s.show, (v) => { s.show = v; drawP(); });
  const [L, R] = cols(p2, [1.1, 1]), a = new Plot(L, { w: 450, h: 340, x: [0, 6], y: [-1, 1], title: " ", xLabel: "r (Bohr radii)", yLabel: "r ψ(r)" }), b = new Plot(R, { w: 410, h: 340, x: [1, 1000], y: [1e-6, 100], xLog: true, yLog: true, title: "Energy missed by a plane-wave basis", xLabel: "cutoff (rydberg)", yLabel: "missing (hartree)" }), st = el("div", "", p2), vd = el("div", "", p2); const atoms: Record<number, Atom> = {};
  note(p2, "A valence electron wiggles wildly near the nucleus to stay orthogonal to the core, and plane waves need an enormous cutoff to follow that. Chemistry happens outside, so inside r_c the orbital is replaced by a smooth one holding the same charge, and the potential is worked backwards to match. This is a norm-conserving pseudopotential (Kerker's recipe), built live from this lab's own density-functional atom. A larger r_c is softer and cheaper, but trustworthy in fewer surroundings.");
  function drawP() {
    if (!p2.classList.contains("on")) return; const Z = VAL[s.n], A = (atoms[Z] ??= solveAtom(Z)), p = pseudise(A, s.rc), rm = Math.max(5, p.rc * 2.6), top = Math.max(...p.ae, ...p.ps) * 1.3; a.o.title = `${s.n}: true and smoothed`; a.setRange([0, rm], [Math.min(-0.15, Math.min(...p.ae) * 1.5), top]); a.clear();
    if (s.show) { const k = top / 6; a.line(p.r, p.r.map((_, i) => p.V[i] * k), { color: C.pink, width: 1.4, dash: "3 4" }); a.line(p.r, p.r.map((_, i) => p.Vps[i] * k), { color: C.cyan, width: 1.4, dash: "3 4" }); }
    a.line(p.r, p.ae, { color: C.pink, width: 2.6 }); a.line(p.r, p.ps, { color: C.cyan, width: 2.6 }); a.vline(p.rc, { color: C.amber, label: "r_c" }); a.legend([{ label: "true orbital", color: C.pink }, { label: "pseudo-orbital", color: C.cyan }, ...(s.show ? [{ label: "potentials (scaled)", color: C.muted, dash: "3 4" }] : [])]);
    const E = Array.from({ length: 70 }, (_, i) => 10 ** ((3 * i) / 69)), ma = missing(p.r, p.ae, E), mp = missing(p.r, p.ps, E); b.clear(); b.line(E, ma, { color: C.pink, width: 2.8 }); b.line(E, mp, { color: C.cyan, width: 2.8 }); b.hline(1e-3, { color: C.amber, label: "1 millihartree" }); b.legend([{ label: "true orbital", color: C.pink }, { label: "pseudo-orbital", color: C.cyan }]); const cut = (m: number[]) => { const i = m.findIndex((v) => v < 1e-3); return i < 0 ? "over 1000 Ry" : `${E[i].toFixed(0)} Ry`; }, ip = mp.findIndex((v) => v < 1e-3);
    stats(st, [["Cutoff for 1 mHa, true", cut(ma), "every wiggle must be followed"], ["Cutoff for 1 mHa, pseudo", cut(mp), "smooth inside r_c"], ["Energy level", `${(p.eps * HA).toFixed(3)} eV`.replace("-", "−"), `true level ${(p.e * HA).toFixed(3)} eV`.replace("-", "−")], ["Charge kept", `${(100 * p.norm).toFixed(2)} %`, `${SYMBOL[Z]}: matched at r_c = ${p.rc.toFixed(2)}`]]);
    if (ip >= 0 && E[ip] < 45) verdict(vd, "win", "<b>Soft.</b> Few plane waves are enough. Check that r_c stays well below half the bond length."); else verdict(vd, "info", "<b>Hard.</b> Move r_c outwards to need fewer plane waves.");
  }
}
