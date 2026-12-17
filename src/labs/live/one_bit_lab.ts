// One bit is enough: the Toner–Bacon model reproduces the singlet's correlations with shared arrows plus one classical bit.
import { C, Plot, controls, el, gauss, linspace, note, rng, select, stats, tabs, tex, toggle } from "../kit";

type V = [number, number, number];
const dot = (a: V, b: V) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const sgn = (x: number) => (x >= 0 ? 1 : -1);

export function mount(root: HTMLElement) {
  const [p] = tabs(root, [""]);
  const s = { N: 5000, lhv: true };
  const row = controls(p);
  select(row, "Runs per angle", ["500", "2000", "5000", "20000"], "5000", (v) => { s.N = +v; draw(); });
  toggle(row, "Show the best model with no communication", true, (v) => { s.lhv = v; draw(); });
  const pl = new Plot(p, { w: 760, h: 380, x: [0, 180], y: [-1.1, 1.1], title: "Correlation of Alice's and Bob's results", xLabel: "angle γ between their measurement axes (°)", yLabel: "⟨αβ⟩", xTicks: 30 });
  const st = el("div", "", p);
  tex(el("div", "texline", p), String.raw`\alpha=-\mathrm{sgn}(\hat a\cdot\vec\lambda_1),\quad c=\mathrm{sgn}(\hat a\cdot\vec\lambda_1)\,\mathrm{sgn}(\hat a\cdot\vec\lambda_2),\quad\beta=\mathrm{sgn}\big(\hat b\cdot(\vec\lambda_1+c\,\vec\lambda_2)\big)\ \Rightarrow\ \langle\alpha\beta\rangle=-\hat a\cdot\hat b`);
  note(p, "Alice and Bob share two random arrows λ₁ and λ₂. Alice answers using λ₁ and sends one bit c saying whether her axis falls on the same side of λ₁ and λ₂. Bob uses the arrow λ₁ + cλ₂. The dashed line is the best you can do with shared arrows alone: straight, not curved, which is why it loses the CHSH game.");
  function draw() {
    const r = rng(5), unit = (): V => { const v: V = [gauss(r), gauss(r), gauss(r)]; const n = Math.hypot(...v); return [v[0] / n, v[1] / n, v[2] / n]; };
    const a: V = [0, 0, 1], gs = linspace(0, 180, 19), E: number[] = [];
    let agree = 0;
    for (const gd of gs) {
      const g = (gd * Math.PI) / 180, b: V = [Math.sin(g), 0, Math.cos(g)];
      let sum = 0;
      for (let k = 0; k < s.N; k++) {
        const l1 = unit(), l2 = unit(), s1 = sgn(dot(l1, a)), s2 = sgn(dot(l2, a));
        const alpha = -s1, cbit = s1 * s2;
        const beta = sgn(dot([l1[0] + cbit * l2[0], l1[1] + cbit * l2[1], l1[2] + cbit * l2[2]], b));
        sum += alpha * beta;
        if (cbit > 0) agree++;
      }
      E.push(sum / s.N);
    }
    pl.clear();
    const gg = linspace(0, 180, 361);
    pl.line(gg, gg.map((x) => -Math.cos((x * Math.PI) / 180)), { color: C.cyan, width: 3 });
    if (s.lhv) pl.line(gg, gg.map((x) => -1 + (2 * x) / 180), { color: C.muted, width: 2.5, dash: "7 5" });
    gs.forEach((x, i) => pl.point(x, E[i], { size: 6.5, color: C.amber, stroke: C.text }));
    pl.legend([{ label: "quantum singlet −cos γ", color: C.cyan }, ...(s.lhv ? [{ label: "shared instructions only (Bell's model)", color: C.muted, dash: "7 5" }] : []), { label: "Toner–Bacon, simulated", color: C.amber }], "tl");
    const err = Math.max(...gs.map((x, i) => Math.abs(E[i] + Math.cos((x * Math.PI) / 180))));
    stats(st, [["largest deviation from −cos γ", err.toFixed(3), `statistical noise ~ ${(1 / Math.sqrt(s.N)).toFixed(3)}`], ["bits sent per run", "1", `value 'agree' in ${((100 * agree) / (s.N * gs.length)).toFixed(1)}% of runs`]]);
  }
  draw();
}
