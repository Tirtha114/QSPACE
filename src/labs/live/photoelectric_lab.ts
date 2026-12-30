// The photoelectric effect: Einstein's equation, the stopping voltage, and Planck's constant from a straight line.
import { C, Plot, bench, controls, el, linspace, note, button, select, slider, stats, tabs, verdict } from "../kit";
import { css, hex, waveRGB } from "../optics";

const METALS: Record<string, number> = { Caesium: 2.1, Potassium: 2.3, Sodium: 2.36, Calcium: 2.87, Magnesium: 3.66, Zinc: 4.33, Copper: 4.65, Platinum: 5.65 }, HC = 1239.84198, COL = [C.pink, C.amber, C.green, C.cyan, C.violet];
/** Current in units of the light's strength: electrons leave with energies up to Emax (a parabola-like spread) and only those faster than the stopping voltage arrive. */
const share = (Emax: number, V: number) => (Emax <= 0 ? 0 : V >= 0 ? 1 - 0.08 * Math.exp(-V / 0.4) : -V >= Emax ? 0 : 0.92 * (1 - -V / Emax) ** 1.6);

export function mount(root: HTMLElement) {
  const s = { m: "Sodium", nm: 400, I: 50, V: 0 }, pts: { m: string; f: number; v: number }[] = [];
  const [p, q] = tabs(root, ["The tube", "Planck's constant"], (i) => { if (i) fit(); });
  const rig = bench(p, () => import("../scenes/phototube"), { nm: s.nm, rgb: 0, I: s.I, E: 0.5, V: 0, cur: 0 }, { title: "Light on a metal plate", line: "Electrons fly from the plate (left) to the collector (right). A negative voltage holds them back." });
  const row = controls(p);
  select(row, "Metal", Object.keys(METALS), s.m, (v) => { s.m = v; draw(); });
  slider(row, "Wavelength (nm)", 180, 700, 1, s.nm, (v) => { s.nm = v; draw(); }, (v) => v.toFixed(0));
  slider(row, "Brightness (%)", 0, 100, 1, s.I, (v) => { s.I = v; draw(); }, (v) => v.toFixed(0));
  slider(row, "Voltage on the collector (V)", -5, 2, 0.01, s.V, (v) => { s.V = v; draw(); }, (v) => v.toFixed(2));
  const st = el("div", "", p), vd = el("div", "", p), pl = new Plot(p, { w: 760, h: 320, x: [-5, 2], y: [0, 1.1], title: "Current against voltage", xLabel: "voltage on the collector (V)", yLabel: "current (at full light)" });
  const br = el("div", "btnrow", p); button(br, "Note the stopping voltage", () => { const E = HC / s.nm - METALS[s.m]; if (E <= 0) { verdict(vd, "lose", "No electrons, so there is nothing to stop. Use a shorter wavelength."); return; } pts.push({ m: s.m, f: SPEED / s.nm, v: E }); verdict(vd, "win", `Noted: ${s.m}, ${(SPEED / s.nm).toFixed(1)} × 10¹³ Hz, stopping voltage ${E.toFixed(2)} V. See the second tab.`); }, true);
  note(p, "Make the light brighter: more electrons, but none of them faster. Make its wavelength shorter: faster electrons. Below a certain frequency, not one electron leaves the metal, however bright the light. One photon, one electron.");
  const draw = () => {
    const hv = HC / s.nm, W = METALS[s.m], E = hv - W, cur = (s.I / 100) * share(E, s.V), xs = linspace(-5, 2, 281);
    rig.set({ nm: s.nm, rgb: hex(waveRGB(s.nm)), I: s.I, E: Math.max(0, E), V: s.V, cur });
    stats(st, [["Photon energy", `${hv.toFixed(2)} eV`, "hc/λ"], ["Work function", `${W.toFixed(2)} eV`, s.m], ["Fastest electrons", E > 0 ? `${E.toFixed(2)} eV` : "none", "photon energy − work function"], ["Stopping voltage", E > 0 ? `${E.toFixed(2)} V` : "–", E > 0 ? `${Math.round(593 * Math.sqrt(E))} km/s` : `needs λ < ${(HC / W).toFixed(0)} nm`], ["Current", (100 * cur).toFixed(1), "in % of the largest"]]);
    pl.clear(); [25, 50, 100].forEach((I) => { if (Math.abs(I - s.I) > 3) pl.line(xs, xs.map((V) => (I / 100) * share(E, V)), { color: C.muted, width: 1.3, dash: "3 4", opacity: 0.6 }); });
    pl.line(xs, xs.map((V) => (s.I / 100) * share(E, V)), { color: css(waveRGB(s.nm)).startsWith("rgb(41") ? C.violet : C.cyan, width: 3 }); pl.point(s.V, cur, { color: C.pink, size: 6 }); if (E > 0 && E < 5) pl.vline(-E, { color: C.amber, label: "stopping voltage" });
    if (E <= 0) verdict(vd, "lose", `A photon of ${hv.toFixed(2)} eV cannot pay the ${W.toFixed(2)} eV that ${s.m.toLowerCase()} asks for. More light does not help.`); else if (s.V <= -E) verdict(vd, "info", "The voltage now stops even the fastest electrons."); else verdict(vd, "", "");
  };
  const fp = new Plot(q, { w: 760, h: 400, x: [0, 170], y: [-6, 5], title: "Stopping voltage against frequency", xLabel: "frequency (10¹³ Hz)", yLabel: "stopping voltage (V)" }), fs = el("div", "", q), br2 = el("div", "btnrow", q);
  button(br2, "Take five readings for each of three metals", () => { pts.length = 0; for (const m of ["Caesium", "Magnesium", "Copper"]) for (const nm of [185, 200, 220, 245, 260]) { const E = HC / nm - METALS[m]; if (E > 0) pts.push({ m, f: SPEED / nm, v: E + 0.03 * Math.sin(nm * 1.7 + METALS[m] * 9) }); } fit(); }, true); button(br2, "Clear", () => { pts.length = 0; fit(); });
  note(q, "Every metal gives a straight line. They start at different frequencies, but their slope is the same: Planck's constant divided by the electron's charge. The five-readings button adds a small measuring error, so the answer is not perfect. Robert Millikan did this from 1905 to 1915, hoping to prove Einstein wrong, and found a value within half a percent of Planck's.");
  const fit = () => {
    fp.clear(); const by = new Map<string, { f: number; v: number }[]>(); pts.forEach((o) => by.set(o.m, [...(by.get(o.m) ?? []), o])); let sxx = 0, sxy = 0, k = 0;
    for (const [m, P] of by) { const mf = P.reduce((a, o) => a + o.f, 0) / P.length, mv = P.reduce((a, o) => a + o.v, 0) / P.length; P.forEach((o) => { sxx += (o.f - mf) ** 2; sxy += (o.f - mf) * (o.v - mv); }); void m; }
    const sl = sxx > 1 ? sxy / sxx : 0;
    for (const [m, P] of by) { const c = COL[k++ % 5], mf = P.reduce((a, o) => a + o.f, 0) / P.length, mv = P.reduce((a, o) => a + o.v, 0) / P.length; if (sl) fp.line([0, 170], [mv - sl * mf, mv + sl * (170 - mf)], { color: c, width: 2, dash: "6 4" }); P.forEach((o) => fp.point(o.f, o.v, { color: c, size: 5 })); fp.text(6, mv - sl * mf + 0.35, m, { color: c, anchor: "start", size: 12 }); }
    if (!pts.length) fp.text(85, 0.6, "No readings yet: take some in the first tab, or use the button below.", { color: C.muted, size: 13 });
    stats(fs, [["Readings", String(pts.length), "at least two for one metal"], ["Slope", sl ? `${(sl * 100).toFixed(3)} × 10⁻¹⁵ V s` : "–", "h/e = 4.136 × 10⁻¹⁵"], ["Your h", sl ? `${(sl * 100 * 1.602177).toFixed(2)} × 10⁻³⁴ J s` : "–", "accepted: 6.63 × 10⁻³⁴"]]);
  };
  draw();
}
const SPEED = 29979.2458;   // c in nm × 10¹³ Hz
