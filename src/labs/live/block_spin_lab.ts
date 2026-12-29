// Block-spin coarse-graining: replace each 3 × 3 block of spins by its majority, again and again — order, disorder, criticality.
import { C, Plot, bench, cols, controls, el, rng, slider, stats, tabs, verdict } from "../kit";

const TC = 2 / Math.log(1 + Math.SQRT2);
const cache = new Map<number, Int8Array>();
/** An equilibrium 2D Ising configuration: Wolff cluster updates, then checkerboard Metropolis sweeps. */
function isingSample(Trel: number, L = 162, seed = 3): Int8Array {
  const key = Math.round(Trel * 100);
  if (cache.has(key)) return cache.get(key)!;
  const beta = 1 / (Trel * TC), p = 1 - Math.exp(-2 * beta), r = rng(seed * 1000 + key), s = new Int8Array(L * L);
  for (let i = 0; i < s.length; i++) s[i] = Trel < 1 ? 1 : r() < 0.5 ? -1 : 1;
  const nb = (q: number) => { const i = (q / L) | 0, j = q % L; return [((i + 1) % L) * L + j, ((i - 1 + L) % L) * L + j, i * L + ((j + 1) % L), i * L + ((j - 1 + L) % L)]; };
  let flipped = 0, steps = 0;
  const stack: number[] = [];
  while (flipped < 12 * L * L && steps < 20000) {
    const q0 = Math.floor(r() * L * L), s0 = s[q0];
    s[q0] = -s0; stack.push(q0);
    let n = 1;
    while (stack.length) { const q = stack.pop()!; for (const z of nb(q)) if (s[z] === s0 && r() < p) { s[z] = -s0; stack.push(z); n++; } }
    flipped += n; steps++;
  }
  const w4 = Math.exp(-4 * beta), w8 = Math.exp(-8 * beta);
  for (let sw = 0; sw < 150; sw++) for (let par = 0; par < 2; par++) for (let i = 0; i < L; i++) for (let j = (i + par) % 2; j < L; j += 2) {
    const q = i * L + j, h = s[((i + 1) % L) * L + j] + s[((i - 1 + L) % L) * L + j] + s[i * L + ((j + 1) % L)] + s[i * L + ((j - 1 + L) % L)], e = s[q] * h;
    if (e <= 0 || r() < (e === 2 ? w4 : w8)) s[q] = -s[q] as -1 | 1;
  }
  cache.set(key, s);
  return s;
}
function block(s: Int8Array, L: number, b = 3): Int8Array {
  const M = Math.floor(L / b), t = new Int8Array(M * M);
  for (let I = 0; I < M; I++) for (let J = 0; J < M; J++) { let sum = 0; for (let a = 0; a < b; a++) for (let c = 0; c < b; c++) sum += s[(I * b + a) * L + J * b + c]; t[I * M + J] = sum >= 0 ? 1 : -1; }
  return t;
}
const SPIN = (u: number): [number, number, number] => (u > 0.5 ? [96, 184, 232] : [17, 28, 36]);

export function mount(root: HTMLElement) {
  const [p] = tabs(root, [""]);
  let T = 1;
  const rig = bench(p, () => import("../scenes/spins"), { kind: "ising" as const, n: 54, cells: undefined as ArrayLike<number> | undefined }, { title: "Zooming out from 26,244 spins", line: "The 54 × 54 view: each tile is the majority of nine spins. Tall and blue: up. Low and dark: down." });
  slider(controls(p), "Temperature T / T_c", 0.8, 1.3, 0.02, T, (v) => { T = v; run(); }, (v) => v.toFixed(2), true);
  const busy = el("p", "labnote", p);
  const plots = cols(p, [1, 1, 1], true).map((c) => { const pl = new Plot(c, { w: 300, h: 330, x: [0, 1], y: [0, 1], title: " ", xTicks: false, yTicks: false, grid: false, zero: false, margin: { l: 6, r: 6, t: 30, b: 6 } }); return pl; });
  const [L, R] = cols(p, [1, 1.2]);
  const mp = new Plot(L, { w: 400, h: 300, x: [220, 13], y: [0, 1.05], xLog: true, title: "|magnetisation| at each level", xLabel: "lattice size (coarser →)", yLabel: "|m|", xTicks: [162, 54, 18].map((v) => ({ v, label: String(v) })) });
  const st = el("div", "", R), vd = el("div", "", p);
  function run() { busy.textContent = "Equilibrating 26 244 spins…"; setTimeout(() => { draw(); busy.textContent = ""; }, 20); }
  function draw() {
    const s0 = isingSample(Math.round(T * 100) / 100), s1 = block(s0, 162), s2 = block(s1, 54), levels: [Int8Array, number][] = [[s0, 162], [s1, 54], [s2, 18]];
    rig.set({ cells: s1 });
    const mags = levels.map(([s]) => Math.abs(s.reduce((a, v) => a + v, 0) / s.length));
    levels.forEach(([s, n], i) => {
      const pl = plots[i], xs = Array.from({ length: n }, (_, k) => (k + 0.5) / n);
      pl.o.title = `${n} × ${n}${i ? `  (blocked ×${i})` : ""}`;
      pl.clear();
      pl.heat(xs, xs, Array.from({ length: n }, (_, a) => Array.from({ length: n }, (_, b) => (s[a * n + b] + 1) / 2)), SPIN, 1);
      // keep spins as crisp squares when the small lattices are scaled up
      pl.svg.querySelectorAll("image").forEach((im) => ((im as SVGImageElement).style.imageRendering = "pixelated"));
    });
    mp.clear();
    mp.line([162, 54, 18], mags, { color: C.violet, width: 3 });
    [162, 54, 18].forEach((x, i) => mp.point(x, mags[i], { size: 6, color: C.amber, stroke: C.text }));
    stats(st, [["T / T_c", T.toFixed(2), `T_c = 2/ln(1+√2) = ${TC.toFixed(4)} J/k_B`], ["|m| fine → coarse", mags.map((m) => m.toFixed(2)).join(" → "), "how order changes under blocking"], ["Flows to", T < 0.97 ? "all one colour (order)" : T > 1.03 ? "salt-and-pepper (disorder)" : "itself: a fixed point", ""]]);
    if (T < 0.97) verdict(vd, "win", "<b>Below T_c: flows to order.</b> Small islands of the minority colour vanish under blocking, and the coarse lattice looks colder than the fine one. Zooming out drives the system towards T = 0.");
    else if (T > 1.03) verdict(vd, "lose", "<b>Above T_c: flows to disorder.</b> Correlations reach only a few spins, so after one or two blockings the picture is random noise: the coarse lattice looks hotter. Zooming out drives it to T = ∞.");
    else verdict(vd, "win", "<b>At T_c: a fixed point.</b> Islands within islands at every size, so each blocked picture looks statistically like the one before. Nothing has a typical size: the correlation length is infinite. Fluids at their critical point and magnets share this same fixed point, which is why their critical exponents agree.");
  }
  run();
}
