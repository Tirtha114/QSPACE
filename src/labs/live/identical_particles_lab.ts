// Exchange symmetry: two particles in a box — distinguishable vs bosons vs fermions.
import { C, Plot, cols, controls, el, linspace, note, slider, stats, tabs, verdict } from "../kit";
import { inkColor } from "../qm";

const iw = (n: number, x: number) => Math.SQRT2 * Math.sin(n * Math.PI * x);

export function mount(root: HTMLElement) {
  const s = { a: 1, b: 2 };
  const row = controls(root);
  slider(row, "Single-particle state a", 1, 5, 1, s.a, (v) => { s.a = v; draw(); });
  slider(row, "Single-particle state b", 1, 5, 1, s.b, (v) => { s.b = v; draw(); });
  const [t1, t2] = tabs(root, ["Joint probability maps", "How far apart are they?"], () => draw());
  const names = ["Distinguishable", "Bosons (symmetric)", "Fermions (antisymmetric)"];
  const maps = cols(t1, [1, 1, 1], true).map((c, i) => {
    const p = new Plot(c, { w: 260, h: 280, x: [0, 1], y: [0, 1], title: names[i], xLabel: "x₁", yLabel: "x₂", margin: { l: 40, r: 8, t: 30, b: 40 } });
    return p;
  });
  const hp = new Plot(t2, { w: 760, h: 380, x: [0, 1], y: [0, 1], title: "Distribution of the separation |x₁ − x₂|", xLabel: "separation (units of L)", yLabel: "probability density" });
  const vd = el("div", "", root), st = el("div", "", root);
  note(root, "Look at the dotted diagonal x₁ = x₂: the fermion density is exactly zero there (an exchange hole), while bosons pile up on it. The separation plot shows the same thing: fermions are rarely found close together, bosons often. This exchange effect is not a real force. It comes purely from symmetry, yet it underlies chemical bonding, ferromagnetism and the stability of matter.");
  const x = linspace(0, 1, 140);
  function draw() {
    const { a, b } = s, same = a === b;
    // z[i][j] at (x₁ = x[j], x₂ = x[i])
    const dist = x.map((x2) => x.map((x1) => (iw(a, x1) * iw(b, x2)) ** 2));
    const bos = x.map((x2) => x.map((x1) => (same ? (iw(a, x1) * iw(a, x2)) ** 2 : ((iw(a, x1) * iw(b, x2) + iw(b, x1) * iw(a, x2)) ** 2) / 2)));
    const fer = x.map((x2) => x.map((x1) => (same ? 0 : ((iw(a, x1) * iw(b, x2) - iw(b, x1) * iw(a, x2)) ** 2) / 2)));
    const all = [dist, bos, fer], zmax = Math.max(...all.map((d) => Math.max(...d.flat())));
    if (t1.classList.contains("on")) all.forEach((d, i) => {
      const p = maps[i];
      p.clear();
      p.heat(x, x, d, inkColor, zmax);
      p.line([0, 1], [0, 1], { color: C.amber, width: 1.6, dash: "2 3" });
    });
    else {
      const bins = linspace(0, 1, 41), w = bins[1] - bins[0], mid = bins.slice(1).map((v, i) => 0.5 * (v + bins[i]));
      const hist = (d: number[][]) => { const h = new Array(40).fill(0); d.forEach((row, i) => row.forEach((v, j) => { h[Math.min(39, Math.floor(Math.abs(x[j] - x[i]) / w))] += v; })); const tot = h.reduce((q, v) => q + v, 0); return tot ? h.map((v) => v / (tot * w)) : null; };
      const H: [number[] | null, string, string, string | undefined][] = [[hist(dist), "distinguishable", C.muted, undefined], [hist(bos), "bosons", C.cyan, "rgba(31,111,168,0.10)"], [hist(fer), "fermions", C.pink, "rgba(209,73,91,0.10)"]];
      const ym = Math.max(...H.flatMap(([h]) => h ?? [0])) * 1.08;
      hp.setRange([0, 1], [0, ym]); hp.clear();
      for (const [h, , col, fill] of H) if (h) hp.line(mid, h, { color: col, width: 3, fill });
      hp.legend(H.filter(([h]) => h).map(([, n, c]) => ({ label: n, color: c })));
    }
    const sep = (d: number[][]) => { let s1 = 0, s0 = 0; d.forEach((row, i) => row.forEach((v, j) => { s1 += (x[j] - x[i]) ** 2 * v; s0 += v; })); return s1 / Math.max(s0, 1e-12); };
    if (same) verdict(vd, "lose", "<b>Pauli exclusion:</b> two fermions cannot occupy the same state, so the antisymmetric wavefunction vanishes identically.");
    else vd.innerHTML = "";
    stats(st, [["⟨(x₁−x₂)²⟩ distinguishable", sep(dist).toFixed(4), ""], ["⟨(x₁−x₂)²⟩ bosons", sep(bos).toFixed(4), "bunched closer"], ["⟨(x₁−x₂)²⟩ fermions", same ? "–" : sep(fer).toFixed(4), "pushed apart"]]);
  }
  draw();
}
