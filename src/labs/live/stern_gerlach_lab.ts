// Stern–Gerlach sequencer: up to three magnets at any angle, choose which beam to keep, and count atoms.
import { C, Plot, bench, button, controls, el, linspace, note, seg, select, slider, stats, tabs, tex, verdict } from "../kit";

const axisName = (a: number) => ({ 0: "Z", 90: "X", 180: "−Z", 270: "−X" } as Record<number, string>)[((a % 360) + 360) % 360] ?? `${a}°`;
const PRESETS: Record<string, [number, number[], ("+" | "−")[]]> = {
  "Z then Z": [2, [0, 0, 0], ["+", "+"]],
  "Z then X": [2, [0, 90, 0], ["+", "+"]],
  "Z, X, then Z again": [3, [0, 90, 0], ["+", "+"]],
  "Z then an upside-down magnet": [2, [0, 180, 0], ["+", "+"]],
  "Z then a magnet tilted 60°": [2, [0, 60, 0], ["+", "+"]],
};
function binomial(n: number, p: number) { let k = 0; for (let i = 0; i < n; i++) if (Math.random() < p) k++; return k; }
type Stage = { label: string; angle: number; nIn: number; nUp: number; nDn: number; keep: "+" | "−" | null };

function diagram(stages: Stage[], N: number): string {
  const W = 780, H = 230, cy = 112, mw = 74, mh = 76, gap = (W - 150) / Math.max(stages.length, 1);
  const bw = (n: number) => 1.2 + (10 * n) / Math.max(N, 1);
  let s = `<svg viewBox="0 0 ${W} ${H}" class="chart" role="img" aria-label="Stern–Gerlach magnets and beams">`;
  s += `<rect x="12" y="${cy - 26}" width="54" height="52" rx="10" fill="#f1eee6" stroke="#b9b3a5"/><text x="39" y="${cy + 4}" text-anchor="middle" font-size="12" fill="#4a5059">oven</text>`;
  let x = 66, y = cy;
  stages.forEach((st, i) => {
    const mx = 100 + i * gap;
    s += `<path d="M${x},${y} C${(x + mx) / 2},${y} ${(x + mx) / 2},${cy} ${mx},${cy}" stroke="${C.cyan}" stroke-width="${bw(st.nIn)}" fill="none" stroke-linecap="round"/>`;
    s += `<rect x="${mx}" y="${cy - mh / 2}" width="${mw}" height="${mh}" rx="10" fill="#fff" stroke="#1b1f24" stroke-width="1.4"/>`;
    s += `<path d="M${mx + 10},${cy - mh / 2 + 10} h${mw - 20} l-${(mw - 20) / 2},16 z" fill="${C.pink}" opacity=".85"/><path d="M${mx + 10},${cy + mh / 2 - 10} h${mw - 20} l-${(mw - 20) / 2},-12 z" fill="${C.cyan}" opacity=".85"/>`;
    s += `<text x="${mx + mw / 2}" y="${cy + 5}" text-anchor="middle" font-size="14" font-weight="700" fill="#1b1f24">${st.label}</text>`;
    const ox = mx + mw, upY = cy - 46, dnY = cy + 46, ex = Math.min(ox + gap - mw - 6, ox + 90);
    for (const [ny, n, sign] of [[upY, st.nUp, "+"], [dnY, st.nDn, "−"]] as [number, number, string][]) {
      const blocked = st.keep !== null && st.keep !== sign;
      const endX = blocked ? ox + 46 : st.keep === null ? W - 40 : ex;
      s += `<path d="M${ox},${cy} C${ox + 22},${cy} ${ox + 22},${ny} ${ox + 44},${ny} L${endX},${ny}" stroke="${sign === "+" ? C.pink : C.cyan}" stroke-width="${bw(n)}" fill="none" stroke-linecap="round" opacity="${n ? 1 : 0.25}"/>`;
      s += `<text x="${ox + 50}" y="${ny + (sign === "+" ? -9 : 17)}" font-size="12" fill="#4a5059"><tspan font-weight="700">${sign}</tspan> ${n}</text>`;
      if (blocked) s += `<rect x="${ox + 46}" y="${ny - 10}" width="6" height="20" rx="1.5" fill="#1b1f24"/>`;
      if (!blocked && st.keep === null) s += `<rect x="${W - 40}" y="${ny - 18}" width="8" height="36" rx="2" fill="#d4cfc2"/>`;
      if (!blocked && st.keep !== null) { x = endX; y = ny; }
    }
  });
  s += `<text x="${W - 36}" y="${H - 10}" text-anchor="middle" font-size="11" fill="#7d838c">screen</text></svg>`;
  return s;
}

export function mount(root: HTMLElement) {
  const [p1, p2] = tabs(root, ["The experiment", "Why cos²(θ/2)?"]);
  const s = { n: 3, N: 1000, ang: [0, 90, 0], keep: ["+", "+"] as ("+" | "−")[] };
  let shot = 0;
  const rig = bench(p1, () => import("../scenes/stern_gerlach"), { mags: [] as Stage[], N: s.N, shot }, { title: "Stern–Gerlach bench", line: "Silver atoms fly from the oven through shaped magnets. Turn one and the split turns with it." });
  el("div", "ctl-l", p1, "Famous set-ups");
  const pre = el("div", "btnrow", p1);
  const top = controls(p1);
  const nSeg = seg(top, "Number of magnets", [1, 2, 3], s.n, (v) => { s.n = v; build(); });
  select(top, "Atoms from the oven", ["100", "200", "500", "1000", "2000", "5000"], "1000", (v) => { s.N = +v; draw(); });
  const mags = controls(p1);
  const fire = el("div", "btnrow", p1);
  button(fire, "Fire the oven again", () => draw(), true);
  const dia = el("div", "", p1);
  el("p", "labnote", p1, "Beam thickness is proportional to the number of atoms. Each magnet sorts atoms into spin up (+) or spin down (−) along its own axis; a blocked beam ends at a black stop.");
  const tbl = el("div", "", p1), st = el("div", "", p1), vd = el("div", "", p1);
  note(p1, "Rule used for every magnet: an atom whose spin points along the kept axis of the previous magnet comes out + from a magnet tilted by θ with probability cos²(θ/2). Atoms from the oven are unpolarised, so the first magnet always splits the beam 50:50.");
  for (const name of Object.keys(PRESETS)) button(pre, name, () => { const [n, a, k] = PRESETS[name]; s.n = n; s.ang = [...a]; s.keep = [...k]; nSeg.set(n); build(); });

  function build() {
    mags.innerHTML = "";
    for (let i = 0; i < s.n; i++) {
      const col = el("div", "ctl", mags);
      slider(col, `Magnet ${i + 1}: axis angle from Z`, 0, 345, 15, s.ang[i], (v) => { s.ang[i] = v; draw(); }, (v) => `${v}° (${axisName(v)})`);
      if (i < s.n - 1) seg(col, `After magnet ${i + 1}, keep`, ["+", "−"] as ("+" | "−")[], s.keep[i], (v) => { s.keep[i] = v; draw(); });
    }
    draw();
  }
  function draw() {
    const stages: Stage[] = [], theory: number[] = [];
    let nIn = s.N, sPrev: number | null = null, aPrev = 0;
    for (let i = 0; i < s.n; i++) {
      const a = s.ang[i];
      const pUp = sPrev === null ? 0.5 : 0.5 * (1 + sPrev * Math.cos(((a - aPrev) * Math.PI) / 180));
      const nUp = binomial(nIn, pUp), nDn = nIn - nUp;
      const keep = i < s.n - 1 ? s.keep[i] : null;
      stages.push({ label: axisName(a), angle: a, nIn, nUp, nDn, keep });
      theory.push(pUp);
      if (keep) { sPrev = keep === "+" ? 1 : -1; nIn = keep === "+" ? nUp : nDn; aPrev = a; }
    }
    dia.innerHTML = diagram(stages, s.N); rig.set({ mags: stages, N: s.N, shot: ++shot });
    tbl.innerHTML = `<table class="res"><tr><th>magnet</th><th>axis</th><th>atoms in</th><th>+ out</th><th>− out</th><th>Born P(+)</th><th>measured</th></tr>${stages.map((x, i) => `<tr><td>${i + 1}</td><td>${x.label}</td><td>${x.nIn}</td><td>${x.nUp}</td><td>${x.nDn}</td><td>${theory[i].toFixed(3)}</td><td>${(x.nIn ? x.nUp / x.nIn : 0).toFixed(3)}</td></tr>`).join("")}</table>`;
    let frac = 1;
    stages.slice(0, -1).forEach((x, i) => (frac *= x.keep === "+" ? theory[i] : 1 - theory[i]));
    const last = stages[stages.length - 1], tl = theory[theory.length - 1];
    stats(st, [["Reaching the screen", `${last.nIn} of ${s.N}`, `Born rule: ${(100 * frac).toFixed(1)}% of the oven`], ["Final + : −", `${last.nUp} : ${last.nDn}`, `Born rule ${tl.toFixed(2)} : ${(1 - tl).toFixed(2)}`]]);
    const show = s.n === 3 && s.ang[0] % 360 === s.ang[2] % 360 && s.keep[0] === "+" && last.nDn > 0 && Math.abs(Math.cos(((s.ang[1] - s.ang[0]) * Math.PI) / 180)) < 0.99;
    verdict(vd, show ? "info" : "", `<b>The middle magnet erased the first answer.</b> Atoms that left magnet 1 as ${axisName(s.ang[0])}+ now come out ${axisName(s.ang[2])}− about ${Math.round(100 * (1 - tl))}% of the time. Measuring along a different axis in between destroyed the information.`);
  }
  build();

  // theory tab
  const pl = new Plot(p2, { w: 760, h: 360, x: [0, 360], y: [0, 1.12], title: "Probability of + for a spin-up atom entering a magnet tilted by θ", xLabel: "angle θ between the two magnets (°)", yLabel: "P(+)", xTicks: 45 });
  const th = linspace(0, 360, 361);
  pl.line(th, th.map((t) => Math.cos((t * Math.PI) / 360) ** 2), { color: C.amber, width: 3, fill: "rgba(217,142,43,0.10)" });
  for (const [a, lab] of [[0, "same axis: always +"], [90, "X after Z: 50:50"], [180, "upside down: never +"]] as [number, string][]) {
    const y = Math.cos((a * Math.PI) / 360) ** 2;
    pl.point(a, y, { size: 6, color: C.text });
    pl.text(a + (a < 150 ? 8 : -8), y + 0.07, lab, { anchor: a < 150 ? "start" : "end", size: 12 });
  }
  tex(el("div", "texline", p2), String.raw`P_\pm=\tfrac12\big(\mathbb 1\pm\hat n\cdot\vec\sigma\big),\qquad p(+)=\langle\uparrow_z|P_+|\uparrow_z\rangle=\tfrac12\big(1+\cos\theta\big)=\cos^2\tfrac\theta2`);
  note(p2, "The halving of the angle is the Bloch-sphere half-angle: a magnet turned upside down (θ = 180°) measures the orthogonal state, which is why it never lets a + atom through as +.");
}
