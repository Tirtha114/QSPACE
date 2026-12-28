// Shared physics for the Solid State, Magnetism, Superconductivity and Quantum Materials labs.

/** SI constants (CODATA 2018). */
export const SI = { e: 1.602176634e-19, me: 9.1093837015e-31, hbar: 1.054571817e-34, kB: 1.380649e-23, eps0: 8.8541878128e-12, c: 299792458, muB: 9.2740100783e-24, mu0: 1.25663706212e-6 };
/** Boltzmann constant in eV/K. */
export const KB = 8.617333262e-5;

/** Fermi function of x = (E − μ)/k_BT, safe for any x. */
export const fermi = (x: number) => (x > 500 ? 0 : x < -500 ? 1 : 1 / (Math.exp(x) + 1));

/** Simpson's rule for f on [a, b] with n (made even) intervals. */
export function simpson(f: (x: number) => number, a: number, b: number, n = 400): number {
  const m = n + (n % 2), h = (b - a) / m;
  let s = f(a) + f(b);
  for (let i = 1; i < m; i++) s += (i % 2 ? 4 : 2) * f(a + i * h);
  return (s * h) / 3;
}

/** Root of f on [a, b] by bisection; f must change sign there. */
export function bisect(f: (x: number) => number, a: number, b: number, it = 80): number {
  let fa = f(a);
  for (let i = 0; i < it; i++) { const m = 0.5 * (a + b), fm = f(m); if ((fm < 0) === (fa < 0)) { a = m; fa = fm; } else b = m; }
  return 0.5 * (a + b);
}

/** Solve a tridiagonal system lo·x[i−1] + di·x[i] + up·x[i+1] = rhs (Thomas algorithm). */
export function solveTri(lo: Float64Array, di: Float64Array, up: Float64Array, rhs: Float64Array): Float64Array {
  const n = di.length, c = new Float64Array(n), x = new Float64Array(n);
  let b = di[0];
  c[0] = up[0] / b; x[0] = rhs[0] / b;
  for (let i = 1; i < n; i++) { b = di[i] - lo[i] * c[i - 1]; c[i] = up[i] / b; x[i] = (rhs[i] - lo[i] * x[i - 1]) / b; }
  for (let i = n - 2; i >= 0; i--) x[i] -= c[i] * x[i + 1];
  return x;
}

/** Eigenpair number j (0 = lowest) of a symmetric tridiagonal matrix, by Sturm bisection and inverse iteration. */
export function tridiagState(d: Float64Array, e: Float64Array, j: number): { E: number; u: Float64Array } {
  const n = d.length;
  const count = (lam: number) => { let c = 0, q = d[0] - lam; if (q < 0) c++; for (let i = 1; i < n; i++) { q = d[i] - lam - (e[i - 1] * e[i - 1]) / (q === 0 ? 1e-300 : q); if (q < 0) c++; } return c; };
  let a = Infinity, b = -Infinity;
  for (let i = 0; i < n; i++) { const r = (i > 0 ? Math.abs(e[i - 1]) : 0) + (i < n - 1 ? Math.abs(e[i]) : 0); a = Math.min(a, d[i] - r); b = Math.max(b, d[i] + r); }
  for (let it = 0; it < 90; it++) { const m = 0.5 * (a + b); if (count(m) > j) b = m; else a = m; }
  const E = 0.5 * (a + b), s = E + 1e-11 * Math.max(1, Math.abs(E));
  let u = new Float64Array(n).map((_, i) => 1 + 0.3 * Math.sin(i * 1.7 + j));
  const lo = new Float64Array(n), up = new Float64Array(n), di = d.map((v) => v - s);
  for (let i = 0; i < n - 1; i++) { up[i] = e[i]; lo[i + 1] = e[i]; }
  for (let it = 0; it < 4; it++) { u = solveTri(lo, di, up, u); const nn = Math.hypot(...u); u = u.map((v) => v / nn); }
  return { E, u };
}

/** Modified Bessel functions K₀ and K₁ for x > 0 (Abramowitz & Stegun 9.8.5–9.8.8, relative error below 1e−6). */
export function besselK(x: number): [number, number] {
  if (x <= 2) {
    const t = (x / 3.75) ** 2, y = (x * x) / 4, L = Math.log(x / 2);
    const i0 = 1 + t * (3.5156229 + t * (3.0899424 + t * (1.2067492 + t * (0.2659732 + t * (0.0360768 + t * 0.0045813)))));
    const i1 = x * (0.5 + t * (0.87890594 + t * (0.51498869 + t * (0.15084934 + t * (0.02658733 + t * (0.00301532 + t * 0.00032411))))));
    return [
      -L * i0 - 0.57721566 + y * (0.4227842 + y * (0.23069756 + y * (0.0348859 + y * (0.00262698 + y * (0.0001075 + y * 0.0000074))))),
      L * i1 + (1 / x) * (1 + y * (0.15443144 + y * (-0.67278579 + y * (-0.18156897 + y * (-0.01919402 + y * (-0.00110404 - y * 0.00004686)))))),
    ];
  }
  const y = 2 / x, g = Math.exp(-x) / Math.sqrt(x);
  return [
    g * (1.25331414 + y * (-0.07832358 + y * (0.02189568 + y * (-0.01062446 + y * (0.00587872 + y * (-0.0025154 + y * 0.00053208)))))),
    g * (1.25331414 + y * (0.23498619 + y * (-0.0365562 + y * (0.01504268 + y * (-0.00780353 + y * (0.00325614 - y * 0.00068245)))))),
  ];
}

/** Brillouin function B_S(x) and its slope. */
export function brillouin(S: number, x: number): [number, number] {
  if (Math.abs(x) < 1e-4) { const c = (S + 1) / (3 * S); return [c * x, c]; }
  const a = (2 * S + 1) / (2 * S), b = 1 / (2 * S), coth = (v: number) => 1 / Math.tanh(v), csch2 = (v: number) => (Math.abs(v) > 300 ? 0 : 1 / Math.sinh(v) ** 2);
  return [a * coth(a * x) - b * coth(b * x), -a * a * csch2(a * x) + b * b * csch2(b * x)];
}

/** Two-colour helper: linear mix of two hex colours, t from 0 to 1. */
export function mix(a: string, b: string, t: number): string {
  const p = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), A = p(a), B = p(b), u = Math.max(0, Math.min(1, t));
  return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * u)).join(",")})`;
}

/** 1.2e-11 written as 1.2×10⁻¹¹. */
export function sci(v: number, d = 1): string {
  if (v === 0 || !isFinite(v)) return v === 0 ? "0" : "∞";
  const [m, e] = v.toExponential(d).split("e");
  return `${m.replace("-", "−")}×10${String(+e).replace("-", "⁻").replace(/\d/g, (c) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[+c])}`;
}
