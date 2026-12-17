// Helicity versus chirality: spin along the motion and handedness of the field agree only at the speed of light.
import { C, Plot, cols, controls, el, note, slider, stats, tabs, verdict } from "../kit";

const M_E = 0.51099895, M_MU = 105.6583755, M_PI = 139.57039; // MeV

function pionSvg() {
  const arrow = (x1: number, x2: number, y: number, col: string, w: number) => { const d = x2 > x1 ? 1 : -1; return `<line x1="${x1}" y1="${y}" x2="${x2 - d * 6}" y2="${y}" stroke="${col}" stroke-width="${w}"/><path d="M${x2 - d * 10} ${y - 5} L${x2} ${y} L${x2 - d * 10} ${y + 5}Z" fill="${col}"/>`; };
  const t = (x: number, y: number, s: string, size: number, col: string = C.text, extra = "") => `<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" fill="${col}" ${extra}>${s}</text>`;
  return `<svg viewBox="0 0 640 170" class="chart" role="img" aria-label="Pion decay to an antilepton and a neutrino">
  <rect x="6" y="6" width="628" height="158" rx="14" fill="${C.paper}" stroke="${C.line}"/>
  <circle cx="320" cy="80" r="20" fill="${C.amber}" stroke="${C.text}" stroke-width="1.4"/>${t(320, 85, "π⁺", 14, C.text, 'font-weight="600"')}${t(320, 128, "spin 0", 11, C.muted)}
  ${arrow(300, 140, 80, C.cyan, 2.4)}${arrow(340, 500, 80, C.violet, 2.4)}
  ${t(110, 70, "ℓ⁺", 15, C.cyan, 'font-weight="600"')}${t(530, 70, "ν", 15, C.violet, 'font-weight="600"')}
  ${arrow(100, 150, 104, C.text, 1.8)}${arrow(540, 490, 104, C.text, 1.8)}
  ${t(125, 124, "spin", 10, C.muted)}${t(515, 124, "spin", 10, C.muted)}
  ${t(320, 30, "spins must cancel, so the antilepton is forced to spin against its motion", 11.5, C.text, 'font-style="italic"')}
</svg>`;
}

export function mount(root: HTMLElement) {
  const [p1, p2] = tabs(root, ["Mix of handedness", "Why the pion prefers muons"]);
  let lp = 0;
  slider(controls(p1), "Momentum p / mc (log scale)", -2, 3, 0.05, lp, (v) => { lp = v; draw(); }, (v) => `10^${v.toFixed(2)}`);
  const [L, R] = cols(p1, [1, 1.2]);
  const bp = new Plot(L, { w: 380, h: 380, x: [-0.6, 1.6], y: [0, 1.15], title: "A helicity + electron, by chirality", yLabel: "probability", xTicks: [{ v: 0, label: "right-handed chirality" }, { v: 1, label: "left-handed chirality" }] });
  const cp = new Plot(R, { w: 440, h: 380, x: [0.01, 1000], y: [0, 1.02], xLog: true, title: "Chirality content vs momentum", xLabel: "p / mc", yLabel: "probability" });
  const st = el("div", "", p1);
  note(p1, "Chirality (the γ⁵ label) is what the weak force couples to; helicity (spin along momentum) is what you can see. For a massless particle they are the same thing. For a massive one, a helicity-+ state is mostly right-handed but contains a left-handed admixture (1 − v)/2: at rest it is half and half. A faster observer could even overtake the particle and see its helicity flip, but chirality would not change.");
  const pp = Array.from({ length: 300 }, (_, i) => 10 ** (-2 + (5 * i) / 299)), vv = pp.map((p) => p / Math.sqrt(1 + p * p));
  function draw() {
    const p = 10 ** lp, v = p / Math.sqrt(1 + p * p), Rh = (1 + v) / 2, Lh = (1 - v) / 2;
    bp.clear();
    bp.bars([0, 1], [Rh, Lh], { colors: [C.cyan, C.pink], labels: [Rh.toFixed(4), Lh.toFixed(4)] });
    cp.clear();
    cp.line(pp, vv.map((x) => (1 + x) / 2), { color: C.cyan, width: 3 });
    cp.line(pp, vv.map((x) => (1 - x) / 2), { color: C.pink, width: 3 });
    cp.vline(p, { color: C.amber, width: 2, dash: "" });
    cp.legend([{ label: "right-handed", color: C.cyan }, { label: "left-handed", color: C.pink }], "tl");
    stats(st, [["Speed v/c", v.toFixed(6), "p/E"], ["Wrong-chirality part", Lh.toExponential(2), "(1 − v)/2 ≈ m²/4p² when fast"], ["Helicity", "+½", "but not Lorentz invariant if m > 0"]]);
  }
  draw();
  el("div", "", p2).innerHTML = pionSvg();
  el("p", "labnote", p2, "A spinless pion decays to an antilepton and a neutrino flying apart. The W only makes a left-handed neutrino and a right-handed antilepton chirality, but angular momentum forces the antilepton into the 'wrong' helicity.");
  const width = (ml: number) => ml ** 2 * (M_PI ** 2 - ml ** 2) ** 2, ratio = width(M_E) / width(M_MU);
  const [L2, R2] = cols(p2, [1, 1]);
  const rp = new Plot(L2, { w: 380, h: 360, x: [-0.6, 1.6], y: [1e-5, 4], yLog: true, title: "Decay rates (muon channel = 1)", yLabel: "relative rate", xTicks: [{ v: 0, label: "π → μν" }, { v: 1, label: "π → eν" }] });
  rp.bars([0, 1], [1, ratio], { colors: [C.violet, C.cyan] });
  rp.text(0, 1.6, "1", { size: 11, color: C.ink2 }); rp.text(1, ratio * 1.6, ratio.toExponential(3), { size: 11, color: C.ink2 });
  stats(el("div", "", R2), [["Predicted Γ(eν)/Γ(μν)", ratio.toExponential(3), "(m_e/m_μ)² × phase-space factor"], ["Measured", "1.230 × 10⁻⁴", "PIENU 2015 (radiative corrections bring theory to 1.235 × 10⁻⁴)"], ["Naive phase space alone", (((M_PI ** 2 - M_E ** 2) / (M_PI ** 2 - M_MU ** 2)) ** 2).toFixed(2), "would favour the electron"]]);
  verdict(el("div", "", p2), "win", "<b>Helicity suppression.</b> The electron is so light that it is almost purely chirality-right in the helicity the decay needs, so the W can barely produce it: the rate carries a factor m_e². Although the electron channel has far more phase space, the pion decays to a muon 99.988% of the time. This was a key early clue that the weak force is V − A, coupling only to left-handed chirality.");
}
