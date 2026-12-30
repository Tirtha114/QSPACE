// Semiconductor carriers: dope a semiconductor and follow freeze-out, saturation and intrinsic conduction.
import { bench, C, controls, el, linspace, note, Plot, select, slider, stats, tabs } from "../kit";

const KB = 8.617333e-5; // eV/K
const SEMIS: Record<string, [number, number, number, number]> = { Silicon: [1.12, 1.08, 0.81, 45], Germanium: [0.66, 0.56, 0.29, 12.7], GaAs: [1.42, 0.067, 0.47, 6] };
/** Electron density, intrinsic density and chemical potential by bisection on charge neutrality n = p + N_d⁺. */
function carriers(T: number, Eg: number, me: number, mh: number, Nd: number, EdmeV: number) {
  const kT = KB * T, Nc = 2.509e19 * me ** 1.5 * (T / 300) ** 1.5, Nv = 2.509e19 * mh ** 1.5 * (T / 300) ** 1.5, Edl = Eg - EdmeV * 1e-3, cl = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
  let lo = -0.5, hi = Eg + 0.5;
  for (let i = 0; i < 90; i++) {
    const mu = 0.5 * (lo + hi), n = Nc * Math.exp(cl(-(Eg - mu) / kT, -700, 50)), p = Nv * Math.exp(cl(-mu / kT, -700, 50)), ndp = Nd / (1 + 2 * Math.exp(cl((mu - Edl) / kT, -700, 700)));
    if (n - p - ndp > 0) hi = mu; else lo = mu;
  }
  const mu = 0.5 * (lo + hi);
  return { n: Nc * Math.exp(-(Eg - mu) / kT), ni: Math.sqrt(Nc * Nv) * Math.exp(-Eg / (2 * kT)), mu };
}

export function mount(root: HTMLElement) {
  const s = { mat: "Silicon", lnd: 15, Ed: 45, T: 300 };
  const rig = bench(root, () => import("../scenes/doped"), { T: 300, free: 1, e: 1, h: 0, name: "Silicon" }, { title: "A block of doped crystal", line: "Amber: donor atoms. Blue: electrons, bound or free. Red: holes. The numbers follow the curves below." });
  const row = controls(root);
  let edCtl: { set: (v: number) => void } | null = null;
  select(row, "Material", Object.keys(SEMIS), s.mat, (v) => { s.mat = v; s.Ed = SEMIS[v][3]; edCtl?.set(s.Ed); draw(); });
  slider(row, "Donor density log₁₀(N_d / cm⁻³)", 13, 18, 0.1, s.lnd, (v) => { s.lnd = v; draw(); }, (v) => v.toFixed(1));
  edCtl = slider(row, "Donor binding energy (meV)", 3, 80, 0.5, s.Ed, (v) => { s.Ed = v; draw(); }, (v) => v.toFixed(1));
  slider(row, "Temperature of the block shown (K)", 15, 900, 1, s.T, (v) => { s.T = v; show(); }, (v) => v.toFixed(0));
  /** The block: numbers for each donor at its own temperature. */
  function show() { const [Eg, me, mh] = SEMIS[s.mat], Nd = 10 ** s.lnd, c = carriers(s.T, Eg, me, mh, Nd, s.Ed), p = (c.ni * c.ni) / c.n; rig.set({ T: s.T, free: Math.min(1, Math.max(0, (c.n - p) / Nd)), e: c.n / Nd, h: p / Nd, name: s.mat }); }
  const [t1, t2] = tabs(root, ["Carrier density", "Chemical potential"], () => draw());
  const np_ = new Plot(t1, { w: 760, h: 420, x: [1000 / 900, 1000 / 15], y: [1e8, 1e20], yLog: true, title: "Electron density against inverse temperature", xLabel: "1000 / T (K⁻¹)", yLabel: "n (cm⁻³)" });
  const mp = new Plot(t2, { w: 760, h: 420, x: [15, 900], y: [-0.1, 1.22], title: "Where the chemical potential sits", xLabel: "T (K)", yLabel: "energy above E_v (eV)" });
  const st = el("div", "", root);
  note(root, "Reading the left plot from right (cold) to left (hot): electrons first escape their donors (freeze-out, slope E_d/2), then sit at n ≈ N_d over a wide plateau that includes room temperature, and finally thermal excitation across the gap takes over with slope E_g/2. Devices live on the plateau. (Band gaps are held fixed and non-degenerate statistics used, so very heavy doping is approximate.)");
  const T = linspace(15, 900, 500);
  function draw() {
    const [Eg, me, mh] = SEMIS[s.mat], Nd = 10 ** s.lnd, res = T.map((t) => carriers(t, Eg, me, mh, Nd, s.Ed)), n = res.map((r) => r.n), ni = res.map((r) => r.ni);
    if (t1.classList.contains("on")) {
      np_.clear();
      np_.hline(Nd, { color: C.amber, dash: "2 3", label: "N_d" });
      np_.line(T.map((t) => 1000 / t), n, { color: C.cyan, width: 3 });
      np_.line(T.map((t) => 1000 / t), ni, { color: C.pink, width: 2, dash: "6 4" });
      np_.legend([{ label: "electrons n", color: C.cyan }, { label: "intrinsic n_i", color: C.pink, dash: "6 4" }]);
    } else {
      mp.setRange([15, 900], [-0.1, Eg + 0.1]); mp.clear();
      for (const [y, lab, col] of [[Eg, "E_c", C.cyan], [0, "E_v", C.pink], [Eg - s.Ed * 1e-3, "donor level", C.amber], [Eg / 2, "midgap", C.muted]] as [number, string, string][]) mp.hline(y, { color: col, dash: "2 3", label: lab, anchor: "end" });
      mp.line(T, res.map((r) => r.mu), { color: C.violet, width: 3 });
    }
    show(); let i300 = 0;
    T.forEach((t, i) => { if (Math.abs(t - 300) < Math.abs(T[i300] - 300)) i300 = i; });
    const half = n.findIndex((v) => v >= Nd / 2), intr = ni.findIndex((v) => v >= Nd);
    stats(st, [["n at 300 K", `${n[i300].toExponential(2)} cm⁻³`, `N_d = ${Nd.toExponential(1)}`], ["n_i at 300 K", `${ni[i300].toExponential(1)} cm⁻³`, "law of mass action: np = n_i²"], ["Half ionised at", half >= 0 ? `${Math.round(T[half])} K` : "nan K", "freeze-out below"], ["Intrinsic above", intr >= 0 ? `${Math.round(T[intr])} K` : "> 900 K", "where n_i passes N_d"]]);
  }
  draw();
}
