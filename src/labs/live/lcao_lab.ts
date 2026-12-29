// H₂⁺ molecular orbitals: a linear combination of atomic orbitals gives bonding and antibonding states.
import { C, Plot, bench, cols, controls, el, linspace, note, seg, slider, stats, tabs } from "../kit";
import { inkColor, signedColor } from "../qm";

const HARTREE_EV = 27.211386, BOHR_A = 0.529177;
/** LCAO energies of H₂⁺ (hartree, bohr): bonding, antibonding and the overlap S. */
function h2p(R: number) {
  const S = (1 + R + (R * R) / 3) * Math.exp(-R), j = (1 / R) * (1 - (1 + R) * Math.exp(-2 * R)), k = (1 + R) * Math.exp(-R);
  return { Eb: 1 / R - (j + k) / (1 + S), Ea: 1 / R - (j - k) / (1 - S), S };
}

export function mount(root: HTMLElement) {
  let RA = 1.32, showSq = false;
  const rig = bench(root, () => import("../scenes/molecule"), { kind: "pair" as const, R: RA / BOHR_A, zeta: 1 }, { title: "One electron, two protons", line: "Each speck is a place the electron could be. Pull the protons apart and the bond thins out." });
  slider(controls(root), "Internuclear distance R (Å)", 0.4, 5, 0.02, RA, (v) => { RA = v; draw(); }, (v) => v.toFixed(2));
  const [t1, t2] = tabs(root, ["Energy curves and orbitals", "Electron clouds"], () => draw());
  const [A, B] = cols(t1, [1, 1]);
  const ep = new Plot(A, { w: 420, h: 360, x: [0.4, 4.8], y: [-2.5, 6], title: "Potential-energy curves (relative to H + H⁺)", xLabel: "R (Å)", yLabel: "E (eV)" });
  seg(B, "Show", ["ψ (amplitude)", "|ψ|² (electron density)"], "ψ (amplitude)", (v) => { showSq = !v.startsWith("ψ"); draw(); });
  const op = new Plot(B, { w: 420, h: 310, x: [-6, 6], y: [0, 1], title: "Orbitals along the bond axis (amber = nuclei)", xLabel: "z (Å)" });
  const clouds = cols(t2, [1, 1, 1], true).map((c, i) => new Plot(c, { w: 280, h: 240, x: [0, 1], y: [0, 1], title: ["Bonding σg: |ψ|²", "Antibonding σu*: |ψ|²", "Bonding minus two half-atoms"][i], xLabel: "along the bond (Å)", yTicks: false, margin: { l: 10, r: 8, t: 30, b: 40 } }));
  note(t2, "Left: the bonding orbital fills the region between the nuclei (amber). Middle: the antibonding orbital has a nodal plane exactly halfway. Right: the difference between the bonding cloud and two separate half-atoms: blue is charge gained, red is charge lost. Electron density moves <i>into</i> the bond, where it attracts both nuclei at once and holds them together.");
  const st = el("div", "", root);
  note(root, "The bonding orbital piles up electron density between the nuclei, screening their repulsion. The antibonding orbital has a node there. The simple LCAO answer is qualitatively right but underbinds. Adding a variable orbital exponent or polarisation functions, as computational chemistry does, closes the gap.");
  const Rs = linspace(0.8, 9, 400), curves = Rs.map(h2p), x = linspace(-6, 6, 600);
  let iMin = 0;
  curves.forEach((c, i) => { if (c.Eb < curves[iMin].Eb) iMin = i; });
  function draw() {
    const R = RA / BOHR_A, { Eb: eb, Ea: ea, S } = h2p(R); rig.set({ R });
    if (t1.classList.contains("on")) {
      ep.clear();
      ep.hline(0, { color: C.muted, dash: "2 3" });
      ep.line(Rs.map((r) => r * BOHR_A), curves.map((c) => c.Eb * HARTREE_EV), { color: C.cyan, width: 3 });
      ep.line(Rs.map((r) => r * BOHR_A), curves.map((c) => c.Ea * HARTREE_EV), { color: C.pink, width: 3 });
      ep.point(RA, eb * HARTREE_EV, { size: 6, color: C.text }); ep.point(RA, ea * HARTREE_EV, { size: 6, color: C.text });
      ep.legend([{ label: "bonding σg", color: C.cyan }, { label: "antibonding σu*", color: C.pink }]);
      const phiA = x.map((v) => Math.exp(-Math.abs(v / BOHR_A + R / 2)) / Math.sqrt(Math.PI)), phiB = x.map((v) => Math.exp(-Math.abs(v / BOHR_A - R / 2)) / Math.sqrt(Math.PI));
      const f = (a: number) => (showSq ? a * a : a), pb = x.map((_, i) => f((phiA[i] + phiB[i]) / Math.sqrt(2 * (1 + S)))), pa = x.map((_, i) => f((phiA[i] - phiB[i]) / Math.sqrt(2 * (1 - S))));
      const lo = Math.min(0, ...pa, ...pb), hi = Math.max(...pa, ...pb);
      op.setRange([-6, 6], [lo - 0.05 * (hi - lo), hi * 1.08]); op.clear();
      for (const sg of [-1, 1]) op.vline((sg * RA) / 2, { color: C.amber, dash: "2 3" });
      op.line(x, pb, { color: C.cyan, width: 3, fill: "rgba(31,95,139,.12)" });
      op.line(x, pa, { color: C.pink, width: 3 });
      op.legend([{ label: "bonding", color: C.cyan }, { label: "antibonding", color: C.pink }]);
    } else {
      const zz = linspace(-R / 2 - 4.5, R / 2 + 4.5, 181), xx = linspace(-4.5, 4.5, 121);
      const rb: number[][] = [], ra: number[][] = [], df: number[][] = [];
      for (const X of xx) {
        const b: number[] = [], a: number[] = [], d: number[] = [];
        for (const Z of zz) { const pA = Math.exp(-Math.hypot(X, Z + R / 2)) / Math.sqrt(Math.PI), pB = Math.exp(-Math.hypot(X, Z - R / 2)) / Math.sqrt(Math.PI), vb = (pA + pB) ** 2 / (2 * (1 + S)); b.push(vb); a.push((pA - pB) ** 2 / (2 * (1 - S))); d.push(vb - 0.5 * (pA * pA + pB * pB)); }
        rb.push(b); ra.push(a); df.push(d);
      }
      const zm = Math.sqrt(Math.max(...rb.flat(), ...ra.flat())), dl = Math.max(...df.flat().map(Math.abs)) || 1, zA = zz.map((z) => z * BOHR_A), xA = xx.map((v) => v * BOHR_A);
      const half = Math.max(zA[zA.length - 1], xA[xA.length - 1] * 1.17);
      clouds.forEach((pl, i) => {
        pl.setRange([-half, half], [(-half * 240) / 280, (half * 240) / 280]); pl.clear();
        if (i < 2) pl.heat(zA, xA, (i ? ra : rb).map((r) => r.map(Math.sqrt)), inkColor, zm);
        else pl.heat(zA, xA, df.map((r) => r.map((v) => 0.5 + v / (2 * dl))), signedColor, 1);
        for (const sg of [-1, 1]) pl.point((sg * RA) / 2, 0, { size: 4.5, color: C.amber, stroke: C.text });
      });
    }
    stats(st, [["Overlap S", S.toFixed(3), "⟨1s_A|1s_B⟩"], ["Bonding energy", `${eb * HARTREE_EV >= 0 ? "+" : "−"}${Math.abs(eb * HARTREE_EV).toFixed(2)} eV`, "negative → bound"], ["LCAO equilibrium", `${(Rs[iMin] * BOHR_A).toFixed(2)} Å`, "exact: 1.06 Å"], ["LCAO D_e", `${(-curves[iMin].Eb * HARTREE_EV).toFixed(2)} eV`, "exact: 2.79 eV"]]);
  }
  draw();
}
