// Entanglement lab: quantify the entanglement of pure states and of noisy Werner states.
import { C, Plot, el, linspace, note, slider, stats, tabs, tex, verdict } from "../kit";

export function mount(root: HTMLElement) {
  const [p1, p2] = tabs(root, ["Pure states", "Werner states"]);
  {
    let th = 45;
    slider(p1, "Mixing angle θ in cos θ |00⟩ + sin θ |11⟩", 0, 90, 0.5, th, (v) => { th = v; draw(); }, (v) => `${v.toFixed(1)}°`);
    const st = el("div", "", p1);
    const pl = new Plot(p1, { w: 760, h: 340, x: [0, 90], y: [0, 1.05], xLabel: "θ (degrees)" });
    const rho = el("div", "", p1);
    note(p1, "Every pure entangled state violates CHSH (Gisin's theorem): the amber curve is above zero whenever θ is strictly between 0° and 90°.");
    const grid = linspace(0, 90, 361), gt = grid.map((g) => (g * Math.PI) / 180);
    const H2 = (a: number) => (a > 1e-12 ? -a * Math.log2(a) : 0);
    function draw() {
      const t = (th * Math.PI) / 180, l1 = Math.cos(t) ** 2, l2 = Math.sin(t) ** 2, H = H2(l1) + H2(l2), Cc = Math.abs(Math.sin(2 * t)), smax = 2 * Math.sqrt(1 + Cc * Cc);
      stats(st, [["Schmidt coefficients", `${Math.cos(t).toFixed(3)}, ${Math.sin(t).toFixed(3)}`, ""], ["Entanglement entropy", `${H.toFixed(3)} ebit`, "S(ρ_A) = −Σ λ log₂ λ"], ["Concurrence", Cc.toFixed(3), "C = |sin 2θ|"], ["Max CHSH value", smax.toFixed(3), "2√(1+C²) (Horodecki)"]]);
      pl.clear();
      pl.line(grid, gt.map((g) => H2(Math.cos(g) ** 2) + H2(Math.sin(g) ** 2)), { color: C.cyan, width: 3 });
      pl.line(grid, gt.map((g) => Math.abs(Math.sin(2 * g))), { color: C.pink, width: 3 });
      pl.line(grid, gt.map((g) => (2 * Math.sqrt(1 + Math.sin(2 * g) ** 2) - 2) / (2 * Math.SQRT2 - 2)), { color: C.amber, width: 2, dash: "2 3" });
      pl.vline(th, { color: C.text, width: 2, dash: "" });
      pl.legend([{ label: "entropy", color: C.cyan }, { label: "concurrence", color: C.pink }, { label: "CHSH excess (normalised)", color: C.amber, dash: "2 3" }]);
      tex(rho, String.raw`\rho_A = \mathrm{Tr}_B\,|\psi\rangle\langle\psi| = \begin{pmatrix}${l1.toFixed(3)} & 0 \\ 0 & ${l2.toFixed(3)}\end{pmatrix}`);
    }
    draw();
  }
  {
    let p = 0.6;
    slider(p2, "Visibility p in ρ = p|Ψ⁻⟩⟨Ψ⁻| + (1−p) I/4", 0, 1, 0.01, p, (v) => { p = v; draw(); }, (v) => v.toFixed(2));
    const vd = el("div", "", p2), st = el("div", "", p2);
    const pl = new Plot(p2, { w: 760, h: 320, x: [0, 1], y: [0, 3], xLabel: "p", yLabel: "max CHSH S" });
    const pp = linspace(0, 1, 200);
    function draw() {
      const fid = (1 + 3 * p) / 4, conc = Math.max(0, (3 * p - 1) / 2), chsh = 2 * Math.SQRT2 * p;
      if (p <= 1 / 3) verdict(vd, "info", "<b>Separable.</b> Too much noise: this state can be prepared with local operations and shared randomness.");
      else if (chsh <= 2) verdict(vd, "info", "<b>Entangled but CHSH-local.</b> Entanglement is present (PPT test fails), yet no CHSH violation is possible. Werner (1989) showed some such states admit a full local model.");
      else verdict(vd, "win", "<b>Entangled and Bell-nonlocal.</b> This state violates CHSH.");
      stats(st, [["Singlet fidelity", fid.toFixed(3), "(1+3p)/4"], ["Concurrence", conc.toFixed(3), "max(0,(3p−1)/2)"], ["Max CHSH", chsh.toFixed(3), "2√2 p"]]);
      pl.clear();
      for (const [lo, hi, col, lab] of [[0, 1 / 3, "rgba(148,163,184,.18)", "separable"], [1 / 3, 1 / Math.SQRT2, "rgba(106,76,147,.2)", "entangled, CHSH-local"], [1 / Math.SQRT2, 1, "rgba(31,95,139,.22)", "CHSH-violating"]] as [number, number, string, string][]) {
        pl.poly([lo, hi, hi, lo], [0, 0, 3, 3], { fill: col });
        pl.text(lo + 0.01, 2.85, lab, { anchor: "start", size: 11, color: C.ink2 });
      }
      pl.hline(2, { color: C.amber, dash: "2 3" });
      pl.line(pp, pp.map((x) => 2 * Math.SQRT2 * x), { color: C.cyan, width: 3 });
      pl.vline(p, { color: C.text, width: 2, dash: "" });
    }
    draw();
  }
}
