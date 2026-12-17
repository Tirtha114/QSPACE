// Shared helpers for the Quantum Field Theory labs (natural units ħ = c = 1).
import { C, type Plot, type Style } from "./kit";

/** Bessel J₀(x) (Abramowitz & Stegun 9.4.1 / 9.4.3, error < 1e-7). */
export function besselJ0(x: number) {
  const ax = Math.abs(x);
  if (ax <= 3) {
    const y = (ax / 3) ** 2;
    return 1 + y * (-2.2499997 + y * (1.2656208 + y * (-0.3163866 + y * (0.0444479 + y * (-0.0039444 + y * 0.00021)))));
  }
  const y = 3 / ax;
  const f0 = 0.79788456 + y * (-0.00000077 + y * (-0.0055274 + y * (-0.00009512 + y * (0.00137237 + y * (-0.00072805 + y * 0.00014476)))));
  const t0 = ax - 0.78539816 + y * (-0.04166397 + y * (-0.00003954 + y * (0.00262573 + y * (-0.00054125 + y * (-0.00029333 + y * 0.00013558)))));
  return (f0 * Math.cos(t0)) / Math.sqrt(ax);
}
/** Modified Bessel I₀(x) for |x| ≤ 3.75 (A&S 9.8.1). */
function besselI0small(x: number) {
  const t = (x / 3.75) ** 2;
  return 1 + t * (3.5156229 + t * (3.0899424 + t * (1.2067492 + t * (0.2659732 + t * (0.0360768 + t * 0.0045813)))));
}
/** Modified Bessel K₀(x), x > 0 (A&S 9.8.5 / 9.8.6, error < 2e-7). */
export function besselK0(x: number) {
  if (x <= 2) {
    const y = (x / 2) ** 2;
    return -Math.log(x / 2) * besselI0small(x) - 0.57721566 + y * (0.4227842 + y * (0.23069756 + y * (0.0348859 + y * (0.00262698 + y * (0.0001075 + y * 0.0000074)))));
  }
  const y = 2 / x;
  return (Math.exp(-x) / Math.sqrt(x)) * (1.25331414 + y * (-0.07832358 + y * (0.02189568 + y * (-0.01062446 + y * (0.00587872 + y * (-0.0025154 + y * 0.00053208))))));
}

/** Python-style "%.{p}g" formatting (1.3e+03, 0.00012, 42.1). */
export function gfmt(v: number, p = 3) {
  if (v === 0 || !isFinite(v)) return String(v);
  const e = Math.floor(Math.log10(Math.abs(Number(v.toPrecision(p)))));
  if (e < -4 || e >= p) {
    const [m, ex] = v.toExponential(p - 1).split("e"), n = Number(ex);
    return `${m.includes(".") ? m.replace(/\.?0+$/, "") : m}e${n < 0 ? "-" : "+"}${String(Math.abs(n)).padStart(2, "0")}`;
  }
  return String(Number(v.toPrecision(p)));
}

/** Polar grid on a square plot of half-width rmax: rings, spokes every 45° and angle labels (0° points right). */
export function polarGrid(p: Plot, rmax: number, rings = 4) {
  const r0 = rmax / 1.12;
  for (let k = 1; k <= rings; k++) p.circle(0, 0, (r0 * k) / rings, { color: "#e3dfd4", width: 1, dash: "" });
  for (let a = 0; a < 8; a++) {
    const t = (a * Math.PI) / 4;
    p.line([0, r0 * Math.cos(t)], [0, r0 * Math.sin(t)], { color: "#e3dfd4", width: 1 });
    p.text(rmax * Math.cos(t) * 0.99, rmax * Math.sin(t) * 0.99, `${a * 45}°`, { size: 9.5, color: C.muted });
  }
}
/** A curve r(θ) for θ in [0, π], drawn with its mirror image below the axis (scattering about a beam along 0°). */
export function mirrored(p: Plot, th: number[], r: number[], s: Style) {
  const xs = [...th.map((t, i) => r[i] * Math.cos(t)), ...th.map((t, i) => r[i] * Math.cos(t)).reverse()];
  const ys = [...th.map((t, i) => r[i] * Math.sin(t)), ...th.map((t, i) => -r[i] * Math.sin(t)).reverse()];
  if (s.fill) p.poly(xs, ys, { fill: s.fill });
  p.line([...xs, xs[0]], [...ys, ys[0]], { ...s, fill: undefined });
}

/** SVG path for a wavy (photon) line from (x0, y0) to (x1, y1) with `n` waves of amplitude `amp`. */
export function wavy(x0: number, y0: number, x1: number, y1: number, col: string, amp = 4, n = 5, width = 2) {
  const L = Math.hypot(x1 - x0, y1 - y0) || 1, nx = -(y1 - y0) / L, ny = (x1 - x0) / L;
  let d = "";
  for (let i = 0; i <= 120; i++) { const u = i / 120, w = amp * Math.sin(2 * Math.PI * n * u); d += `${i ? "L" : "M"}${(x0 + (x1 - x0) * u + w * nx).toFixed(1)},${(y0 + (y1 - y0) * u + w * ny).toFixed(1)}`; }
  return `<path d="${d}" fill="none" stroke="${col}" stroke-width="${width}"/>`;
}
/** SVG straight line with an arrowhead at its end. */
export function arrowLine(x0: number, y0: number, x1: number, y1: number, col: string, width = 2) {
  const L = Math.hypot(x1 - x0, y1 - y0) || 1, ux = (x1 - x0) / L, uy = (y1 - y0) / L, h = 9;
  return `<line x1="${x0}" y1="${y0}" x2="${x1 - ux * 4}" y2="${y1 - uy * 4}" stroke="${col}" stroke-width="${width}"/><path d="M${x1} ${y1} L${x1 - ux * h - uy * h * 0.5} ${y1 - uy * h + ux * h * 0.5} L${x1 - ux * h + uy * h * 0.5} ${y1 - uy * h - ux * h * 0.5}Z" fill="${col}"/>`;
}
