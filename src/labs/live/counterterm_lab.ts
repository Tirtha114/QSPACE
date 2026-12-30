// Cutoffs and counterterms: a one-loop amplitude grows with the cutoff Λ; fix the coupling by one measurement and Λ drops out.
import { C, Plot, cols, controls, el, linspace, note, slider, stats, tabs, verdict } from "../kit";
import { trapz } from "../qm";

const XX = linspace(0, 1, 201);
/** ∫₀¹ ln(Λ² / (m² + Q² x(1 − x))) dx, the one-loop bubble with a cutoff (m = 1). */
const loop = (Q2: number, L2: number) => trapz(XX.map((x) => Math.log(L2 / (1 + Q2 * x * (1 - x)))), XX);

export function mount(root: HTMLElement) {
  const [p] = tabs(root, [""]);
  const s = { lam: 3, lL: 3 };
  const row = controls(p);
  slider(row, "Measured coupling λ (at the reference scale Q₀ = m)", 0.5, 8, 0.1, s.lam, (v) => { s.lam = v; draw(); }, (v) => v.toFixed(1));
  slider(row, "Cutoff Λ (log₁₀, units of m)", 1, 8, 0.1, s.lL, (v) => { s.lL = v; draw(); }, (v) => v.toFixed(1));
  const [L, R] = cols(p, [1, 1]);
  const raw = new Plot(L, { w: 420, h: 400, x: [0.1, 1000], y: [0, 1], xLog: true, title: "Naive: put the measured λ in the Lagrangian", xLabel: "momentum Q (m)", yLabel: "effective coupling −M(Q)" });
  const ren = new Plot(R, { w: 420, h: 400, x: [0.1, 1000], y: [0, 1], xLog: true, title: "Renormalised: tune the bare λ₀ to match", xLabel: "momentum Q (m)", yLabel: "effective coupling −M(Q)" });
  const st = el("div", "", p), vd = el("div", "", p);
  const Q = Array.from({ length: 300 }, (_, i) => 10 ** (-1 + (4 * i) / 299)), k = 3 / (32 * Math.PI ** 2);
  const LS: [number, string][] = [[2, "#c7d6e4"], [3, "#9cb8d2"], [4, "#6f99c0"], [6, C.cyan], [8, C.violet]];
  // One loop of φ⁴ theory: −M(Q) = λ₀ − k λ² L(Q, Λ). L falls as Q grows, so the effective coupling grows with energy.
  function draw() {
    const lamR = s.lam;
    const rawC = LS.map(([e]) => Q.map((q) => lamR - k * lamR ** 2 * loop(q * q, 10 ** (2 * e))));
    const renC = LS.map(([e]) => { const lam0 = lamR + k * lamR ** 2 * loop(1, 10 ** (2 * e)); return Q.map((q) => lam0 - k * lamR ** 2 * loop(q * q, 10 ** (2 * e))); });
    for (const [pl, cs, star] of [[raw, rawC, false], [ren, renC, true]] as [Plot, number[][], boolean][]) {
      const all = cs.flat(), lo = Math.min(...all), hi = Math.max(...all), pad = 0.06 * (hi - lo || 1);
      pl.setRange([0.1, 1000], [lo - pad, hi + pad]); pl.clear();
      cs.forEach((c, i) => pl.line(Q, c, { color: LS[i][1], width: 2.5 }));
      if (star) pl.point(1, lamR, { size: 7, color: C.amber, stroke: C.text });
      pl.legend([...LS.map(([e, c]) => ({ label: `Λ = 10^${e}`, color: c })), ...(star ? [{ label: "the measurement", color: C.amber }] : [])], "tl");
    }
    const L2 = (10 ** s.lL) ** 2, part = k * lamR * loop(1, L2), lam0 = lamR * (1 + part), at100 = lam0 - k * lamR ** 2 * loop(1e4, L2), pole = 1 / (2 * k * lamR) / Math.LN10;
    stats(st, [["Bare coupling λ₀ needed", lam0.toFixed(3), "the counterterm δλ = λ₀ − λ"], ["Prediction at Q = 100 m", at100.toFixed(3), "the same for every Λ (to this order)"], ["Growth with Q", "≈ (3λ²/16π²) ln Q", "the start of the running coupling"], ["Landau pole near", `10^${pole.toFixed(0)} m`, "where the bare coupling becomes infinite"]]);
    if (part > 0.5) verdict(vd, "lose", `<b>The correction is ${(100 * part).toFixed(0)} % of the coupling itself.</b> One loop is no longer enough here. Summing the largest terms makes the bare coupling infinite at a finite cutoff, the Landau pole. So φ⁴ theory cannot be extended to arbitrarily high energy. Like pure QED, it only makes sense as an effective theory below some scale.`);
    else { vd.innerHTML = ""; note(vd, "Left: the raw one-loop answer depends on the cutoff, so it predicts nothing. Right: we pay one measurement, λ at Q₀ = m (the star), by choosing the bare coupling λ₀ for each Λ. Every curve then collapses onto the same line. The leftover Q-dependence is real physics: the coupling grows slowly, logarithmically, with energy."); }
  }
  draw();
}
