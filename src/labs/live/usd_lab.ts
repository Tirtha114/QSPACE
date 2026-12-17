// Unambiguous discrimination: tell two non-orthogonal states apart without ever being wrong, by sometimes saying "I don't know".
import { C, Plot, cols, controls, el, linspace, note, plane, rng, slider, stats, tabs } from "../kit";

export function mount(root: HTMLElement) {
  const [p] = tabs(root, [""]);
  const s = { beta: 45, rounds: 1000 };
  const row = controls(p);
  slider(row, "Angle between the two states in Hilbert space", 1, 89, 1, s.beta, (v) => { s.beta = v; draw(); }, (v) => `${v}°`);
  slider(row, "Rounds", 100, 5000, 100, s.rounds, (v) => { s.rounds = v; draw(); });
  const [L, R] = cols(p, [1, 1.15]);
  const pl = plane(L, 1.4, "Each conclusive outcome points at right angles to the state it rules out", 420);
  const cp = new Plot(R, { w: 500, h: 330, x: [1, 89], y: [0, 1.05], title: "Success probability", xLabel: "angle between the states (°)", xTicks: 15 });
  const st = el("div", "", p);
  note(p, "The measurement has three outcomes on a two-dimensional system, so it is a POVM, not a projective measurement. Closer states (smaller angle) are harder: the 'don't know' outcome takes over. The green curve is the Ivanovic–Dieks–Peres limit, the best any measurement can do without errors.");
  function draw() {
    const b = (s.beta * Math.PI) / 180;
    const s0 = [1, 0], s1 = [Math.cos(b), Math.sin(b)], p0 = [0, 1], p1 = [Math.sin(b), -Math.cos(b)];
    const cst = 1 / (1 + Math.abs(Math.cos(b)));
    pl.clear();
    pl.circle(0, 0, 1);
    pl.arrow(0, 0, s0[0], s0[1], { color: C.violet, width: 3.5, label: "|ψ₀⟩", lx: 0.12, ly: 0.06 });
    pl.arrow(0, 0, s1[0], s1[1], { color: C.cyan, width: 3.5, label: "|ψ₁⟩", lx: 0.06, ly: 0.1 });
    pl.arrow(0, 0, p1[0], p1[1], { color: C.violet, width: 1.6, label: "'it was ψ₀'", lx: 0.05, ly: -0.12, opacity: 0.6 });
    pl.arrow(0, 0, p0[0], p0[1], { color: C.cyan, width: 1.6, label: "'it was ψ₁'", lx: -0.25, ly: 0.1, opacity: 0.6 });
    const t = linspace(0, b, 40);
    pl.line(t.map((x) => 0.3 * Math.cos(x)), t.map((x) => 0.3 * Math.sin(x)), { color: C.text, width: 1.2 });
    pl.text(0.42 * Math.cos(b / 2), 0.42 * Math.sin(b / 2), `${s.beta}°`, { size: 12 });
    cp.clear();
    const bb = linspace(1, 89, 200), cb = bb.map((x) => Math.cos((x * Math.PI) / 180));
    cp.line(bb, cb.map((c) => 1 - c), { color: C.green, width: 3 });
    cp.line(bb, cb.map((c) => 0.5 * (1 - c * c)), { color: C.amber, width: 2.5, dash: "7 5" });
    cp.line(bb, cb.map((c) => 0.5 * (1 + Math.sqrt(1 - c * c))), { color: C.muted, width: 2, dash: "2 3" });
    cp.vline(s.beta, { color: C.text, dash: "" , width: 1 });
    cp.legend([{ label: "POVM: 1 − |⟨ψ₀|ψ₁⟩| (never wrong)", color: C.green }, { label: "projective, never wrong", color: C.amber, dash: "7 5" }, { label: "Helstrom: always answers, sometimes wrong", color: C.muted, dash: "2 3" }], "tl");
    const r = rng(s.beta * 7 + s.rounds);
    const res = { correct: 0, wrong: 0, dk: 0 };
    for (let k = 0; k < s.rounds; k++) {
      const w = r() < 0.5 ? 0 : 1, sv = w === 0 ? s0 : s1;
      const q0 = cst * (p1[0] * sv[0] + p1[1] * sv[1]) ** 2, q1 = cst * (p0[0] * sv[0] + p0[1] * sv[1]) ** 2, u = r();
      if (u < q0) w === 0 ? res.correct++ : res.wrong++;
      else if (u < q0 + q1) w === 1 ? res.correct++ : res.wrong++;
      else res.dk++;
    }
    stats(st, [["correct", `${res.correct}`, `${((100 * res.correct) / s.rounds).toFixed(1)}%  (theory ${(100 * (1 - Math.cos(b))).toFixed(1)}%)`], ["wrong", `${res.wrong}`, "always zero"], ["don't know", `${res.dk}`, `${((100 * res.dk) / s.rounds).toFixed(1)}%`]]);
  }
  draw();
}
