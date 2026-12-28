// The Haldane model: Berry curvature, Chern number and one-way edge states without a magnetic field.
import { C, Plot, cols, controls, el, linspace, note, select, slider, stats, tabs, verdict } from "../kit";
import { signedColor, symEig } from "../qm";
import { mix } from "../solid";

const R3 = Math.sqrt(3), D: [number, number][] = [[0, 1 / R3], [-0.5, -1 / (2 * R3)], [0.5, -1 / (2 * R3)]], B: [number, number][] = [[1, 0], [-0.5, R3 / 2], [-0.5, -R3 / 2]];
/** d-vector of the two-band model at k (lattice constant 1, t₁ = 1). */
export function dvec(kx: number, ky: number, M: number, t2: number, phi: number): [number, number, number] { let x = 0, y = 0, z = M; for (const [a, b] of D) { x += Math.cos(kx * a + ky * b); y -= Math.sin(kx * a + ky * b); } for (const [a, b] of B) z += 2 * t2 * Math.sin(phi) * Math.sin(kx * a + ky * b); return [x, y, z]; }
const G1: [number, number] = [2 * Math.PI, (2 * Math.PI) / R3], G2: [number, number] = [0, (4 * Math.PI) / R3];
/** Lower-band Berry flux through each plaquette of an n × n grid over the zone (Fukui–Hatsugai), and the Chern number. */
export function berry(M: number, t2: number, phi: number, n = 36) {
  const u: [number, number, number, number][] = []; // (re, im) of both components, gauge fixed only locally
  for (let i = 0; i <= n; i++) for (let j = 0; j <= n; j++) { const a = (i % n) / n, b = (j % n) / n, k: [number, number] = [a * G1[0] + b * G2[0], a * G1[1] + b * G2[1]], [x, y, z] = per(k, M, t2, phi), d = Math.hypot(x, y, z), v: [number, number, number, number] = z > 0 ? [-x, y, d + z, 0] : [z - d, 0, x, y], q = Math.hypot(...v); u.push(v.map((w) => w / q) as [number, number, number, number]); }
  const lk = (p: number[], q: number[]): [number, number] => [p[0] * q[0] + p[1] * q[1] + p[2] * q[2] + p[3] * q[3], p[0] * q[1] - p[1] * q[0] + p[2] * q[3] - p[3] * q[2]], at = (i: number, j: number) => u[i * (n + 1) + j]; let C1 = 0; const F: number[][] = [];
  for (let i = 0; i < n; i++) { F.push([]); for (let j = 0; j < n; j++) { const l = [lk(at(i, j), at(i + 1, j)), lk(at(i + 1, j), at(i + 1, j + 1)), lk(at(i + 1, j + 1), at(i, j + 1)), lk(at(i, j + 1), at(i, j))]; let re = 1, im = 0; for (const [a, b] of l) [re, im] = [re * a - im * b, re * b + im * a]; const f = Math.atan2(im, re); F[i].push(f); C1 += f; } }
  return { F, chern: C1 / (2 * Math.PI) };
}
/** Same model in the gauge that is periodic in the reciprocal lattice (phases measured from cell to cell). */
function per([kx, ky]: [number, number], M: number, t2: number, phi: number): [number, number, number] { const [x, y, z] = dvec(kx, ky, M, t2, phi), a = kx * D[0][0] + ky * D[0][1], c = Math.cos(a), s = Math.sin(a); return [x * c - y * s, x * s + y * c, z]; }
/** Berry curvature of the lower band at k: −½ d·(∂ₓd × ∂ᵧd)/|d|³, with exact derivatives; its integral is 2π × the Chern number. */
export function curvature(kx: number, ky: number, M: number, t2: number, phi: number) {
  let x = 0, y = 0, z = M, xa = 0, xb = 0, ya = 0, yb = 0, za = 0, zb = 0; const w = 2 * t2 * Math.sin(phi);
  for (const [a, b] of D) { const p = kx * a + ky * b, c = Math.cos(p), s = Math.sin(p); x += c; y -= s; xa -= a * s; xb -= b * s; ya -= a * c; yb -= b * c; }
  for (const [a, b] of B) { const p = kx * a + ky * b, c = w * Math.cos(p); z += w * Math.sin(p); za += a * c; zb += b * c; }
  return (-0.5 * (x * (ya * zb - za * yb) + y * (za * xb - xa * zb) + z * (xa * yb - ya * xb))) / Math.max(1e-9, Math.hypot(x, y, z) ** 3);
}
/** Zigzag ribbon W cells wide: energies at k with the mean position (0 bottom, 1 top) of each state. */
export function ribbon(k: number, W: number, M: number, t2: number, phi: number) {
  const n = 2 * W, H = Array.from({ length: n }, () => new Array(n).fill(0)), set = (i: number, j: number, v: number) => { H[i][j] += v; if (i !== j) H[j][i] += v; };
  for (let j = 0; j < W; j++) { const a = 2 * j, b = a + 1; set(a, a, M + 2 * t2 * Math.cos(k - phi)); set(b, b, -M + 2 * t2 * Math.cos(k + phi)); set(a, b, 2 * Math.cos(k / 2)); if (j + 1 < W) { set(b, a + 2, 1); set(a, a + 2, 2 * t2 * Math.cos(k / 2 + phi)); set(b, b + 2, 2 * t2 * Math.cos(k / 2 - phi)); } }
  const { E, V } = symEig(H); return { E, pos: E.map((_, m) => { let s = 0; for (let i = 0; i < n; i++) s += V[i][m] ** 2 * ((i / 2) | 0); return s / (W - 1); }) };
}

export function mount(root: HTMLElement) {
  const [p1, p2] = tabs(root, ["Berry curvature and phase diagram", "Edges of a ribbon"], (i) => { if (i === 1) drawR(); });
  const s = { M: 0.2, phi: 0.5, t2: 0.1 }, row = controls(p1);
  slider(row, "Energy difference of the two sites M/t₁", -1, 1, 0.01, s.M, (v) => { s.M = v; draw(); }, (v) => v.toFixed(2)); slider(row, "Phase of the diagonal hops φ/π", -1, 1, 0.01, s.phi, (v) => { s.phi = v; draw(); }, (v) => v.toFixed(2)); slider(row, "Diagonal hopping t₂/t₁", 0.02, 0.2, 0.01, s.t2, (v) => { s.t2 = v; draw(); }, (v) => v.toFixed(2));
  const [L, R] = cols(p1, [1, 1]), bp = new Plot(L, { w: 420, h: 400, x: [-1.2, 1.2], y: [-1.2, 1.2], title: "Berry curvature of the lower band", xLabel: "k_x (2π/a)", margin: { l: 34, r: 26, t: 34, b: 46 } }), dp = new Plot(R, { w: 420, h: 400, x: [-1, 1], y: [-6, 6], title: "Phase diagram", xLabel: "φ/π", yLabel: "M/t₂" }), st = el("div", "", p1), vd = el("div", "", p1);
  note(p1, "Take graphene, make its two sites different (M), and let electrons hop diagonally with a phase φ, as if small magnetic loops threaded each cell but cancelled overall. Each corner of the zone gets a gap, and Berry curvature gathers there. If the two corners carry opposite curvature the total cancels. If they carry the same, the total is exactly ±1: a quantum Hall effect with no outside field. The number can change only when a gap closes. (Haldane, 1988.)");
  const n = 90, g = linspace(-1.2, 1.2, n);
  const plus = Math.round(berry(0, 0.1, Math.PI / 2, 24).chern);
  function draw() {
    const ph = s.phi * Math.PI, sg = berry(s.M, s.t2, ph), z = g.map((y) => g.map((x) => curvature(x * 2 * Math.PI, y * 2 * Math.PI, s.M, s.t2, ph))), tot = sg.chern, mx = Math.max(1e-9, ...z.flat().map(Math.abs));
    bp.clear(); bp.heat(g, g, z.map((r) => r.map((v) => 0.5 + (0.5 * Math.sign(v) * Math.sqrt(Math.abs(v) / mx)))), signedColor, 1); const hx = Array.from({ length: 7 }, (_, i) => (2 / 3) * Math.cos((i * Math.PI) / 3)), hy = Array.from({ length: 7 }, (_, i) => (2 / 3) * Math.sin((i * Math.PI) / 3)); bp.line(hx, hy, { color: C.text, width: 1.6, dash: "5 4" }); bp.text(2 / 3 + 0.07, 0, "K", { weight: 700, size: 13 }); bp.text(-2 / 3 - 0.08, 0, "K′", { weight: 700, size: 13 });
    const x = linspace(-1, 1, 201), y = x.map((v) => 3 * R3 * Math.sin(v * Math.PI)); dp.clear(); const half = (a: number, b: number, c: string) => { const u = linspace(a, b, 80); dp.poly([...u, ...u.slice().reverse()], [...u.map((v) => 3 * R3 * Math.sin(v * Math.PI)), ...u.slice().reverse().map((v) => -3 * R3 * Math.sin(v * Math.PI))], { fill: c }); };
    half(0, 1, "rgba(31,111,168,.2)"); half(-1, 0, "rgba(209,73,91,.2)"); dp.line(x, y, { color: C.text, width: 1.8 }); dp.line(x, y.map((v) => -v), { color: C.text, width: 1.8 }); dp.text(0.5, 0.6, `C = ${plus > 0 ? "+1" : "−1"}`, { color: C.cyan, weight: 700, size: 14 }); dp.text(-0.5, 0.6, `C = ${plus > 0 ? "−1" : "+1"}`, { color: C.pink, weight: 700, size: 14 }); dp.text(0, 5.3, "C = 0", { color: C.ink2, weight: 700, size: 14 }); dp.point(s.phi, Math.max(-5.9, Math.min(5.9, s.M / s.t2)), { color: C.violet, size: 8 });
    const c = Math.round(tot), closed = Math.abs(Math.abs(s.M) - 3 * R3 * s.t2 * Math.abs(Math.sin(ph))) < 0.006;
    stats(st, [["Chern number", closed ? "not defined" : c === 0 ? "0" : c > 0 ? "+1" : "−1", "added up over the whole zone"], ["Gap at K and K′", `${(2 * Math.abs(s.M - 3 * R3 * s.t2 * Math.sin(ph))).toFixed(2)} and ${(2 * Math.abs(s.M + 3 * R3 * s.t2 * Math.sin(ph))).toFixed(2)} t₁`, "one per corner"], ["Hall conductance", closed ? "not quantised" : c === 0 ? "0" : `${c > 0 ? "" : "−"}e²/h`, "with no magnetic field"]]);
    if (closed) verdict(vd, "info", "<b>On the boundary.</b> The gap is closed at one corner. The Chern number is about to change."); else if (c) verdict(vd, "win", "<b>Chern insulator.</b> The inside is insulating, but one-way channels must run around the edge. See the next tab."); else verdict(vd, "info", "<b>Ordinary insulator.</b> The curvature at the two corners cancels.");
  }
  const PRE: Record<string, [number, number, number]> = { "Chern insulator (M = 0.2, φ = π/2)": [0.2, 0.5, 0.1], "Reversed phase (M = 0.2, φ = −π/2)": [0.2, -0.5, 0.1], "Ordinary insulator (M = 0.8, φ = π/2)": [0.8, 0.5, 0.1], "The values from the first tab": [NaN, 0, 0] }; let pick = Object.keys(PRE)[0];
  select(controls(p2), "Ribbon made of", Object.keys(PRE), pick, (v) => { pick = v; drawR(); });
  const rp = new Plot(p2, { w: 760, h: 440, x: [0, 2], y: [-3.2, 3.2], title: "Energy levels of a ribbon 16 cells wide", xLabel: "wavevector along the ribbon ka/π", yLabel: "E/t₁" }), st2 = el("div", "", p2);
  note(p2, "Colour shows where each state lives: blue at the bottom edge, pink at the top edge, grey inside. In the Chern phase one blue line and one pink line cross the gap, running in opposite directions. An electron on one edge can only move one way; to turn back it would have to reach the far edge. In the ordinary insulator edge states may exist, but they do not connect the two bands, so nothing forces a current.");
  function drawR() {
    if (!p2.classList.contains("on")) return; const q = PRE[pick], [M, f, t2] = Number.isNaN(q[0]) ? [s.M, s.phi, s.t2] : q, W = 16, ks = linspace(0, 2, 121), data = ks.map((k) => ribbon(k * Math.PI, W, M, t2, f * Math.PI)); rp.clear();
    const cross = [0, 0]; for (let m = 0; m < 2 * W; m++) for (let i = 0; i + 1 < ks.length; i++) { const p = (data[i].pos[m] + data[i + 1].pos[m]) / 2, e = Math.abs(p - 0.5) * 2, w = Math.max(0, (e - 0.45) / 0.5); rp.line([ks[i], ks[i + 1]], [data[i].E[m], data[i + 1].E[m]], { color: w < 0.05 ? "#c9c5bb" : mix("#c9c5bb", p < 0.5 ? C.cyan : C.pink, w), width: w > 0.4 ? 3 : 1.1 }); }
    for (const m of [W - 1, W]) for (let i = 0; i < ks.length; i++) { const g0 = Math.abs(data[i].E[m]); if (g0 < 0.06) cross[data[i].pos[m] < 0.5 ? 0 : 1]++; }
    const c = Math.round(berry(M, t2, f * Math.PI, 30).chern);
    stats(st2, [["Chern number of the inside", c === 0 ? "0" : c > 0 ? "+1" : "−1", `M = ${M.toFixed(2)}, φ = ${f.toFixed(2)}π, t₂ = ${t2.toFixed(2)}`], ["Channels across the gap", c ? "one per edge" : "none", "equal to the Chern number"], ["States near E = 0", cross[0] + cross[1] ? "at the edges only" : "none", "counted from the ribbon"]]);
  }
  draw();
}
