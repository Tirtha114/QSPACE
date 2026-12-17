// Gauge freedom: change the vector potential by the gradient of anything — the arrows move, B and |ψ|² do not.
import { C, Plot, cols, controls, el, linspace, note, select, slider, stats, tabs } from "../kit";
import { inkColor } from "../qm";

type Grid = number[][];
/** numpy.gradient along x (axis 1) or y (axis 0): central differences inside, one-sided at the edges. */
function grad(Z: Grid, h: number, axis: 0 | 1): Grid {
  const ny = Z.length, nx = Z[0].length;
  return Z.map((row, i) => row.map((_, j) => {
    if (axis === 1) return j === 0 ? (Z[i][1] - Z[i][0]) / h : j === nx - 1 ? (Z[i][nx - 1] - Z[i][nx - 2]) / h : (Z[i][j + 1] - Z[i][j - 1]) / (2 * h);
    return i === 0 ? (Z[1][j] - Z[0][j]) / h : i === ny - 1 ? (Z[ny - 1][j] - Z[ny - 2][j]) / h : (Z[i + 1][j] - Z[i - 1][j]) / (2 * h);
  }));
}
const gaugeFn = (kind: string, x: number, y: number) => (kind === "a bump" ? Math.exp(-((x - 0.6) ** 2 + (y + 0.4) ** 2) / 0.5) : kind === "a ramp" ? 0.8 * x + 0.4 * y : kind === "wiggles" ? Math.sin(2.2 * x) * Math.cos(1.7 * y) : 0);
function potential(field: string, x: number, y: number): [number, number] {
  if (field === "Uniform B") return [-0.5 * y, 0.5 * x];
  const r2 = x * x + y * y + 1e-9, f = 1 - Math.exp(-r2 / 0.3);
  return [(-y * f) / r2, (x * f) / r2];
}
const map2 = (xs: number[], f: (x: number, y: number) => number): Grid => xs.map((y) => xs.map((x) => f(x, y)));

export function mount(root: HTMLElement) {
  const [p] = tabs(root, [""]);
  const s = { kind: "a ramp", amp: 1, field: "Uniform B" };
  const row = controls(p);
  select(row, "Gauge function α(x, y)", ["none", "a bump", "a ramp", "wiggles"], s.kind, (v) => { s.kind = v; draw(); });
  slider(row, "Strength of α", 0, 3, 0.1, s.amp, (v) => { s.amp = v; draw(); }, (v) => v.toFixed(1));
  select(row, "Magnetic field", ["Uniform B", "Flux tube"], s.field, (v) => { s.field = v; draw(); });
  const [L, R] = cols(p, [1, 1]);
  const opt = { w: 400, h: 424, x: [-2.25, 2.25] as [number, number], y: [-2.25, 2.25] as [number, number], xTicks: false as const, yTicks: false as const, grid: false, zero: false, margin: { l: 10, r: 10, t: 34, b: 10 } };
  const ap = new Plot(L, { ...opt, title: "Vector potential A (violet; grey = before)" });
  const bp = new Plot(R, { ...opt, title: "Magnetic field B = ∇ × A" });
  const st = el("div", "", p);
  note(p, "The potential A carries more information than nature cares about: adding ∇α for <i>any</i> function α leaves B = ∇ × A untouched, because the curl of a gradient vanishes. In quantum mechanics the wavefunction's phase shifts by qα at the same time, so every probability is unchanged. Demanding this freedom <b>at every point</b> is what forces the photon to exist and to couple to charge, and it is why the photon has no mass.");
  const xs = linspace(-2, 2, 17), xf = linspace(-2, 2, 81), h = xs[1] - xs[0], hf = xf[1] - xf[0];
  const ALPHA = [[251, 243, 230], [255, 255, 255], [233, 240, 247]];
  const alphaColor = (u: number): [number, number, number] => { const f = Math.max(0, Math.min(1, u)) * 2, i = Math.min(1, Math.floor(f)), t = f - i; return ALPHA[i].map((c, k) => c + (ALPHA[i + 1][k] - c) * t) as [number, number, number]; };
  function quiver(U: Grid, V: Grid, col: string, scale = 0.18) {
    const mag = Math.max(...U.flatMap((r, i) => r.map((u, j) => Math.hypot(u, V[i][j])))) || 1, X: number[] = [], Y: number[] = [];
    xs.forEach((y0, i) => xs.forEach((x0, j) => {
      const u = (U[i][j] / mag) * scale * 2, v = (V[i][j] / mag) * scale * 2, Lr = Math.hypot(u, v);
      if (Lr < 1e-4) return;
      const hx = u / Lr, hy = v / Lr, x1 = x0 + u, y1 = y0 + v;
      X.push(x0, x1, NaN, x1, x1 - 0.06 * hx + 0.04 * hy, NaN, x1, x1 - 0.06 * hx - 0.04 * hy, NaN);
      Y.push(y0, y1, NaN, y1, y1 - 0.06 * hy - 0.04 * hx, NaN, y1, y1 - 0.06 * hy + 0.04 * hx, NaN);
    }));
    ap.line(X, Y, { color: col, width: 1.6 });
  }
  function draw() {
    const al = map2(xs, (x, y) => s.amp * gaugeFn(s.kind, x, y)), gx = grad(al, h, 1), gy = grad(al, h, 0);
    const Ax = map2(xs, (x, y) => potential(s.field, x, y)[0]), Ay = map2(xs, (x, y) => potential(s.field, x, y)[1]);
    const lo = Math.min(...al.flat()), hi = Math.max(...al.flat());
    ap.clear();
    ap.heat(xs, xs, al.map((r) => r.map((v) => (hi > lo ? (v - lo) / (hi - lo) : 0.5))), alphaColor, 1);
    quiver(Ax, Ay, "rgba(138,143,152,0.55)");
    quiver(Ax.map((r, i) => r.map((v, j) => v + gx[i][j])), Ay.map((r, i) => r.map((v, j) => v + gy[i][j])), C.violet);
    // B = ∂x Ay − ∂y Ax on a finer grid, from the gauge-transformed A, and from the original A for comparison
    const alF = map2(xf, (x, y) => s.amp * gaugeFn(s.kind, x, y)), gxF = grad(alF, hf, 1), gyF = grad(alF, hf, 0);
    const AxF = map2(xf, (x, y) => potential(s.field, x, y)[0]), AyF = map2(xf, (x, y) => potential(s.field, x, y)[1]);
    const AxN = AxF.map((r, i) => r.map((v, j) => v + gxF[i][j])), AyN = AyF.map((r, i) => r.map((v, j) => v + gyF[i][j]));
    const curl = (ax: Grid, ay: Grid) => { const a = grad(ay, hf, 1), b = grad(ax, hf, 0); return a.map((r, i) => r.map((v, j) => v - b[i][j])); };
    const B = curl(AxN, AyN), Bref = curl(AxF, AyF);
    const crop = (Z: Grid, c: number) => Z.slice(c, -c).map((r) => r.slice(c, -c)), Bc = crop(B, 3), xc = xf.slice(3, -3);
    bp.clear();
    bp.heat(xc, xc, Bc.map((r) => r.map((v) => Math.max(v, 0))), inkColor, Math.max(...Bc.flat()) * 1.05 + 1e-9);
    const diff = Math.max(...crop(B, 5).flatMap((r, i) => r.map((v, j) => Math.abs(v - crop(Bref, 5)[i][j]))));
    stats(st, [["Largest change in A", Math.max(...gx.flatMap((r, i) => r.map((v, j) => Math.hypot(v, gy[i][j])))).toFixed(2), "|∇α|"], ["Largest change in B", diff.toExponential(1), "zero up to rounding: ∇ × ∇α = 0"], ["Wavefunction", "ψ → e^(iqα)ψ", "phase changes, |ψ|² does not"]]);
  }
  draw();
}
