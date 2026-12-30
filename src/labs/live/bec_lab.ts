// Cooling a trapped gas of bosons through the transition: condensate fraction, momentum pictures, and the cost of evaporation.
import { C, Plot, bench, button, controls, el, linspace, note, slider, stats, verdict } from "../kit";
import { SI } from "../solid";

const M = 86.909 * 1.66053907e-27, ZETA3 = 1.2020569, A = 5.31e-9;
/** ∑ zⁿ/n^k, the Bose functions. */
const bose = (k: number, z: number) => { let s = 0, p = 1; for (let n = 1; n < 200; n++) { p *= z; s += p / n ** k; if (p < 1e-10) return s; } return s + (p * 199.5 ** (1 - k)) / (k - 1); };          // the last term stands for the rest of the sum
export function mount(root: HTMLElement) {
  const s = { N: 1e5, f: 100, T: 300, dep: 1 }, p = el("div", "lab-panel on", root), H = 6.62607015e-34;
  const rig = bench(p, () => import("../scenes/bec_cloud"), { frac: 0, wt: 1, wc: 0.2, lost: 0, T: 300 }, { title: "Atoms in a magnetic trap", line: "Lower the rim and the hottest atoms escape. The rest get colder, until a dense core appears." });
  const row = controls(p); const sT = slider(row, "Temperature (nK)", 10, 600, 1, s.T, (v) => { s.T = v; draw(); }, (v) => v.toFixed(0)), sN = slider(row, "Atoms (powers of ten)", 3.5, 7, 0.05, 5, (v) => { s.N = 10 ** v; draw(); }, (v) => (10 ** v).toExponential(1)); slider(row, "Trap frequency (Hz)", 20, 300, 5, s.f, (v) => { s.f = v; draw(); }, (v) => v.toFixed(0));
  const br = el("div", "btnrow", p); button(br, "Evaporate a little", () => { const q = 0.8; s.N *= q; s.T *= q ** 1.15; sN.set(Math.log10(s.N)); sT.set(Math.max(10, s.T)); s.T = Math.max(10, s.T); lost++; draw(); }, true); button(br, "Load a fresh cloud", () => { s.N = 1e6; s.T = 600; lost = 0; sN.set(6); sT.set(600); draw(); }); let lost = 0;
  const st = el("div", "", p), vd = el("div", "", p), pp = new Plot(p, { w: 760, h: 320, x: [-300, 300], y: [0, 1], title: "Picture of the cloud, 20 ms after the trap is switched off", xLabel: "place (µm)", yLabel: "density" }), pf = new Plot(p, { w: 760, h: 280, x: [0, 1.4], y: [0, 1.05], title: "Share of the atoms in the lowest state", xLabel: "T / Tc", yLabel: "condensed" });
  note(p, "Rubidium-87 in a round trap. The broad hill is the thermal gas, whose width gives the temperature. The narrow peak is the condensate: its width comes from the repulsion between the atoms (Thomas–Fermi theory with a scattering length of 5.3 nm). Each evaporation step throws away 20 % of the atoms and cools the others by about 23 %. The line is the ideal-gas law 1 − (T/Tc)³.");
  function draw() {
    const w = 2 * Math.PI * s.f, Tc = ((SI.hbar * w) / SI.kB) * (s.N / ZETA3) ** (1 / 3), t = (s.T * 1e-9) / Tc, f = Math.max(0, 1 - t ** 3), N0 = f * s.N, lam = H / Math.sqrt(2 * Math.PI * M * SI.kB * s.T * 1e-9), aho = Math.sqrt(SI.hbar / (M * w)), tof = 0.02, wth = Math.sqrt((2 * SI.kB * s.T * 1e-9) / M) * Math.sqrt(1 / w ** 2 + tof ** 2);
    const mu = N0 > 1 ? 0.5 * SI.hbar * w * ((15 * N0 * A) / aho) ** 0.4 : 0, Rtf = N0 > 1 ? Math.max(Math.sqrt((2 * mu) / M) * Math.sqrt(1 / w ** 2 + (2 / 3) * tof ** 2), aho * Math.sqrt(1 + (w * tof) ** 2)) : 0;
    const Nth = s.N - N0; let z = 1; if (f === 0) { const g3 = ZETA3 * t ** -3; let lo = 0, hi = 1; for (let i = 0; i < 50; i++) { z = (lo + hi) / 2; if (bose(3, z) > g3) hi = z; else lo = z; } }
    const X = Math.max(60, 2.6e6 * wth), xs = linspace(-X, X, 401), th = xs.map((x) => (Nth * bose(2.5, z * Math.exp(-((x * 1e-6) ** 2) / wth ** 2))) / (Math.sqrt(Math.PI) * wth * bose(3, z))), co = xs.map((x) => (Rtf > 0 && Math.abs(x * 1e-6) < Rtf ? ((15 * N0) / (16 * Rtf)) * (1 - ((x * 1e-6) / Rtf) ** 2) ** 2 : 0)), tot = th.map((v, i) => v + co[i]), top = Math.max(...tot);
    pp.setRange([-X, X], [0, 1.12]); pp.clear(); pp.line(xs, tot.map((v) => v / top), { color: C.cyan, width: 3, fill: "rgba(31,111,168,.18)" }); pp.line(xs, th.map((v) => v / top), { color: C.amber, width: 2, dash: "6 4" }); pp.legend([{ label: "all atoms", color: C.cyan }, { label: "thermal part", color: C.amber, dash: "4 3" }]);
    const ts = linspace(0, 1.4, 200); pf.clear(); pf.line(ts, ts.map((q) => Math.max(0, 1 - q ** 3)), { color: C.pink, width: 3 }); pf.point(Math.min(1.4, t), f, { color: C.amber, size: 7 });
    const n0 = (Nth * bose(1.5, z)) / (Math.PI ** 1.5 * (Math.sqrt((2 * SI.kB * s.T * 1e-9) / M) / w) ** 3 * bose(3, z));
    stats(st, [["Critical temperature", `${(Tc * 1e9).toFixed(0)} nK`, "0.94 ħω N^⅓ / k_B"], ["T / Tc", t.toFixed(2)], ["Condensed", `${(100 * f).toFixed(0)} %`, `${N0 > 1 ? N0.toExponential(1) : 0} atoms`], ["Length of an atom's wave", `${(lam * 1e9).toFixed(0)} nm`, "thermal wavelength"], ["Waves per volume nλ³", (n0 * lam ** 3).toFixed(2), "condenses at 2.61"]]);
    verdict(vd, f > 0 ? "win" : "info", f > 0.9 ? "<b>Nearly all atoms share one single wave.</b>" : f > 0 ? "Below the critical temperature: a sharp peak grows out of the hill." : `Still an ordinary gas. ${t < 1.3 ? "Almost there." : "Cool it, or add atoms."}`); rig.set({ frac: f, wt: Math.sqrt(s.T / 300) * Math.sqrt(100 / s.f), wc: 0.16 + 0.1 * (N0 / 1e5) ** 0.2, lost, T: s.T });
  }
  draw();
}
