// Hidden arrows (Kochen–Specker qubit model) and Spekkens' toy bit: outcomes fixed in advance, quantum statistics anyway.
import { C, Plot, type V3, View3D, button, cols, controls, el, linspace, note, plane, rng, select, slider, stats, tabs } from "../kit";

const TOY: Record<string, number[]> = { "|0⟩": [1, 2], "|1⟩": [3, 4], "|+⟩": [1, 3], "|−⟩": [2, 4], "|+i⟩": [1, 4], "|−i⟩": [2, 3] };
const TOYM: Record<string, number[][]> = { "Z (rows)": [[1, 2], [3, 4]], "X (columns)": [[1, 3], [2, 4]], "Y (diagonals)": [[1, 4], [2, 3]] };

function grid(shaded: number[], partition: number[][] | null, hi: number[] | null, title: string, cap: string) {
  const pos: Record<number, [number, number]> = { 1: [20, 40], 2: [110, 40], 3: [20, 130], 4: [110, 130] };
  let s = `<svg viewBox="0 0 220 258" class="chart"><text x="110" y="22" text-anchor="middle" font-size="13" font-weight="600" fill="#1b1f24">${title}</text>`;
  for (const k of [1, 2, 3, 4]) {
    const [x, y] = pos[k];
    s += `<rect x="${x}" y="${y}" width="86" height="86" rx="10" fill="${shaded.includes(k) ? "rgba(31,111,168,0.18)" : "#fbfaf6"}" stroke="#b9b3a5"/>`;
    s += `<text x="${x + 10}" y="${y + 20}" font-size="11" fill="#7d838c">${k}</text>`;
    if (hi?.includes(k)) s += `<circle cx="${x + 43}" cy="${y + 47}" r="15" fill="${C.amber}" stroke="#1b1f24"/>`;
  }
  if (partition) {
    for (const part of partition) {
      const xs = part.map((k) => pos[k][0]), ys = part.map((k) => pos[k][1]);
      if (part[0] + 3 === part[1] || (part[0] === 2 && part[1] === 3)) {
        // diagonal pair: outline each cell
        for (const k of part) s += `<rect x="${pos[k][0] - 4}" y="${pos[k][1] - 4}" width="94" height="94" rx="13" fill="none" stroke="${C.violet}" stroke-dasharray="5 4" stroke-width="2"/>`;
      } else {
        const x0 = Math.min(...xs) - 4, y0 = Math.min(...ys) - 4, x1 = Math.max(...xs) + 90, y1 = Math.max(...ys) + 90;
        s += `<rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}" rx="13" fill="none" stroke="${C.violet}" stroke-dasharray="5 4" stroke-width="2"/>`;
      }
    }
  }
  // the caption goes on two lines when it is too long for one
  const words = cap.split(" "), lines = [""]; for (const w of words) { if ((lines[lines.length - 1] + w).length > 36) lines.push(""); lines[lines.length - 1] += `${w} `; }
  return s + lines.map((l, i) => `<text x="110" y="${237 + 13 * i}" text-anchor="middle" font-size="10.5" fill="#646a72">${l.trim()}</text>`).join("") + "</svg>";
}

export function mount(root: HTMLElement) {
  const [p1, p2, p3] = tabs(root, ["Run the model", "Why it works: shadows", "Spekkens' toy bit"]);
  const s = { g: 60, N: 300 };
  let lam: V3[] = [], plus: boolean[] = [];
  const sample = () => {
    const r = rng(7 + s.g);
    lam = Array.from({ length: s.N }, () => { const rr = Math.sqrt(r()), ph = 2 * Math.PI * r(), x = rr * Math.cos(ph), y = rr * Math.sin(ph); return [x, y, Math.sqrt(Math.max(0, 1 - x * x - y * y))] as V3; });
    const m: V3 = [Math.sin((s.g * Math.PI) / 180), 0, Math.cos((s.g * Math.PI) / 180)];
    plus = lam.map((l) => l[0] * m[0] + l[1] * m[1] + l[2] * m[2] > 0);
  };
  const ctlRows = [p1, p2].map((p) => controls(p));
  const sliders = ctlRows.map((row) => ({
    g: slider(row, "Angle γ between the prepared state and the measurement axis", 0, 180, 5, s.g, (v) => { s.g = v; sync(); }, (v) => `${v}°`),
    n: select(row, "Hidden arrows sampled", ["50", "100", "300", "1000", "3000"], "300", (v) => { s.N = +v; sync(); }),
  }));
  function sync() { sliders.forEach((x) => { x.g.set(s.g); x.n.set(String(s.N)); }); sample(); draw1(); draw2(); }

  // tab 1
  const [L1, R1] = cols(p1, [1.2, 1]);
  const v3 = new View3D(L1, 440);
  const run = new Plot(R1, { w: 480, h: 300, x: [1, 300], y: [0, 1.05], title: "Deterministic answers, quantum statistics", xLabel: "hidden arrows sampled" });
  const st1 = el("div", "", R1);
  note(p1, "Preparing |0⟩ throws a hidden arrow somewhere on the northern hemisphere (denser near the pole). Measuring along m̂ answers +1 exactly when the arrow lies on m̂'s side of the dashed great circle. No randomness at measurement time, and still the Born rule.");
  function draw1() {
    const g = (s.g * Math.PI) / 180, m: V3 = [Math.sin(g), 0, Math.cos(g)], u: V3 = [Math.cos(g), 0, -Math.sin(g)];
    v3.clear();
    v3.points(lam, plus.map((p) => (p ? C.amber : C.violet)), 2.6);
    v3.line(linspace(0, 2 * Math.PI, 160).map((t) => [Math.sin(t) * u[0], Math.cos(t), Math.sin(t) * u[2]] as V3), C.cyan, 2.5, [6, 5]);
    v3.arrow([0, 0, 0], [0, 0, 1.3], C.text, 3.5, "state n̂");
    v3.arrow([0, 0, 0], [1.3 * m[0], 0, 1.3 * m[2]], C.cyan, 3.5, "measure m̂");
    v3.draw();
    const pq = 0.5 * (1 + Math.cos(g));
    let c = 0;
    const ys = plus.map((p, i) => (c += p ? 1 : 0) / (i + 1));
    run.setRange([1, s.N], [0, 1.05]); run.clear();
    run.hline(pq, { color: C.text, label: `quantum ½(1+cos γ) = ${pq.toFixed(3)}` });
    run.line(ys.map((_, i) => i + 1), ys, { color: C.amber, width: 2.5 });
    stats(st1, [["model: fraction +1", (c / s.N).toFixed(3), `${s.N} arrows`], ["quantum prediction", pq.toFixed(3), "|⟨m̂|n̂⟩|² = ½(1 + cos γ)"]]);
  }

  // tab 2
  const [L2, R2] = cols(p2, [1.3, 1]);
  const pl = plane(L2, 1.25, "Looking down from the north pole: each arrow's shadow on the equator disk", 460);
  const st2 = el("div", "", R2);
  note(R2, "Weighting by cos θ is the same as spreading shadows uniformly over the disk, so a probability is just a shaded area divided by π. The +1 region casts the half disk plus a half ellipse, and the areas add up to exactly the quantum answer.");
  function draw2() {
    const cg = Math.cos((s.g * Math.PI) / 180), y = linspace(-1, 1, 200);
    pl.clear();
    const t = linspace(0, 2 * Math.PI, 200);
    pl.line(t.map(Math.cos), t.map(Math.sin), { color: C.text, width: 1.6 });
    const rb = y.map((v) => Math.sqrt(1 - v * v)), lb = y.map((v) => -cg * Math.sqrt(1 - v * v));
    pl.poly([...rb, ...lb.slice().reverse()], [...y, ...y.slice().reverse()], { fill: "rgba(217,142,43,0.22)", color: C.amber, width: 2 });
    pl.line(lb, y, { color: C.cyan, width: 3, dash: "6 5" });
    lam.forEach((l, i) => pl.point(l[0], l[1], { size: 2.4, color: plus[i] ? C.amber : C.violet, stroke: "none" }));
    pl.text(-0.05, 1.13, "half-ellipse, semi-axes 1 and cos γ", { color: C.cyan, size: 12 });
    stats(st2, [["half disk", (Math.PI / 2).toFixed(3), "area π/2"], ["half ellipse", `${cg >= 0 ? "+" : "−"}${Math.abs((Math.PI / 2) * cg).toFixed(3)}`, "area (π/2)·cos γ"], ["shaded ÷ π", (0.5 * (1 + cg)).toFixed(3), "= ½(1 + cos γ)"]]);
  }

  // tab 3: Spekkens' toy bit
  {
    el("p", "labnote", p3, "Four hidden states in a 2×2 grid. You may know only <b>which pair</b> the system is in, never which cell.");
    const t = { s: "|0⟩", m: "X (columns)" };
    const row = controls(p3);
    select(row, "Prepared state (a pair of cells)", Object.keys(TOY), t.s, (v) => { t.s = v; play(); });
    select(row, "Measurement (a way to split the grid)", Object.keys(TOYM), t.m, (v) => { t.m = v; play(); });
    button(el("div", "btnrow", p3), "Prepare and measure", () => play(), true);
    const [a, b, c] = cols(p3, [1, 1, 1]);
    const tbl = el("div", "", p3);
    tbl.innerHTML = `<table class="res"><tr><th>state</th><th>P(+) for Z</th><th>P(+) for X</th><th>P(+) for Y</th></tr>${Object.entries(TOY).map(([n, cs]) => `<tr><td>${n}</td>${Object.values(TOYM).map((p) => `<td>${(cs.filter((k) => p[0].includes(k)).length / 2).toFixed(1)}</td>`).join("")}</tr>`).join("")}</table>`;
    note(p3, "These probabilities (0, ½ or 1) are exactly the quantum ones for the six states |0⟩, |1⟩, |±⟩, |±i⟩. The forced reshuffling after a measurement reproduces the Stern–Gerlach puzzle: Z, then X, then Z gives a fresh 50:50.");
    function play() {
      const cells = TOY[t.s], lamC = cells[Math.floor(Math.random() * 2)], parts = TOYM[t.m];
      const k = parts[0].includes(lamC) ? 0 : 1, after = parts[k][Math.floor(Math.random() * 2)];
      a.innerHTML = grid(cells, null, [lamC], `prepared ${t.s}`, "shaded: what you know · amber: the hidden truth");
      b.innerHTML = grid(parts[k], parts, null, `${t.m[0]} outcome ${k === 0 ? "+" : "−"}`, "dashed: the two answers this measurement can give");
      c.innerHTML = grid(parts[k], null, [after], "after: scrambled", "the hidden cell is reshuffled inside the found pair");
    }
    play();
  }
  sample(); draw1(); draw2();
}
