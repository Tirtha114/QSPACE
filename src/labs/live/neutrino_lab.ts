// Neutrino oscillations: three flavours, three masses — watch a muon neutrino turn into an electron neutrino on the way.
import { C, Plot, bench, cols, controls, el, note, select, stats, tabs, toggle } from "../kit";

const NU = { t12: 33.4, t13: 8.6, t23: 42.2, dcp: 232, dm21: 7.41e-5, dm31: 2.507e-3 }; // approximate global-fit values
const EXPERIMENTS: Record<string, [number, number, string]> = { "T2K (Japan)": [295, 0.6, "μ"], "NOvA (USA)": [810, 2, "μ"], "DUNE (USA, planned)": [1300, 2.5, "μ"], "KamLAND (reactors)": [180, 0.004, "e"], "Daya Bay (reactors)": [1.65, 0.004, "e"], "Atmospheric, straight up through Earth": [12700, 5, "μ"] };
type Z = [number, number];
const zm = (a: Z, b: Z): Z => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
/** The PMNS mixing matrix (standard parametrisation). */
function pmns(): Z[][] {
  const r = (d: number) => (d * Math.PI) / 180, [s12, c12, s13, c13, s23, c23] = [Math.sin(r(NU.t12)), Math.cos(r(NU.t12)), Math.sin(r(NU.t13)), Math.cos(r(NU.t13)), Math.sin(r(NU.t23)), Math.cos(r(NU.t23))];
  const e: Z = [Math.cos(r(NU.dcp)), Math.sin(r(NU.dcp))], ei: Z = [e[0], -e[1]], R = (v: number): Z => [v, 0];
  const sub = (a: Z, b: Z): Z => [a[0] - b[0], a[1] - b[1]], sc = (a: Z, s: number): Z => [a[0] * s, a[1] * s];
  return [[R(c12 * c13), R(s12 * c13), sc(ei, s13)],
    [sub(R(-s12 * c23), sc(e, c12 * s23 * s13)), sub(R(c12 * c23), sc(e, s12 * s23 * s13)), R(s23 * c13)],
    [sub(R(s12 * s23), sc(e, c12 * c23 * s13)), sub(R(-c12 * s23), sc(e, s12 * c23 * s13)), R(c23 * c13)]];
}
/** P(ν_α → ν_β) for β = e, μ, τ at L/E in km/GeV (vacuum). */
function oscProb(alpha: string, LE: number, anti: boolean, inverted: boolean): number[] {
  let U = pmns();
  if (anti) U = U.map((r) => r.map(([a, b]) => [a, -b] as Z));
  const m2 = [0, NU.dm21, inverted ? -NU.dm31 + NU.dm21 : NU.dm31], a = "eμτ".indexOf(alpha);
  const ph = m2.map((m): Z => [Math.cos(-2.534 * LE * m), Math.sin(-2.534 * LE * m)]);
  return [0, 1, 2].map((b) => { let s: Z = [0, 0]; for (let i = 0; i < 3; i++) { const t = zm(zm(U[b][i], ph[i]), [U[a][i][0], -U[a][i][1]]); s = [s[0] + t[0], s[1] + t[1]]; } return s[0] ** 2 + s[1] ** 2; });
}

export function mount(root: HTMLElement) {
  const [p] = tabs(root, [""]);
  const s = { exp: "T2K (Japan)", anti: false, inv: false };
  const rig = bench(p, () => import("../scenes/neutrino_tank"), { P: [0, 1, 0], low: false, anti: false, exp: "" }, { title: "Inside a neutrino detector", line: "Every ring is a simulated neutrino. Sharp: a muon. Fuzzy: an electron. Colour: arrival time." });
  const row = controls(p);
  let antiCtl: { set: (v: boolean) => void } | null = null;
  select(row, "Experiment", Object.keys(EXPERIMENTS), s.exp, (v) => { s.exp = v; s.anti = EXPERIMENTS[v][2] === "e"; antiCtl?.set(s.anti); draw(); });
  antiCtl = toggle(row, "Antineutrinos", false, (v) => { s.anti = v; draw(); });
  toggle(row, "Inverted mass ordering", false, (v) => { s.inv = v; draw(); });
  const [L, R] = cols(p, [1.4, 1]);
  const sp = new Plot(L, { w: 520, h: 440, x: [10 ** -0.5, 1e5], y: [0, 1], xLog: true, title: " ", xLabel: "L / E (km per GeV)", yLabel: "fraction" });
  const bp = new Plot(R, { w: 380, h: 300, x: [-0.6, 2.6], y: [0, 1.15], title: " ", yLabel: "probability" });
  const st = el("div", "", R);
  note(p, "A neutrino is made in a definite flavour but travels as a mixture of three mass states, whose phases drift apart at rates set by the tiny mass differences (Δm²₂₁ ≈ 7.4 × 10⁻⁵ eV², |Δm²₃₁| ≈ 2.5 × 10⁻³ eV²). The flavour mix therefore oscillates with L/E. Reactor experiments at 1–2 km see the fast (atmospheric) wiggle; KamLAND at 180 km sees the slow (solar) one. Switching to antineutrinos flips the CP phase: any difference is CP violation. Matter effects in the Earth are left out here.");
  const LE = Array.from({ length: 1500 }, (_, i) => 10 ** (-0.5 + (5.5 * i) / 1499)), COL = [C.cyan, C.violet, C.pink], NAMES = ["e", "μ", "τ"];
  function draw() {
    const [Lk, E, fl] = EXPERIMENTS[s.exp], nu = s.anti ? "ν̄" : "ν", P = LE.map((x) => oscProb(fl, x, s.anti, s.inv)), here = oscProb(fl, Lk / E, s.anti, s.inv); rig.set({ P: here, low: E < 0.1, anti: s.anti, exp: s.exp });
    sp.o.title = `Flavour mix of a beam that starts as ${nu}_${fl}`;
    sp.clear();
    const cum = LE.map(() => 0);
    for (let b = 0; b < 3; b++) {
      const lo = cum.slice(), hi = cum.map((c, i) => c + P[i][b]);
      sp.poly([...LE, ...LE.slice().reverse()], [...hi, ...lo.reverse()], { fill: COL[b], opacity: 0.45 });
      sp.line(LE, hi, { color: COL[b], width: 0.8 });
      hi.forEach((v, i) => (cum[i] = v));
    }
    sp.vline(Lk / E, { color: C.text, width: 2, dash: "", label: s.exp.split(" (")[0] });
    sp.legend(NAMES.map((n, b) => ({ label: `${nu}_${n}`, color: COL[b] })), "tl");
    bp.o.title = E < 0.1 ? `At the detector: ${Lk} km, ${+(E * 1000).toPrecision(6)} MeV` : `At the detector: ${Lk} km, ${E} GeV`;
    bp.o.xTicks = NAMES.map((n, i) => ({ v: i, label: `${nu}_${n}` }));
    bp.clear();
    bp.bars([0, 1, 2], here, { colors: COL, labels: here.map((v) => v.toFixed(3)) });
    stats(st, [["Survival", here["eμτ".indexOf(fl)].toFixed(3), `P(${fl} → ${fl})`], ["Oscillation length (atmospheric)", `${((4 * Math.PI * E) / (2.534 * 2 * NU.dm31)).toFixed(0)} km`, "π·2E/Δm²₃₁ at this energy"]]);
  }
  draw();
}
