// Black-body radiation: Planck's law against the classical law, and the measured spectrum of the cosmic microwave background.
import { C, Plot, bench, controls, el, linspace, note, seg, slider, stats, tabs, verdict } from "../kit";
import { bodyRGB, css, hex, planck, waveRGB } from "../optics";
import { SI } from "../solid";

/** COBE/FIRAS monopole spectrum (Fixsen et al. 1996, Table 4): wave number in 1/cm, brightness in MJy/sr. */
const FIRAS: [number, number][] = [[2.27, 200.723], [2.72, 249.508], [3.18, 293.024], [3.63, 327.77], [4.08, 354.081], [4.54, 372.079], [4.99, 381.493], [5.45, 383.478], [5.9, 378.901], [6.35, 368.833], [6.81, 354.063], [7.26, 336.278], [7.71, 316.076], [8.17, 293.924], [8.62, 271.432], [9.08, 248.239], [9.53, 225.94], [9.98, 204.327], [10.44, 183.262], [10.89, 163.83], [11.34, 145.75], [11.8, 128.835], [12.25, 113.568], [12.71, 99.451], [13.16, 87.036], [13.61, 75.876], [14.07, 65.766], [14.52, 57.008], [14.97, 49.223], [15.43, 42.267], [15.88, 36.352], [16.34, 31.062], [16.79, 26.58], [17.24, 22.644], [17.7, 19.255], [18.15, 16.391], [18.61, 13.811], [19.06, 11.716], [19.51, 9.921], [19.97, 8.364]];
const H = 6.62607015e-34;
/** Brightness of a black body in MJy/sr at wave number k (1/cm). */
const mjy = (k: number, T: number) => { const nu = k * 100 * SI.c; return ((2 * H * nu ** 3) / SI.c ** 2 / Math.expm1((H * nu) / (SI.kB * T))) * 1e20; };

export function mount(root: HTMLElement) {
  const [a, b] = tabs(root, ["The glowing oven", "The glow of the universe"], (i) => { if (i) cmb(); });
  {
    const s = { T: 3000, law: "Planck" as string };
    const rig = bench(a, () => import("../scenes/oven"), { T: s.T, rgb: 0xffa040, spec: [] as number[] }, { title: "A hole in a hot oven", line: "The light that leaves the small hole depends only on the temperature inside. A prism spreads it out." });
    const row = controls(a);
    slider(row, "Temperature (K)", 800, 12000, 50, s.T, (v) => { s.T = v; draw(); }, (v) => v.toFixed(0));
    seg(row, "Compare with", ["nothing", ["classical", "classical law"], ["wien", "Wien's guess"]], "classical", (v) => { s.law = v; draw(); });
    const st = el("div", "", a), pl = new Plot(a, { w: 760, h: 380, x: [100, 3000], y: [0, 1], title: "Brightness at each wavelength", xLabel: "wavelength (nm)", yLabel: "brightness (scaled)" });
    note(a, "The peak moves to shorter wavelengths as the oven gets hotter (Wien), and the total grows as the fourth power of the temperature (Stefan and Boltzmann). The classical law fits only at long wavelengths. At short ones it runs away: the ultraviolet catastrophe.");
    const xs = linspace(100, 3000, 581);
    const draw = () => {
      const lm = 2.897772e6 / s.T, top = planck(lm, s.T), P = xs.map((l) => planck(l, s.T) / top); let all = 0, vis = 0;
      for (let l = 20; l < 60000; l *= 1.004) { const v = planck(l, s.T) * l * 0.004; all += v; if (l > 380 && l < 750) vis += v; }
      pl.setRange([100, 3000], [0, 1.15]); pl.clear();
      for (let l = 380; l < 750; l += 6) pl.poly([l, l + 6.5, l + 6.5, l], [0, 0, planck(l + 6, s.T) / top, planck(l, s.T) / top], { fill: css(waveRGB(l + 3)), color: "none", opacity: 0.85 });
      if (s.law === "classical") pl.line(xs, xs.map((l) => (1e14 / l ** 4) * (s.T / 1.438777e7) / top), { color: C.pink, width: 2.2, dash: "6 4" });
      if (s.law === "wien") pl.line(xs, xs.map((l) => (1e14 / l ** 5) * Math.exp(-1.438777e7 / (l * s.T)) / top), { color: C.amber, width: 2.2, dash: "6 4" });
      pl.line(xs, P, { color: C.cyan, width: 3 }); if (lm > 100 && lm < 3000) pl.vline(lm, { color: C.muted, label: `peak ${lm.toFixed(0)} nm` });
      stats(st, [["Peak wavelength", `${lm.toFixed(0)} nm`, lm > 750 ? "infrared" : lm < 380 ? "ultraviolet" : "visible"], ["Power per area", s.T < 2060 ? `${(5.670374e-8 * s.T ** 4 / 1e3).toFixed(0)} kW/m²` : `${(5.670374e-8 * s.T ** 4 / 1e6).toFixed(2)} MW/m²`, "σT⁴"], ["Share that is visible", `${((100 * vis) / all).toFixed(1)} %`, "380 to 750 nm"], ["k_BT", `${(8.617333e-5 * s.T).toFixed(3)} eV`, "a photon at the peak has 4.97 times as much"]]);
      rig.set({ T: s.T, rgb: hex(bodyRGB(s.T)), spec: linspace(380, 750, 24).map((l) => planck(l, s.T) / planck(Math.max(380, Math.min(750, lm)), s.T)) });
    };
    draw();
  }
  let ready = false, cmb = () => { if (ready) return; ready = true; go(); };
  const go = () => {
    const s = { T: 2.6 }, row = controls(b);
    slider(row, "Your temperature (K)", 2.5, 3, 0.001, s.T, (v) => { s.T = v; draw(); }, (v) => v.toFixed(3));
    const st = el("div", "", b), pl = new Plot(b, { w: 760, h: 360, x: [2, 20.5], y: [0, 420], title: "The sky at microwave wavelengths: measured by the COBE satellite", xLabel: "wave number (1/cm)", yLabel: "brightness (MJy/sr)" }), rp = new Plot(b, { w: 760, h: 190, x: [2, 20.5], y: [-12, 12], title: "Measured minus your curve", xLabel: "wave number (1/cm)", yLabel: "MJy/sr" }), vd = el("div", "", b);
    note(b, "The points are real data: the FIRAS instrument on COBE (Fixsen and others, 1996). The error bars would be far smaller than the dots. This light has travelled since the universe was 380,000 years old, and it is the most perfect black body ever measured.");
    const xs = linspace(2, 20.5, 260);
    const draw = () => {
      const R = FIRAS.map(([k, v]) => v - mjy(k, s.T)), rms = Math.sqrt(R.reduce((q, r) => q + r * r, 0) / R.length);
      pl.clear(); pl.line(xs, xs.map((k) => mjy(k, s.T)), { color: C.cyan, width: 2.6 }); FIRAS.forEach(([k, v]) => pl.point(k, v, { color: C.pink, size: 4.5 }));
      const m = Math.max(1, Math.ceil(Math.max(...R.map(Math.abs)) * 1.15)); rp.setRange([2, 20.5], [-m, m]); rp.clear(); FIRAS.forEach(([k], i) => rp.point(k, R[i], { color: C.pink, size: 4 }));
      stats(st, [["Your temperature", `${s.T.toFixed(3)} K`], ["Typical misfit", `${rms.toFixed(2)} MJy/sr`, "smaller is better"], ["Peak of your curve", `${(1.961 * s.T).toFixed(2)} /cm`, `${(10 / (1.961 * s.T)).toFixed(2)} mm`]]);
      verdict(vd, rms < 0.5 ? "win" : "info", rms < 0.5 ? "<b>This fits.</b> You have measured the temperature of the universe." : R[7] > 0 ? "The measured points lie above your curve: the universe is warmer." : "The measured points lie below your curve: the universe is colder.");
    };
    draw();
  };
}
