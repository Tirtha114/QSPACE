// Shared physics for the Quantum Mechanics labs (ħ = m = 1 throughout).
import { C, tridiagEig } from "./kit";

const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const PHASE = [C.cyan, C.violet, C.pink, C.amber, C.green, C.cyan].map(hex);
/** Cyclic colour for a phase in (−π, π]: cyan → violet → pink → amber → green → cyan. */
export function phaseColor(ph: number) {
  const u = (((ph + Math.PI) / (2 * Math.PI)) % 1 + 1) % 1, f = u * 5, i = Math.min(4, Math.floor(f)), t = f - i;
  const c = PHASE[i].map((v, k) => Math.round(v + (PHASE[i + 1][k] - v) * t));
  return `rgb(${c.join(",")})`;
}

/** Energy contours p = ±√(2(E − V)) for several levels, as one NaN-separated polyline. */
export function levelCurves(V: number[], x: number[], levels: number[], pmax: number): [number[], number[]] {
  const xs: number[] = [], ys: number[] = [];
  for (const E of levels) {
    let i = 0;
    while (i < x.length) {
      if (V[i] > E) { i++; continue; }
      let j = i;
      while (j < x.length && V[j] <= E) j++;
      const seg = x.slice(i, j), pp = seg.map((_, k) => Math.min(pmax, Math.sqrt(Math.max(0, 2 * (E - V[i + k])))));
      if (i > 0 && j < x.length) {
        xs.push(...seg, ...seg.slice().reverse(), seg[0], NaN);
        ys.push(...pp, ...pp.map((v) => -v).reverse(), pp[0], NaN);
      } else {
        xs.push(...seg, NaN, ...seg, NaN);
        ys.push(...pp, NaN, ...pp.map((v) => -v), NaN);
      }
      i = j;
    }
  }
  return [xs, ys];
}

// ---- complex 2×2 transfer matrices ----
type Z = [number, number];
const zm = (a: Z, b: Z): Z => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
const za = (a: Z, b: Z): Z => [a[0] + b[0], a[1] + b[1]];
const zs = (a: Z, b: Z): Z => [a[0] - b[0], a[1] - b[1]];
const zd = (a: Z, b: Z): Z => { const n = b[0] * b[0] + b[1] * b[1]; return [(a[0] * b[0] + a[1] * b[1]) / n, (a[1] * b[0] - a[0] * b[1]) / n]; };
const zexp = (a: Z): Z => { const m = Math.exp(a[0]); return [m * Math.cos(a[1]), m * Math.sin(a[1])]; };
const zsqrt = (r: number): Z => (r >= 0 ? [Math.sqrt(r), 0] : [0, Math.sqrt(-r)]);
type M2 = [Z, Z, Z, Z];
const mm = (A: M2, B: M2): M2 => [za(zm(A[0], B[0]), zm(A[1], B[2])), za(zm(A[0], B[1]), zm(A[1], B[3])), za(zm(A[2], B[0]), zm(A[3], B[2])), za(zm(A[2], B[1]), zm(A[3], B[3]))];
const minv = (A: M2): M2 => { const det = zs(zm(A[0], A[3]), zm(A[1], A[2])); return [zd(A[3], det), zd([-A[1][0], -A[1][1]], det), zd([-A[2][0], -A[2][1]], det), zd(A[0], det)]; };

/** Plane-wave transmission probability through a piecewise-constant potential (bounds between regions, vals per region). */
export function transmission(E: number, bounds: number[], vals: number[]): number {
  const e = E + 1e-12, q = vals.map((v) => zsqrt(2 * (e - v)));
  const last = q[q.length - 1];
  if (last[1] !== 0 || Math.hypot(...last) < 1e-9) return 0;
  let M: M2 = [[1, 0], [0, 0], [0, 0], [1, 0]];
  bounds.forEach((xb, j) => {
    const mk = (k: Z): M2 => { const ep = zexp([-k[1] * xb, k[0] * xb]), em = zexp([k[1] * xb, -k[0] * xb]), ik: Z = [-k[1], k[0]]; return [ep, em, zm(ik, ep), zm([-ik[0], -ik[1]], em)]; };
    M = mm(mm(minv(mk(q[j + 1])), mk(q[j])), M);
  });
  const det = zs(zm(M[0], M[3]), zm(M[1], M[2])), t = zd(det, M[3]);
  return (t[0] * t[0] + t[1] * t[1]) * last[0] / q[0][0];
}

/** Numerov integration of −½ψ'' + Vψ = Eψ from the left edge (ψ₀ = 0, ψ₁ = 1e-8). */
export function numerov(x: number[], V: number[], E: number): Float64Array {
  const h = x[1] - x[0], n = x.length, psi = new Float64Array(n);
  psi[1] = 1e-8;
  const g = (i: number) => 2 * (E - V[i]), c = (i: number) => 1 + (h * h * g(i)) / 12;
  for (let i = 1; i < n - 1; i++) psi[i + 1] = (2 * psi[i] * (1 - (5 * h * h * g(i)) / 12) - psi[i - 1] * c(i - 1)) / c(i + 1);
  return psi;
}

/** Normalised oscillator eigenfunctions ψ₀ … ψ_nmax on x (ħ = m = ω = 1), by the stable recurrence. */
export function hermiteFunctions(nmax: number, x: number[]): Float64Array[] {
  const out = Array.from({ length: nmax + 1 }, () => new Float64Array(x.length));
  x.forEach((v, i) => {
    out[0][i] = Math.PI ** -0.25 * Math.exp((-v * v) / 2);
    if (nmax >= 1) out[1][i] = Math.SQRT2 * v * out[0][i];
    for (let n = 2; n <= nmax; n++) out[n][i] = Math.sqrt(2 / n) * v * out[n - 1][i] - Math.sqrt((n - 1) / n) * out[n - 2][i];
  });
  return out;
}

export const trapz = (y: ArrayLike<number>, x: ArrayLike<number>) => { let s = 0; for (let i = 1; i < y.length; i++) s += 0.5 * (y[i] + y[i - 1]) * (x[i] - x[i - 1]); return s; };

// ---- colour maps for heat plots (v ∈ [0, 1]) ----
// Both start from the dark of the screen (nothing there) and get brighter with size.
const INK = [[15, 23, 29], [18, 47, 73], [34, 104, 158], [88, 182, 232], [230, 247, 255]], INK_POS = [0, 0.08, 0.3, 0.6, 1];
/** Dark → bright blue, for densities. */
export function inkColor(u: number): [number, number, number] {
  let j = 0;
  while (j < 3 && u > INK_POS[j + 1]) j++;
  const t = (u - INK_POS[j]) / (INK_POS[j + 1] - INK_POS[j]);
  return INK[j].map((c, q) => c + (INK[j + 1][q] - c) * t) as [number, number, number];
}
const DIV = [[255, 158, 168], [214, 58, 80], [15, 23, 29], [38, 118, 178], [140, 208, 250]];
/** Red ← dark → blue, for signed quantities (0.5 is zero). */
export function signedColor(u: number): [number, number, number] {
  const f = Math.max(0, Math.min(1, u)) * 4, i = Math.min(3, Math.floor(f)), t = f - i;
  return DIV[i].map((c, k) => c + (DIV[i + 1][k] - c) * t) as [number, number, number];
}

/** Eigenpairs of a real symmetric matrix by cyclic Jacobi rotations, sorted ascending; V[i][k] is component i of vector k. */
export function symEig(A: number[][]): { E: number[]; V: number[][] } {
  const n = A.length, a = A.map((r) => r.slice()), v = A.map((_, i) => A.map((__, j) => (i === j ? 1 : 0)));
  for (let sweep = 0; sweep < 60; sweep++) {
    let off = 0;
    for (let p = 0; p < n; p++) for (let q = p + 1; q < n; q++) off += a[p][q] ** 2;
    if (off < 1e-22) break;
    for (let p = 0; p < n; p++) for (let q = p + 1; q < n; q++) {
      if (Math.abs(a[p][q]) < 1e-300) continue;
      const th = (a[q][q] - a[p][p]) / (2 * a[p][q]), t = Math.sign(th || 1) / (Math.abs(th) + Math.sqrt(th * th + 1)), c = 1 / Math.sqrt(t * t + 1), s = t * c;
      for (let k = 0; k < n; k++) { const x = a[k][p], y = a[k][q]; a[k][p] = c * x - s * y; a[k][q] = s * x + c * y; }
      for (let k = 0; k < n; k++) { const x = a[p][k], y = a[q][k]; a[p][k] = c * x - s * y; a[q][k] = s * x + c * y; }
      for (let k = 0; k < n; k++) { const x = v[k][p], y = v[k][q]; v[k][p] = c * x - s * y; v[k][q] = s * x + c * y; }
    }
  }
  const idx = a.map((_, i) => i).sort((i, j) => a[i][i] - a[j][j]);
  return { E: idx.map((i) => a[i][i]), V: v.map((row) => idx.map((i) => row[i])) };
}

/** The zero level of Z[i][j] (at xs[j], ys[i]) by marching squares, as NaN-separated segments. */
export function zeroContour(xs: number[], ys: number[], Z: number[][]): [number[], number[]] {
  const ox: number[] = [], oy: number[] = [];
  for (let i = 0; i + 1 < ys.length; i++) for (let j = 0; j + 1 < xs.length; j++) {
    const c = [[xs[j], ys[i], Z[i][j]], [xs[j + 1], ys[i], Z[i][j + 1]], [xs[j + 1], ys[i + 1], Z[i + 1][j + 1]], [xs[j], ys[i + 1], Z[i + 1][j]]];
    const pts: [number, number][] = [];
    for (let k = 0; k < 4; k++) {
      const [x0, y0, z0] = c[k], [x1, y1, z1] = c[(k + 1) % 4];
      if ((z0 < 0) !== (z1 < 0)) { const t = z0 / (z0 - z1); pts.push([x0 + t * (x1 - x0), y0 + t * (y1 - y0)]); }
    }
    for (let k = 0; k + 1 < pts.length; k += 2) ox.push(pts[k][0], pts[k + 1][0], NaN), oy.push(pts[k][1], pts[k + 1][1], NaN);
  }
  return [ox, oy];
}

/** Lowest k eigenvalues of a real symmetric matrix: Householder reduction to tridiagonal form, then bisection. */
export function symEigvals(A: number[][], k: number): number[] {
  const n = A.length, a = A.map((r) => Float64Array.from(r));
  for (let c = 0; c < n - 2; c++) {
    let nx = 0;
    for (let i = c + 1; i < n; i++) nx += a[i][c] ** 2;
    nx = Math.sqrt(nx);
    if (nx < 1e-300) continue;
    const alpha = a[c + 1][c] > 0 ? -nx : nx, m = n - c - 1, v = new Float64Array(m);
    for (let i = 0; i < m; i++) v[i] = a[c + 1 + i][c];
    v[0] -= alpha;
    const nv = Math.hypot(...v);
    if (nv < 1e-300) continue;
    for (let i = 0; i < m; i++) v[i] /= nv;
    // trailing block ← H B H with H = I − 2vvᵀ:  B − 2(v qᵀ + q vᵀ), p = Bv, q = p − (vᵀp) v
    const p = new Float64Array(m);
    for (let i = 0; i < m; i++) { let s = 0; const row = a[c + 1 + i]; for (let j = 0; j < m; j++) s += row[c + 1 + j] * v[j]; p[i] = s; }
    let K = 0;
    for (let i = 0; i < m; i++) K += v[i] * p[i];
    for (let i = 0; i < m; i++) p[i] -= K * v[i];
    for (let i = 0; i < m; i++) { const row = a[c + 1 + i]; for (let j = 0; j < m; j++) row[c + 1 + j] -= 2 * (v[i] * p[j] + p[i] * v[j]); }
    a[c + 1][c] = a[c][c + 1] = alpha;
    for (let i = c + 2; i < n; i++) a[i][c] = a[c][i] = 0;
  }
  return tridiagEig(Float64Array.from(a, (r, i) => r[i]), Float64Array.from({ length: n - 1 }, (_, i) => a[i + 1][i]), k).E;
}

/** Error function: Taylor series for |x| < 3 (full double precision), Abramowitz & Stegun 7.1.26 beyond. */
export function erf(x: number): number {
  const ax = Math.abs(x);
  if (ax < 3) {
    let term = x, sum = x;
    for (let n = 1; n < 200; n++) { term *= (-x * x) / n; const add = term / (2 * n + 1); sum += add; if (Math.abs(add) < 1e-17 * Math.abs(sum)) break; }
    return (2 / Math.sqrt(Math.PI)) * sum;
  }
  const t = 1 / (1 + 0.3275911 * ax), y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-ax * ax);
  return x < 0 ? -y : y;
}
