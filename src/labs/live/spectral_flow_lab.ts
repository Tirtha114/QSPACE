// Spectral flow and anomalies: thread flux through a ring of massless fermions; the Dirac sea pumps right-movers up.
import { C, Plot, cols, controls, el, linspace, note, player, slider, stats, tabs, toggle, verdict } from "../kit";

function sfState(phi: number, nmax = 6) {
  const n = Array.from({ length: 2 * nmax + 1 }, (_, i) => i - nmax);
  return { k: n.map((v) => v + phi), occR: n.map((v) => v <= -1), occL: n.map((v) => v >= 0) }; // filled at Φ = ½, carried along
}

export function mount(root: HTMLElement) {
  const [p1, p2, p3] = tabs(root, ["Spectral flow", "π⁰ → γγ counts colours", "Anomaly cancellation"]);
  {
    const phis = linspace(0.5, 2.5, 81);
    const [L, R] = cols(p1, [1.5, 1]);
    const fp = new Plot(L, { w: 480, h: 470, x: [-6.5, 6.5], y: [-6.5, 6.5], title: "Levels on a ring (shaded: the Dirac sea)", xLabel: "momentum k", yLabel: "energy" });
    player(L, phis.length, (i) => draw(phis[i]), (i) => `Φ/Φ₀ = ${phis[i].toFixed(2)}`, 15);
    const st = el("div", "", R);
    note(p1, "Threading flux is an electric field around the ring. Every right-moving level slides up and every left-moving level slides down. Each flux quantum lifts one filled right-mover out of the sea and drops one empty left-mover into it. Total charge is conserved, but the difference between right and left changes: the classical axial symmetry is broken. In 1+1 dimensions ∂_μ j₅^μ = (e/π)E; in 3+1 dimensions the same mechanism gives ∂_μ j₅^μ ∝ E·B.");
    function draw(phi: number) {
      const { k, occR, occL } = sfState(phi);
      fp.clear();
      fp.poly([-6.5, 6.5, 6.5, -6.5], [-6.5, -6.5, 0, 0], { fill: "rgba(233,238,244,0.8)" });
      fp.hline(0, { color: C.text, width: 1, dash: "" });
      fp.line([-6, 6], [-6, 6], { color: C.cyan, width: 2 });
      fp.line([-6, 6], [6, -6], { color: C.pink, width: 2 });
      k.forEach((kv, i) => { fp.point(kv, kv, { size: 6.5, color: occR[i] ? C.cyan : "#fff", stroke: C.cyan }); fp.point(kv, -kv, { size: 6.5, color: occL[i] ? C.pink : "#fff", stroke: C.pink }); });
      fp.legend([{ label: "right-movers E = +k", color: C.cyan }, { label: "left-movers E = −k", color: C.pink }], "tl");
      const nRp = k.filter((kv, i) => occR[i] && kv > 0).length, nLh = k.filter((kv, i) => !occL[i] && -kv < 0).length;
      stats(st, [["Right-movers created", String(nRp), "occupied levels pushed above zero"], ["Left-movers removed", String(nLh), "holes pulled below zero"], ["Charge Q = N_R + N_L", "conserved", `${nRp} − ${nLh} = ${nRp - nLh}`], ["Axial charge Q₅ = N_R − N_L", `changed by ${nRp + nLh}`, "= 2 per flux quantum: the anomaly"]]);
    }
    draw(0.5);
  }
  {
    let nc = 3;
    slider(controls(p2), "Number of quark colours N_c", 1, 5, 1, nc, (v) => { nc = v; draw(); });
    const width = (n: number) => (n / 3) ** 2 * ((1 / 137.036) ** 2 * 134.977 ** 3) / (64 * Math.PI ** 3 * 92.1 ** 2) * 1e6; // eV
    const bp = new Plot(p2, { w: 760, h: 380, x: [0.4, 5.6], y: [0, 24], title: "Γ(π⁰ → γγ) from the anomaly", xLabel: "N_c", yLabel: "width (eV)", xTicks: [1, 2, 3, 4, 5].map((v) => ({ v, label: String(v) })) });
    const st = el("div", "", p2), vd = el("div", "", p2);
    function draw() {
      const ns = [1, 2, 3, 4, 5], Gs = ns.map(width), G = width(nc);
      bp.clear();
      bp.poly([0.4, 5.6, 5.6, 0.4], [7.68, 7.68, 7.92, 7.92], { fill: "rgba(42,143,102,0.25)" });
      bp.hline(7.8, { color: C.green, width: 2, dash: "", label: "measured 7.80 ± 0.12 eV (PrimEx-II)" });
      bp.bars(ns, Gs, { colors: ns.map((n) => (n === nc ? C.amber : "#cfd8e3")), labels: Gs.map((g) => g.toFixed(2)) });
      stats(st, [["Predicted width", `${G.toFixed(2)} eV`, "α²m³/64π³f² × (N_c/3)²"], ["Lifetime", `${(6.582e-16 / G).toExponential(2)} s`, "ħ/Γ"]]);
      if (nc === 3) verdict(vd, "win", "<b>Three colours.</b> The triangle diagram's coefficient is N_c(Q_u² − Q_d²) = N_c/3, exactly 1 for three colours, and the predicted width lands on the measurement with no free parameter.");
      else vd.innerHTML = "";
    }
    draw();
  }
  {
    el("p", "", p3, "Untick fields to remove them from one Standard Model generation, and watch the gauge anomalies.");
    const fields: [string, number, number][] = [["Q_L (quark doublet)", 6, 1 / 6], ["u_R", 3, 2 / 3], ["d_R", 3, -1 / 3], ["L_L (lepton doublet)", 2, -1 / 2], ["e_R", 1, -1]];
    const keep = fields.map(() => true), row = controls(p3);
    const yfmt = (y: number) => `${y >= 0 ? "+" : "−"}${String(+Math.abs(y).toPrecision(3))}`;
    fields.forEach(([nm, , y], i) => toggle(row, `${nm}  (Y = ${yfmt(y)})`, true, (v) => { keep[i] = v; draw(); }));
    const labels = ["Σ Y³  (U(1)³)", "Σ Y  (gravity)", "SU(2)² U(1)", "SU(3)² U(1)"];
    const bp = new Plot(p3, { w: 760, h: 360, x: [-0.6, 3.6], y: [-1.6, 1.6], title: "Anomaly coefficients (all must be zero)", yLabel: "sum", xTicks: labels.map((l, i) => ({ v: i, label: l })) });
    const vd = el("div", "", p3);
    function draw() {
      let y3 = 0, y1 = 0, su2 = 0, su3 = 0;
      fields.forEach(([nm, mult, y], i) => {
        if (!keep[i]) return;
        const sg = nm.endsWith("_R") ? -1 : 1;
        y3 += sg * mult * y ** 3; y1 += sg * mult * y;
        if (nm.includes("doublet")) su2 += (nm.includes("Q") ? 3 : 1) * y;
        if (/^[Qud]/.test(nm)) su3 += sg * (nm.includes("Q") ? 2 : 1) * y;
      });
      const res = [y3, y1, su2, su3], ok = res.every((v) => Math.abs(v) < 1e-9);
      bp.clear();
      bp.bars([0, 1, 2, 3], res, { colors: res.map((v) => (Math.abs(v) < 1e-9 ? C.green : C.red)), labels: res.map((v) => `${Math.abs(v) < 5e-5 ? "+" : v >= 0 ? "+" : "−"}${Math.abs(v) < 5e-5 ? "0.0000" : Math.abs(v).toFixed(4)}`) });
      if (ok) verdict(vd, "win", "<b>Every anomaly cancels.</b> Quarks and leptons cancel each other's triangle diagrams exactly. A generation has to be complete, and the electron's charge is tied to the quarks' charges.");
      else verdict(vd, "lose", "<b>Inconsistent theory.</b> With these fields the gauge anomalies do not cancel, the Ward identities fail, and unphysical polarisations no longer drop out of probabilities.");
    }
    draw();
  }
}
