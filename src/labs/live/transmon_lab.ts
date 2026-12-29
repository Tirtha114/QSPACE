// Superconducting qubits: levels of a Cooper-pair box, why the transmon ignores stray charge, and its slightly uneven ladder.
import { C, Plot, bench, controls, el, linspace, note, slider, stats, tabs, tridiagEig, verdict } from "../kit";

const M = 25;
/** Lowest k levels of 4E_C(n − n_g)² − E_J cos φ in the charge basis, in units of E_C. */
export function levels(r: number, ng: number, k = 5) { const d = Float64Array.from({ length: 2 * M + 1 }, (_, i) => 4 * (i - M - ng) ** 2), e = new Float64Array(2 * M).fill(-r / 2); return tridiagEig(d, e, k); }
/** Charge dispersion of level m from the transmon formula (Koch et al. 2007), in units of E_C. */
export const dispersion = (m: number, r: number) => ((-1) ** m * 2 ** (4 * m + 5) * Math.sqrt(2 / Math.PI) * (r / 2) ** (m / 2 + 0.75) * Math.exp(-Math.sqrt(8 * r))) / [1, 1, 2, 6, 24][m];
const FREQ = (r: number, ng: number) => { const { E } = levels(r, ng, 3); return { e01: E[1] - E[0], anh: E[2] - 2 * E[1] + E[0] }; };

export function mount(root: HTMLElement) {
  const [p1, p2] = tabs(root, ["Charge box to transmon", "Levels in the cosine well"], (i) => { if (i === 1) { if (!seen && s.r < 5) { s.r = 20; a1.set(Math.log10(20)); draw(); } seen = true; drawW(); } });
  let seen = false;
  const s = { r: 1, ng: 0.5, Ec: 0.25 }, cols5 = [C.cyan, C.pink, C.green, C.amber, C.violet];
  const rig = bench(p1, () => import("../scenes/cryostat"), { q: [0.5], big: "", small: "", freq: 1, wobble: 0, ok: false }, { title: "A superconducting qubit in its refrigerator", line: "The cross on the chip is the qubit. Watch its frequency wander while stray charge drifts by." });
  const row = controls(p1);
  const a1 = slider(row, "E_J/E_C (logarithmic)", -0.5, 2, 0.01, Math.log10(s.r), (v) => { s.r = 10 ** v; b1.set(v); draw(); }, (v) => (10 ** v).toFixed(10 ** v < 10 ? 2 : 0));
  slider(row, "Stray charge n_g (Cooper pairs)", -1, 1, 0.01, s.ng, (v) => { s.ng = v; draw(); }, (v) => v.toFixed(2));
  slider(row, "Charging energy E_C/h (GHz)", 0.1, 1, 0.01, s.Ec, (v) => { s.Ec = v; draw(); }, (v) => v.toFixed(2));
  const lp = new Plot(p1, { w: 760, h: 360, x: [-1, 1], y: [0, 5], title: "Energy levels against stray charge", xLabel: "n_g", yLabel: "energy / h (GHz)" }), dp = new Plot(p1, { w: 760, h: 280, x: [1, 100], y: [1e-9, 100], xLog: true, yLog: true, title: "How much stray charge moves the qubit frequency", xLabel: "E_J/E_C", yLabel: "shift / E_C", xTicks: [1, 2, 5, 10, 20, 50, 100].map((v) => ({ v, label: String(v) })) }), st = el("div", "", p1), vd = el("div", "", p1);
  note(p1, "A tiny superconducting island holds a whole number of Cooper pairs; a Josephson junction lets them come and go. When charging wins (small E_J/E_C), every stray electron nearby shifts the levels and spoils the qubit. Make the junction win and the number of pairs becomes fuzzy, so stray charge no longer matters: the shift dies exponentially. The price is that the steps of the ladder become more alike, but only slowly. That bargain is the transmon.");
  const ng = linspace(-1, 1, 81), rr = Array.from({ length: 25 }, (_, i) => 10 ** (i / 12)); let cur: number[] | null = null;
  function draw() {
    const L = ng.map((g) => levels(s.r, g).E), base = Math.min(...L.map((e) => e[0])), k = s.Ec, now = levels(s.r, s.ng).E, f = FREQ(s.r, s.ng), g0 = FREQ(s.r, 0).e01, g5 = FREQ(s.r, 0.5).e01;
    lp.setRange([-1, 1], [-0.03 * (Math.max(...L.map((e) => e[4])) - base) * k, (Math.max(...L.map((e) => e[4])) - base) * k * 1.06]); lp.clear(); for (let m = 0; m < 5; m++) { lp.line(ng, L.map((e) => (e[m] - base) * k), { color: cols5[m], width: 2.8 }); lp.point(s.ng, (now[m] - base) * k, { color: cols5[m] }); } lp.vline(s.ng, { color: C.muted });
    cur ??= rr.map((r) => Math.abs(FREQ(r, 0.5).e01 - FREQ(r, 0).e01)); const floor = (v: number) => (v < 1e-9 ? NaN : v);
    dp.clear(); dp.line(rr, cur.map(floor), { color: C.cyan, width: 3 }); dp.line(rr, rr.map((r) => floor(Math.abs(dispersion(1, r) - dispersion(0, r)))), { color: C.amber, width: 1.8, dash: "5 4" }); dp.vline(Math.max(1, s.r), { color: C.violet }); dp.legend([{ label: "exact", color: C.cyan }, { label: "transmon formula", color: C.amber, dash: "5 4" }]);
    const T1 = Math.abs(g0 - g5) * k * 1e9; rig.set({ freq: ((g0 + g5) / 2) * k, wobble: Math.abs(g0 - g5) * k, ok: s.r >= 20, small: s.r >= 20 ? "steady: stray charge hardly matters" : "wandering with stray charge" });
    stats(st, [["Qubit frequency", `${(f.e01 * k).toFixed(3)} GHz`, `√(8E_JE_C) − E_C = ${((Math.sqrt(8 * s.r) - 1) * k).toFixed(3)} GHz`], ["Next step differs by", `${(f.anh * k * 1000).toFixed(0)} MHz`.replace("-", "−"), "anharmonicity; tends to −E_C"], ["Wobble from stray charge", T1 > 1e6 ? `${(T1 / 1e6).toFixed(1)} MHz` : T1 > 1e3 ? `${(T1 / 1e3).toFixed(1)} kHz` : T1 > 1 ? `${T1.toFixed(0)} Hz` : "under 1 Hz", "full swing as n_g drifts"]]);
    if (s.r < 5) verdict(vd, "lose", "<b>Charge qubit.</b> The levels swing with every stray electron."); else if (s.r < 20) verdict(vd, "info", "<b>In between.</b> Flatter, but noise still gets in."); else verdict(vd, "win", "<b>Transmon.</b> The levels are flat, so charge noise hardly matters, and the uneven steps still let you address one transition.");
  }
  const b1 = slider(controls(p2), "E_J/E_C (logarithmic)", -0.5, 2, 0.01, Math.log10(20), (v) => { s.r = 10 ** v; a1.set(v); drawW(); draw(); }, (v) => (10 ** v).toFixed(10 ** v < 10 ? 2 : 0));
  const wp = new Plot(p2, { w: 760, h: 420, x: [-1, 1], y: [-1, 2], title: "Probability of each phase, drawn at the height of its level", xLabel: "phase φ/π", yLabel: "energy / E_C" }), st2 = el("div", "", p2);
  note(p2, "Think of the phase as a pendulum's angle: E_J is gravity and 1/E_C is its mass. A heavy pendulum swings near the bottom, where the well looks like a parabola, so the first levels are almost evenly spaced. Higher up the cosine opens out and the steps shrink. That small difference lets a microwave pulse drive 0 → 1 without also driving 1 → 2.");
  function drawW() {
    if (!p2.classList.contains("on")) return; b1.set(Math.log10(s.r));
    const x = linspace(-1, 1, 301), { E, U } = levels(s.r, 0, 5), top = Math.max(s.r, E[3]) * 1.12 + 1, gap = E[1] - E[0]; wp.setRange([-1, 1], [-s.r * 1.08 - 0.3, top]); wp.clear(); wp.line(x, x.map((p) => -s.r * Math.cos(Math.PI * p)), { color: C.text, width: 2.4 });
    for (let m = 0; m < 5; m++) { const P = x.map((p) => { let re = 0, im = 0; for (let i = 0; i < U[m].length; i++) { const a = (i - M) * Math.PI * p; re += U[m][i] * Math.cos(a); im += U[m][i] * Math.sin(a); } return (re * re + im * im) / (2 * Math.PI); }), mx = Math.max(...P); wp.hline(E[m], { color: cols5[m], width: 1 }); wp.line(x, P.map((v) => E[m] + (v / mx) * gap * 0.6), { color: cols5[m], width: 2.4 }); }
    const below = E.filter((e) => e < s.r).length;
    stats(st2, [["First step 0 → 1", `${(E[1] - E[0]).toFixed(3)} E_C`, ""], ["Second step 1 → 2", `${(E[2] - E[1]).toFixed(3)} E_C`, `${(100 * (1 - (E[2] - E[1]) / (E[1] - E[0]))).toFixed(1)} % smaller`], ["Levels inside the well", below >= 5 ? "5 or more" : String(below), "energy below +E_J, the top of the cosine"]]);
  }
  draw();
}
