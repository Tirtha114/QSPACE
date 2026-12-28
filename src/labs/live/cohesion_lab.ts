// Why solids hold together: Lennard-Jones crystals, Madelung sums and the ionic-crystal energy curve.
import { C, Plot, controls, el, linspace, note, select, slider, stats, tabs, toggle } from "../kit";

type V = [number, number, number];
const F: V[] = [[0, 0, 0], [0, 0.5, 0.5], [0.5, 0, 0.5], [0.5, 0.5, 0]];
export const LATT: Record<string, V[]> = { "simple cubic": [[0, 0, 0]], "body-centred cubic": [[0, 0, 0], [0.5, 0.5, 0.5]], "face-centred cubic": F };
const memo: Record<string, number> = {};
/** Lattice sum A_n = Σ (d/r)ⁿ over all neighbours, d = nearest distance; far shells are integrated. */
export function latticeSum(name: string, n: number): number {
  const key = name + n; if (memo[key]) return memo[key];
  const B = LATT[name], R = 12; let d = 9, s = 0;
  for (const [x, y, z] of B.slice(1).concat([[1, 0, 0]])) d = Math.min(d, Math.hypot(x, y, z));
  for (let a = -R; a <= R; a++) for (let b = -R; b <= R; b++) for (let c = -R; c <= R; c++) for (const [x, y, z] of B) { const r = Math.hypot(a + x, b + y, c + z); if (r > 1e-9 && r <= R) s += (d / r) ** n; }
  return (memo[key] = s + (4 * Math.PI * B.length * d ** n * R ** (3 - n)) / (n - 3));
}
// ε (eV), σ (Å), measured nearest-neighbour distance (Å) and cohesive energy (eV/atom)
const GAS: Record<string, [number, number, number, number]> = { Neon: [0.0031, 2.74, 3.13, 0.02], Argon: [0.0104, 3.4, 3.75, 0.08], Krypton: [0.014, 3.65, 3.99, 0.11], Xenon: [0.02, 3.98, 4.33, 0.17] };
type Ion = [number, number, number, number];
/** Ionic structures: [charge, x, y, z] in a cubic cell, the ion at the origin has charge +1; d = nearest distance / a. */
export const IONIC: Record<string, { ions: Ion[]; d: number; exact: number }> = {
  "Rock salt (NaCl)": { ions: [...F.map((v) => [1, ...v] as Ion), ...F.map(([x, y, z]) => [-1, x + 0.5, y, z] as Ion)], d: 0.5, exact: 1.747565 },
  "Caesium chloride": { ions: [[1, 0, 0, 0], [-1, 0.5, 0.5, 0.5]], d: Math.sqrt(3) / 2, exact: 1.762675 },
  "Zincblende (ZnS)": { ions: [...F.map((v) => [1, ...v] as Ion), ...F.map(([x, y, z]) => [-1, x + 0.25, y + 0.25, z + 0.25] as Ion)], d: Math.sqrt(3) / 4, exact: 1.638055 },
};
/** Madelung partial sums over spheres of growing radius: plain, and with the leftover charge moved to the surface. */
export function madelung(name: string, Rmax: number) {
  const { ions, d } = IONIC[name], M = Math.ceil(Rmax * d) + 1, list: [number, number][] = [];
  for (let a = -M; a <= M; a++) for (let b = -M; b <= M; b++) for (let c = -M; c <= M; c++) for (const [q, x, y, z] of ions) { const r = Math.hypot(a + x, b + y, c + z) / d; if (r > 1e-9 && r <= Rmax) list.push([r, q]); }
  list.sort((p, q) => p[0] - q[0]);
  const R: number[] = [], plain: number[] = [], fixed: number[] = []; let s = 0, Q = 1;
  for (let i = 0; i < list.length; i++) { s -= list[i][1] / list[i][0]; Q += list[i][1]; if (i === list.length - 1 || list[i + 1][0] - list[i][0] > 1e-9) { R.push(list[i][0]); plain.push(s); fixed.push(s + Q / list[i][0]); } }
  return { R, plain, fixed, count: list.length };
}
/** Mean of a partial sum over the outer half of the radius range (each value holds until the next shell). */
export function settled(R: number[], y: number[]) { const lo = R[R.length - 1] / 2; let s = 0, w = 0; for (let i = 0; i + 1 < R.length; i++) if (R[i] >= lo) { s += y[i] * (R[i + 1] - R[i]) * R[i] ** 2; w += (R[i + 1] - R[i]) * R[i] ** 2; } return s / w; }
// Madelung constant, nearest distance R₀ (Å), Born–Mayer ρ (Å), measured bulk modulus (GPa)
const SALT: Record<string, [number, number, number, number]> = { LiF: [1.747565, 2.014, 0.291, 67], NaCl: [1.747565, 2.82, 0.321, 24], KCl: [1.747565, 3.147, 0.326, 17] };
/** Energy per ion pair (eV) and bulk modulus (GPa) for a rock-salt crystal. */
export function born(al: number, R0: number, rho: number) { const k = 14.39964; return { U: (R: number) => (-al * k) / R + ((al * k * rho) / (R0 * R0)) * Math.exp(-(R - R0) / rho), U0: ((-al * k) / R0) * (1 - rho / R0), B: ((al * k) / (18 * R0 ** 4)) * (R0 / rho - 2) * 160.2177 }; }

export function mount(root: HTMLElement) {
  const [p1, p2, p3] = tabs(root, ["Noble-gas crystals", "Madelung's slippery sum", "Ionic crystals"], (i) => { if (i === 1) drawM(); });
  {
    const s = { g: "Argon", nn: false };
    const row = controls(p1);
    select(row, "Element", Object.keys(GAS), s.g, (v) => { s.g = v; draw(); });
    toggle(row, "Count nearest neighbours only", s.nn, (v) => { s.nn = v; draw(); });
    const pl = new Plot(p1, { w: 760, h: 380, x: [0.95, 1.8], y: [-9.5, 3], title: "Energy per atom for three ways of stacking the same atoms", xLabel: "nearest-neighbour distance / σ", yLabel: "U/N (units of ε)" }), st = el("div", "", p1);
    note(p1, "Two noble-gas atoms attract weakly (the −1/r⁶ term) until their electron clouds touch. Adding up every pair in the crystal shows why they choose close packing: the face-centred structure collects the most neighbours. The theory puts neon too close and too tightly bound because it ignores the jitter of zero-point motion, which matters most for light atoms.");
    const x = linspace(0.95, 1.8, 300), Z: Record<string, number> = { "simple cubic": 6, "body-centred cubic": 8, "face-centred cubic": 12 }, col = [C.amber, C.green, C.cyan];
    function draw() {
      const [e, sg, r0m, um] = GAS[s.g]; pl.clear(); let best = [0, 0];
      Object.keys(LATT).forEach((n, i) => { const A12 = s.nn ? Z[n] : latticeSum(n, 12), A6 = s.nn ? Z[n] : latticeSum(n, 6), U = (r: number) => 2 * (A12 / r ** 12 - A6 / r ** 6), rm = (2 * A12 / A6) ** (1 / 6); pl.line(x, x.map(U), { color: col[i], width: i === 2 ? 3.2 : 2.2 }); pl.point(rm, U(rm), { color: col[i] }); if (i === 2) best = [rm, U(rm)]; });
      pl.legend(Object.keys(LATT).map((n, i) => ({ label: n, color: col[i] })));
      stats(st, [["Neighbour distance", `${(best[0] * sg).toFixed(2)} Å`, `measured: ${r0m} Å`], ["Binding energy", `${(-best[1] * e).toFixed(3)} eV`, `measured: about ${um} eV per atom`], ["Best energy", `${best[1].toFixed(2)} ε`, "face-centred cubic"], ["Gain from distant atoms", `${(100 * (1 - -6 / (best[1] || -1))).toFixed(0)} %`, "beyond nearest neighbours (−6 ε)"]]);
    }
    draw();
  }
  let m = "Rock salt (NaCl)", fix = true;
  const row2 = controls(p2);
  select(row2, "Structure", Object.keys(IONIC), m, (v) => { m = v; drawM(); });
  toggle(row2, "Show the neutralised sum", fix, (v) => { fix = v; drawM(); });
  const mp = new Plot(p2, { w: 760, h: 380, x: [0, 12], y: [-8, 10], title: "Adding up the electrostatic energy shell by shell", xLabel: "radius included (nearest distances)", yLabel: "partial sum α" }), st2 = el("div", "", p2);
  note(p2, "Each ion feels all the others through a 1/r force that never quite dies out. Add them sphere by sphere and the sum swings wildly, because every sphere happens to hold some leftover charge. Put a balancing charge on the surface of each sphere and the same numbers close in on the true Madelung constant.");
  function drawM() {
    if (!p2.classList.contains("on")) return;
    const r = madelung(m, 12), ex = IONIC[m].exact, hi = Math.max(...r.plain), lo = Math.min(...r.plain);
    mp.setRange([0, 12], [Math.min(lo, 0) - 0.5, hi + 1]); mp.clear(); mp.hline(ex, { color: C.amber });
    mp.line(r.R, r.plain, { color: C.pink, width: 1.6 }); if (fix) { mp.line(r.R, r.fixed, { color: C.cyan, width: 2.6 }); }
    mp.legend([{ label: "plain spheres", color: C.pink }, ...(fix ? [{ label: "neutralised spheres", color: C.cyan }] : []), { label: `exact: ${ex.toFixed(4)}`, color: C.amber, dash: "5 4" }], "tl");
    const n = r.R.length, avg = settled(r.R, r.fixed);
    stats(st2, [["Ions added", String(r.count), "within 12 nearest distances"], ["Plain sum ends at", r.plain[n - 1].toFixed(2), "and would keep swinging"], ["Neutralised sum", avg.toFixed(3), `averaged over the outer half; exact ${ex.toFixed(4)}`]]);
  }
  const s = { n: "NaCl", rho: 0.321 };
  const row = controls(p3);
  select(row, "Salt", Object.keys(SALT), s.n, (v) => { s.n = v; s.rho = SALT[v][2]; rh.set(s.rho); draw(); });
  const rh = slider(row, "Softness of the repulsion ρ (Å)", 0.2, 0.5, 0.001, s.rho, (v) => { s.rho = v; draw(); }, (v) => v.toFixed(3));
  const up = new Plot(p3, { w: 760, h: 380, x: [1.5, 7], y: [-14, 6], title: "Energy of one ion pair in the crystal", xLabel: "nearest-neighbour distance (Å)", yLabel: "energy (eV)" }), st = el("div", "", p3);
  note(p3, "The long-range attraction between ions supplies nearly all the binding. The short-range repulsion only stops the crystal collapsing, and costs a fraction ρ/R₀ of the energy. That one number ρ can be fixed from how hard the crystal is to squeeze, and then the binding energy comes out within a few percent.");
  const x = linspace(1.2, 7, 400);
  function draw() {
    const [al, R0, , B] = SALT[s.n], b = born(al, R0, s.rho); up.clear();
    up.line(x, x.map((r) => (-al * 14.39964) / r), { color: C.pink, width: 2, dash: "7 4" }); up.line(x, x.map((r) => b.U(r) + (al * 14.39964) / r), { color: C.amber, width: 2, dash: "7 4" }); up.line(x, x.map(b.U), { color: C.cyan, width: 3.2 }); up.point(R0, b.U0, { color: C.violet, size: 6 });
    up.legend([{ label: "total", color: C.cyan }, { label: "attraction of the ions", color: C.pink, dash: "7 4" }, { label: "repulsion of the cores", color: C.amber, dash: "7 4" }]);
    stats(st, [["Binding energy", `${b.U0.toFixed(2)} eV`, "per ion pair, from separate ions"], ["Cost of repulsion", `${((100 * s.rho) / R0).toFixed(0)} %`, "ρ/R₀ of the attraction"], ["Bulk modulus", `${b.B.toFixed(0)} GPa`, `measured: about ${B} GPa`]]);
  }
  draw();
}
