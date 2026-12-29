// Mean-field magnet: solve Weiss's self-consistency for any spin and compare with the exact 2D Ising curve.
import { C, Plot, bench, controls, el, linspace, note, select, slider, stats, tabs } from "../kit";

/** Brillouin function B_J(x); J = ∞ gives the classical Langevin function. */
function brillouin(J: number, x: number) {
  if (!isFinite(J)) { const xs = Math.abs(x) < 1e-6 ? 1e-6 : x; return 1 / Math.tanh(xs) - 1 / xs; }
  const a = (2 * J + 1) / (2 * J), b = 1 / (2 * J), xs = Math.abs(x) < 1e-8 ? 1e-8 : x;
  return a / Math.tanh(a * xs) - b / Math.tanh(b * xs);
}
/** Solve m = B_J(3J/(J+1) (m + h)/t) by iteration from m = 1. */
export function meanFieldM(J: number, t: number, h = 0, iters = 1500) {
  const k = isFinite(J) ? (3 * J) / (J + 1) : 3;
  let m = 1;
  for (let i = 0; i < iters; i++) m = brillouin(J, (k * (m + h)) / t);
  return m;
}
const JS: Record<string, number> = { "1/2": 0.5, "1": 1, "3/2": 1.5, "2": 2, "7/2": 3.5, "∞ (classical)": Infinity };

export function mount(root: HTMLElement) {
  const s = { jn: "1/2", h: 0, t: 0.6 };
  const rig = bench(root, () => import("../scenes/spins"), { kind: "cube" as const, n: 5, afm: false, m: 1 }, { title: "A ferromagnet, atom by atom", line: "Each spin feels the average of the others. Pass T_C and the agreement breaks down." });
  const row = controls(root);
  select(row, "Spin J", Object.keys(JS), s.jn, (v) => { s.jn = v; draw(); });
  slider(row, "Applied field h (units of the saturated molecular field)", 0, 0.2, 0.005, s.h, (v) => { s.h = v; draw(); }, (v) => v.toFixed(3));
  slider(row, "Temperature T / T_C of the crystal shown", 0.02, 1.6, 0.01, s.t, (v) => { s.t = v; draw(); }, (v) => v.toFixed(2));
  const [t1, t2, t3] = tabs(root, ["Magnetisation", "Susceptibility", "Brillouin functions"], () => draw());
  const mp = new Plot(t1, { w: 760, h: 420, x: [0, 1.6], y: [0, 1.05], title: "Spontaneous magnetisation m = M/M_s", xLabel: "T / T_C (mean field)", yLabel: "m" });
  const cp = new Plot(t2, { w: 760, h: 400, x: [1, 3], y: [0, 2], title: "Inverse susceptibility above T_C", xLabel: "T / T_C", yLabel: "1/χ (reduced units)" });
  const bp = new Plot(t3, { w: 760, h: 400, x: [0, 8], y: [0, 1.05], title: "Brillouin functions B_J(x)", xLabel: "x = gμ_B J B / k_BT", yLabel: "B_J(x)" });
  const st = el("div", "", root);
  note(root, "Weiss's molecular field makes each spin feel the average magnetisation of its neighbours, so magnetisation feeds back on itself and appears spontaneously below T_C. The theory reproduces the overall shape but rises too steeply at T_C and overestimates T_C itself: compare the exact 2D Ising solution, where fluctuations matter most. A small field rounds the transition away.");
  const tcRatio = 2 / Math.log(1 + Math.SQRT2) / 4; // exact 2D Ising T_c over the mean-field T_c (square lattice)
  function draw() {
    const J = JS[s.jn], m0 = Math.max(0, meanFieldM(J, s.t, s.h)); rig.set({ m: m0 });
    if (t1.classList.contains("on")) {
      const t = linspace(0.01, 1.6, 400);
      mp.clear();
      if (J !== 0.5) mp.line(t, t.map((v) => meanFieldM(0.5, v, s.h)), { color: C.muted, width: 1.5, dash: "2 3" });
      mp.line(t, t.map((v) => meanFieldM(J, v, s.h)), { color: C.cyan, width: 3 });
      const ti = linspace(0.01, tcRatio * 0.9999, 300);
      mp.line(ti, ti.map((v) => (1 - Math.sinh(2 / (4 * v)) ** -4) ** 0.125), { color: C.pink, width: 2, dash: "6 4" });
      mp.legend([{ label: `mean field, J = ${s.jn}`, color: C.cyan }, ...(J !== 0.5 ? [{ label: "mean field, J = 1/2", color: C.muted, dash: "2 3" }] : []), { label: "exact 2D Ising (Onsager)", color: C.pink, dash: "6 4" }]);
      mp.point(s.t, m0, { size: 6.5, color: C.amber });
      const mm = [0.5, 0.9, 0.99].map((v) => meanFieldM(J, v));
      stats(st, [["m at T = 0.5 T_C", mm[0].toFixed(3), "mean field"], ["m at 0.99 T_C", mm[2].toFixed(3), "≈ √3(1 − T/T_C)^{1/2} scaling for J = ½"], ["2D Ising T_C / mean field", tcRatio.toFixed(3), "fluctuations lower T_C by 43%"]]);
    } else if (t2.classList.contains("on")) {
      const t = linspace(1.02, 3, 200), hh = 1e-4, inv = t.map((v) => hh / meanFieldM(J, v, hh, 4000));
      cp.setRange([1, 3], [0, Math.max(...inv, 2) * 1.05]); cp.clear();
      cp.line(t, inv, { color: C.cyan, width: 3 });
      cp.line(t, t.map((v) => v - 1), { color: C.amber, width: 1.5, dash: "2 3" });
      cp.legend([{ label: "1/χ from the self-consistent solution", color: C.cyan }, { label: "Curie–Weiss: (T − T_C)/C", color: C.amber, dash: "2 3" }], "tl");
      stats(st, [["Curie–Weiss", "χ = C/(T − T_C)", "linear 1/χ above T_C"], ["Critical exponent γ", "1 (mean field)", "3D Heisenberg ≈ 1.39"], ["Curie constant", "∝ g²J(J+1)", "measures the moment"]]);
    } else {
      const x = linspace(0, 8, 300);
      bp.clear();
      for (const [jj, col] of [[0.5, C.cyan], [1, C.violet], [2, C.green], [3.5, C.amber], [Infinity, C.pink]] as [number, string][]) bp.line(x, x.map((v) => brillouin(jj, v)), { color: col, width: 2.5 });
      bp.legend([[0.5, C.cyan], [1, C.violet], [2, C.green], [3.5, C.amber], [Infinity, C.pink]].map(([jj, col]) => ({ label: isFinite(jj as number) ? `J = ${jj}` : "∞ (Langevin)", color: col as string })), "tl");
      stats(st, [["Small x", "B_J ≈ (J+1)x/3J", "Curie's law"], ["J = ½", "tanh x", "two-level spins"], ["J → ∞", "coth x − 1/x", "classical Langevin"]]);
    }
  }
  draw();
}
