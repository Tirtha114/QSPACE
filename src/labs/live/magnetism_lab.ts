// Two-spin Heisenberg model: singlet versus triplet, and the field-driven level crossing.
import { bench, C, controls, el, linspace, note, Plot, slider, stats, tabs } from "../kit";

export function mount(root: HTMLElement) {
  const [p] = tabs(root, [""]);
  const s = { J: 0.6, h: 0.3 };
  const rig = bench(p, () => import("../scenes/two_atoms"), { kind: "spin" as "hop" | "spin", d: 0, m: 0, ferro: false, h: 0.3, big: "", small: "" }, { title: "Two spins in a field", line: "In the singlet the two arrows are always opposite, and no direction is preferred. In the triplet they line up." });
  const row = controls(p);
  slider(row, "Exchange J (J > 0 antiferromagnetic)", -1, 1, 0.05, s.J, (v) => { s.J = v; draw(); }, (v) => v.toFixed(2));
  slider(row, "Magnetic field h = gμ_B B", 0, 2, 0.02, s.h, (v) => { s.h = v; draw(); }, (v) => v.toFixed(2));
  const pl = new Plot(p, { w: 760, h: 380, x: [0, 2], y: [-2.5, 1.5], title: "H = J S₁·S₂ − h (S₁ᶻ + S₂ᶻ)", xLabel: "h", yLabel: "Energy" });
  const st = el("div", "", p);
  note(p, "For antiferromagnetic coupling the ground state is the entangled singlet (|↑↓⟩ − |↓↑⟩)/√2, which has no classical analogue. A field strong enough (h > J) makes the polarised triplet win, so the magnetisation jumps in a quantum phase transition in miniature.");
  const hs = linspace(0, 2, 300), TR: [number, string][] = [[1, C.pink], [0, C.violet], [-1, C.amber]];
  function draw() {
    const { J, h } = s, all = [-0.75 * J, ...TR.flatMap(([m]) => [0.25 * J, 0.25 * J - 2 * m])];
    pl.setRange([0, 2], [Math.min(...all) - 0.15, Math.max(...all) + 0.15]); pl.clear();
    pl.line(hs, hs.map(() => -0.75 * J), { color: C.cyan, width: 3 });
    for (const [m, col] of TR) pl.line(hs, hs.map((x) => 0.25 * J - m * x), { color: col, width: 3 });
    pl.vline(h, { color: C.text, dash: "" });
    pl.legend([{ label: "singlet S=0", color: C.cyan }, ...TR.map(([m, c]) => ({ label: `triplet m=${m > 0 ? "+" : m < 0 ? "−" : "+"}${Math.abs(m)}`, color: c }))], "tl");
    const levels: [string, number, number][] = [["singlet", -0.75 * J, 0], ["triplet m=+1", 0.25 * J - h, 1], ["triplet m=0", 0.25 * J, 0], ["triplet m=−1", 0.25 * J + h, -1]];
    const gs = levels.reduce((a, b) => (b[1] < a[1] ? b : a));
    rig.set({ m: gs[2], ferro: gs[0].startsWith("triplet"), h, big: gs[0], small: `field ${h.toFixed(2)}, exchange ${J.toFixed(2)}` });
    stats(st, [["Ground state", gs[0], `E = ${gs[1] >= 0 ? "+" : "−"}${Math.abs(gs[1]).toFixed(3)}`], ["Magnetisation", String(gs[2]), "total Sᶻ"], ["Singlet–triplet gap", Math.abs(J).toFixed(2), "|J| at h = 0"], ["Critical field", J > 0 ? J.toFixed(2) : "–", "h_c = J for AFM"]]);
  }
  draw();
}
