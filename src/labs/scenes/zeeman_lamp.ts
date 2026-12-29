// A hydrogen lamp between the poles of an electromagnet, a grating, and the split line on a screen (colours mark the polarisation).
import { mat, type Bench } from "../bench";

export interface S { B: number; lines: [number, number, number][]; xl: number }   // tesla; [shift μeV, strength, m_l]; half-width of the scale
export function build(b: Bench, s0: S) {
  b.table(26, 12); b.view(-0.3, 0.34, 14.6, [0.6, 1.6, 0]); const H = 1.95, X = -4.6;
  for (const sg of [-1, 1]) { b.cyl(1.15, 1.1, mat.steel(), [X, H, sg * 1.75], undefined, "z", 1.15); b.cyl(0.7, 0.55, mat.steel(), [X, H, sg * 0.98], undefined, "z"); b.cyl(1.55, 0.8, mat.copper(), [X, H, sg * 1.75], undefined, "z"); for (let i = 0; i < 7; i++) b.ring(1.555, 0.02, mat.dark(), [X, H, sg * (1.42 + i * 0.11)], undefined, "z"); } b.box(1.5, 0.7, 5.4, mat.paint(0x2f5b80), [X, 0.35, 0]); for (const sg of [-1, 1]) b.box(1.5, 2.9, 0.5, mat.paint(0x2f5b80), [X, 1.6, sg * 2.45]);
  b.cyl(0.13, 2.4, mat.glass(0xffd8ee, 0.35), [X, H, 0]); b.cyl(0.07, 1.7, mat.glow(0xff7ac0, 2), [X, H, 0]); const lamp = b.halo([X, H, 0], 0xff6ab8, 3.2); for (const y of [-1.25, 1.25]) b.cyl(0.18, 0.3, mat.brass(), [X, H + y, 0]);
  b.box(0.1, 1.6, 1.6, mat.dark(), [X + 2, H, 0.0], undefined, 0.02).scale.z = 1; b.post(X + 2, 0, H - 0.8); b.cyl(0.09, 0.14, mat.glow(0xffb6dc, 1.6), [X + 2, H, 0], undefined, "x"); const ray = b.beam([X + 0.2, H, 0], [1.2, H, 0], 0xff8acb, 0.03); void ray;
  const gr = b.box(0.08, 1.5, 1.5, mat.glass(0xbfd8ff, 0.5), [1.2, H, 0], undefined, 0.01); void gr; for (let i = 0; i < 13; i++) b.box(0.09, 1.44, 0.012, mat.steel(), [1.21, H, -0.66 + i * 0.11], undefined, 0.002); b.post(1.2, 0, H - 0.78);
  const film = b.film(6, 2.2, 900, "#05080c"); film.obj.position.set(6.6, H, 0); film.obj.rotation.y = -Math.PI / 2; b.add(film.obj); b.box(0.14, 2.5, 6.3, mat.black(), [6.7, H, 0]); for (const z of [-2.4, 2.4]) b.post(6.9, z, H - 1.2);
  const fan = Array.from({ length: 14 }, () => b.beam([1.2, H, 0], [6.6, H, 0], 0xffffff, 0.012)), CO = { 0: 0xffb43a, 1: 0x58b9ff, "-1": 0xff6b7f } as Record<string, number>, m = b.meter([-1.4, 0, -4], 0.12, "Field at the lamp", 2.8, 1.6), field = [-0.45, 0.45].map((y) => { const a = b.arrow(0xffd27a, 0.8, 0.05); a.at([X + 0.3, H + y, 0]); return a; });
  b.tag([X, H + 1.4, 0], "Hydrogen lamp", 42); b.tag([X, H + 1.5, 1.75], "Magnet pole", 26); b.tag([1.2, H + 0.75, 0], "Grating"); b.tag([6.6, H + 1.15, 0], "Split line");
  let s = s0;
  return {
    update(q: S) {
      s = q; const g = film.g, w = film.w, h = film.h; film.wipe(); g.globalCompositeOperation = "lighter"; q.lines.forEach(([e, k, ml], i) => { const u = e / q.xl, x = ((u + 1) / 2) * w, c = ["255,180,58", "88,185,255", "255,107,127"][ml === 0 ? 0 : ml > 0 ? 1 : 2]; for (const [r, a] of [[16, 0.16], [6, 0.35], [2, 0.9]]) { g.fillStyle = `rgba(${c},${a * (0.25 + 0.75 * k)})`; g.fillRect(x - r, h * 0.12, 2 * r, h * 0.76); } if (i < fan.length) fan[i].set([1.2, H, 0], [6.55, H, u * 3]).tint(CO[String(ml)]).power(0.12 + 0.3 * k); }); for (let i = q.lines.length; i < fan.length; i++) fan[i].power(0); film.dirty();
      m.say(`${q.B.toFixed(2)} T`, "energy shifts to scale", "#ffd08a"); field.forEach((a) => a.aim(0, 0, 1, 0.05 + 0.45 * q.B));
    },
    tick(t: number) { lamp.material.opacity = 0.8 + 0.08 * Math.sin(t * 13) + 0.06 * Math.sin(t * 31); },
  };
}
