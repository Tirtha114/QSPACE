// X-ray diffraction: powder patterns with structure factors and missing lines, and the Ewald construction.
import { C, Plot, bench, controls, el, linspace, note, player, select, slider, stats, tabs, toggle, verdict } from "../kit";

type Atom = [number, number, number, number]; // electrons, x, y, z
const F: [number, number, number][] = [[0, 0, 0], [0, 0.5, 0.5], [0.5, 0, 0.5], [0.5, 0.5, 0]];
const fcc = (z: number, d = 0): Atom[] => F.map(([x, y, w]) => [z, x + d, y + d, w + d] as Atom);
const rock = (za: number, zb: number): Atom[] => [...fcc(za), ...F.map(([x, y, w]) => [zb, x + 0.5, y, w] as Atom)];
/** Cubic crystals: lattice constant (Å) and the electrons at each site of the conventional cell. */
export const CRYSTALS: Record<string, { a: number; at: Atom[]; kind: string }> = {
  "Polonium (simple cubic)": { a: 3.352, at: [[84, 0, 0, 0]], kind: "one atom per cell: every line appears" },
  "Iron (body-centred)": { a: 2.866, at: [[26, 0, 0, 0], [26, 0.5, 0.5, 0.5]], kind: "h + k + l must be even" },
  "Copper (face-centred)": { a: 3.615, at: fcc(29), kind: "h, k, l all even or all odd" },
  "Silicon (diamond)": { a: 5.431, at: [...fcc(14), ...fcc(14, 0.25)], kind: "face-centred rule, and also no 200, 222, 420" },
  "NaCl (rock salt)": { a: 5.64, at: rock(10, 18), kind: "all odd: weak (ions subtract); all even: strong (ions add)" },
  "KCl (rock salt)": { a: 6.293, at: rock(18, 18), kind: "both ions have 18 electrons, so the odd lines cancel" },
  "CsCl": { a: 4.123, at: [[54, 0, 0, 0], [18, 0.5, 0.5, 0.5]], kind: "h + k + l odd: weak, but not missing" },
};
/** Atomic form factor for Z electrons at s = sin θ/λ (Å⁻¹): a simple fit, good to roughly 15%. */
export const formFactor = (Z: number, s: number) => Z / (1 + (s / (0.14 * Math.cbrt(Z))) ** 1.4);
export interface Line { hkl: string; two: number; I: number; m: number; F2: number }
/** All powder lines up to 2θ = 150°: position, multiplicity, |F|² and relative intensity (strongest = 100). */
export function powder(name: string, lam: number): Line[] {
  const { a, at } = CRYSTALS[name], out: Line[] = [], hmax = Math.min(9, Math.floor((2 * a) / lam));
  for (let h = 1; h <= hmax; h++) for (let k = 0; k <= h; k++) for (let l = 0; l <= k; l++) {
    const sn = (lam * Math.sqrt(h * h + k * k + l * l)) / (2 * a); if (sn > Math.sin((75 * Math.PI) / 180)) continue;
    let re = 0, im = 0;
    for (const [Z, x, y, z] of at) { const f = formFactor(Z, sn / lam), p = 2 * Math.PI * (h * x + k * y + l * z); re += f * Math.cos(p); im += f * Math.sin(p); }
    const perms = new Set([[h, k, l], [h, l, k], [k, h, l], [k, l, h], [l, h, k], [l, k, h]].map(String)).size, m = perms * 2 ** [h, k, l].filter((v) => v > 0).length;
    const th = Math.asin(sn), F2 = re * re + im * im, LP = (1 + Math.cos(2 * th) ** 2) / (Math.sin(th) ** 2 * Math.cos(th));
    out.push({ hkl: `${h}${k}${l}`, two: (2 * th * 180) / Math.PI, I: m * F2 * LP, m, F2 });
  }
  const top = Math.max(...out.map((o) => o.I)); out.forEach((o) => (o.I = (100 * o.I) / top));
  return out.sort((p, q) => p.two - q.two);
}
const XR: Record<string, number> = { "Copper tube, 1.541 Å": 1.5406, "Cobalt tube, 1.789 Å": 1.789, "Molybdenum tube, 0.711 Å": 0.7107 };

export function mount(root: HTMLElement) {
  const [p1, p2] = tabs(root, ["Powder pattern", "Ewald's circle"]);
  {
    const s = { n: "Copper (face-centred)", x: "Copper tube, 1.541 Å" };
    const rig = bench(p1, () => import("../scenes/xrd"), { lines: [] as Line[], name: "" }, { title: "X-ray diffractometer", line: "The counter swings round the sample and draws the pattern. It lights up at every reflection." });
    const row = controls(p1);
    select(row, "Crystal", Object.keys(CRYSTALS), s.n, (v) => { s.n = v; draw(); });
    select(row, "X-rays", Object.keys(XR), s.x, (v) => { s.x = v; draw(); });
    const pl = new Plot(p1, { w: 760, h: 380, x: [10, 150], y: [0, 118], title: " ", xLabel: "scattering angle 2θ (degrees)", yLabel: "intensity (strongest = 100)" });
    const st = el("div", "", p1), vd = el("div", "", p1);
    note(p1, "A powder holds crystals in every orientation, so each family of planes gives a line wherever Bragg's law 2d sin θ = λ is met. The positions give the cell size. The heights give what is inside the cell, because waves from different atoms add or cancel. Pink ticks mark reflections that Bragg's law allows but the atoms cancel exactly. Compare NaCl with KCl.");
    const x = linspace(10, 150, 1800);
    function draw() {
      const L = powder(s.n, XR[s.x]), y = new Array(x.length).fill(0), lit = L.filter((o) => o.I > 1e-6), gone = L.filter((o) => o.I <= 1e-6), w = 0.35; rig.set({ lines: lit, name: s.n + s.x });
      for (const o of lit) x.forEach((v, i) => { const u = (v - o.two) / w; if (Math.abs(u) < 6) y[i] += o.I * Math.exp(-0.5 * u * u); });
      pl.o.title = `${s.n}, a = ${CRYSTALS[s.n].a} Å`; pl.setRange([10, 150], [0, Math.max(...y) * 1.18]); pl.clear();
      pl.line(x, y, { color: C.cyan, width: 2, fill: "rgba(31,111,168,.14)" });
      for (const o of gone) pl.line([o.two, o.two], [0, Math.max(...y) * 0.035], { color: C.pink, width: 2.5 });
      let last = -99; for (const o of [...lit].sort((p, q) => p.two - q.two)) if (o.I > 1.5 && o.two - last > 4.5) { pl.text(o.two, Math.min(o.I, Math.max(...y)) + Math.max(...y) * 0.05, o.hkl, { size: 11, weight: 600 }); last = o.two; }
      const b = lit.reduce((p, q) => (q.I > p.I ? q : p)), f0 = lit[0];
      stats(st, [["First line", `${f0.hkl} at ${f0.two.toFixed(2)}°`, `d = ${(XR[s.x] / (2 * Math.sin((f0.two * Math.PI) / 360))).toFixed(3)} Å`], ["Strongest line", b.hkl, `${b.m} equivalent planes share it`], ["Missing lines", gone.length ? gone.slice(0, 5).map((o) => o.hkl).join(", ") : "none", "allowed by Bragg, cancelled by the atoms"]]);
      verdict(vd, "info", `<b>Rule for this crystal:</b> ${CRYSTALS[s.n].kind}.`);
    }
    draw();
  }
  const s = { r: 2.6, ang: 0, pow: false };
  const row = controls(p2);
  slider(row, "Lattice spacing / wavelength, a/λ", 0.3, 5, 0.05, s.r, (v) => { s.r = v; draw(); }, (v) => v.toFixed(2));
  toggle(row, "Show every orientation at once (powder)", s.pow, (v) => { s.pow = v; draw(); });
  const pl = new Plot(p2, { w: 640, h: 520, x: [-7, 2.4], y: [-3.6, 3.6], title: "Reciprocal lattice (dots) and the sphere of elastic scattering", xTicks: false, yTicks: false, zero: false, margin: { l: 10, r: 10, t: 34, b: 10 } });
  pl.svg.style.maxWidth = "640px"; pl.svg.style.margin = "0 auto";
  const play = player(p2, 181, (i) => { s.ang = i / 2; draw(); }, (i) => `${(i / 2).toFixed(1)}°`, 20);
  const st = el("div", "", p2);
  note(p2, "Scattering without energy loss keeps the length of the wavevector, so k′ ends somewhere on the circle. The crystal only lets it change by a reciprocal-lattice vector, so a beam appears only when a dot lies on the circle. Turn the crystal with the slider or press play: dots sweep across the circle and beams flash on and off. If the wavelength is longer than 2a nothing can ever be reached.");
  /** Reciprocal points (units 2π/a) lying within `tol` of the Ewald circle through the origin. */
  function hits(r: number, ang: number, tol: number) {
    const c = Math.cos(ang), q = Math.sin(ang), out: [number, number, number, number][] = [];
    for (let h = -12; h <= 12; h++) for (let k = -12; k <= 12; k++) { if (!h && !k) continue; const x = h * c - k * q, y = h * q + k * c; if (Math.abs(Math.hypot(x + r, y) - r) < tol) out.push([x, y, h, k]); }
    return out;
  }
  function draw() {
    const { r } = s, a = (s.ang * Math.PI) / 180, W = 2 * r + 4.2, zoom = W / 11, c = Math.cos(a), q = Math.sin(a);
    pl.setRange([-2 * r - 1.8, 2.4], [(-W * 476) / 1240, (W * 476) / 1240]); pl.clear(); // equal scales on both axes
    if (s.pow) for (let m = 1; m <= 9; m++) for (let k = 0; k <= m; k++) pl.circle(0, 0, Math.hypot(m, k), { color: C.grey, dash: "", width: 1 });
    pl.circle(-r, 0, r, { color: C.cyan, dash: "", width: 2 });
    for (let h = -14; h <= 14; h++) for (let k = -14; k <= 14; k++) pl.point(h * c - k * q, h * q + k * c, { size: h || k ? 3 : 5, color: h || k ? "#8b8f96" : C.text, stroke: "none" });
    const on = hits(r, a, 0.03);
    for (const [x, y, h, k] of on) { pl.arrow(-r, 0, x, y, { color: C.pink, width: 2 }); pl.point(x, y, { size: 7, color: C.pink }); pl.text(x + 0.35 * zoom, y + 0.35 * zoom, `(${h},${k})`, { color: C.pink, size: 11, weight: 600 }); }
    pl.arrow(-r, 0, 0, 0, { color: C.cyan, width: 2.6 }); pl.text(-r / 2, 0.35 * zoom, "k", { color: C.cyan, italic: true, size: 14, weight: 600 });
    const rings = new Set<string>(); for (let m = 0; m <= 12; m++) for (let k = 0; k <= m; k++) if ((m || k) && Math.hypot(m, k) <= 2 * r) rings.add((m * m + k * k).toFixed(0));
    stats(st, [["Beams at this angle", String(on.length), on.length ? "pink arrows: k′ = k + K" : "turn the crystal"], ["Lines a powder would give", String(rings.size), "rings of radius |K| ≤ 2k that cross the circle"], ["Longest useful wavelength", "λ = 2a", r < 0.5 ? "you are beyond it: no diffraction at all" : `here λ = ${(1 / r).toFixed(2)} a`]]);
  }
  play.set(0);
}
