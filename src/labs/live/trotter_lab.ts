// Quantum simulation with Trotter steps: a 6-spin transverse-field Ising ring, evolved exactly and with product formulas.
import { C, Plot, bench, controls, el, linspace, note, select, slider, stats, tabs } from "../kit";
import { symEig } from "../qm";

const N = 6, DIM = 1 << N;
const bitZ = (idx: number, i: number) => 1 - 2 * ((idx >> (N - 1 - i)) & 1);
const ZAVG = Array.from({ length: DIM }, (_, s) => { let z = 0; for (let i = 0; i < N; i++) z += bitZ(s, i); return z / N; });
const HZZ = (J: number) => Array.from({ length: DIM }, (_, s) => { let e = 0; for (let i = 0; i < N; i++) e += bitZ(s, i) * bitZ(s, (i + 1) % N); return -J * e; });
type CV = [Float64Array, Float64Array];
/** exp(+i h dt X) on every qubit (the transverse-field step). */
function applyX(v: CV, h: number, dt: number) {
  const c = Math.cos(h * dt), sn = Math.sin(h * dt), [re, im] = v;
  for (let q = 0; q < N; q++) { const m = 1 << q; for (let s = 0; s < DIM; s++) if (!(s & m)) { const t = s | m, ar = re[s], ai = im[s], br = re[t], bi = im[t]; re[s] = c * ar - sn * bi; im[s] = c * ai + sn * br; re[t] = c * br - sn * ai; im[t] = c * bi + sn * ar; } }
}
function applyZZ(v: CV, hzz: number[], dt: number) { const [re, im] = v; for (let s = 0; s < DIM; s++) { const a = -hzz[s] * dt, c = Math.cos(a), sn = Math.sin(a), r = re[s]; re[s] = c * r - sn * im[s]; im[s] = sn * r + c * im[s]; } }
const zexp = (v: CV) => { let z = 0; for (let s = 0; s < DIM; s++) z += ZAVG[s] * (v[0][s] ** 2 + v[1][s] ** 2); return z; };
const overlap2 = (a: CV, b: CV) => { let r = 0, i = 0; for (let s = 0; s < DIM; s++) { r += a[0][s] * b[0][s] + a[1][s] * b[1][s]; i += a[0][s] * b[1][s] - a[1][s] * b[0][s]; } return r * r + i * i; };
function trotterRun(hzz: number[], h: number, dt: number, r: number, order: number, rec?: number[]) {
  const v: CV = [new Float64Array(DIM), new Float64Array(DIM)];
  v[0][0] = 1;
  rec?.push(zexp(v));
  for (let k = 0; k < r; k++) { if (order === 1) { applyZZ(v, hzz, dt); applyX(v, h, dt); } else { applyX(v, h, dt / 2); applyZZ(v, hzz, dt); applyX(v, h, dt / 2); } rec?.push(zexp(v)); }
  return v;
}
const eigCache = new Map<number, { w: number[]; V: number[][] }>();
function spectrum(h: number) {
  if (eigCache.has(h)) return eigCache.get(h)!;
  const hzz = HZZ(1), H = Array.from({ length: DIM }, (_, s) => Array.from({ length: DIM }, (_, t) => (s === t ? hzz[s] : (s ^ t) && !((s ^ t) & ((s ^ t) - 1)) ? -h : 0)));
  const { E, V } = symEig(H), out = { w: E, V };
  eigCache.set(h, out);
  return out;
}
const RS = [...new Set(Array.from({ length: 18 }, (_, i) => Math.round(10 ** ((2.3 * i) / 17))))];

export function mount(root: HTMLElement) {
  const s = { h: 1, tmax: 3, r: 8, order: 1 };
  const rig = bench(root, () => import("../scenes/cryostat"), { q: [0, 0, 0, 0, 0, 0], big: "", small: "", ok: true }, { title: "Six qubits imitating a magnet", line: "Each qubit stands for one spin. The colours show the state at the end of the run." });
  const row = controls(root);
  slider(row, "Transverse field h / J", 0, 2, 0.05, s.h, (v) => { s.h = v; draw(); }, (v) => v.toFixed(2), true);
  slider(row, "Total time (1/J)", 0.5, 6, 0.25, s.tmax, (v) => { s.tmax = v; draw(); }, (v) => v.toFixed(2), true);
  slider(row, "Trotter steps r", 1, 60, 1, s.r, (v) => { s.r = v; draw(); });
  select(row, "Formula", ["first order", "second order (symmetric)"], "first order", (v) => { s.order = v.startsWith("first") ? 1 : 2; draw(); });
  const [t1, t2] = tabs(root, ["Magnetisation in time", "Error scaling"]);
  const mp = new Plot(t1, { w: 760, h: 420, x: [0, 3], y: [-1.05, 1.05], title: "Average ⟨Z⟩ after a quench from all spins up", xLabel: "time (1/J)", yLabel: "⟨Z⟩" });
  const ep = new Plot(t2, { w: 760, h: 420, x: [1, 200], y: [1e-12, 1], xLog: true, yLog: true, title: "Infidelity of the final state versus number of steps", xLabel: "Trotter steps r", yLabel: "1 − fidelity" });
  const st = el("div", "", root);
  note(root, "The Ising couplings and the transverse field do not commute, so evolving under them in alternation is only approximately the true evolution. The error per step shrinks with the step size: infidelity falls as r⁻² for the first-order formula and r⁻⁴ for the symmetric one, until rounding error. At h = J the chain sits at its quantum critical point.");
  function draw() {
    const { w, V } = spectrum(s.h), hzz = HZZ(1), c0 = V[0];                // ψ₀ = |000000⟩, so c₀ = first row of V
    const exactAt = (t: number): CV => { const re = new Float64Array(DIM), im = new Float64Array(DIM); for (let k = 0; k < DIM; k++) { const a = c0[k], cr = a * Math.cos(w[k] * t), ci = -a * Math.sin(w[k] * t); for (let q = 0; q < DIM; q++) { re[q] += V[q][k] * cr; im[q] += V[q][k] * ci; } } return [re, im]; };
    const ts = linspace(0, s.tmax, 160), exact = ts.map((t) => zexp(exactAt(t))), fin = exactAt(s.tmax);
    const rec: number[] = [], psi = trotterRun(hzz, s.h, s.tmax / s.r, s.r, s.order, rec), fid = overlap2(fin, psi);
    const zf = rec[rec.length - 1]; rig.set({ q: Array(6).fill((1 - zf) / 2), big: `⟨Z⟩ = ${zf.toFixed(3).replace("-", "−")}`, small: `exact: ${exact[exact.length - 1].toFixed(3).replace("-", "−")}`, ok: fid > 0.99 });
    const curves = [1, 2].map((o) => RS.map((r) => Math.max(1 - overlap2(fin, trotterRun(hzz, s.h, s.tmax / r, r, o)), 1e-16)));
    mp.setRange([0, s.tmax], [-1.05, 1.05]); mp.clear();
    mp.line(ts, exact, { color: C.cyan, width: 3 });
    const tz = rec.map((_, k) => (k * s.tmax) / s.r);
    mp.line(tz, rec, { color: C.pink, width: 2, dash: "6 4" });
    tz.forEach((t, k) => mp.point(t, rec[k], { size: 3, color: C.pink, stroke: "none" }));
    mp.legend([{ label: "exact", color: C.cyan }, { label: `Trotter, r = ${s.r}`, color: C.pink, dash: "6 4" }]);
    const all = curves.flat();
    ep.setRange([1, 200], [Math.max(Math.min(...all) / 3, 1e-17), Math.min(Math.max(...all) * 3, 3)]); ep.clear();
    ep.vline(s.r, { color: C.muted, dash: "2 3" });
    curves.forEach((c, i) => { const col = i ? C.cyan : C.pink; ep.line(RS, c, { color: col, width: 2.5 }); RS.forEach((r, k) => ep.point(r, c[k], { size: 3, color: col, stroke: "none" })); });
    ep.legend([{ label: "first order", color: C.pink }, { label: "second order", color: C.cyan }], "tr");
    // fitted slopes of log(infidelity) vs log r, using r > 4
    const slope = (c: number[]) => { const idx = RS.map((r, k) => k).filter((k) => RS[k] > 4); if (idx.length <= 2) return NaN; const X = idx.map((k) => Math.log(RS[k])), Y = idx.map((k) => Math.log(c[k])), mx = X.reduce((a, b) => a + b, 0) / X.length, my = Y.reduce((a, b) => a + b, 0) / Y.length; return X.reduce((a, x, i) => a + (x - mx) * (Y[i] - my), 0) / X.reduce((a, x) => a + (x - mx) ** 2, 0); };
    stats(st, [["Final-state fidelity", fid.toFixed(5), `${s.order === 1 ? "first order" : "second order (symmetric)"}, r = ${s.r}`], ["Slope, first order", slope(curves[0]).toFixed(2), "expected −2 (error ∝ t²/r)"], ["Slope, second order", slope(curves[1]).toFixed(2), "expected −4 (error ∝ t³/r²)"], ["Gates per step", "6 ZZ + 6 X", "CNOT–Rz–CNOT and Rx rotations"]]);
  }
  draw();
}
