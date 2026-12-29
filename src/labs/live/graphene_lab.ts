// Graphene: Klein tunnelling through a barrier at every angle, and moiré patterns of two twisted sheets.
import { C, type Cx, Plot, bench, cabs2, cadd, cmul, cols, controls, csub, cx, el, linspace, note, plane, slider, stats, tabs } from "../kit";

const HV = 0.6582; // ħv_F in eV·nm for v_F = 10⁶ m/s
const cdiv = (a: Cx, b: Cx): Cx => { const n = cabs2(b); return { re: (a.re * b.re + a.im * b.im) / n, im: (a.im * b.re - a.re * b.im) / n }; }, cexp = (z: Cx): Cx => { const m = Math.exp(z.re); return { re: m * Math.cos(z.im), im: m * Math.sin(z.im) }; };
/** Transmission through a square barrier V (eV), width d (nm), at energy E (eV) and incidence angle phi: matching two-component Dirac waves. */
export function klein(E: number, V: number, d: number, phi: number): number {
  const k = Math.abs(E) / HV, ky = k * Math.sin(phi), kx = k * Math.cos(phi); if (kx < 1e-12) return 0;
  const e2 = E - V, q2 = (e2 / HV) ** 2 - ky * ky, qx: Cx = q2 >= 0 ? cx(Math.sqrt(q2)) : cx(0, Math.sqrt(-q2)); if (Math.abs(e2) < 1e-9) return 1 / Math.cosh(ky * d) ** 2;
  // spinor second component for a wave exp(±iqx): (ħv/(E − V))(±q + i k_y)
  const w = (q: Cx, sg: number, e: number): Cx => ({ re: (HV / e) * (sg * q.re), im: (HV / e) * (sg * q.im + ky) }), a = w(cx(kx), 1, E), b = w(cx(kx), -1, E), p = w(qx, 1, e2), m = w(qx, -1, e2), P = cexp({ re: -qx.im * d, im: qx.re * d }), Q = cexp({ re: qx.im * d, im: -qx.re * d });
  // barrier transfer: (u, v) at x = d from (u, v) at x = 0
  const det = csub(m, p), T11 = cdiv(csub(cmul(P, m), cmul(Q, p)), det), T12 = cdiv(csub(Q, P), det), T21 = cdiv(csub(cmul(cmul(p, m), P), cmul(cmul(p, m), Q)), det), T22 = cdiv(csub(cmul(m, Q), cmul(p, P)), det);
  // left: (1 + r, a + r b); right: t(1, a). Solve for r.
  const X = cadd(T11, cmul(T12, a)), Y = cadd(T21, cmul(T22, a)), Xr = cadd(T11, cmul(T12, b)), Yr = cadd(T21, cmul(T22, b)), r = cdiv(csub(cmul(a, X), Y), csub(Yr, cmul(a, Xr))); return Math.max(0, 1 - cabs2(r));
}
/** Moiré period (nm) for twist th (radians). */
export const moire = (th: number) => 0.246 / (2 * Math.sin(th / 2));
/** Velocity of the flat bands relative to one sheet (Bistritzer–MacDonald, first shell). */
export function flat(th: number, w = 0.11, hv = 0.5924) { const al = w / (hv * ((8 * Math.PI) / (3 * 0.246)) * Math.sin(th / 2)); return { al, v: (1 - 3 * al * al) / (1 + 6 * al * al) }; }

export function mount(root: HTMLElement) {
  const [p1, p2] = tabs(root, ["Klein tunnelling", "Twisted sheets"], (i) => { if (i === 1) drawM(); });
  {
    const s = { E: 80, V: 200, d: 100, a: 25 }, row = controls(p1);
    slider(row, "Electron energy (meV)", 10, 200, 1, s.E, (v) => { s.E = v; draw(); }); slider(row, "Barrier height (meV)", 0, 400, 1, s.V, (v) => { s.V = v; draw(); }); slider(row, "Barrier width (nm)", 5, 200, 1, s.d, (v) => { s.d = v; draw(); }); slider(row, "Angle to read off", -85, 85, 1, s.a, (v) => { s.a = v; draw(); }, (v) => `${v}°`);
    const [L, R] = cols(p1, [1, 1.2]), pp = plane(L, 1.15, "Chance of getting through, by angle", 400), vp = new Plot(R, { w: 450, h: 370, x: [0, 400], y: [0, 1.15], title: " ", xLabel: "barrier height (meV)", yLabel: "transmission" }), st = el("div", "", p1);
    note(p1, "An ordinary electron facing a barrier higher than its energy is almost always turned back. In graphene, an electron that comes straight at the barrier always gets through, however high or wide it is. Its two-part wave cannot be reversed without flipping, and a smooth barrier cannot flip it. Inside, it travels as a hole. At other angles the barrier acts like a pair of mirrors and passes only certain directions. This is good for physics and bad for transistors: graphene is hard to switch off.");
    const th = linspace(-Math.PI / 2 + 1e-4, Math.PI / 2 - 1e-4, 721), V = linspace(0, 400, 401);
    function draw() {
      const E = s.E / 1000, a = (s.a * Math.PI) / 180, T = th.map((t) => klein(E, s.V / 1000 + 1e-7, s.d, t)); pp.clear(); for (const r of [0.5, 1]) pp.circle(0, 0, r); pp.poly([0, ...T.map((t, i) => t * Math.cos(th[i])), 0], [0, ...T.map((t, i) => t * Math.sin(th[i])), 0], { fill: "rgba(31,111,168,.2)", color: C.cyan, width: 2.4 }); const t0 = klein(E, s.V / 1000 + 1e-7, s.d, a); pp.arrow(-Math.cos(a), -Math.sin(a), 0, 0, { color: C.muted, width: 2 }); pp.arrow(0, 0, t0 * Math.cos(a), t0 * Math.sin(a), { color: C.pink, width: 3 });
      vp.o.title = `At ${s.a}°, for other barrier heights`; vp.clear(); vp.line(V, V.map((v) => klein(E, v / 1000 + 1e-7, s.d, a)), { color: C.violet, width: 2.4 }); vp.vline(s.E, { color: C.amber, label: "electron energy" }); vp.point(s.V, t0, { color: C.pink, size: 6 });
      const q = Math.sqrt(Math.max(0, (s.V - s.E) / 1000) / 0.0380998), ord = s.V > s.E ? 1 / (1 + (s.V ** 2 * Math.sinh(Math.min(300, q * s.d)) ** 2) / (4 * s.E * (s.V - s.E))) : NaN;
      stats(st, [["Gets through at this angle", `${(100 * t0).toFixed(1)} %`, "graphene"], ["Head-on", `${(100 * klein(E, s.V / 1000 + 1e-7, s.d, 0)).toFixed(1)} %`, "always 100"], ["An ordinary electron, head-on", Number.isFinite(ord) ? (ord < 1e-6 ? "practically never" : `${(100 * ord).toPrecision(2)} %`) : "goes over the top", "free-electron mass"], ["Wavelength", `${((2 * Math.PI * HV) / E).toFixed(0)} nm`, "hv_F/E"]]);
    }
    draw();
  }
  let tw = 6; const rig = bench(p2, () => import("../scenes/bilayer"), { deg: tw, moire: 2 }, { title: "Two sheets of graphene", line: "Turn the pink sheet on the blue one and watch the large pattern form." });
  slider(controls(p2), "Twist angle (degrees)", 0.5, 30, 0.01, tw, (v) => { tw = v; drawM(); }, (v) => `${v.toFixed(2)}°`);
  const [L, R] = cols(p2, [1.1, 1]), mp = new Plot(L, { w: 440, h: 440, x: [-4, 4], y: [-4, 4], title: "Two honeycomb sheets, one turned", xLabel: "nanometres", margin: { l: 34, r: 26, t: 34, b: 46 }, grid: false, zero: false }), fp = new Plot(R, { w: 400, h: 280, x: [0.5, 3], y: [-1, 1], title: "Speed of electrons in the flat bands", xLabel: "twist angle (degrees)", yLabel: "v / v_F" }), st = el("div", "", R); mp.svg.classList.add("square");
  note(p2, "Turn one sheet on the other and a large pattern appears, far bigger than the atoms. It acts as a new crystal for the electrons. As the angle shrinks the pattern grows and electrons slow down; near 1.1° they almost stop. With so little motion left, their repulsion takes charge, and in 2018 such a sheet was found to become an insulator and then a superconductor. The speed curve is the simplest estimate of Bistritzer and MacDonald. Below about 3° the picture shows only part of one pattern.");
  function sheet(rot: number, W: number, col: string) {
    const c = Math.cos(rot), q = Math.sin(rot), a = 0.246, b = a / Math.sqrt(3), n = Math.ceil((W * 1.6) / a) + 2, xs: number[] = [], ys: number[] = [], put = (x: number, y: number) => { xs.push(x * c - y * q); ys.push(x * q + y * c); };
    for (let i = -n; i <= n; i++) for (let j = -n; j <= n; j++) { const x = a * (i + j / 2), y = (a * Math.sqrt(3) * j) / 2; if (Math.hypot(x, y) > W * 1.5) continue; for (const [u, v] of [[0, b], [-a / 2, -b / 2], [a / 2, -b / 2]]) { put(x, y); put(x + u, y + v); xs.push(NaN); ys.push(NaN); } }
    mp.line(xs, ys, { color: col, width: 0.9, opacity: 0.85 });
  }
  function drawM() {
    if (!p2.classList.contains("on")) return; const t = (tw * Math.PI) / 180, Lm = moire(t), W = 4; rig.set({ deg: tw, moire: Lm }); mp.clear(); sheet(-t / 2, W, C.cyan); sheet(t / 2, W, C.pink); if (Lm < 7) mp.arrow(-Lm / 2, 0, Lm / 2, 0, { color: C.text, width: 2.5 });
    const x = linspace(0.5, 3, 300); fp.clear(); fp.line(x, x.map((v) => flat((v * Math.PI) / 180).v), { color: C.violet, width: 3 }); fp.vline(1.08, { color: C.amber, label: "magic angle" }); const f = flat(t); if (tw <= 3) fp.point(tw, f.v, { color: C.pink, size: 7 });
    const n = (4 / ((Math.sqrt(3) / 2) * Lm * Lm)) * 100;
    stats(st, [["Period of the pattern", `${Lm.toFixed(1)} nm`, `${(Lm / 0.246).toFixed(0)} times the atomic spacing`], ["Electrons to fill a flat band", `${n.toFixed(1)}×10¹² cm⁻²`, "four per moiré cell"], ["Speed left", tw < 0.95 ? "beyond this estimate" : `${(100 * Math.abs(f.v)).toFixed(0)} %`, "of a single sheet"]]);
  }
}
