// Running couplings: one-loop evolution of the electromagnetic and strong couplings with energy, and grand unification.
import { C, Plot, controls, el, linspace, note, slider, stats, tabs, toggle, verdict } from "../kit";

// (mass GeV, charge², colours); light-quark thresholds are effective hadronic scales
const QED_F: [number, number, number][] = [[0.000511, 1, 1], [0.1057, 1, 1], [1.777, 1, 1], [0.3, 4 / 9, 3], [0.3, 1 / 9, 3], [0.5, 1 / 9, 3], [1.5, 4 / 9, 3], [4.8, 1 / 9, 3], [173, 4 / 9, 3]];
// 1/α_i at m_Z for U(1)_Y (GUT-normalised), SU(2)_L and SU(3)_c
const INV_MZ = [0.6 * 127.95 * (1 - 0.2312), 127.95 * 0.2312, 1 / 0.118], B_SM = [41 / 10, -19 / 6, -7], B_MSSM = [33 / 5, 1, -3];
const alphaQED = (Q: number) => 1 / QED_F.reduce((inv, [m, q2, nc]) => inv - (Q > m ? (2 / (3 * Math.PI)) * q2 * nc * Math.log(Q / m) : 0), 137.036);
const TH: [number, number][] = [[1.27, 3], [4.18, 4], [172.7, 5]];
function alphaS(q: number, amz: number, nfFixed: number | null) {
  const mz = 91.1876, nfAt = (x: number) => { if (nfFixed !== null) return nfFixed; let n = 6; for (const [m, below] of TH.slice().reverse()) if (x < m) n = below; return n; };
  // integrate 1/α piecewise from m_Z to q, with a step in n_f at each quark mass
  const [lo, hi] = [Math.min(mz, q), Math.max(mz, q)], pts = [lo, ...TH.map(([m]) => m).filter((m) => lo < m && m < hi && nfFixed === null), hi], sg = q > mz ? 1 : -1;
  let inv = 1 / amz;
  for (let i = 0; i + 1 < pts.length; i++) inv += (sg * (11 - (2 * nfAt(Math.sqrt(pts[i] * pts[i + 1]))) / 3)) / (2 * Math.PI) * Math.log(pts[i + 1] / pts[i]);
  return inv > 0.8 ? 1 / inv : NaN;
}

export function mount(root: HTMLElement) {
  const s = { amz: 0.118, fixed: false, nf: 6, susy: false };
  const row = controls(root);
  slider(row, "α_s(m_Z) input", 0.1, 0.135, 0.001, s.amz, (v) => { s.amz = v; draw(); }, (v) => v.toFixed(3));
  toggle(row, "Pretend all scales have the same number of quark flavours", false, (v) => { s.fixed = v; nfCtl.el.style.opacity = v ? "1" : "0.45"; draw(); });
  const nfCtl = slider(row, "Number of flavours n_f", 0, 20, 1, s.nf, (v) => { s.nf = v; draw(); });
  nfCtl.el.style.opacity = "0.45";
  const st = el("div", "", root);
  const [t1, t2, t3] = tabs(root, ["Strong coupling", "Electromagnetic coupling", "All three forces"], () => draw());
  const sp = new Plot(t1, { w: 760, h: 400, x: [1, 1e4], y: [0, 0.6], xLog: true, title: " ", xLabel: "Q (GeV)", yLabel: "α_s" });
  const ep = new Plot(t2, { w: 760, h: 400, x: [10 ** -3.3, 1e4], y: [126, 138], xLog: true, title: "QED: 1/α falls as each charged particle starts to screen", xLabel: "Q (GeV)", yLabel: "1/α(Q)" });
  toggle(controls(t3), "Add supersymmetric partners above 1 TeV", false, (v) => { s.susy = v; draw(); });
  const gp = new Plot(t3, { w: 760, h: 440, x: [Math.log10(91.19), 19], y: [0, 65], title: "Inverse couplings 1/α_i rising and falling with energy", xLabel: "log₁₀(Q / GeV)", yLabel: "1/α_i" });
  const vd3 = el("div", "", t3);
  note(root, "Both curves use one-loop beta functions with a step in the number of active particles at each mass. Gluons antiscreen colour, so α_s shrinks at high energy; with more than 16 quark flavours the quark screening would win. For QED the light-quark thresholds are crude stand-ins for the hadronic contribution, which in practice is taken from e⁺e⁻ data; the result lands near the measured 1/α(m_Z) ≈ 128.");
  const Q = Array.from({ length: 300 }, (_, i) => 10 ** ((4 * i) / 299)), Qe = Array.from({ length: 300 }, (_, i) => 10 ** (-3.3 + (7.3 * i) / 299)), lq = linspace(Math.log10(91.19), 19, 400);
  function draw() {
    const nf = s.fixed ? s.nf : null, b0 = 11 - (2 * (s.fixed ? s.nf : 5)) / 3;
    stats(st, [["α_s at 2 GeV", alphaS(2, s.amz, nf).toFixed(3), "one loop"], ["α_s at 1 TeV", alphaS(1000, s.amz, nf).toFixed(3), ""], ["b₀ = 11 − 2n_f/3", b0.toFixed(2), "asymptotic freedom if > 0"], ["1/α at m_Z", (1 / alphaQED(91.19)).toFixed(1), "measured ≈ 128"]]);
    if (t1.classList.contains("on")) {
      const a = Q.map((q) => alphaS(q, s.amz, nf));
      sp.o.title = b0 > 0 ? "QCD: strong at low energy, weak at high energy" : "With n_f > 16 asymptotic freedom is lost";
      sp.clear();
      sp.vline(91.19, { color: C.muted, dash: "2 3" });
      sp.line(Q, a.map((v) => (isFinite(v) ? Math.min(v, 0.6) : NaN)), { color: C.pink, width: 3, fill: "rgba(209,73,91,0.08)" });
      for (const [x, y, e] of [[1.777, 0.315, 0.012], [91.19, 0.118, 0.0009]]) { sp.line([x, x], [y - e, y + e], { color: C.text, width: 1.5 }); sp.point(x, y, { size: 5, color: C.amber, stroke: C.text }); }
      sp.legend([{ label: "α_s(Q), one loop", color: C.pink }, { label: "measured (τ decays, Z pole)", color: C.amber }]);
    } else if (t2.classList.contains("on")) {
      ep.clear();
      ep.hline(137.036, { color: C.muted, dash: "2 3" });
      ep.line(Qe, Qe.map((q) => 1 / alphaQED(q)), { color: C.cyan, width: 3 });
      ep.point(91.19, 127.95, { size: 5.5, color: C.amber, stroke: C.text });
    } else {
      const names = ["U(1)_Y  (hypercharge, ×5/3)", "SU(2)_L  (weak)", "SU(3)_c  (strong)"], COL = [C.cyan, C.violet, C.pink];
      gp.clear();
      for (let i = 0; i < 3; i++) gp.line(lq, lq.map((L) => { const q = 10 ** L; return s.susy && q > 1000 ? INV_MZ[i] - (B_SM[i] / (2 * Math.PI)) * Math.log(1000 / 91.19) - (B_MSSM[i] / (2 * Math.PI)) * Math.log(q / 1000) : INV_MZ[i] - (B_SM[i] / (2 * Math.PI)) * Math.log(q / 91.19); }), { color: COL[i], width: 3 });
      gp.legend(names.map((n, i) => ({ label: n, color: COL[i] })));
      if (s.susy) verdict(vd3, "win", "<b>They meet.</b> With supersymmetric partners at about 1 TeV the three lines cross at a single point near 2 × 10¹⁶ GeV, one of the strongest hints for supersymmetric grand unification. The LHC has not found the partners so far.");
      else { vd3.innerHTML = ""; note(vd3, "Strong and weak couplings fall with energy (asymptotic freedom of non-abelian forces); the hypercharge coupling grows. In the Standard Model the three lines come close near 10¹⁴–10¹⁷ GeV but do not meet at one point. Turn on supersymmetry to see what changes."); }
    }
  }
  draw();
}
