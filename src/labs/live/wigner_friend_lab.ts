// Wigner's friend: two descriptions of one sealed lab predict different results, until the environment leaks in.
import { C, Plot, controls, el, note, rng, slider, stats, tabs, tex } from "../kit";

function scene(eps: number) {
  const leak = 1 - eps;
  let s = `<svg viewBox="0 0 640 250" class="chart" role="img" aria-label="Wigner's friend">
  <rect x="8" y="8" width="624" height="234" rx="16" fill="#fbfaf6" stroke="#e6e2d8"/>
  <rect x="150" y="36" width="300" height="178" rx="14" fill="#fff" stroke="#1b1f24" stroke-width="2"/>
  <text x="300" y="60" text-anchor="middle" font-size="12" font-weight="600">sealed laboratory</text>
  <circle cx="230" cy="130" r="22" fill="#fff" stroke="${C.violet}" stroke-width="2"/><text x="230" y="135" text-anchor="middle" font-size="15" font-weight="600" fill="${C.violet}">F</text>
  <text x="230" y="172" text-anchor="middle" font-size="11" fill="#7d838c">friend</text>
  <circle cx="360" cy="130" r="13" fill="${C.amber}" stroke="#1b1f24" stroke-width="1.2"/><text x="360" y="165" text-anchor="middle" font-size="11" fill="#7d838c">qubit |+⟩</text>
  <line x1="255" y1="130" x2="340" y2="130" stroke="#1b1f24" stroke-width="1.4" stroke-dasharray="4 3"/><path d="M344,130 l-8,-4 v8 z" fill="#1b1f24"/>
  <text x="300" y="122" text-anchor="middle" font-size="10.5" fill="#7d838c">measures Z</text>`;
  for (let i = 0; i < Math.round(leak * 14); i++) { const a = (2 * Math.PI * i) / 14; s += `<circle cx="${300 + 190 * Math.cos(a) * 0.9}" cy="${125 + 105 * Math.sin(a) * 0.8}" r="3.5" fill="${C.pink}" opacity=".75"/>`; }
  s += `<text x="300" y="232" text-anchor="middle" font-size="11" fill="${leak > 0 ? C.pink : "#7d838c"}">environment records: ${Math.round(100 * leak)}%</text>
  <circle cx="560" cy="125" r="26" fill="#fff" stroke="${C.cyan}" stroke-width="2"/><text x="560" y="131" text-anchor="middle" font-size="16" font-weight="600" fill="${C.cyan}">W</text>
  <text x="560" y="170" text-anchor="middle" font-size="11" fill="#7d838c">Wigner asks:</text><text x="560" y="185" text-anchor="middle" font-size="11" fill="#7d838c">is the lab in |L⟩?</text>
  <line x1="532" y1="125" x2="462" y2="125" stroke="${C.cyan}" stroke-width="1.6"/><path d="M456,125 l9,-4.5 v9 z" fill="${C.cyan}"/></svg>`;
  return s;
}

export function mount(root: HTMLElement) {
  const [p] = tabs(root, [""]);
  const s = { eps: 1, n: 500 };
  const row = controls(p);
  slider(row, "How isolated is the lab? (overlap of the environment's records, 1 = perfectly sealed)", 0, 1, 0.05, s.eps, (v) => { s.eps = v; draw(); }, (v) => v.toFixed(2));
  slider(row, "Runs of Wigner's test", 50, 5000, 50, s.n, (v) => { s.n = v; draw(); });
  const sc = el("div", "", p);
  el("p", "labnote", p, "If the environment keeps records of what the friend saw, Wigner can no longer see the superposition.");
  const pl = new Plot(p, { w: 760, h: 330, x: [-0.6, 1.6], y: [0, 1.15], title: "How often Wigner's test answers 'yes'", xTicks: [{ v: 0, label: "unitary all the way" }, { v: 1, label: "collapse at the friend" }], yTicks: 0.25 });
  const st = el("div", "", p);
  tex(el("div", "texline", p), String.raw`|L\rangle=\tfrac1{\sqrt2}\big(|0\rangle|f_0\rangle+|1\rangle|f_1\rangle\big),\qquad p_{\rm yes}^{\rm unitary}=\tfrac12\big(1+\langle E_1|E_0\rangle\big),\qquad p_{\rm yes}^{\rm collapse}=\tfrac12`);
  note(p, "Perfectly sealed, the two descriptions disagree completely (1 versus ½). As the environment keeps records of the friend's result, the overlap ⟨E₁|E₀⟩ shrinks and the predictions merge: decoherence hides the difference. It does not tell us which description was right.");
  function draw() {
    sc.innerHTML = scene(s.eps);
    const pu = 0.5 * (1 + s.eps), pc = 0.5, r = rng(Math.round(s.eps * 100) + s.n);
    let yu = 0, yc = 0;
    for (let k = 0; k < s.n; k++) { if (r() < pu) yu++; if (r() < pc) yc++; }
    pl.clear();
    pl.bars([0, 1], [yu / s.n, yc / s.n], { colors: [C.cyan, C.violet], labels: [`${yu}/${s.n}`, `${yc}/${s.n}`], barWidth: 0.55 });
    for (const [x, y] of [[0, pu], [1, pc]]) pl.line([x - 0.36, x + 0.36], [y, y], { color: C.amber, width: 3.5 });
    pl.legend([{ label: "prediction", color: C.amber }]);
    stats(st, [["unitary prediction", pu.toFixed(3), "½(1 + overlap)"], ["collapse prediction", "0.500", "a coin-toss mixture"], ["difference", (pu - pc).toFixed(3), "the measurement problem, made testable"]]);
  }
  draw();
}
