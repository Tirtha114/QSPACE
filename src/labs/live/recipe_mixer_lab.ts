// Recipe mixer: different mixtures of pure states can give the very same density matrix, and then no experiment can tell.
import { C, cols, controls, el, note, plane, select, slider, tabs, tex, verdict } from "../kit";

type Item = [number, number]; // [angle on the Bloch circle (°), weight]
const RECIPES: Record<string, Item[] | null> = {
  "50/50 of |0⟩ and |1⟩": [[0, 0.5], [180, 0.5]],
  "50/50 of |+⟩ and |−⟩": [[90, 0.5], [270, 0.5]],
  "Three trine states": [[0, 1 / 3], [120, 1 / 3], [240, 1 / 3]],
  "Two states 60° apart": [[30, 0.5], [90, 0.5]],
  "|0⟩ with probability 3/4, |1⟩ 1/4": [[0, 0.75], [180, 0.25]],
  "Custom": null,
};

export function mount(root: HTMLElement) {
  const [p] = tabs(root, [""]);
  const [cA, cB] = cols(p, [1, 1], true);
  const mk = (box: HTMLElement, label: string, color: string, def: string) => {
    el("div", "ctl-l", box, `<span style="color:${color};font-weight:600">${label}</span>`);
    const st = { name: def, custom: [[0, 3], [120, 3], [240, 3]] as Item[] };
    const row = controls(box);
    select(row, "Recipe", Object.keys(RECIPES), def, (v) => { st.name = v; custom.style.display = v === "Custom" ? "" : "none"; draw(); });
    const custom = controls(box);
    custom.style.display = "none";
    for (let i = 0; i < 3; i++) {
      slider(custom, `state ${i + 1} angle`, 0, 355, 5, st.custom[i][0], (v) => { st.custom[i][0] = v; draw(); }, (v) => `${v}°`);
      slider(custom, `weight ${i + 1}`, 0, 10, 1, st.custom[i][1], (v) => { st.custom[i][1] = v; draw(); });
    }
    const items = (): Item[] => { const r = RECIPES[st.name]; if (r) return r; const tot = st.custom.reduce((a, [, w]) => a + w, 0) || 1; return st.custom.map(([a, w]) => [a, w / tot]); };
    return { items, plot: plane(box, 1.25, label, 380), color };
  };
  const A = mk(cA, "Recipe A", C.violet, "50/50 of |0⟩ and |1⟩");
  const B = mk(cB, "Recipe B", C.cyan, "Three trine states");
  const tx = el("div", "texline", p), vd = el("div", "", p);
  note(p, "Each dot is a pure state on the Bloch circle, sized by its weight. The mixture's Bloch vector (amber star) is the weighted average of the dots, and it is all that the density matrix remembers. The other details of the recipe are invisible to every measurement.");
  const bloch = (it: Item[]) => it.reduce((s, [a, w]) => [s[0] + w * Math.sin((a * Math.PI) / 180), s[1] + w * Math.cos((a * Math.PI) / 180)], [0, 0]);
  const star = (pl: ReturnType<typeof plane>, x: number, y: number) => {
    const xs: number[] = [], ys: number[] = [];
    for (let k = 0; k < 10; k++) { const rr = k % 2 ? 0.04 : 0.1, t = Math.PI / 2 + (k * Math.PI) / 5; xs.push(x + rr * Math.cos(t)); ys.push(y + rr * Math.sin(t)); }
    pl.poly(xs, ys, { fill: C.amber, color: C.text, width: 1 });
  };
  function draw() {
    const rs = [A, B].map(({ items, plot, color }) => {
      const it = items(), r = bloch(it);
      plot.clear();
      plot.circle(0, 0, 1, { color: C.text, dash: "", width: 1.4 });
      for (const [a, w] of it) {
        const x = Math.sin((a * Math.PI) / 180), y = Math.cos((a * Math.PI) / 180);
        plot.line([0, x], [0, y], { color, width: 1, dash: "2 3" });
        plot.point(x, y, { size: 4 + 13 * w, color, stroke: C.text, opacity: 0.75 });
        plot.text(x, y + 0.13 + 0.03 * w * 10, w.toFixed(2), { size: 11 });
      }
      star(plot, r[0], r[1]);
      return r;
    });
    const ml = (r: number[]) => { const d = [[0.5 * (1 + r[1]), 0.5 * r[0]], [0.5 * r[0], 0.5 * (1 - r[1])]]; return String.raw`\begin{pmatrix}${d[0][0].toFixed(3)} & ${d[0][1].toFixed(3)}\\ ${d[1][0].toFixed(3)} & ${d[1][1].toFixed(3)}\end{pmatrix}`; };
    tex(tx, String.raw`\rho_A=${ml(rs[0])}\qquad\rho_B=${ml(rs[1])}`);
    const dist = Math.hypot(rs[0][0] - rs[1][0], rs[0][1] - rs[1][1]);
    if (dist < 1e-6) verdict(vd, "win", "<b>Same density matrix.</b> The amber stars coincide: every measurement gives identical statistics for both recipes, so no experiment can ever tell which one was used.");
    else verdict(vd, "info", `<b>Different density matrices.</b> Measuring spin along the axis joining the stars tells them apart (the stars are ${dist.toFixed(3)} apart).`);
  }
  draw();
}
