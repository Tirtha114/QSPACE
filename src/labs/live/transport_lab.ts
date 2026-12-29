// Electrical transport: resistivity from phonons and impurities, the Lorenz ratio, and the shifted Fermi sea.
import { C, Plot, bench, controls, el, linspace, note, player, select, slider, stats, tabs } from "../kit";
import { SI, sci, simpson } from "../solid";
import { sommerfeld } from "./free_electron_lab";

/** Bloch–Grüneisen integral J_n(x) = ∫₀ˣ tⁿ / ((eᵗ − 1)(1 − e⁻ᵗ)) dt. */
export const J = (n: number, x: number) => simpson((t) => (t < 1e-6 ? (n === 2 ? 1 : 0) : t ** n / (Math.expm1(t) * -Math.expm1(-t))), 0, Math.min(x, 60), 600);
/** Phonon resistivity relative to its value at T = Θ. */
export const rhoPh = (T: number, th: number) => ((T / th) ** 5 * J(5, th / T)) / J(5, 1);
/** Phonon part of the thermal resistance times L₀T, on the same scale (Ziman's formula, one electron per atom). */
export const wPh = (T: number, th: number) => { const x = th / T, j5 = J(5, x); return ((T / th) ** 5 * (j5 * (1 + (3 / Math.PI ** 2) * 0.63 * x * x) - J(7, x) / (2 * Math.PI ** 2))) / J(5, 1); };
// Θ for resistivity (K) and phonon resistivity at 273 K (μΩ·cm)
const MET: Record<string, [number, number]> = { Cu: [343, 1.56], Ag: [225, 1.51], Au: [165, 2.04], Al: [428, 2.45], Na: [158, 4.2] };

export function mount(root: HTMLElement) {
  const [p1, p2] = tabs(root, ["Resistance and heat flow", "A shifted Fermi sea"]);
  {
    const s = { m: "Cu", imp: 0.02, T: 20 };
    const rig = bench(p1, () => import("../scenes/cold_wire"), { rho: 0.02, T: 20, ph: 0, imp: 0.02, name: "Cu", txt: "" }, { title: "A wire on a cold finger", line: "Shaking ions (amber) and foreign atoms (pink) cause resistance. Cold leaves only the second." });
    const row = controls(p1);
    select(row, "Metal", Object.keys(MET), s.m, (v) => { s.m = v; draw(); });
    slider(row, "Impurity resistivity (μΩ·cm)", 0, 1, 0.002, s.imp, (v) => { s.imp = v; draw(); }, (v) => v.toFixed(3));
    slider(row, "Read off at temperature (K)", 2, 600, 1, s.T, (v) => { s.T = v; draw(); });
    const pl = new Plot(p1, { w: 760, h: 380, x: [2, 600], y: [1e-5, 10], xLog: true, yLog: true, title: "Resistivity on logarithmic axes", xLabel: "temperature (K)", yLabel: "ρ (μΩ·cm)" });
    const lp = new Plot(p1, { w: 760, h: 240, x: [2, 600], y: [0, 1.1], xLog: true, title: "Lorenz ratio L/L₀: does heat follow charge?", xLabel: "temperature (K)", yLabel: "κ/(σT L₀)" });
    const st = el("div", "", p1);
    note(p1, "Impurities scatter equally at any temperature: the flat floor. Phonons add a term that grows as T⁵ when only a few gentle ones exist, and as T once all are awake. The Wiedemann–Franz law (L = L₀) holds when the metal is warm, and again when it is so cold that only impurities scatter, but fails in between: cold phonons barely turn an electron, so they hardly slow a current, yet they still steal its heat.");
    const T = Array.from({ length: 160 }, (_, i) => 2 * 300 ** (i / 159));
    function draw() {
      const [th, r273] = MET[s.m], k = r273 / rhoPh(273, th), ph = T.map((t) => k * rhoPh(t, th)), tot = ph.map((v) => v + s.imp), at = (t: number) => k * rhoPh(t, th);
      const lor = (t: number) => (at(t) + s.imp) / (k * wPh(t, th) + s.imp);
      pl.clear(); pl.line(T, T.map((t) => (at(3) * t ** 5) / 3 ** 5), { color: C.amber, width: 1.5, dash: "3 4" }); pl.line(T, T.map((t) => (at(500) * t) / 500), { color: C.green, width: 1.5, dash: "3 4" });
      pl.line(T, ph, { color: C.pink, width: 2, dash: "7 4" }); pl.line(T, tot, { color: C.cyan, width: 3 }); pl.vline(s.T, { color: C.violet }); pl.point(s.T, at(s.T) + s.imp, { color: C.violet });
      pl.legend([{ label: "total", color: C.cyan }, { label: "phonons only", color: C.pink, dash: "7 4" }, { label: "∝ T⁵", color: C.amber, dash: "3 4" }, { label: "∝ T", color: C.green, dash: "3 4" }], "tl");
      lp.clear(); lp.hline(1, { color: C.muted }); lp.line(T, T.map(lor), { color: C.violet, width: 3 }); lp.point(s.T, lor(s.T), { color: C.violet });
      rig.set({ rho: at(s.T) + s.imp, T: s.T, ph: at(s.T), imp: s.imp, name: s.m, txt: at(s.T) + s.imp < 0.01 ? sci(at(s.T) + s.imp, 2) : (at(s.T) + s.imp).toFixed(3) });
      const f = sommerfeld(s.m), rho = at(s.T) + s.imp, slope = Math.log(at(s.T * 1.02) / at(s.T / 1.02)) / Math.log(1.02 ** 2), mfp = (f.vF * f.tau * r273) / rho;
      stats(st, [["Resistivity", `${rho < 0.01 ? sci(rho, 2) : rho.toFixed(3)} μΩ·cm`, `at ${s.T} K`], ["Phonon part grows as", `T^${slope.toFixed(2)}`, "5 when cold, 1 when warm"], ["Mean free path", mfp > 1e-6 ? `${(mfp * 1e6).toFixed(1)} μm` : `${(mfp * 1e9).toFixed(0)} nm`, "at this temperature"], ["ρ(300 K)/ρ(4 K)", ((at(300) + s.imp) / (at(4) + s.imp)).toFixed(0), "residual ratio: a purity test"]]);
    }
    draw();
  }
  const s = { E: 0.5, tau: 1, f: 0 }, ton = 60, N = 140; // times in units of 0.05 τ₀
  const rig2 = bench(p2, () => import("../scenes/fermi_sphere"), { t: 0.004, mu: 1, shift: 0, name: "" }, { title: "The whole sea slides", line: "Blue: states that stay filled. Pink: newly filled at the front. Press play, or move the slider." });
  const row = controls(p2);
  slider(row, "Electric field (exaggerated)", 0, 1, 0.05, s.E, (v) => { s.E = v; draw(); }, (v) => v.toFixed(2));
  slider(row, "Relaxation time τ (relative)", 0.3, 2, 0.1, s.tau, (v) => { s.tau = v; draw(); }, (v) => v.toFixed(1));
  const pl = new Plot(p2, { w: 640, h: 400, x: [-2, 2], y: [-1.119, 1.119], title: "Occupied states in k-space", xLabel: "k_x / k_F", yLabel: "k_y / k_F" });
  const tp = new Plot(p2, { w: 640, h: 200, x: [0, 7], y: [0, 1.1], title: "Shift of the Fermi sea (the current) against time", xLabel: "time / τ₀" });
  for (const q of [pl, tp]) { q.svg.style.maxWidth = "640px"; q.svg.style.margin = "0 auto"; }
  /** Shift at time t for a field switched on at 0 and off at t₀ = 3. */
  const shift = (t: number, E: number, tau: number) => { const t0 = ton * 0.05, up = (u: number) => E * tau * 0.45 * (1 - Math.exp(-u / tau)); return t < t0 ? up(t) : up(t0) * Math.exp(-(t - t0) / tau); };
  const pr = player(p2, N, (i) => { s.f = i; draw(); }, (i) => `t = ${(i * 0.05).toFixed(2)}`, 24);
  const st = el("div", "", p2);
  note(p2, "The field pushes every electron the same way, so the whole sphere slides. Collisions carry electrons from its leading edge (pink) back to the empty trailing edge (blue), and the two effects balance. Switch the field off and the shift fades away in about one τ. Only electrons at the surface change places: a metal's conductivity belongs to its Fermi surface.");
  const tt = linspace(0, 7, 300);
  function draw() {
    const t = s.f * 0.05, d = shift(t, s.E, s.tau); rig2.set({ shift: d }); const th = linspace(0, 2 * Math.PI, 160);
    pl.clear(); pl.poly(th.map((a) => d + Math.cos(a)), th.map(Math.sin), { fill: "rgba(209,73,91,.35)" }); pl.poly(th.map(Math.cos), th.map(Math.sin), { fill: "rgba(31,111,168,.35)" });
    const A = Math.acos(d / 2), right = linspace(-A, A, 80), left = linspace(Math.PI - A, Math.PI + A, 80);
    pl.poly([...right.map((a) => Math.cos(a)), ...left.map((a) => d + Math.cos(a))], [...right.map(Math.sin), ...left.map(Math.sin)], { fill: "#d5dbe3" }); // overlap of the two discs
    pl.circle(0, 0, 1, { color: C.muted }); pl.circle(d, 0, 1, { color: C.text, dash: "" }); if (d > 0.01) pl.arrow(0, 0, d, 0, { color: C.violet, width: 3 });
    tp.clear(); tp.poly([0, 3, 3, 0], [0, 0, 1.1, 1.1], { fill: "rgba(217,142,43,.13)" }); tp.text(1.5, 1.02, "field on", { color: C.amber, size: 11 });
    tp.line(tt, tt.map((u) => shift(u, s.E, s.tau)), { color: C.violet, width: 2.5 }); tp.point(t, d, { color: C.violet });
    const f = sommerfeld("Cu"), vd = 1e6 / (8.47e28 * SI.e);
    stats(st, [["Shift now", `${d.toFixed(3)} k_F`, t < 3 ? "field on" : "field off: relaxing"], ["Steady shift", "eEτ/ħ", "proportional to field and τ: Ohm's law"], ["Real size in copper", `${sci(vd / f.vF)} k_F`, "at 1 A/mm²: far too small to draw"]]);
  }
  pr.set(40);
}
