// Free electrons in metals: the Fermi sea at any temperature, Drude's predictions against measured metals, and why metals shine.
import { C, Plot, bench, controls, el, linspace, note, select, slider, stats, tabs } from "../kit";
import { KB, SI, bisect, fermi, simpson } from "../solid";

/** Metals: valence Z, density n (10²² cm⁻³), resistivity at 273 K (μΩ·cm), measured −1/(R_H n e), measured heat-capacity γ (mJ/mol K²). */
export const METALS: Record<string, { Z: number; n: number; rho: number; hall: number; gam: number }> = {
  Li: { Z: 1, n: 4.7, rho: 8.55, hall: 0.8, gam: 1.63 }, Na: { Z: 1, n: 2.65, rho: 4.2, hall: 1.2, gam: 1.38 }, K: { Z: 1, n: 1.4, rho: 6.1, hall: 1.1, gam: 2.08 },
  Cu: { Z: 1, n: 8.47, rho: 1.56, hall: 1.5, gam: 0.695 }, Ag: { Z: 1, n: 5.86, rho: 1.51, hall: 1.3, gam: 0.646 }, Au: { Z: 1, n: 5.9, rho: 2.04, hall: 1.5, gam: 0.729 },
  Be: { Z: 2, n: 24.7, rho: 2.8, hall: -0.2, gam: 0.17 }, Mg: { Z: 2, n: 8.61, rho: 3.9, hall: -0.4, gam: 1.3 }, Al: { Z: 3, n: 18.1, rho: 2.45, hall: -0.3, gam: 1.35 }, In: { Z: 3, n: 11.5, rho: 8.0, hall: -0.3, gam: 1.69 },
};
const NAMES = Object.keys(METALS);
/** Fermi energy (eV), Fermi velocity (m/s), relaxation time (s), plasma energy (eV) and free-electron γ (mJ/mol K²). */
export function sommerfeld(name: string) {
  const m = METALS[name], n = m.n * 1e28, kF = Math.cbrt(3 * Math.PI ** 2 * n), EF = (SI.hbar * kF) ** 2 / (2 * SI.me) / SI.e, vF = (SI.hbar * kF) / SI.me;
  const tau = SI.me / (m.rho * 1e-8 * n * SI.e ** 2), wp = (SI.hbar * Math.sqrt((n * SI.e ** 2) / (SI.eps0 * SI.me))) / SI.e;
  return { kF, EF, vF, TF: EF / KB, tau, wp, gam: ((Math.PI ** 2 / 2) * m.Z * 8.314462618 * 1000) / (EF / KB) };
}
/** Chemical potential μ/E_F of a free-electron gas at t = T/T_F: ∫√x f(x)dx = 2/3. */
export function muOf(t: number): number {
  if (t < 1e-4) return 1 - (Math.PI ** 2 / 12) * t * t;
  const top = Math.sqrt(2 + 45 * t), N = (m: number) => simpson((y) => 2 * y * y * fermi((y * y - m) / t), 0, top, 3000) - 2 / 3;
  return bisect(N, -40 * t - 1, 1.2, 50);
}
/** Energy per electron in units of E_F. */
export const energyOf = (t: number) => { const m = muOf(t), top = Math.sqrt(2 + 45 * t); return 1.5 * simpson((y) => 2 * y ** 4 * fermi((y * y - m) / t), 0, top, 3000); };

export function mount(root: HTMLElement) {
  const [p1, p2, p3] = tabs(root, ["The Fermi sea", "Drude against real metals", "Why metals shine"]);
  {
    const s = { m: "Na", T: 3000 };
    const rig = bench(p1, () => import("../scenes/fermi_sphere"), { t: 0.05, mu: 1, shift: 0, name: "" }, { title: "The Fermi sea in three dimensions", line: "Every bead is an occupied momentum. Heat only stirs the surface; the inside is frozen." });
    const row = controls(p1);
    select(row, "Metal", NAMES, s.m, (v) => { s.m = v; draw(); });
    slider(row, "Temperature (K)", 100, 40000, 100, s.T, (v) => { s.T = v; draw(); }, (v) => v.toFixed(0));
    const pl = new Plot(p1, { w: 760, h: 400, x: [0, 2], y: [0, 1.6], title: "Occupied states: density of states × Fermi function", xLabel: "energy E / E_F", yLabel: "states (relative)" });
    const st = el("div", "", p1);
    note(p1, "Every filled state is shaded. Heating only reshuffles electrons within a few k_BT of the Fermi energy, so at room temperature almost the whole sea is frozen. That is why electrons add so little to the heat capacity. The slider runs far beyond the melting point on purpose: that is what it takes to blur the edge visibly.");
    const x = linspace(0, 2, 500);
    function draw() {
      const f = sommerfeld(s.m), t = s.T / f.TF, mu = muOf(t); rig.set({ t, mu, name: s.m }); const g = x.map((v) => 1.5 * Math.sqrt(v)), occ = x.map((v, i) => g[i] * fermi((v - mu) / t));
      const h = 0.02 * t, c = (energyOf(t + h) - energyOf(t - h)) / (2 * h);
      pl.clear();
      pl.line(x, occ, { color: C.cyan, width: 3, fill: "rgba(31,111,168,.16)" });
      pl.line(x, g, { color: C.muted, width: 1.5, dash: "4 4" });
      pl.line(x, x.map((v) => 1.5 * fermi((v - mu) / t)), { color: C.pink, width: 2, dash: "6 4" });
      pl.vline(mu, { color: C.violet, label: "μ" });
      pl.legend([{ label: "filled states g(E) f(E)", color: C.cyan }, { label: "all states g(E)", color: C.muted, dash: "4 4" }, { label: "Fermi function (scaled)", color: C.pink, dash: "6 4" }]);
      stats(st, [["Fermi energy", `${f.EF.toFixed(2)} eV`, `Fermi temperature ${Math.round(f.TF / 100) * 100} K`], ["Fermi speed", `${(f.vF / 1e6).toFixed(2)}×10⁶ m/s`, "even at absolute zero"],
        ["Chemical potential", `${mu.toFixed(4)} E_F`, `Sommerfeld expansion: ${(1 - (Math.PI ** 2 / 12) * t * t).toFixed(4)}`], ["Heat capacity per electron", `${c.toFixed(3)} k_B`, `classical gas: 1.5 k_B; (π²/2)T/T_F = ${((Math.PI ** 2 / 2) * t).toFixed(3)}`]]);
    }
    draw();
  }
  {
    const s = { m: "Cu" };
    select(controls(p2), "Metal", NAMES, s.m, (v) => { s.m = v; draw(); });
    const hp = new Plot(p2, { w: 760, h: 300, x: [-0.6, NAMES.length - 0.4], y: [-0.6, 1.8], title: "Hall effect: measured −1/(R_H n e). Drude predicts exactly 1", zero: false, xTicks: NAMES.map((n, i) => ({ v: i, label: n })) });
    const cp = new Plot(p2, { w: 760, h: 250, x: [-0.6, NAMES.length - 0.4], y: [0, 2.4], title: "Electronic heat capacity: measured γ / free-electron γ (free electrons = 1)", zero: false, xTicks: NAMES.map((n, i) => ({ v: i, label: n })) });
    const st = el("div", "", p2);
    note(p2, "The alkali metals and the noble metals come out close to 1: one free electron per atom is a fair picture. Beryllium, magnesium, aluminium and indium have the wrong sign, as if the current were carried by positive charges. No free-electron model can do that. Bands and holes are needed. (Room-temperature-scale data after Ashcroft and Mermin, and Kittel.)");
    function draw() {
      const on = NAMES.indexOf(s.m), m = METALS[s.m], f = sommerfeld(s.m), idx = NAMES.map((_, i) => i);
      hp.clear(); hp.bars(idx, NAMES.map((n) => METALS[n].hall), { colors: NAMES.map((n, i) => (i === on ? C.violet : METALS[n].hall < 0 ? C.pink : C.cyan)) }); hp.hline(0, { color: C.muted, dash: "" }); hp.hline(1, { color: C.amber, label: "Drude", anchor: "end" });
      cp.clear(); cp.bars(idx, NAMES.map((n) => METALS[n].gam / sommerfeld(n).gam), { colors: idx.map((i) => (i === on ? C.violet : C.green)) }); cp.hline(1, { color: C.amber });
      const vd = 1e6 / (m.n * 1e28 * SI.e);
      stats(st, [["Relaxation time τ", `${(f.tau * 1e14).toFixed(2)}×10⁻¹⁴ s`, `from ρ = ${m.rho} μΩ·cm at 273 K`], ["Mean free path v_F τ", `${(f.vF * f.tau * 1e10).toFixed(0)} Å`, "many atoms long, so ions do not block the way"], ["Drift speed at 1 A/mm²", `${(vd * 1e3).toFixed(3)} mm/s`, `against v_F = ${(f.vF / 1e6).toFixed(2)}×10⁶ m/s`],
        ["Sign of the carriers", m.hall < 0 ? "looks positive" : "negative", m.hall < 0 ? "holes: a band-structure effect" : `Hall constant off by a factor ${m.hall}`]]);
    }
    draw();
  }
  const s = { m: "Na", loss: 1 };
  const row = controls(p3);
  select(row, "Metal", NAMES, s.m, (v) => { s.m = v; draw(); });
  slider(row, "Collision rate (× measured)", 0.2, 200, 0.2, s.loss, (v) => { s.loss = v; draw(); }, (v) => v.toFixed(1));
  const rp = new Plot(p3, { w: 760, h: 400, x: [0, 20], y: [0, 1.05], title: "Reflectivity of a Drude metal", xLabel: "photon energy (eV)", yLabel: "reflected fraction" });
  const st = el("div", "", p3);
  note(p3, "Below the plasma frequency the electrons follow the field and cancel it, so the light bounces back: a mirror. Above it they cannot keep up and the metal turns transparent, as the alkali metals really do in the ultraviolet. The model knows nothing about bands, so it cannot explain why copper and gold are coloured: that takes electrons jumping between bands.");
  function draw() {
    const f = sommerfeld(s.m), g = ((SI.hbar / f.tau) * s.loss) / SI.e, top = Math.max(6, 1.6 * f.wp), w = linspace(0.02, top, 900);
    const R = w.map((e) => {
      const d = e * e + g * g, re = 1 - f.wp ** 2 / d, im = (f.wp ** 2 * g) / (e * d), a = Math.hypot(re, im), n = Math.sqrt((a + re) / 2), k = Math.sqrt(Math.max(0, (a - re) / 2));
      return ((n - 1) ** 2 + k * k) / ((n + 1) ** 2 + k * k);
    });
    rp.setRange([0, top], [0, 1.05]); rp.clear();
    rp.poly([1.65, 3.26, 3.26, 1.65], [0, 0, 1.05, 1.05], { fill: "rgba(217,142,43,.16)" });
    rp.line(w, R, { color: C.cyan, width: 3 });
    rp.vline(f.wp, { color: C.violet, label: "ħω_p" });
    rp.legend([{ label: "reflectivity", color: C.cyan }, { label: "visible light", color: C.amber }]);
    const mid = R[w.findIndex((e) => e >= 2.3)];
    stats(st, [["Plasma energy", `${f.wp.toFixed(1)} eV`, "ω_p² = ne²/ε₀m"], ["Transparent below", `${(1239.84 / f.wp).toFixed(0)} nm`, "wavelength, in the ultraviolet"], ["Reflects green light", `${(100 * mid).toFixed(1)} %`, "at 2.3 eV"], ["Damping ħ/τ", `${(g * 1000).toFixed(0)} meV`, "smooths the edge"]]);
  }
  draw();
}
