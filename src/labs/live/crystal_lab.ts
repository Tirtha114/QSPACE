// Crystal structures in 3D, lattice planes and Miller indices, and which rotations a lattice allows.
import { C, Plot, View3D, type V3, cols, controls, el, note, seg, select, slider, stats, tabs, toggle, verdict } from "../kit";

type Basis = [string, number, number, number];
const FCC: [number, number, number][] = [[0, 0, 0], [0, 0.5, 0.5], [0.5, 0, 0.5], [0.5, 0.5, 0]];
const on = (sp: string, d: number[]): Basis[] => FCC.map((v) => [sp, ...(v.map((x, i) => (x + d[i]) % 1) as V3)] as Basis);
export interface Structure { cell: V3[]; basis: Basis[]; ex: string }
const CUBE: V3[] = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
/** Conventional cells in units of the lattice constant a. */
export const STRUCT: Record<string, Structure> = {
  "Simple cubic": { cell: CUBE, basis: [["A", 0, 0, 0]], ex: "polonium" },
  "Body-centred cubic": { cell: CUBE, basis: [["A", 0, 0, 0], ["A", 0.5, 0.5, 0.5]], ex: "iron, sodium, tungsten" },
  "Face-centred cubic": { cell: CUBE, basis: on("A", [0, 0, 0]), ex: "copper, aluminium, gold" },
  "Hexagonal close-packed": { cell: [[1, 0, 0], [-0.5, Math.sqrt(3) / 2, 0], [0, 0, Math.sqrt(8 / 3)]], basis: [["A", 0, 0, 0], ["A", 1 / 3, 2 / 3, 0.5]], ex: "magnesium, zinc, cobalt" },
  "Diamond": { cell: CUBE, basis: [...on("A", [0, 0, 0]), ...on("A", [0.25, 0.25, 0.25])], ex: "carbon, silicon, germanium" },
  "Zincblende": { cell: CUBE, basis: [...on("A", [0, 0, 0]), ...on("B", [0.25, 0.25, 0.25])], ex: "GaAs, ZnS" },
  "Rock salt": { cell: CUBE, basis: [...on("A", [0, 0, 0]), ...on("B", [0.5, 0, 0])], ex: "NaCl, MgO" },
  "Caesium chloride": { cell: CUBE, basis: [["A", 0, 0, 0], ["B", 0.5, 0.5, 0.5]], ex: "CsCl, CuZn" },
  "Perovskite": { cell: CUBE, basis: [["A", 0, 0, 0], ["B", 0.5, 0.5, 0.5], ["O", 0.5, 0.5, 0], ["O", 0.5, 0, 0.5], ["O", 0, 0.5, 0.5]], ex: "BaTiO₃, SrTiO₃" },
};
const cart = (c: V3[], f: number[]): V3 => [0, 1, 2].map((k) => f[0] * c[0][k] + f[1] * c[1][k] + f[2] * c[2][k]) as V3;
/** Neighbour shells around basis atom i: [distance in a, count, species], nearest first. */
export function shells(S: Structure, i = 0, rmax = 1.8): [number, number, string][] {
  const o = cart(S.cell, S.basis[i].slice(1) as number[]), out: Record<string, [number, number, string]> = {};
  for (let a = -3; a <= 3; a++) for (let b = -3; b <= 3; b++) for (let c = -3; c <= 3; c++) for (const [sp, x, y, z] of S.basis) {
    const p = cart(S.cell, [x + a, y + b, z + c]), d = Math.hypot(p[0] - o[0], p[1] - o[1], p[2] - o[2]);
    if (d > 1e-6 && d < rmax) { const k = `${d.toFixed(4)}${sp}`; (out[k] ??= [d, 0, sp])[1]++; }
  }
  return Object.values(out).sort((u, v) => u[0] - v[0]);
}
export const volume = (S: Structure) => { const [a, b, c] = S.cell; return Math.abs(a[0] * (b[1] * c[2] - b[2] * c[1]) - a[1] * (b[0] * c[2] - b[2] * c[0]) + a[2] * (b[0] * c[1] - b[1] * c[0])); };
/** Packing fraction if every atom were an equal sphere touching its nearest neighbour. */
export const packing = (S: Structure) => { const d = Math.min(...S.basis.map((_, i) => shells(S, i)[0][0])); return ((Math.PI / 6) * S.basis.length * d ** 3) / volume(S); };
const COL: Record<string, string> = { A: C.cyan, B: C.pink, O: C.amber };
const EDGES: [number[], number[]][] = [];
for (const a of [0, 1]) for (const b of [0, 1]) EDGES.push([[0, a, b], [1, a, b]], [[a, 0, b], [a, 1, b]], [[a, b, 0], [a, b, 1]]);

export function mount(root: HTMLElement) {
  const [p1, p2, p3] = tabs(root, ["Structures", "Planes (hkl)", "Allowed rotations"]);
  {
    const s = { n: "Face-centred cubic", full: false, rep: 1 };
    const row = controls(p1);
    select(row, "Structure", Object.keys(STRUCT), s.n, (v) => { s.n = v; draw(); });
    seg(row, "Cells shown", [[1, "1"], [2, "2 × 2 × 2"]], s.rep, (v) => { s.rep = v; draw(); });
    toggle(row, "Fill space with touching spheres", s.full, (v) => { s.full = v; draw(); });
    const [L, R] = cols(p1, [1.1, 1]);
    const v3 = new View3D(L, 440, { sphere: false }), np = new Plot(R, { w: 400, h: 330, x: [0, 2], y: [0, 26], title: "Neighbours of one atom", xLabel: "distance / a", yLabel: "how many" }), st = el("div", "", R);
    note(p1, "Drag the crystal to turn it. Close-packed structures (face-centred cubic and hexagonal) both reach 12 neighbours and fill 74% of space, the densest packing possible. Diamond fills only 34%: its four strong bonds matter more than packing.");
    function draw() {
      const S = STRUCT[s.n], all = S.basis.map((_, i) => shells(S, i)), sh = all.reduce((u, w) => (w[0][0] < u[0][0] - 1e-6 ? w : u)), d0 = sh[0][0], ext = Math.max(...[0, 1, 2].map((k) => Math.max(...EDGES.flatMap(([a, b]) => [cart(S.cell, a)[k], cart(S.cell, b)[k]])) - Math.min(...EDGES.flatMap(([a, b]) => [cart(S.cell, a)[k], cart(S.cell, b)[k]]))));
      const sc = 1.35 / (ext * s.rep), mid = cart(S.cell, [s.rep / 2, s.rep / 2, s.rep / 2]), put = (f: number[]): V3 => cart(S.cell, f).map((x, k) => (x - mid[k]) * sc) as V3;
      const pos: V3[] = [], col: string[] = [], r: number[] = [], raw: V3[] = [];
      for (const [sp, x, y, z] of S.basis) for (let a = 0; a <= s.rep; a++) for (let b = 0; b <= s.rep; b++) for (let c = 0; c <= s.rep; c++) {
        const f = [x + a, y + b, z + c]; if (f.some((q) => q > s.rep + 1e-6)) continue;
        pos.push(put(f)); raw.push(cart(S.cell, f)); col.push(COL[sp]); r.push(s.full ? (d0 / 2) * sc : 0.085 * (s.rep === 1 ? 1 : 0.62) * (sp === "O" ? 0.8 : 1));
      }
      const bonds: [number, number][] = [];
      if (!s.full) for (let i = 0; i < raw.length; i++) for (let j = i + 1; j < raw.length; j++) if (Math.abs(Math.hypot(...raw[i].map((q, k) => q - raw[j][k])) - d0) < 1e-4) bonds.push([i, j]);
      v3.clear();
      for (let a = 0; a < s.rep; a++) for (let b = 0; b < s.rep; b++) for (let c = 0; c < s.rep; c++) for (const [u, w] of EDGES) v3.line([put([u[0] + a, u[1] + b, u[2] + c]), put([w[0] + a, w[1] + b, w[2] + c])], "rgba(27,31,36,.28)", 1);
      v3.balls(pos, col, r, bonds); v3.draw();
      const list = sh.filter((q) => q[0] < 1.75);
      np.setRange([0.3, 1.8], [0, Math.max(...list.map((q) => q[1])) * 1.2]); np.clear();
      np.bars(list.map((q) => q[0]), list.map((q) => q[1]), { barWidth: 0.05, colors: list.map((q) => COL[q[2]]), labels: list.map((q) => String(q[1])) });
      stats(st, [["Atoms per cell shown", String(S.basis.length), `found in ${S.ex}`], ["Nearest neighbours", String(sh[0][1]), `at ${d0.toFixed(3)} a`], ["Space filled", `${(100 * packing(S)).toFixed(1)} %`, "equal spheres that just touch"]]);
    }
    draw();
  }
  {
    const s = { h: 1, k: 1, l: 0, n: "Simple cubic" };
    const row = controls(p2);
    (["h", "k", "l"] as const).forEach((q) => slider(row, `Miller index ${q}`, 0, 3, 1, s[q], (v) => { s[q] = v; draw(); }));
    select(row, "Atoms", ["Simple cubic", "Body-centred cubic", "Face-centred cubic"], s.n, (v) => { s.n = v; draw(); });
    const [L, R] = cols(p2, [1.1, 1]), v3 = new View3D(L, 440, { sphere: false }), st = el("div", "", R), vd = el("div", "", R);
    note(R, "The plane (hkl) cuts the cell edges at a/h, a/k and a/l. An index of 0 means the plane runs parallel to that edge. The same numbers are the components of the direction perpendicular to the plane, drawn as an arrow.");
    function draw() {
      const { h, k, l } = s, S = STRUCT[s.n], q = 1.35, put = (f: number[]): V3 => f.map((x) => (x - 0.5) * q) as V3;
      v3.clear(); for (const [a, b] of EDGES) v3.line([put(a), put(b)], "rgba(27,31,36,.35)", 1.2);
      const pos: V3[] = [], col: string[] = [], hit: boolean[] = [], N = h * h + k * k + l * l;
      for (const [, x, y, z] of S.basis) for (let a = 0; a <= 1; a++) for (let b = 0; b <= 1; b++) for (let c = 0; c <= 1; c++) { const f = [x + a, y + b, z + c]; if (f.some((u) => u > 1 + 1e-6)) continue; const m = h * f[0] + k * f[1] + l * f[2]; pos.push(put(f)); hit.push(N > 0 && Math.abs(m - Math.round(m)) < 1e-6); col.push(hit[hit.length - 1] ? C.violet : C.grey); }
      if (N > 0) for (let m = 0; m <= h + k + l; m++) {
        const pts: number[][] = [];
        for (const [a, b] of EDGES) { const fa = h * a[0] + k * a[1] + l * a[2] - m, fb = h * b[0] + k * b[1] + l * b[2] - m; if (Math.abs(fa - fb) < 1e-9) { if (Math.abs(fa) < 1e-9) pts.push(a, b); } else { const t = fa / (fa - fb); if (t > -1e-9 && t < 1 + 1e-9) pts.push(a.map((v, i) => v + t * (b[i] - v))); } }
        const uniq = pts.filter((u, i) => pts.findIndex((w) => Math.hypot(...w.map((x, j) => x - u[j])) < 1e-6) === i); if (uniq.length < 3) continue;
        const c = [0, 1, 2].map((i) => uniq.reduce((t, u) => t + u[i], 0) / uniq.length), nn = [h, k, l], e1 = uniq[0].map((x, i) => x - c[i]), e2 = [nn[1] * e1[2] - nn[2] * e1[1], nn[2] * e1[0] - nn[0] * e1[2], nn[0] * e1[1] - nn[1] * e1[0]], ang = (u: number[]) => { const d = u.map((x, i) => x - c[i]); return Math.atan2(d[0] * e2[0] + d[1] * e2[1] + d[2] * e2[2], (d[0] * e1[0] + d[1] * e1[1] + d[2] * e1[2]) * Math.sqrt(N)); };
        v3.face(uniq.sort((u, w) => ang(u) - ang(w)).map(put), C.violet, m === 1 ? 0.3 : 0.14);
      }
      v3.balls(pos, col, pos.map(() => 0.06)); if (N > 0) v3.arrow([0, 0, 0], [h, k, l].map((x) => (x * 0.85) / Math.sqrt(N)) as V3, C.pink, 3, `[${h}${k}${l}]`); v3.draw();
      if (!N) { stats(st, [["Plane", "(000)", "not a plane: raise one index"]]); return verdict(vd, "", ""); }
      const missed = hit.some((x) => !x), d = 1 / Math.sqrt(N);
      stats(st, [["Spacing d = a/√(h²+k²+l²)", `${d.toFixed(3)} a`, `planes (${h}${k}${l})`], ["Bragg angle for copper", 1.5406 / (2 * 3.615 * d) < 1 ? `θ = ${((Math.asin(1.5406 / (2 * 3.615 * d)) * 180) / Math.PI).toFixed(1)}°` : "out of reach", "a = 3.615 Å, X-rays of 1.54 Å"]]);
      if (missed) verdict(vd, "info", "<b>Some atoms sit between these planes</b> (grey). Their reflected waves arrive out of step, so this reflection is weakened or missing for this lattice."); else verdict(vd, "win", "<b>Every atom lies on one of these planes</b>, so all of them reflect in step.");
    }
    draw();
  }
  let n = 5;
  slider(controls(p3), "Rotation by 360°/n, n =", 1, 12, 1, n, (v) => { n = v; draw(); });
  const [L, R] = cols(p3, [1, 1]);
  const a = new Plot(L, { w: 420, h: 330, x: [-1.6, 2.6], y: [-0.6, 2.7], title: "Turn each point about its neighbour", xTicks: false, yTicks: false, zero: false, margin: { l: 10, r: 10, t: 34, b: 10 } });
  const b = new Plot(R, { w: 420, h: 330, x: [-2.55, 2.55], y: [-2, 2], title: " ", xTicks: false, yTicks: false, zero: false, margin: { l: 10, r: 10, t: 34, b: 10 } });
  const vd = el("div", "", p3);
  note(p3, "Take two neighbouring lattice points A and B, one spacing apart. If the lattice looks the same after a turn, then turning A about B and B about A must land on lattice points too. The line A′B′ is parallel to AB, so its length has to be a whole number of spacings. It comes out as 1 − 2cos θ, which is whole only for 1-, 2-, 3-, 4- and 6-fold turns. Quasicrystals show 5- and 10-fold patterns because they never repeat.");
  function draw() {
    const th = (2 * Math.PI) / n, len = 1 - 2 * Math.cos(th), ok = Math.abs(len - Math.round(len)) < 1e-9;
    a.clear(); a.arrow(0, 0, Math.cos(th), Math.sin(th), { color: C.cyan, width: 2 }); a.arrow(1, 0, 1 - Math.cos(th), Math.sin(th), { color: C.pink, width: 2 });
    a.line([Math.cos(th), 1 - Math.cos(th)], [Math.sin(th), Math.sin(th)], { color: ok ? C.green : C.red, width: 3 }); a.line([0, 1], [0, 0], { color: C.muted });
    a.point(0, 0, { size: 7 }); a.point(1, 0, { size: 7 }); a.point(Math.cos(th), Math.sin(th), { color: C.cyan, size: 7 }); a.point(1 - Math.cos(th), Math.sin(th), { color: C.pink, size: 7 });
    a.text(0, -0.25, "A", { weight: 600 }); a.text(1, -0.25, "B", { weight: 600 }); a.text(0.5, Math.sin(th) + 0.25, `A′B′ = ${Math.abs(len) < 1e-9 ? "0" : len.toFixed(3)}`, { color: ok ? C.green : C.red, weight: 600 });
    b.o.title = n < 3 ? "No tile to try (n below 3)" : `Tiles with ${n} equal sides around one corner`; b.clear();
    if (n >= 3) {
      const inner = Math.PI - th, m = Math.floor((2 * Math.PI) / inner + 1e-9), rr = 0.5 / Math.sin(Math.PI / n), sc = Math.min(1, 1.9 / (2 * rr));
      for (let j = 0; j < m; j++) { const xs: number[] = [], ys: number[] = [], c0 = j * inner + inner / 2; for (let i = 0; i < n; i++) { const q = c0 + Math.PI + (i * 2 * Math.PI) / n; xs.push(sc * rr * (Math.cos(c0) + Math.cos(q))); ys.push(sc * rr * (Math.sin(c0) + Math.sin(q))); } b.poly(xs, ys, { fill: j % 2 ? "rgba(31,111,168,.18)" : "rgba(122,79,176,.18)", color: C.ink2 }); }
      const gap = 360 - (m * inner * 180) / Math.PI; b.text(0, -1.85, gap < 0.01 ? "no gap: they tile the plane" : `gap of ${gap.toFixed(0)}° left over`, { color: gap < 0.01 ? C.green : C.red, weight: 600 });
    }
    if (ok) verdict(vd, "win", `<b>${n}-fold symmetry is allowed.</b> A′B′ is ${Math.abs(Math.round(len))} spacings long, a whole number.`); else verdict(vd, "lose", `<b>${n}-fold symmetry is impossible in a crystal.</b> A′B′ would be ${len.toFixed(3)} spacings long, so a new point falls between lattice points.`);
  }
  draw();
}
