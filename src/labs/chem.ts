// Shared quantum chemistry: grid methods for one-dimensional model atoms, and a density-functional solver for real atoms.
import { tridiagState } from "./solid";

// ---------------------------------------------------------------- linear algebra on a grid
/** Lowest eigenpair of a symmetric operator given as a matrix–vector product (Lanczos with full reorthogonalisation). */
export function lanczos(apply: (v: Float64Array) => Float64Array, start: Float64Array, steps = 60): { E: number; v: Float64Array } {
  const n = start.length, Q: Float64Array[] = [], a: number[] = [], b: number[] = [], nm = Math.sqrt(start.reduce((s, x) => s + x * x, 0)); let q = start.map((x) => x / nm);
  for (let k = 0; k < Math.min(steps, n); k++) {
    Q.push(q); const w = apply(q); let al = 0; for (let i = 0; i < n; i++) al += w[i] * q[i]; a.push(al);
    for (let pass = 0; pass < 2; pass++) for (const u of Q) { let d = 0; for (let i = 0; i < n; i++) d += w[i] * u[i]; for (let i = 0; i < n; i++) w[i] -= d * u[i]; }
    let be = 0; for (let i = 0; i < n; i++) be += w[i] * w[i]; be = Math.sqrt(be); if (be < 1e-10 || k === Math.min(steps, n) - 1) break; b.push(be); q = w.map((x) => x / be);
  }
  const m = a.length, { E, u: y } = m === 1 ? { E: a[0], u: [1] } : tridiagState(Float64Array.from(a), Float64Array.from(b.slice(0, m - 1)), 0);
  const v = new Float64Array(n); for (let k = 0; k < m; k++) for (let i = 0; i < n; i++) v[i] += y[k] * Q[k][i]; const nv = Math.sqrt(v.reduce((t, x) => t + x * x, 0)); return { E, v: v.map((x) => x / nv) };
}
/** Kinetic energy −½d²/dx² on an even grid of spacing h in the sinc basis: exponentially accurate. */
export function sincT(n: number, h: number): Float64Array[] { return Array.from({ length: n }, (_, i) => Float64Array.from({ length: n }, (_, j) => (i === j ? Math.PI ** 2 / 6 : (-1) ** (i - j) / (i - j) ** 2) / (h * h))); }

// ---------------------------------------------------------------- density-functional atoms
/** Vosko–Wilk–Nusair correlation (unpolarised): energy per electron and potential, hartree. */
export function vwn(rs: number): [number, number] {
  const A = 0.0310907, x0 = -0.10498, b = 3.72744, c = 12.9352, x = Math.sqrt(rs), X = x * x + b * x + c, X0 = x0 * x0 + b * x0 + c, Q = Math.sqrt(4 * c - b * b), at = Math.atan(Q / (2 * x + b)), k = (b * x0) / X0;
  const e = A * (Math.log((x * x) / X) + ((2 * b) / Q) * at - k * (Math.log((x - x0) ** 2 / X) + ((2 * (b + 2 * x0)) / Q) * at));
  const t = (2 * x + b) ** 2 + Q * Q, d = A * (2 / x - (2 * x + b) / X - (4 * b) / t - k * (2 / (x - x0) - (2 * x + b) / X - (4 * (b + 2 * x0)) / t));
  return [e, e - (x * d) / 6];
}
export type XC = "none" | "x" | "xc";
/** Exchange–correlation energy per electron and potential of density n. */
export function xc(n: number, kind: XC): [number, number] { if (kind === "none" || n < 1e-24) return [0, 0]; const vx = -Math.cbrt((3 * n) / Math.PI), [e, v] = kind === "xc" ? vwn(Math.cbrt(3 / (4 * Math.PI * n))) : [0, 0]; return [0.75 * vx + e, vx + v]; }

export interface Grid { r: Float64Array; dx: number; n: number }
export function logGrid(Z: number, n = 900, rmax = 40): Grid { const x0 = Math.log(1e-5 / Z), dx = (Math.log(rmax) - x0) / (n - 1); return { r: Float64Array.from({ length: n }, (_, i) => Math.exp(x0 + i * dx)), dx, n }; }
/** Running integral ∫₀^{r_i} f dr on the logarithmic grid (fourth order). */
export function cumulate(g: Grid, f: Float64Array): Float64Array {
  const { r, dx, n } = g, y = f.map((v, i) => v * r[i]), out = new Float64Array(n); out[0] = y[0] / 2; // f·r ∝ r² or faster near zero
  for (let i = 0; i + 1 < n; i++) out[i + 1] = out[i] + (i > 0 && i + 2 < n ? (dx / 24) * (-y[i - 1] + 13 * y[i] + 13 * y[i + 1] - y[i + 2]) : (dx / 2) * (y[i] + y[i + 1])); return out;
}
/** Bound state with n − l − 1 nodes in the potential V (hartree): energy and u(r) = r R(r), ∫u²dr = 1. Numerov on the logarithmic grid. */
export function radialState(g: Grid, V: Float64Array, nq: number, l: number, guess = -1): { e: number; u: Float64Array } {
  const { r, dx, n } = g, h12 = (dx * dx) / 12, L = (l + 0.5) ** 2, y = new Float64Array(n), f = new Float64Array(n), nodes = nq - l - 1; let lo = Infinity, hi = 0;
  for (let i = 0; i < n; i++) lo = Math.min(lo, V[i] + L / (2 * r[i] * r[i])); let e = guess > lo && guess < hi ? guess : 0.5 * lo;
  for (let it = 0; it < 200; it++) {
    let m = -1; for (let i = 0; i < n; i++) f[i] = h12 * (L + 2 * r[i] * r[i] * (V[i] - e)); for (let i = 1; i < n; i++) if (f[i] >= 0 !== f[i - 1] >= 0) m = i; if (m < 2 || m > n - 3) { hi = e; e = 0.5 * (lo + hi); continue; }
    for (let i = 0; i < n; i++) f[i] = 1 - f[i]; y[0] = r[0] ** (l + 0.5); y[1] = r[1] ** (l + 0.5); let c = 0;
    for (let i = 1; i < m; i++) { y[i + 1] = ((12 - 10 * f[i]) * y[i] - f[i - 1] * y[i - 1]) / f[i + 1]; if (y[i + 1] * y[i] < 0) c++; }
    const ym = y[m]; if (c !== nodes) { if (c > nodes) hi = e; else lo = e; e = 0.5 * (lo + hi); continue; }
    let far = n - 1; while (far > m + 3 && r[far] * Math.sqrt(2 * Math.max(1e-6, V[far] - e)) > 45) far--; for (let i = far + 1; i < n; i++) y[i] = 0; y[far] = 1e-20; y[far - 1] = ((12 - 10 * f[far]) * y[far]) / f[far - 1];
    for (let i = far - 1; i > m; i--) { y[i - 1] = ((12 - 10 * f[i]) * y[i] - f[i + 1] * y[i + 1]) / f[i - 1]; if (Math.abs(y[i - 1]) > 1e10) for (let j = i - 1; j <= far; j++) y[j] *= 1e-10; }
    const k = ym / y[m]; for (let i = m; i <= far; i++) y[i] *= k; let s = 0; for (let i = 0; i < n; i++) s += y[i] * y[i] * r[i] * r[i] * dx; s = 1 / Math.sqrt(s); for (let i = 0; i < n; i++) y[i] *= s;
    const cusp = (y[m - 1] * f[m - 1] + y[m + 1] * f[m + 1] + 10 * f[m] * y[m]) / 12, df = f[m] * (y[m] / cusp - 1), de = ((df / h12) * cusp * cusp * dx) / 2;
    if (de > 0) lo = e; else hi = e; const old = e; e = Math.max(Math.min(e + de, hi), lo); if (Math.abs(e - old) < 1e-10 * Math.max(1, Math.abs(e))) break;
  }
  return { e, u: y.map((v, i) => v * Math.sqrt(r[i])) };
}
export interface Orbital { n: number; l: number; occ: number; e: number; u: Float64Array; name: string }
/** Ground-state shells of the atom Z (1–18), electrons spread evenly over each shell. */
export function shellsOf(Z: number): [number, number, number][] { const out: [number, number, number][] = []; let left = Z; for (const [n, l] of [[1, 0], [2, 0], [2, 1], [3, 0], [3, 1]]) { const k = Math.min(left, 4 * l + 2); if (k > 0) out.push([n, l, k]); left -= k; } return out; }
export interface Atom { Z: number; g: Grid; orb: Orbital[]; n: Float64Array; V: Float64Array; vH: Float64Array; vxc: Float64Array; E: number; Ekin: number; Eext: number; EH: number; Exc: number; hist: number[]; dens: Float64Array[] }
/** Self-consistent Kohn–Sham atom, spherical and unpolarised, in the local density approximation. */
export function solveAtom(Z: number, kind: XC = "xc", iters = 120, N = 900): Atom {
  const g = logGrid(Z, N), { r, n } = g, ext = r.map((x) => -Z / x), occ = shellsOf(Z), hist: number[] = [], dens: Float64Array[] = [];
  let V = r.map((x) => { const q = 1 + Math.cbrt(Z) * x * 1.1; return -(1 + (Z - 1) / (q * q)) / x; }), orb: Orbital[] = [], rho = new Float64Array(n), vH = new Float64Array(n), vx = new Float64Array(n), E = 0, EH = 0, Exc = 0, Ee = 0, eb = 0, vi: Float64Array = V, last: number[] = [];
  for (let it = 0; it < iters; it++) {
    orb = occ.map(([q, l, k], i) => ({ n: q, l, occ: k, name: `${q}${"sp"[l]}`, ...radialState(g, V, q, l, orb[i]?.e ?? -1) })); rho = new Float64Array(n); for (const o of orb) for (let i = 0; i < n; i++) rho[i] += o.occ * o.u[i] * o.u[i];
    const Q = cumulate(g, rho), inv = cumulate(g, rho.map((v, i) => v / r[i])), tot = inv[n - 1]; vH = r.map((x, i) => Q[i] / x + tot - inv[i]); const d = rho.map((v, i) => v / (4 * Math.PI * r[i] * r[i])), ex = d.map((v) => xc(v, kind)[0]); vx = d.map((v) => xc(v, kind)[1]);
    const I = (f: Float64Array) => cumulate(g, f)[n - 1]; vi = V; EH = 0.5 * I(rho.map((v, i) => v * vH[i])); Exc = I(rho.map((v, i) => v * ex[i])); Ee = I(rho.map((v, i) => v * ext[i])); eb = orb.reduce((s, o) => s + o.occ * o.e, 0) - I(rho.map((v, i) => v * vi[i])); E = eb + Ee + EH + Exc; hist.push(E); dens.push(rho);
    const next = r.map((_, i) => ext[i] + vH[i] + vx[i]), now = [E, ...orb.map((o) => o.e)]; if (it > 6 && now.every((v, i) => Math.abs(v - last[i]) < 1e-7 * Math.max(1, Math.abs(v)))) break; last = now; const mix = it < 12 ? 0.25 : 0.45; V = V.map((v, i) => v + mix * (next[i] - v));
  }
  return { Z, g, orb, n: rho, V, vH, vxc: vx, E, Ekin: eb, Eext: Ee, EH, Exc, hist, dens };
}
export const SYMBOL = ["", "H", "He", "Li", "Be", "B", "C", "N", "O", "F", "Ne", "Na", "Mg", "Al", "Si", "P", "S", "Cl", "Ar"];
export const HA = 27.211386;
