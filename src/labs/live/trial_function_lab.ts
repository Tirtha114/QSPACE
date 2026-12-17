// Trial-function tuner: guess a wavefunction with a knob on it, turn the knob, never get below the true ground state.
import { C, Plot, cols, controls, el, linspace, note, select, slider, stats, tabs, tridiagEig } from "../kit";
import { symEig, trapz } from "../qm";

const HARTREE = 27.2114;
type Var = { rng: [number, number, number]; par: string; exact: number; unit: string; E: (p: number) => number; best: number };
const VAR: Record<string, Var> = {
  "Hydrogen, Gaussian trial  e^(−αr²)": { rng: [0.05, 1.2, 0.25], par: "α", exact: -0.5, unit: "hartree", E: (a) => 1.5 * a - 2 * Math.sqrt((2 * a) / Math.PI), best: 8 / (9 * Math.PI) },
  "Hydrogen, exponential trial  e^(−βr)": { rng: [0.2, 2, 0.6], par: "β", exact: -0.5, unit: "hartree", E: (b) => 0.5 * b * b - b, best: 1 },
  "Helium, screened charge Z_eff": { rng: [1, 2.4, 2], par: "Z_eff", exact: -2.9037, unit: "hartree", E: (z) => z * z - 4 * z + 0.625 * z, best: 27 / 16 },
  "Quartic oscillator x⁴, Gaussian trial": { rng: [0.2, 3, 2], par: "a", exact: 0.667986, unit: "ħω-like units", E: (a) => a / 2 + 3 / (16 * a * a), best: 0.75 ** (1 / 3) },
  "Harmonic oscillator, Lorentzian trial 1/(1+ax²)": { rng: [0.2, 4, 0.6], par: "a", exact: 0.5, unit: "ħω", E: (a) => a / 4 + 1 / (2 * a), best: Math.SQRT2 },
};
function varDensity(name: string, p: number, r: number[]): [number[], number[] | null] {
  const exact = r.map((x) => 4 * x * x * Math.exp(-2 * x));
  if (name.startsWith("Hydrogen, Gaussian")) return [r.map((x) => 4 * Math.PI * x * x * ((2 * p) / Math.PI) ** 1.5 * Math.exp(-2 * p * x * x)), exact];
  const slater = r.map((x) => 4 * p ** 3 * x * x * Math.exp(-2 * p * x));
  return [slater, name.startsWith("Hydrogen") ? exact : null];
}
const fdCache: Record<string, [number[], number[]]> = {};
/** Finite-difference ground state of x⁴ or x²/2 on [−6, 6]. */
function fdGround(kind: "quartic" | "harmonic", L = 6, N = 900): [number[], number[]] {
  if (fdCache[kind]) return fdCache[kind];
  const x = linspace(-L, L, N), h = x[1] - x[0];
  const { U } = tridiagEig(Float64Array.from(x, (v) => (kind === "quartic" ? v ** 4 : 0.5 * v * v) + 1 / (h * h)), new Float64Array(N - 1).fill(-0.5 / (h * h)), 1);
  const sg = Math.sign(U[0][N >> 1]) || 1;
  return (fdCache[kind] = [x, Array.from(U[0], (v) => (sg * v) / Math.sqrt(h))]);
}
const RITZ: Record<string, (x: number) => number> = { "Quartic  V = x⁴": (x) => x ** 4, "Double well  V = 3(x² − 1)²": (x) => 3 * (x * x - 1) ** 2, "V-shaped  V = 2|x|": (x) => 2 * Math.abs(x) };
const ritzCache: Record<string, ReturnType<typeof ritzRun>> = {};
function ritzRun(name: string, nmax = 24, L = 5) {
  const x = linspace(-L, L, 3001), dx = x[1] - x[0], V = x.map(RITZ[name]);
  const phi = Array.from({ length: nmax }, (_, k) => x.map((v) => Math.sin(((k + 1) * (v + L) * Math.PI) / (2 * L)) / Math.sqrt(L)));
  const H = phi.map((a, i) => phi.map((b, j) => { let s = 0; for (let q = 0; q < x.length; q++) s += a[q] * V[q] * b[q]; return s * dx + (i === j ? 0.5 * (((i + 1) * Math.PI) / (2 * L)) ** 2 : 0); }));
  const curves = Array.from({ length: nmax }, (_, n) => { const E = symEig(H.slice(0, n + 1).map((r) => r.slice(0, n + 1))).E; return [0, 1, 2, 3].map((j) => (j < E.length ? E[j] : NaN)); });
  return { x, V, phi, H, curves };
}
const ritz = (name: string) => (ritzCache[name] ??= ritzRun(name));

export function mount(root: HTMLElement) {
  const [p1, p2] = tabs(root, ["One parameter", "Many parameters (Rayleigh–Ritz)"], (i) => { if (i === 1) drawRitz(); });
  {
    const names = Object.keys(VAR);
    const s = { name: names[0], p: VAR[names[0]].rng[2] };
    const row = controls(p1), pbox = el("div", "", row);
    select(row, "System and trial function", names, s.name, (v) => { s.name = v; s.p = VAR[v].rng[2]; build(); draw(); });
    row.prepend(row.lastElementChild!);
    function build() { const c = VAR[s.name]; pbox.innerHTML = ""; slider(pbox, `Parameter ${c.par}`, c.rng[0], c.rng[1], 0.005, s.p, (v) => { s.p = v; draw(); }, (v) => v.toFixed(3)); }
    const [L, R] = cols(p1, [1.2, 1]);
    const cp = new Plot(L, { w: 480, h: 440, x: [0, 1], y: [0, 1], title: "Trial energy (red zone: forbidden)", xLabel: "parameter", yLabel: "energy" });
    const wp = new Plot(R, { w: 420, h: 440, x: [0, 1], y: [0, 1], title: " ", xLabel: " " });
    const st = el("div", "", p1), nt = note(p1, "");
    function draw() {
      const c = VAR[s.name], [lo, hi] = c.rng, pp = linspace(lo, hi, 400), Ep = pp.map(c.E), Eb = c.E(c.best), En = c.E(s.p), ex = c.exact;
      const top = Math.min(Math.max(...Ep), Eb + 3 * Math.abs(Eb - ex) + 0.5 * Math.abs(ex) + 0.2), bot = ex - 0.15 * (top - ex) - 0.02;
      Object.assign(cp.o, { xLabel: `parameter ${c.par}`, yLabel: `energy (${c.unit})` });
      cp.setRange([lo, hi], [bot, top]); cp.clear();
      cp.poly([lo, hi, hi, lo], [bot, bot, ex, ex], { fill: "rgba(192,57,43,0.07)" });
      cp.hline(ex, { color: C.red, width: 2, label: "exact ground state", anchor: "end" });
      cp.line(pp, Ep, { color: C.violet, width: 3 });
      cp.point(c.best, Eb, { size: 6, color: C.green, stroke: C.text });
      cp.point(s.p, En, { size: 7, color: C.amber, stroke: C.text });
      cp.legend([{ label: "E(trial)", color: C.violet }, { label: "best", color: C.green }, { label: "you", color: C.amber }]);
      if (s.name.startsWith("Hydrogen") || s.name.startsWith("Helium")) {
        const r = linspace(0, s.name.startsWith("Helium") ? 3 : 6, 400), [dt, de] = varDensity(s.name, s.p, r);
        Object.assign(wp.o, { title: "Radial probability 4πr²|ψ|²", xLabel: "r (Bohr radii)" });
        wp.setRange([r[0], r[r.length - 1]], [0, Math.max(...dt, ...(de ?? [0])) * 1.1]); wp.clear();
        if (de) wp.line(r, de, { color: C.text, width: 2, dash: "2 3" });
        wp.line(r, dt, { color: C.violet, width: 3, fill: "rgba(122,79,176,0.12)" });
        wp.legend(de ? [{ label: "exact (hydrogen 1s)", color: C.text, dash: "2 3" }, { label: "trial", color: C.violet }] : [{ label: "trial", color: C.violet }]);
      } else {
        const kind = s.name.startsWith("Quartic") ? "quartic" : "harmonic", [x, ps0] = fdGround(kind);
        let tr = x.map((v) => (kind === "quartic" ? Math.exp(-s.p * v * v) : 1 / (1 + s.p * v * v)));
        const nn = Math.sqrt(trapz(tr.map((v) => v * v), x));
        tr = tr.map((v) => v / nn);
        Object.assign(wp.o, { title: "Trial vs exact wavefunction", xLabel: "x" });
        wp.setRange([-4, 4], [0, Math.max(...ps0, ...tr) * 1.1]); wp.clear();
        wp.line(x, ps0, { color: C.text, width: 2, dash: "2 3" });
        wp.line(x, tr, { color: C.violet, width: 3, fill: "rgba(122,79,176,0.12)" });
        wp.legend([{ label: "exact", color: C.text, dash: "2 3" }, { label: "trial", color: C.violet }]);
      }
      const conv = (e: number) => (c.unit === "hartree" ? `${e.toFixed(4)} (${(e * HARTREE).toFixed(2)} eV)` : e.toFixed(4));
      stats(st, [["Your energy", conv(En), "always ≥ exact"], ["Best this trial can do", conv(Eb), `at ${c.par} = ${c.best.toFixed(4)}`], ["Exact", conv(ex), `best trial is ${((100 * (Eb - ex)) / Math.abs(ex)).toFixed(1)}% above`]]);
      nt.innerHTML = s.name.startsWith("Helium") ? "Each electron partly hides the nucleus from the other, so each sees an effective charge Z_eff = 27⁄16 ≈ 1.69 rather than 2. That one idea gets helium's energy to within 2%."
        : s.name.includes("Lorentzian") ? "A Lorentzian has the right height and width but the wrong <i>tails</i>: it decays like 1/x², far too slowly. No value of a can fix the shape, so the best it can do is 41% too high. A good trial function matters more than a well-tuned one."
          : "Because E(trial) can never dip below the true ground-state energy, turning the knob to the minimum always gives an upper bound, and usually a good one: the energy is wrong only to <b>second</b> order in the error of the wavefunction.";
    }
    build(); draw();
  }
  const rs = { name: "Double well  V = 3(x² − 1)²", N: 4 };
  const row = controls(p2);
  select(row, "Potential", Object.keys(RITZ), rs.name, (v) => { rs.name = v; drawRitz(); });
  slider(row, "Number of basis functions N", 1, 24, 1, rs.N, (v) => { rs.N = v; drawRitz(); });
  const [L2, R2] = cols(p2, [1, 1.1]);
  const kp = new Plot(L2, { w: 420, h: 420, x: [0.5, 24.5], y: [0, 1], title: "Levels come down as N grows", xLabel: "basis size N", yLabel: "energy" });
  const gp = new Plot(R2, { w: 440, h: 420, x: [-3.5, 3.5], y: [0, 1], title: "Ground state from N sine waves", xLabel: "x" });
  const st2 = el("div", "", p2);
  note(p2, "Rayleigh–Ritz: write ψ as a combination of N known functions, compute the N × N Hamiltonian matrix, and diagonalise. Its eigenvalues are upper bounds to the first N levels, and they can only come down as functions are added. This is exactly how quantum chemistry codes work, with atom-centred functions instead of sines. Odd basis functions do nothing for an even ground state, so the ground level only improves at odd N.");
  function drawRitz() {
    if (!p2.classList.contains("on")) return;
    const { x, V, phi, H, curves } = ritz(rs.name), exact = curves[curves.length - 1], N = rs.N, COL = [C.cyan, C.violet, C.pink, C.amber];
    kp.setRange([0.5, 24.5], [Math.min(...exact) - 0.5, exact[3] + 4]); kp.clear();
    const ns = curves.map((_, i) => i + 1);
    for (let j = 0; j < 4; j++) {
      kp.hline(exact[j], { color: COL[j], width: 1, dash: "2 3" });
      kp.line(ns, curves.map((c) => c[j]), { color: COL[j], width: 2.4 });
      ns.forEach((n) => isFinite(curves[n - 1][j]) && kp.point(n, curves[n - 1][j], { size: 3, color: COL[j], stroke: "none" }));
    }
    kp.vline(N, { color: C.text });
    kp.legend(COL.map((c, j) => ({ label: `E${j}`, color: c })));
    const comb = (vec: number[], n: number) => x.map((_, q) => { let s = 0; for (let k = 0; k < n; k++) s += vec[k] * phi[k][q]; return s; });
    const sN = symEig(H.slice(0, N).map((r) => r.slice(0, N))), sF = symEig(H);
    let psiN = comb(sN.V.map((r) => r[0]), N), psiF = comb(sF.V.map((r) => r[0]), 24);
    const fix = (a: number[]) => { const sg = Math.sign(a[1500]) || 1; return a.map((v) => v * sg); };
    psiN = fix(psiN); psiF = fix(psiF);
    const pm = Math.max(Math.max(...psiF), 0.3), lo = Math.min(0, ...psiN, ...psiF);
    gp.setRange([-3.5, 3.5], [lo - 0.05, Math.max(pm, ...psiN) * 1.15]); gp.clear();
    gp.line(x, V.map((v) => (Math.min(v, 8) / 8) * pm), { color: C.muted, width: 1.5 });
    gp.line(x, psiF, { color: C.text, width: 2, dash: "2 3" });
    gp.line(x, psiN, { color: C.cyan, width: 3 });
    gp.legend([{ label: "V (scaled)", color: C.muted }, { label: "converged", color: C.text, dash: "2 3" }, { label: `N = ${N}`, color: C.cyan }]);
    stats(st2, [["E₀ with N functions", sN.E[0].toFixed(5), "an upper bound"], ["Converged E₀", exact[0].toFixed(5), "N = 24"], ["Error", (sN.E[0] - exact[0]).toExponential(2), "shrinks fast with N"]]);
  }
}
