// Hubbard dimer: two sites, two electrons — from metal-like hopping to a Mott insulator.
import { bench, C, cols, controls, el, linspace, note, Plot, slider, stats, tabs } from "../kit";

const root4 = (U: number) => Math.sqrt(U * U + 16), E0 = (U: number) => (U - root4(U)) / 2, D = (U: number) => 0.5 - U / (2 * root4(U)), gap = (U: number) => (root4(U) - U) / 2;

export function mount(root: HTMLElement) {
  const [p] = tabs(root, [""]);
  let u = 4;
  const rig = bench(p, () => import("../scenes/two_atoms"), { kind: "hop" as "hop" | "spin", d: 0.146, m: 0, ferro: false, h: 0, big: "", small: "" }, { title: "Two atoms, two electrons", line: "The electrons hop. They sit together on one atom exactly as often as the solution says." });
  slider(controls(p), "Interaction strength U / t", 0, 20, 0.1, u, (v) => { u = v; draw(); }, (v) => v.toFixed(1));
  const [A, B] = cols(p, [1, 1]);
  const dp = new Plot(A, { w: 420, h: 330, x: [0, 20], y: [0, 0.55], title: "Σᵢ⟨nᵢ↑ nᵢ↓⟩ in the ground state", xLabel: "U / t" });
  const gp = new Plot(B, { w: 420, h: 330, x: [0, 20], y: [0, 2.2], title: "Spin gap → effective exchange J", xLabel: "U / t" });
  const st = el("div", "", p);
  note(p, "At U = 0 electrons hop freely and doubly-occupied sites are common. As U grows, double occupancy is suppressed and the charge freezes, one electron per site, which is the Mott mechanism. The only thing left is a spin-spin coupling J = 4t²/U from virtual hopping (superexchange), connecting this lab to quantum magnetism.");
  const us = linspace(0, 20, 400), big = us.filter((x) => x > 1);
  function draw() {
    dp.clear();
    dp.line(us, us.map(D), { color: C.pink, width: 3 });
    dp.point(u, D(u), { size: 7, color: C.text });
    dp.legend([{ label: "double occupancy", color: C.pink }]);
    gp.clear();
    gp.line(big, big.map((x) => 4 / x), { color: C.amber, width: 2, dash: "2 3" });
    gp.line(us, us.map(gap), { color: C.cyan, width: 3 });
    gp.point(u, gap(u), { size: 6, color: C.text });
    gp.legend([{ label: "exact singlet–triplet gap", color: C.cyan }, { label: "4t²/U (Heisenberg limit)", color: C.amber, dash: "2 3" }]);
    rig.set({ d: D(u), big: `${(100 * D(u)).toFixed(1)} %`, small: "of the time together" });
    stats(st, [["Ground energy", `${E0(u).toFixed(3)} t`, "(U − √(U²+16t²))/2"], ["Double occupancy", D(u).toFixed(3), "½ at U = 0 → 0 as U → ∞"], ["Effective J", `${gap(u).toFixed(3)} t`, "≈ 4t²/U at large U"]]);
  }
  draw();
}
