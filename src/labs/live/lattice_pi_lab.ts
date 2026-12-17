// Lattice path integral: sample random paths with weight e^(−S) in imaginary time; read off the ground state and the gap.
import { C, Plot, button, cols, controls, el, linspace, note, rng, seg, select, stats, tabs, tridiagEig, verdict } from "../kit";

const LPI: Record<string, [(x: number) => number, (x: number) => number]> = {
  "Harmonic  V = x²/2": [(x) => 0.5 * x * x, (x) => x],
  "Double well  V = (x² − 2)²/2": [(x) => 0.5 * (x * x - 2) ** 2, (x) => 2 * x * (x * x - 2)],
  "Quartic  V = x⁴/4": [(x) => 0.25 * x ** 4, (x) => x ** 3],
};
const exactCache: Record<string, { x: number[]; E: number[]; rho: number[] }> = {};
function exactLevels(name: string, L = 6, N = 800) {
  if (exactCache[name]) return exactCache[name];
  const x = linspace(-L, L, N), h = x[1] - x[0];
  const { E, U } = tridiagEig(Float64Array.from(x, (v) => LPI[name][0](v) + 1 / (h * h)), new Float64Array(N - 1).fill(-0.5 / (h * h)), 3);
  return (exactCache[name] = { x, E, rho: Array.from(U[0], (u) => (u * u) / h) });
}
const NB = 80, HLO = -3.2, HHI = 3.2;
/** Metropolis sampling of x(τ) on a periodic Euclidean time lattice: weight e^(−S), S = Σ (Δx)²/2a + a V(x). */
function latticeMC(name: string, a: number, sweeps: number, seed: number, chains = 24) {
  const [V, dV] = LPI[name], N = Math.min(300, Math.max(120, Math.round(30 / a))), r = rng(seed * 7919 + 13);
  const x = new Float64Array(chains * N);
  if (name.startsWith("Double")) for (let c = 0; c < chains; c++) x.fill(c < chains / 2 ? Math.SQRT2 : -Math.SQRT2, c * N, (c + 1) * N);
  const step = 1.6 * Math.sqrt(a), therm = Math.max(500, Math.floor(sweeps / 4));
  const nSamp = Math.ceil(sweeps / 4), corrEvery = Math.max(1, Math.ceil((nSamp * chains * N * N) / 2 / 1.2e8)), K = Math.floor(N / 2);
  const hist = new Float64Array(NB), corr = new Float64Array(K), paths: number[][] = [];
  let acc = 0, tot = 0, vir = 0, x2 = 0, mean = 0, cnt = 0, ccnt = 0, si = 0;
  for (let sw = 0; sw < sweeps + therm; sw++) {
    for (let par = 0; par < 2; par++) for (let c = 0; c < chains; c++) {
      const o = c * N;
      for (let i = par; i < N; i += 2) {
        const xo = x[o + i], xl = x[o + ((i - 1 + N) % N)], xr = x[o + ((i + 1) % N)], xn = xo + step * (2 * r() - 1);
        const dS = ((xr - xn) ** 2 + (xn - xl) ** 2 - (xr - xo) ** 2 - (xo - xl) ** 2) / (2 * a) + a * (V(xn) - V(xo));
        tot++;
        if (r() < Math.exp(-Math.max(-50, Math.min(50, dS)))) { x[o + i] = xn; acc++; }
      }
    }
    if (sw >= therm && sw % 4 === 0) {
      for (let q = 0; q < x.length; q++) {
        const v = x[q];
        vir += V(v) + 0.5 * v * dV(v); x2 += v * v; mean += v; cnt++;
        const b = Math.floor(((v - HLO) / (HHI - HLO)) * NB);
        if (b >= 0 && b < NB) hist[b]++;
      }
      if (si++ % corrEvery === 0) {
        for (let c = 0; c < chains; c++) { const o = c * N; for (let k = 0; k < K; k++) { let s = 0; for (let i = 0; i < N; i++) s += x[o + i] * x[o + ((i + k) % N)]; corr[k] += s; } }
        ccnt += chains * N;
      }
    }
    if (sw >= therm && paths.length < 6 && sw % (Math.floor(sweeps / 6) + 1) === 0) paths.push(Array.from(x.subarray(0, N)));
  }
  const m = mean / cnt, w = (HHI - HLO) / NB;
  return { N, E0: vir / cnt, x2: x2 / cnt, acc: acc / tot, paths, corr: Array.from(corr, (v) => v / ccnt - m * m), hist: Array.from(hist, (v) => v / (cnt * w)) };
}

export function mount(root: HTMLElement) {
  const [p] = tabs(root, [""]);
  const s = { name: "Double well  V = (x² − 2)²/2", a: 0.15, sweeps: 1000, seed: 1 };
  const row = controls(p);
  select(row, "Potential", Object.keys(LPI), s.name, (v) => { s.name = v; run(); });
  seg(row, "Lattice spacing a", [0.1, 0.15, 0.2, 0.25, 0.4, 0.5], s.a, (v) => { s.a = v; run(); });
  seg(row, "Monte Carlo sweeps", [500, 1000, 2000, 4000], s.sweeps, (v) => { s.sweeps = v; run(); });
  button(el("div", "btnrow", row), "New run", () => { s.seed++; run(); });
  const busy = el("p", "labnote", p);
  const [L, R] = cols(p, [1.3, 1]);
  const pp = new Plot(L, { w: 480, h: 420, x: [0, 30], y: [-3.2, 3.2], title: "Six sampled paths x(τ)", xLabel: "imaginary time τ", yLabel: "x" });
  const hp = new Plot(R, { w: 400, h: 420, x: [-3.2, 3.2], y: [0, 1], title: "Where the paths spend their time", xLabel: "x", yLabel: "density" });
  const [L2, R2] = cols(p, [1, 1]);
  const cp = new Plot(L2, { w: 440, h: 330, x: [0, 10], y: [1e-3, 1], yLog: true, title: "Correlation ⟨x(0)x(τ)⟩ (log scale)", xLabel: "τ", yLabel: "correlation" });
  const st = el("div", "", R2), vd = el("div", "", p);
  const PC = [C.cyan, C.violet, C.pink, C.amber, C.green, C.text];
  function run() {
    busy.textContent = "Sampling paths…";
    setTimeout(() => { draw(latticeMC(s.name, s.a, s.sweeps, s.seed)); busy.textContent = ""; }, 20);
  }
  function draw(res: ReturnType<typeof latticeMC>) {
    const { x: xg, E: Ex, rho } = exactLevels(s.name), a = s.a, tau = Array.from({ length: res.N }, (_, i) => i * a), gap = Ex[1] - Ex[0];
    pp.setRange([0, tau[tau.length - 1]], [-3.2, 3.2]); pp.clear();
    if (s.name.startsWith("Double")) for (const sg of [-1, 1]) pp.hline(sg * Math.SQRT2, { color: C.muted, dash: "2 3" });
    res.paths.forEach((pt, i) => pp.line(tau, pt, { color: PC[i % 6], width: 1.4, opacity: 0.85 }));
    const mids = linspace(HLO + 3.2 / NB, HHI - 3.2 / NB, NB), sel = xg.map((v, i) => [v, rho[i]]).filter(([v]) => Math.abs(v) <= 3.2);
    hp.setRange([-3.2, 3.2], [0, Math.max(...res.hist, ...sel.map((q) => q[1])) * 1.1]); hp.clear();
    hp.bars(mids, res.hist, { color: C.cyan, opacity: 0.55, barWidth: (HHI - HLO) / NB });
    hp.line(sel.map((q) => q[0]), sel.map((q) => q[1]), { color: C.text, width: 2.5, dash: "2 3" });
    hp.legend([{ label: "Monte Carlo", color: C.cyan }, { label: "exact |ψ₀|²", color: C.text, dash: "2 3" }]);
    const corr = res.corr, ks = corr.map((_, k) => k), good = ks.filter((k) => corr[k] > corr[0] * 1e-3);
    // fit the slope of log ⟨x(0)x(τ)⟩ over the first good points (up to τ ≈ 2)
    const fit = good.slice(1, Math.max(3, Math.min(Math.floor(2 / a), good.length - 1)));
    let gapMC = NaN;
    if (fit.length > 2) { const X = fit.map((k) => k * a), Y = fit.map((k) => Math.log(corr[k])), mx = X.reduce((q, v) => q + v, 0) / X.length, my = Y.reduce((q, v) => q + v, 0) / Y.length; gapMC = -X.reduce((q, v, i) => q + (v - mx) * (Y[i] - my), 0) / X.reduce((q, v) => q + (v - mx) ** 2, 0); }
    const tmax = ks[ks.length - 1] * a, lo = Math.max(corr[0] * 1e-3, Math.min(...good.map((k) => corr[k])) / 2);
    cp.setRange([0, tmax], [lo, corr[0] * 2]); cp.clear();
    cp.line(ks.map((k) => k * a), ks.map((k) => corr[0] * Math.exp(-gap * k * a)), { color: C.amber, width: 2, dash: "6 4" });
    cp.line(good.map((k) => k * a), good.map((k) => corr[k]), { color: C.violet, width: 2 });
    good.forEach((k) => cp.point(k * a, corr[k], { size: 2.5, color: C.violet, stroke: "none" }));
    cp.legend([{ label: "Monte Carlo", color: C.violet }, { label: "e^(−(E₁−E₀)τ) exact", color: C.amber, dash: "6 4" }]);
    stats(st, [["Ground-state energy E₀", res.E0.toFixed(4), `exact ${Ex[0].toFixed(4)} (virial estimator)`], ["Energy gap E₁ − E₀", gapMC.toFixed(3), `exact ${gap.toFixed(3)} (from the correlation's slope)`], ["⟨x²⟩", res.x2.toFixed(4), "harmonic exact: 0.5 (continuum)"], ["Acceptance", `${Math.round(100 * res.acc)}%`, `24 chains × ${res.N} time slices; error shrinks like a²`]]);
    if (s.name.startsWith("Double")) verdict(vd, "win", "<b>Instantons.</b> Paths sit in one well or the other and now and then hop across in a sharp step: those hops are <i>instantons</i>, the imaginary-time picture of tunnelling. Their rarity is why the energy gap is small and the correlation decays slowly.");
    else { vd.innerHTML = ""; note(vd, "In imaginary time the path integral becomes a sum over random paths with real, positive weights e^(−S), exactly like a statistical-mechanics problem. Monte Carlo samples it. The histogram rebuilds |ψ₀|², and the decay rate of the correlation function is the energy gap. Lattice QCD computes hadron masses in exactly this way, with four-dimensional gluon and quark fields instead of a single coordinate."); }
  }
  run();
}
