// Unruh and Hawking temperatures: accelerate through empty space and it glows; a black hole's horizon does the same.
import { C, Plot, bench, cols, controls, el, linspace, note, slider, stats, tabs } from "../kit";
import { gfmt } from "../qft";

const HBAR = 1.054571817e-34, CL = 2.99792458e8, KB = 1.380649e-23, GN = 6.6743e-11, MSUN = 1.98892e30;
const unruhT = (a: number) => (HBAR * a) / (2 * Math.PI * CL * KB), hawkingT = (M: number) => (HBAR * CL ** 3) / (8 * Math.PI * GN * M * KB);

export function mount(root: HTMLElement) {
  const [p1, p2] = tabs(root, ["Unruh: acceleration", "Hawking: black holes"]);
  {
    let la = 1;
    slider(controls(p1), "Acceleration a (log₁₀ of m/s²)", 0, 24, 0.1, la, (v) => { la = v; draw(); }, (v) => v.toFixed(1));
    const [L, R] = cols(p1, [1, 1.15]);
    const rp = new Plot(L, { w: 400, h: 400, x: [-3, 3], y: [-3, 3], title: "Accelerated worldlines and their horizon", xLabel: "x", yLabel: "ct" });
    rp.svg.classList.add("square");
    rp.poly([0, 3, 3], [0, 3, -3], { fill: "rgba(31,111,168,0.08)" });
    const tt = linspace(-2.9, 2.9, 200);
    for (const g of [0.6, 1, 1.6]) rp.line(tt.map((t) => Math.sqrt(t * t + 1 / g ** 2)), tt, { color: g === 1 ? C.violet : "#b8a6d4", width: g === 1 ? 3 : 1.5 });
    rp.line([-3, 3], [-3, 3], { color: C.amber, width: 2, dash: "6 4" }); rp.line([-3, 3], [3, -3], { color: C.amber, width: 2, dash: "6 4" });
    rp.text(1.9, 2.6, "horizon", { color: C.amber }); rp.text(-1.8, 0.55, "hidden from the", { color: C.muted, size: 11 }); rp.text(-1.8, 0.25, "accelerated observer", { color: C.muted, size: 11 });
    const tp = new Plot(R, { w: 440, h: 400, x: [1, 1e24], y: [1e-21, 1e4], xLog: true, yLog: true, title: "T = ħa / 2πck_B", xLabel: "acceleration (m/s²)", yLabel: "temperature (K)" });
    const st = el("div", "", p1);
    note(p1, "An observer with constant acceleration a can never receive signals from beyond a horizon (amber). The vacuum is entangled across that horizon, and tracing out the hidden half leaves the observer with a <b>thermal</b> state at the Unruh temperature. The effect is universal but tiny: Earth's gravity corresponds to 4 × 10⁻²⁰ K.");
    const aa = Array.from({ length: 200 }, (_, i) => 10 ** ((24 * i) / 199));
    function draw() {
      const a = 10 ** la, T = unruhT(a);
      tp.clear();
      tp.line(aa, aa.map(unruhT), { color: C.cyan, width: 3 });
      for (const [lab, v] of [["Earth's gravity", 9.81], ["electron in LEP", 3e13], ["Unruh = 1 K", 2.47e20]] as [string, number][]) { tp.point(v, unruhT(v), { size: 4.5, color: C.muted, stroke: "none" }); tp.text(v, unruhT(v) * 12, lab, { size: 10, anchor: "end", color: C.ink2 }); }
      tp.point(a, T, { size: 7, color: C.amber, stroke: C.text });
      stats(st, [["Unruh temperature", `${gfmt(T, 3)} K`, "seen by the accelerated detector"], ["Peak photon energy", `${gfmt((2.821 * KB * T) / 1.602176634e-19, 3)} eV`, "2.82 k_B T"], ["Needed for 1 K", "2.5 × 10²⁰ m/s²", "why it has never been seen directly"]]);
    }
    draw();
  }
  let lm = Math.log10(MSUN);
  const rig = bench(p2, () => import("../scenes/black_hole"), { T: 0, rs: 1, M: MSUN }, { title: "A black hole, with light bent as Einstein says", line: "The arch is the far side of the disc. A light enough hole gets a blue rim: it glows by itself." });
  slider(controls(p2), "Black-hole mass (log₁₀ of kg)", 10, 40, 0.1, lm, (v) => { lm = v; drawH(); }, (v) => v.toFixed(1));
  const [L2, R2] = cols(p2, [1.2, 1]);
  const hp = new Plot(L2, { w: 460, h: 420, x: [1e10, 1e40], y: [1e-17, 1e14], xLog: true, yLog: true, title: "Hawking temperature T = ħc³ / 8πGMk_B", xLabel: "mass (kg)", yLabel: "temperature (K)" });
  const st2 = el("div", "", R2);
  note(p2, "Hawking showed that a black hole radiates like a black body at a temperature inversely proportional to its mass. Stellar black holes are far colder than the 2.7 K microwave background, so today they absorb more than they emit. Only primordial holes lighter than about 10¹¹ kg could have evaporated within the age of the universe, ending in a burst of radiation; none has been seen yet.");
  const mm = Array.from({ length: 300 }, (_, i) => 10 ** (10 + (30 * i) / 299));
  function drawH() {
    const M = 10 ** lm, T = hawkingT(M), rs = (2 * GN * M) / CL ** 2, tau = (5120 * Math.PI * GN ** 2 * M ** 3) / (HBAR * CL ** 4), yr = 3.156e7, Mcmb = (HBAR * CL ** 3) / (8 * Math.PI * GN * 2.7255 * KB);
    rig.set({ T, rs, M }); rig.foot(`horizon radius <b>${gfmt(rs, 3)} m</b>`);
    hp.clear();
    hp.hline(2.7255, { color: C.amber, label: "cosmic microwave background 2.73 K" });
    hp.line(mm, mm.map(hawkingT), { color: C.violet, width: 3 });
    for (const [lab, v] of [["Sun's mass", MSUN], ["Moon's mass", 7.35e22], ["Mount Everest", 1.6e15]] as [string, number][]) { hp.point(v, hawkingT(v), { size: 4.5, color: C.muted, stroke: "none" }); hp.text(v, hawkingT(v) * 12, lab, { size: 10, anchor: "start", color: C.ink2 }); }
    hp.point(M, T, { size: 7, color: C.amber, stroke: C.text });
    stats(st2, [["Hawking temperature", `${gfmt(T, 3)} K`, "hotter when lighter"], ["Horizon radius", `${gfmt(rs, 3)} m`, "2GM/c²"], ["Evaporation time", `${gfmt(tau / yr, 3)} years`, "photons only; the universe is 1.4 × 10¹⁰ years old"], ["Hotter than the CMB if M <", `${gfmt(Mcmb, 2)} kg`, "about a Moon's mass: lighter holes shrink today"]]);
  }
  drawH();
}
