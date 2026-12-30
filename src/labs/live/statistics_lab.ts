// Quantum statistics: the same shelves of energy filled by fermions, bosons and classical particles, by Monte Carlo and by formula.
import { C, Plot, bench, controls, el, linspace, note, rng, seg, slider, stats } from "../kit";

type Kind = "fermions" | "bosons" | "classical";
const LEVELS = 40;
/** Mean occupation at x = (ε − μ)/k_BT. */
const occ = (k: Kind, x: number) => (k === "classical" ? Math.exp(-x) : 1 / (Math.exp(x) + (k === "fermions" ? 1 : -1)));
/** The chemical potential that gives N particles on levels 0, 1, 2 … at temperature T. */
function mu(k: Kind, N: number, T: number): number { const sum = (m: number) => { let s = 0; for (let i = 0; i < 400; i++) s += occ(k, (i - m) / T); return s; }; let lo = -60 * T - 50, hi = k === "bosons" ? -1e-9 : N + 60 * T; for (let i = 0; i < 90; i++) { const m = (lo + hi) / 2; if (sum(m) > N) hi = m; else lo = m; } return (lo + hi) / 2; }
export function mount(root: HTMLElement) {
  const s = { k: "fermions" as Kind, N: 10, T: 2 }, p = el("div", "lab-panel on", root), r = rng(3); let at: number[] = [], sum = new Float64Array(LEVELS), cnt = 0, raf = 0;
  const rig = bench(p, () => import("../scenes/shelves"), { at: [] as number[], color: 0x4fb0f2, name: "" }, { title: "Shelves of energy", line: "Heat shakes the particles up and down. How they may share a shelf depends on their kind." });
  const row = controls(p);
  seg(row, "Particles", ["fermions", "bosons", "classical"] as Kind[], s.k, (v) => { s.k = v; fresh(); });
  slider(row, "Number of particles", 1, 20, 1, s.N, (v) => { s.N = v; fresh(); }, (v) => v.toFixed(0));
  slider(row, "Temperature (in level spacings)", 0.1, 12, 0.1, s.T, (v) => { s.T = v; draw(true); }, (v) => v.toFixed(1));
  const st = el("div", "", p), pl = new Plot(p, { w: 760, h: 340, x: [-0.7, 25], y: [0, 2], title: "Average number of particles on each shelf", xLabel: "energy level", yLabel: "particles" });
  note(p, "Bars: the running average of the simulation. Line: the formula with one sign that makes all the difference. Cool down and watch: fermions fill the lowest shelves one by one and stop at the Fermi level, bosons all collect on the lowest one. The simulation keeps the number of particles fixed, while the formula fixes it only on average, so for few particles the two differ a little.");
  const fresh = () => { at = Array.from({ length: s.N }, (_, i) => (s.k === "fermions" ? i : 0)); draw(true); };
  /** One Monte Carlo step on occupation numbers: move one particle by one or more levels, with the weights of its kind. */
  const step = () => { const i = Math.floor(r() * at.length), d = (r() < 0.5 ? -1 : 1) * (1 + Math.floor(r() * 3)), a = at[i], b = a + d; if (b < 0 || b >= LEVELS) return; let na = 0, nb = 0; for (const x of at) { if (x === a) na++; else if (x === b) nb++; } if (s.k === "fermions" && nb) return; const w = Math.exp(-d / s.T) * (s.k === "bosons" ? (nb + 1) / na : 1); if (r() < w) at[i] = b; };
  const tick = () => { raf = 0; if (!p.isConnected || !p.offsetParent) { return; } for (let n = 0; n < 60 * s.N; n++) step(); for (let n = 0; n < 40; n++) { for (let q = 0; q < 4 * s.N; q++) step(); for (const x of at) sum[x]++; cnt++; } if (cnt % 120 === 0) { draw(false); rig.set({ at: at.slice() }); } if (cnt < 24000) raf = requestAnimationFrame(tick); };
  function draw(reset: boolean) {
    if (reset) { sum = new Float64Array(LEVELS); cnt = 0; if (!raf) raf = requestAnimationFrame(tick); }
    const m = mu(s.k, s.N, s.T), xs = linspace(s.k === "bosons" ? 0 : -0.5, 25, 300), ys = xs.map((x) => occ(s.k, (x - m) / s.T)), bars = Array.from({ length: 26 }, (_, i) => (cnt ? sum[i] / cnt : 0)), top = s.k === "fermions" ? 1.15 : Math.max(1.2, 1.1 * Math.max(bars[0], ys[0] < 60 ? ys[0] : s.N));
    let E = 0; for (let i = 0; i < LEVELS; i++) E += i * (cnt ? sum[i] / cnt : 0); const col = s.k === "fermions" ? C.cyan : s.k === "bosons" ? C.pink : C.green;
    pl.setRange([-0.7, 25], [0, top]); pl.clear(); pl.bars(bars.map((_, i) => i), bars, { color: col, opacity: 0.75 }); pl.line(xs, ys, { color: C.amber, width: 2.6 }); if (s.k === "fermions" && m > 0) pl.vline(m, { color: C.muted, label: "μ" });
    stats(st, [["On the lowest shelf", cnt ? bars[0].toFixed(2) : "…", `formula: ${Math.min(999, occ(s.k, -m / s.T)).toFixed(2)}`], ["Share on the lowest shelf", cnt ? `${((100 * bars[0]) / s.N).toFixed(0)} %` : "…"], ["Total energy", cnt ? E.toFixed(1) : "…", "in level spacings"], ["Chemical potential", m.toFixed(2), s.k === "bosons" ? "always below the lowest level" : ""]]);
    rig.set({ at: at.slice(), color: s.k === "fermions" ? 0x4fb0f2 : s.k === "bosons" ? 0xff6379 : 0x46d3a0, name: s.k });
  }
  new IntersectionObserver((e) => { if (e[0].isIntersecting && !raf && cnt < 24000) raf = requestAnimationFrame(tick); }).observe(pl.svg);
  fresh();
}
