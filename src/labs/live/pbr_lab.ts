// The PBR argument: four product states, one entangled measurement, and why their hidden states cannot overlap.
import { C, Plot, bench, cols, controls, el, linspace, note, seg, slider, stats, tabs, verdict } from "../kit";

const r = Math.SQRT1_2;
const k0 = [1, 0], k1 = [0, 1], kp = [r, r], km = [r, -r];
const K = (a: number[], b: number[]) => [a[0] * b[0], a[0] * b[1], a[1] * b[0], a[1] * b[1]];
const add = (a: number[], b: number[]) => a.map((v, i) => (v + b[i]) * r);
const BASIS = [add(K(k0, k1), K(k1, k0)), add(K(k0, km), K(k1, kp)), add(K(kp, k1), K(km, k0)), add(K(kp, km), K(km, kp))];
const PRODS = [K(k0, k0), K(k0, kp), K(kp, k0), K(kp, kp)];
const NAMES = ["|0⟩|0⟩", "|0⟩|+⟩", "|+⟩|0⟩", "|+⟩|+⟩"];

export function mount(root: HTMLElement) {
  const [p1, p2] = tabs(root, ["The measurement", "The argument"]);
  {
    const UP = [0, 0, 1], X = [1, 0, 0], PAIR = [[UP, UP], [UP, X], [X, UP], [X, X]];
    const rig = bench(p1, () => import("../scenes/bloch_row"), { v: PAIR[0], names: ["System A", "System B"], cols: [0x4fb0f2, 0xff6379] }, { title: "Two systems, prepared separately", line: "Each one is put into |0⟩ (up) or |+⟩ (sideways). Then both go into one entangled measurement." });
    seg(controls(p1), "Prepare", NAMES, NAMES[0], (v) => { const i = NAMES.indexOf(v); rig.set({ v: PAIR[i] }); verdict(say, "info", `Outcome ${i + 1} never occurs now. If it did, it would say “not ${NAMES[i]}”, and that would be wrong.`); });
    const say = el("div", "", p1); verdict(say, "info", `Outcome 1 never occurs now. If it did, it would say “not ${NAMES[0]}”, and that would be wrong.`);
    const P = BASIS.map((b) => PRODS.map((v) => b.reduce((s, x, i) => s + x * v[i], 0) ** 2));
    const shade = (v: number) => `rgba(31,111,168,${Math.min(1, v / 0.5) * 0.85})`;
    el("div", "", p1).innerHTML = `<table class="res"><tr><th>outcome ↓ / prepared →</th>${NAMES.map((n) => `<th>${n}</th>`).join("")}</tr>${P.map((row, k) => `<tr><td style="text-align:left">outcome ${k + 1}<br><small style="color:var(--muted)">not ${NAMES[k]}</small></td>${row.map((v) => `<td style="background:${shade(v)};color:${v > 0.3 ? "#fff" : "#1b1f24"};font-weight:600">${v.toFixed(3)}</td>`).join("")}</tr>`).join("")}</table>`;
    note(p1, "P(outcome | prepared). Whatever pair of states was prepared, the outcome always names one pair that was <b>not</b> prepared: the diagonal is exactly zero. This only works because the measurement is entangled: the four basis vectors are Bell-like.");
  }
  {
    let q = 0.3;
    const row = controls(p2);
    slider(row, "Suppose |0⟩ and |+⟩ share a hidden state with probability q", 0, 0.6, 0.01, q, (v) => { q = v; draw(); }, (v) => v.toFixed(2));
    const [L, R] = cols(p2, [1, 1]);
    const one = new Plot(L, { w: 460, h: 330, x: [-4, 4], y: [0, 1], title: "One system: hidden-state distributions", xLabel: "hidden state λ", yTicks: false });
    const two = new Plot(R, { w: 400, h: 380, x: [-4, 4], y: [-4, 4], title: "Two systems: the doubly-shared region", xLabel: "λ_A", yLabel: "λ_B", margin: { l: 52, r: 16, t: 34, b: 46 } });
    const st = el("div", "", p2), vd = el("div", "", p2);
    const lam = linspace(-4, 4, 400), dl = lam[1] - lam[0];
    function draw() {
      const w = 1.6 - 2.2 * q;
      const g = (c: number) => { const f = lam.map((x) => Math.exp(-((x - c) ** 2) / 1.2)); const n = f.reduce((a, v) => a + v, 0) * dl; return f.map((v) => v / n); };
      const m0 = g(-w), m1 = g(w), ov = m0.map((v, i) => Math.min(v, m1[i]));
      const qe = ov.reduce((a, v) => a + v, 0) * dl;
      const ymax = Math.max(...m0) * 1.12;
      one.setRange([-4, 4], [0, ymax]); one.clear();
      one.line(lam, ov, { color: C.pink, width: 1, fill: "rgba(209,73,91,0.3)" });
      one.line(lam, m0, { color: C.violet, width: 3 }); one.line(lam, m1, { color: C.cyan, width: 3 });
      one.legend([{ label: "μ(λ | 0)", color: C.violet }, { label: "μ(λ | +)", color: C.cyan }, { label: `overlap ≈ ${qe.toFixed(2)}`, color: C.pink }]);
      two.clear();
      const sub = lam.filter((_, i) => i % 4 === 0), os = ov.filter((_, i) => i % 4 === 0), om = Math.max(...os) ** 2 || 1;
      two.heat(sub, sub, os.map((a) => os.map((b) => a * b)), (v) => [15 + 217 * v, 23 + 46 * v, 29 + 63 * v], om);
      stats(st, [["both in the shared region", (qe * qe).toFixed(3), "q², by preparation independence"], ["forced error rate", `≥ ${((qe * qe) / 4).toFixed(4)}`, "the model must sometimes give the 'impossible' outcome"], ["quantum error rate", "0", "the diagonal of the first tab"]]);
      if (qe > 0.01) verdict(vd, "lose", "Inside the pink square all four preparations are possible, yet every outcome rules one out, so a model with overlap q must err at least q²/4 of the time. Quantum theory never errs, so q = 0: the two states' hidden distributions cannot overlap.");
      else verdict(vd, "win", "No overlap: the model is ψ-ontic and PBR is satisfied.");
    }
    draw();
  }
}
