// g − 2, order by order: add QED's loop corrections to the electron's magnet until theory meets experiment to 10⁻¹².
import { C, Plot, bench, cols, controls, el, note, select, slider, stats, tabs, toggle } from "../kit";
import { arrowLine, wavy } from "../qft";

const COEF = [0.5, -0.328478965579193, 1.181241456587, -1.9122457649, 6.737], NDIAG = [1, 7, 72, 891, 12672];
const A_EXP = 0.00115965218059, A_ERR = 0.00000000000013, A_OTHER = 2.7475e-12 + 1.693e-12 + 0.0305e-12;
const ALPHAS: Record<string, number> = { "α from caesium recoil (2018): 1/137.035999046": 137.035999046, "α from rubidium recoil (2020): 1/137.035999206": 137.035999206 };

function vertexSvg() {
  const dot = (x: number, y: number) => `<circle cx="${x}" cy="${y}" r="4" fill="${C.text}"/>`, t = (x: number, y: number, s: string, size: number, col: string, w = 400) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" font-weight="${w}" fill="${col}">${s}</text>`;
  return `<svg viewBox="0 0 640 190" class="chart" role="img" aria-label="Electron–photon vertex at tree level and one loop">
  <rect x="6" y="6" width="628" height="178" rx="14" fill="${C.paper}" stroke="${C.line}"/>
  ${arrowLine(60, 160, 150, 95, C.text)}${arrowLine(150, 95, 240, 160, C.text)}${wavy(150, 95, 150, 25, C.pink, 4, 5)}${dot(150, 95)}${t(150, 182, "Dirac: g = 2", 12, C.muted)}
  ${arrowLine(380, 165, 470, 95, C.text)}${arrowLine(470, 95, 560, 165, C.text)}${wavy(470, 95, 470, 25, C.pink, 4, 5)}
  ${wavy(410, 141, 530, 141, C.cyan, 4, 8)}${dot(470, 95)}${dot(410, 141)}${dot(530, 141)}${t(470, 182, "Schwinger: + α/2π", 12, C.violet, 600)}${t(320, 104, "→", 26, C.muted)}
</svg>`;
}

export function mount(root: HTMLElement) {
  const [p] = tabs(root, [""]);
  const rig = bench(p, () => import("../scenes/penning"), { a: 0.00116, txt: "", loops: 5 }, { title: "One electron in a trap", line: "It circles in a magnetic field, and its spin turns slightly faster than it does: that is g − 2." });
  el("div", "", p).innerHTML = vertexSvg();
  el("p", "labnote", p, "Left: an electron (black) meets a magnetic photon (pink). Right: the electron also emits and re-absorbs a virtual photon (blue) around the vertex, making its magnet slightly stronger.");
  const names = Object.keys(ALPHAS), s = { n: 5, alab: names[1], other: true };
  const row = controls(p);
  slider(row, "Loops included", 1, 5, 1, s.n, (v) => { s.n = v; draw(); });
  select(row, "Value of the fine-structure constant", names, s.alab, (v) => { s.alab = v; draw(); });
  toggle(controls(p), "Add the non-QED pieces (heavier particles in loops, hadrons, W and Z)", true, (v) => { s.other = v; draw(); });
  const [L, R] = cols(p, [1.1, 1]);
  const labels = ["1 loop", "2 loops", "3 loops", "4 loops", "5 loops", "μ, τ, hadrons, weak"];
  const bp = new Plot(L, { w: 460, h: 420, x: [-0.6, 5.6], y: [1e-14, 10 ** -1.6], yLog: true, title: "Size of each contribution (blue +, pink −)", yLabel: "|contribution| to a_e", xTicks: labels.map((l, i) => ({ v: i, label: l.replace(" loops", "").replace(" loop", "").replace("μ, τ, hadrons, weak", "other") })), margin: { l: 56, r: 12, t: 34, b: 30 } });
  const cp = new Plot(R, { w: 400, h: 420, x: [0.6, 5.4], y: [10 ** -13.5, 1e-5], yLog: true, title: "|theory − experiment| after each order", xLabel: "loops", yLabel: "difference", xTicks: [1, 2, 3, 4, 5].map((v) => ({ v, label: String(v) })) });
  const digits = el("div", "", p), st = el("div", "", p);
  digits.style.cssText = "font-family:var(--mono, 'JetBrains Mono Variable', monospace);font-size:1.05rem;line-height:1.7;margin:10px 0;padding:10px 14px;background:#f6f4ee;border-radius:10px;overflow-x:auto;white-space:nowrap";
  note(p, "Each extra loop multiplies the contribution by roughly α/π ≈ 1/430. Five loops (12 672 diagrams, decades of work by Kinoshita and collaborators) bring theory and the 2023 Northwestern measurement together to about one part in a trillion; a second independent five-loop calculation differs slightly, by less than the measurement error. The two best measurements of α itself (caesium and rubidium atom recoil) disagree with each other by several standard deviations: switch between them and watch the comparison shift. g − 2 is now a test of α as much as of QED.");
  function draw() {
    const x = 1 / (Math.PI * ALPHAS[s.alab]), terms = COEF.map((c, n) => c * x ** (n + 1));
    const th = terms.slice(0, s.n).reduce((a, b) => a + b, 0) + (s.other ? A_OTHER : 0), diff = th - A_EXP; rig.set({ a: th, txt: th.toFixed(9), loops: s.n });
    bp.clear();
    bp.hline(A_ERR, { color: C.red, label: "measurement error", anchor: "end" });
    const ys = [...terms.map(Math.abs), A_OTHER], colsB = [...terms.map((t) => (t > 0 ? C.cyan : C.pink)), C.amber];
    bp.bars([0, 1, 2, 3, 4, 5], ys, { colors: colsB, opacity: 0.95 });
    ys.forEach((y, i) => {
      const on = i < 5 ? i < s.n : s.other;
      if (on) bp.poly([i - 0.35, i + 0.35, i + 0.35, i - 0.35], [1e-15, 1e-15, y, y], { color: C.text, width: 2 });
      bp.text(i, y * 3, i < 5 ? `${terms[i] > 0 ? "+" : "−"}${Math.abs(terms[i]).toExponential(2)}` : `+${A_OTHER.toExponential(1)}`, { size: 10, color: C.ink2 });
    });
    const cum = [1, 2, 3, 4, 5].map((n) => Math.abs(terms.slice(0, n).reduce((a, b) => a + b, 0) + (s.other && n === 5 ? A_OTHER : 0) - A_EXP));
    cp.clear();
    cp.poly([0.6, 5.4, 5.4, 0.6], [1e-16, 1e-16, A_ERR, A_ERR], { fill: "rgba(42,143,102,0.14)" });
    cp.line([1, 2, 3, 4, 5], cum, { color: C.violet, width: 3 });
    cum.forEach((v, i) => cp.point(i + 1, v, { size: 5, color: C.violet }));
    cp.point(s.n, Math.abs(diff), { size: 7.5, color: C.amber, stroke: C.text });
    const thS = th.toFixed(14), exS = A_EXP.toFixed(14);
    let same = 0;
    while (same < thS.length && thS[same] === exS[same]) same++;
    digits.innerHTML = `theory&nbsp;&nbsp;&nbsp;&nbsp; <b>${thS.slice(0, same)}</b><span style="color:${C.pink}">${thS.slice(same)}</span><br>experiment <b>${exS.slice(0, same)}</b><span style="color:${C.pink}">${exS.slice(same)}</span>`;
    const da = s.alab.includes("caesium") ? 0.23e-12 : 0.09e-12;
    stats(st, [["Theory − experiment", `${diff >= 0 ? "+" : "−"}${Math.abs(diff * 1e12).toFixed(2)} × 10⁻¹²`, `errors: experiment ±${(A_ERR * 1e12).toFixed(2)}, from α ±${(da * 1e12).toFixed(2)} (× 10⁻¹²)`], ["Diagrams at this order", NDIAG[s.n - 1].toLocaleString("en"), "1, 7, 72, 891, 12 672"], ["Digits that agree", String(Math.max(0, same - 2)), "after the decimal point"]]);
  }
  draw();
}
