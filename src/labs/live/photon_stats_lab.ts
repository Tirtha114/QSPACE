// Kinds of light: photon-number statistics, bunching, and the Wigner function of coherent, thermal, number and squeezed states.
import { C, Plot, View3D, controls, cols, el, linspace, note, rng, scr, select, slider, stats, tabs, verdict, type V3 } from "../kit";

type Kind = "laser" | "lamp" | "exactly n photons" | "squeezed vacuum" | "cat state";
const fact = (n: number) => { let f = 1; for (let i = 2; i <= n; i++) f *= i; return f; };
const L = (n: number, x: number) => { let a = 1, b = 1 - x; if (!n) return 1; for (let k = 1; k < n; k++) { const c = ((2 * k + 1 - x) * b - k * a) / (k + 1); a = b; b = c; } return b; };
function pn(k: Kind, m: number, N: number): number[] {
  const out: number[] = []; if (k === "squeezed vacuum") { const r = Math.asinh(Math.sqrt(m)), t = Math.tanh(r); let v = 1 / Math.cosh(r); for (let n = 0; n <= N; n++) { if (n % 2) out.push(0); else { out.push(v); const j = n / 2; v *= (t * t * (2 * j + 1)) / (2 * j + 2); } } return out; }
  const a2 = k === "cat state" ? solveCat(m) : m; for (let n = 0; n <= N; n++) out.push(k === "laser" ? Math.exp(n * Math.log(Math.max(m, 1e-12)) - m - Math.log(fact(Math.min(n, 170)))) : k === "lamp" ? m ** n / (1 + m) ** (n + 1) : k === "cat state" ? (n % 2 ? 0 : a2 ** n / fact(n) / Math.cosh(a2)) : n === Math.round(m) ? 1 : 0); return out;
}
/** |α|² of an even cat with the given mean photon number: α² tanh α² = m. */
const solveCat = (m: number) => { let a = m + 0.5; for (let i = 0; i < 60; i++) a = 0.5 * a + (0.5 * m) / Math.max(0.05, Math.tanh(a)); return a; };
/** Wigner function, normalised so that the vacuum has 1/π at its centre (x = (a + a†)/√2). */
function wig(k: Kind, m: number, x: number, p: number): number {
  const r2 = x * x + p * p; if (k === "laser") { const x0 = Math.sqrt(2 * m); return Math.exp(-((x - x0) ** 2) - p * p) / Math.PI; } if (k === "lamp") return Math.exp(-r2 / (2 * m + 1)) / (Math.PI * (2 * m + 1));
  if (k === "squeezed vacuum") { const r = Math.asinh(Math.sqrt(m)); return Math.exp(-x * x * Math.exp(2 * r) - p * p * Math.exp(-2 * r)) / Math.PI; }
  if (k === "cat state") { const a = solveCat(m), x0 = Math.sqrt(2 * a); return (Math.exp(-((x - x0) ** 2) - p * p) + Math.exp(-((x + x0) ** 2) - p * p) + 2 * Math.exp(-r2) * Math.cos(2 * x0 * p)) / (2 * Math.PI * (1 + Math.exp(-2 * a))); }
  const n = Math.round(m); return ((n % 2 ? -1 : 1) * Math.exp(-r2) * L(n, 2 * r2)) / Math.PI;
}
export function mount(root: HTMLElement) {
  const s = { k: "laser" as Kind, m: 3 }, r = rng(8); const [a] = tabs(root, [""]);
  const row = controls(a); select(row, "Light from", ["laser", "lamp", "exactly n photons", "squeezed vacuum", "cat state"], s.k, (v) => { s.k = v as Kind; draw(); }); slider(row, "Average number of photons", 0, 8, 0.1, s.m, (v) => { s.m = v; draw(); }, (v) => v.toFixed(1));
  const st = el("div", "", a), [A, B] = cols(a, [1, 1.05]), vd = el("div", "", a), v3 = new View3D(A, 440, { sphere: false }); v3.az = -0.6; v3.el = 0.62;
  const pl = new Plot(B, { w: 440, h: 300, x: [-0.6, 16.6], y: [0, 1], title: "How many photons will you count?", xLabel: "photons in one pulse", yLabel: "probability" }), tp = new Plot(B, { w: 440, h: 120, x: [0, 100], y: [0, 1], title: "Clicks of a detector, in time", xLabel: "", yTicks: false, xTicks: false, grid: false });
  note(a, "The landscape on the left is the Wigner function: the two axes are the field at one moment and a quarter of a swing later. Where it dips below the plane (red), no ordinary probability can describe the light: a sure sign that it is quantum. g²(0) compares the rate of double clicks with pure chance.");
  function draw() {
    const m = s.k === "exactly n photons" ? Math.round(s.m) : s.m, N = 60, P = pn(s.k, m, N), mean = P.reduce((q, v, n) => q + n * v, 0), g2 = mean > 1e-6 ? P.reduce((q, v, n) => q + n * (n - 1) * v, 0) / mean ** 2 : NaN, vr = P.reduce((q, v, n) => q + (n - mean) ** 2 * v, 0), R = 4.6, G = 56, z = 5.6; let lo = 0;
    const g = linspace(-R, R, G), pts: V3[][] = [], col: string[][] = []; for (let i = 0; i < G; i++) { pts.push([]); col.push([]); for (let j = 0; j < G; j++) { const w = wig(s.k, m, g[i], g[j]); lo = Math.min(lo, w); pts[i].push([(g[i] / R) * 1.25, (g[j] / R) * 1.25, w * z * 0.62 - 0.25]); const t = Math.max(-1, Math.min(1, w * Math.PI)); col[i].push(t >= 0 ? `rgb(${Math.round(28 + 40 * t)},${Math.round(58 + 130 * t)},${Math.round(84 + 150 * t)})` : `rgb(${Math.round(60 + 190 * -t)},${Math.round(48 + 30 * -t)},${Math.round(70 + 20 * -t)})`); } }
    v3.clear(); v3.surface(pts, col); v3.arrow([-1.4, -1.4, -0.25], [1.5, -1.4, -0.25], C.muted, 1.5, "X"); v3.arrow([-1.4, -1.4, -0.25], [-1.4, 1.5, -0.25], C.muted, 1.5, "P"); v3.draw();
    pl.setRange([-0.6, 16.6], [0, Math.min(1.08, 1.15 * Math.max(...P.slice(0, 17)))]); pl.clear(); pl.bars(P.slice(0, 17).map((_, i) => i), P.slice(0, 17), { color: C.cyan });
    tp.clear(); const mean2 = Math.max(0.2, m); for (let i = 0; i < 100; i++) { let u = r(), n = 0; const q = pn(s.k, mean2 * 0.35, 12); while (u > q[n] && n < 12) u -= q[n++]; for (let j = 0; j < n; j++) tp.line([i + j * 0.16, i + j * 0.16], [0.12, 0.9], { color: n > 1 ? C.amber : C.cyan, width: 1.4 }); }
    stats(st, [["Average", mean.toFixed(2), "photons"], ["Spread", Math.sqrt(vr).toFixed(2), `shot noise would be ${Math.sqrt(mean).toFixed(2)}`], ["g²(0)", isFinite(g2) ? g2.toFixed(2) : "–", g2 < 0.99 ? "photons keep apart" : g2 > 1.01 ? "photons come in bunches" : "pure chance"], ["Lowest value of W", lo < -0.002 ? lo.toFixed(3) : "0", lo < -0.002 ? "negative: quantum" : "never negative"]]);
    verdict(vd, lo < -0.002 || g2 < 0.99 ? "win" : "info", lo < -0.002 ? "The Wigner function is negative in places. No classical light can do this." : g2 < 0.99 ? "Fewer double clicks than chance: impossible for classical waves." : s.k === "squeezed vacuum" ? "Squeezed light: narrower than the vacuum in one direction, wider in the other. Its photons come in pairs, which is why only even numbers appear." : s.k === "lamp" ? "Thermal light: the most likely number is always zero, and bright moments bring many photons at once." : "The light of an ideal laser: the photons arrive like raindrops, at random.");
  }
  void scr; draw();
}
