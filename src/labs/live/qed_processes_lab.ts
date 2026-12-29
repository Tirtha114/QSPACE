// e⁺e⁻ → μ⁺μ⁻ and Compton: angular shapes, cross-sections, counting quark colours, and Klein–Nishina.
import { C, Plot, bench, cols, controls, el, linspace, note, seg, slider, stats, tabs, toggle, verdict } from "../kit";
import { gfmt, mirrored, polarGrid } from "../qft";

const ALPHA = 1 / 137.035999, GEV2_NB = 0.3893794e6, M_MU = 105.6583755 / 1000;
const QUARKS: [string, number, number][] = [["u", 2 / 3, 0.0022], ["d", -1 / 3, 0.0047], ["s", -1 / 3, 0.095], ["c", 2 / 3, 1.27], ["b", -1 / 3, 4.18]];
/** dσ/dΩ in units of r_e² for photon energy k = ω/m and cos θ = c. */
const kleinNishina = (k: number, c: number) => { const r = 1 / (1 + k * (1 - c)); return 0.5 * r * r * (r + 1 / r - (1 - c * c)); };
/** Total Klein–Nishina cross-section in units of the Thomson value. */
const knTotal = (k: number) => 0.75 * (((1 + k) / k ** 3) * ((2 * k * (1 + k)) / (1 + 2 * k) - Math.log(1 + 2 * k)) + Math.log(1 + 2 * k) / (2 * k) - (1 + 3 * k) / (1 + 2 * k) ** 2);
const sigmaMuMu = (rs: number) => { const s = rs * rs, b = Math.sqrt(Math.max(0, 1 - (4 * M_MU * M_MU) / s)); return { b, sig: ((4 * Math.PI * ALPHA ** 2) / (3 * s)) * ((b * (3 - b * b)) / 2) * GEV2_NB }; };

export function mount(root: HTMLElement) {
  const [p1, p2, p3] = tabs(root, ["e⁺e⁻ → μ⁺μ⁻", "Counting colours (R)", "Compton scattering"], () => { drawR(); drawC(); });
  const th = linspace(0, Math.PI, 181);
  {
    let rs = 3;
    const rig = bench(p1, () => import("../scenes/collider"), { beta: 1, rs }, { title: "Inside a particle detector", line: "An electron and a positron vanish and a pair of muons flies out. Thin lines: earlier events." });
    slider(controls(p1), "Collision energy √s (GeV)", 0.22, 10, 0.01, rs, (v) => { rs = v; draw(); }, (v) => v.toFixed(2));
    const [L, R] = cols(p1, [1, 1.2]);
    const ap = new Plot(L, { w: 380, h: 380, x: [-2.35, 2.35], y: [-2.35, 2.35], title: "Where the muons go (beam along 0°)", xTicks: false, yTicks: false, grid: false, zero: false, margin: { l: 10, r: 10, t: 34, b: 10 } });
    const sp = new Plot(R, { w: 440, h: 380, x: [0.2, 10], y: [0.5, 1e4], yLog: true, title: "Total cross-section σ", xLabel: "√s (GeV)", yLabel: "σ (nb)" });
    const st = el("div", "", p1);
    note(p1, "One diagram: the pair annihilates into a virtual photon, which makes a muon pair. Far above threshold the angular pattern is 1 + cos²θ (forward and backward favoured, never zero sideways), because the photon only couples opposite helicities. Near threshold the slow muons come out evenly in all directions.");
    const rr = linspace(2 * M_MU + 1e-4, 10, 600), ss = rr.map((r) => sigmaMuMu(r).sig);
    function draw() {
      const { b, sig } = sigmaMuMu(rs); rig.set({ beta: b, rs });
      ap.clear(); polarGrid(ap, 2.35);
      mirrored(ap, th, th.map((t) => 2 - b * b + b * b * Math.cos(t) ** 2), { color: C.violet, width: 3, fill: "rgba(122,79,176,0.12)" });
      sp.setRange([0.2, 10], [Math.min(...ss.filter((v) => v > 0)) / 2, Math.max(...ss) * 2]); sp.clear();
      sp.line(rr, ss, { color: C.cyan, width: 3 });
      if (sig > 0) sp.point(rs, sig, { size: 6.5, color: C.amber, stroke: C.text });
      stats(st, [["σ(e⁺e⁻ → μ⁺μ⁻)", `${gfmt(sig, 3)} nb`, "4πα²/3s far above threshold"], ["Muon speed β", b.toFixed(3), "threshold at √s = 2m_μ = 0.211 GeV"], ["Shape", "1 + cos²θ", "helicity conservation, high energy"]]);
    }
    draw();
  }
  const r = { nc: 3, qcd: true };
  const rowR = controls(p2);
  seg(rowR, "Number of quark colours N_c", [1, 3], r.nc, (v) => { r.nc = v; drawR(); });
  toggle(rowR, "Include the first QCD correction (1 + α_s/π)", true, (v) => { r.qcd = v; drawR(); });
  const rp = new Plot(p2, { w: 760, h: 400, x: [0.3, 12], y: [0, 5], title: "R = σ(hadrons) / σ(μ⁺μ⁻) vs energy (amber: measured ranges)", xLabel: "√s (GeV)", yLabel: "R" });
  const vdR = el("div", "", p2);
  const rrR = linspace(0.3, 12, 800);
  function drawR() {
    if (!p2.classList.contains("on")) return;
    const nc = r.nc;
    let R = rrR.map((e) => QUARKS.reduce((a, [, q, mq]) => { const thr = mq < 0.2 ? Math.max(2 * mq, 0.3) : mq === 1.27 ? 3.73 : 10.56; return a + (e > thr ? nc * q * q : 0); }, 0));
    if (r.qcd) R = R.map((v, i) => { const als = (12 * Math.PI) / ((33 - 2 * 4) * Math.log(Math.max(rrR[i], 0.6) ** 2 / 0.04)); return v * (1 + Math.min(als, 0.5) / Math.PI); });
    rp.clear();
    rp.poly([1.3, 3, 3, 1.3], [2.1, 2.1, 2.3, 2.3], { fill: "rgba(217,142,43,0.3)" });
    rp.poly([5, 9, 9, 5], [3.6, 3.6, 3.9, 3.9], { fill: "rgba(217,142,43,0.3)" });
    // a step line ('hv'): horizontal to the next x, then vertical
    const X: number[] = [], Y: number[] = [];
    rrR.forEach((x, i) => { if (i) { X.push(x); Y.push(R[i - 1]); } X.push(x); Y.push(R[i]); });
    rp.line(X, Y, { color: C.violet, width: 3.5, fill: "rgba(122,79,176,0.12)" });
    const frac = (num: number, den: number) => { const g = (a: number, b: number): number => (b ? g(b, a % b) : a), d = g(num, den); return den / d === 1 ? String(num / d) : `${num / d}/${den / d}`; };
    for (const [lab, x, num, den] of [["u d s", 2, 2 * nc, 3], ["+ c", 6.5, 10 * nc, 9], ["+ b", 11.3, 11 * nc, 9]] as [string, number, number, number][]) rp.text(x, (num / den) * (r.qcd ? 1.08 : 1) + 0.25, `${lab}: ${frac(num, den)}`, { size: 12 });
    if (nc === 3) verdict(vdR, "win", "<b>Three colours fit.</b> Each quark flavour adds N_c·Q² to R: 2 below charm, 10/3 above it, 11/3 above bottom, plus a few per cent from gluon radiation. The measured plateaus (amber) sit right on the N_c = 3 curve.");
    else verdict(vdR, "lose", "<b>One colour is three times too small.</b> With N_c = 1 the steps land at 2/3, 10/9 and 11/9, far below every measurement. This was among the first hard evidence that quarks carry colour.");
  }
  let lk = -0.3;
  slider(controls(p3), "Photon energy (log₁₀ of ω / mc²)", -3, 2, 0.05, lk, (v) => { lk = v; drawC(); }, (v) => v.toFixed(2));
  const [L3, R3] = cols(p3, [1, 1.2]);
  const kp = new Plot(L3, { w: 380, h: 380, x: [-1.18, 1.18], y: [-1.18, 1.18], title: "dσ/dΩ (photon in along 0°)", xTicks: false, yTicks: false, grid: false, zero: false, margin: { l: 10, r: 10, t: 34, b: 10 } });
  const tp = new Plot(R3, { w: 440, h: 380, x: [0.511, 51100], y: [0, 1.05], xLog: true, title: "Total cross-section ÷ Thomson", xLabel: "photon energy (keV)", yLabel: "σ / σ_T" });
  const st3 = el("div", "", p3);
  note(p3, "At low energy the electron barely recoils and scattering is classical Thomson scattering, symmetric forwards and backwards (dotted). As the photon energy approaches mc² = 511 keV, the recoil steals energy (Compton's shift) and the pattern swings forward, while the total cross-section falls. This formula, from 1929, was one of the first successes of Dirac's theory.");
  const kk = Array.from({ length: 300 }, (_, i) => 10 ** (-3 + (5 * i) / 299));
  function drawC() {
    if (!p3.classList.contains("on")) return;
    const k = 10 ** lk;
    kp.clear(); polarGrid(kp, 1.18);
    mirrored(kp, th, th.map((t) => 0.5 * (1 + Math.cos(t) ** 2)), { color: C.muted, width: 1.6, dash: "2 3" });
    mirrored(kp, th, th.map((t) => kleinNishina(k, Math.cos(t))), { color: C.cyan, width: 3, fill: "rgba(31,111,168,0.14)" });
    kp.legend([{ label: "Thomson", color: C.muted, dash: "2 3" }, { label: "Klein–Nishina", color: C.cyan }], "tl");
    tp.clear();
    tp.line(kk.map((v) => v * 511), kk.map(knTotal), { color: C.violet, width: 3 });
    tp.point(k * 511, knTotal(k), { size: 6.5, color: C.amber, stroke: C.text });
    stats(st3, [["Photon energy", `${gfmt(k * 511, 3)} keV`, "x-ray to γ-ray"], ["Energy kept at 90°", (1 / (1 + k)).toFixed(3), "ω'/ω = 1/(1 + (ω/m)(1 − cos θ))"], ["σ / σ_Thomson", knTotal(k).toFixed(3), "σ_T = 8πα²/3m² = 0.665 b"]]);
  }
}
