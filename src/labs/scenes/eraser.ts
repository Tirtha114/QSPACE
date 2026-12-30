// Laser, double slit with a coloured polariser behind each slit, an optional polariser, and a screen that keeps every photon.
import { THREE, mat, type Bench, type P3 } from "../bench";

export interface S { mark: number; er: number; hits: number[]; n: number }
export function build(b: Bench, s0: S) {
  b.table(24, 11); b.view(-0.62, 0.32, 15.4, [0.2, 1.7, 0]); const H = 1.75; b.laser(-6.4, H, 0, 0xff4a3a, 2.4); b.beam([-6.2, H, 0], [-2.2, H, 0], 0xff5a48, 0.05);
  const plate = b.group([-2.1, H, 0]); for (const [z, w] of [[-1.0, 1.4], [1.0, 1.4], [0, 0.34]] as [number, number][]) b.box(0.1, 2.2, w, mat.black(), [0, 0, z], plate, 0.02); b.post(-2.1, 0, H - 1.1);
  const disc = (z: number, c: number) => { const g = b.group([-1.8, H, z]); b.cyl(0.1, 0.03, mat.glass(c, 0.7), [0, 0, 0], g, "x"); const q = b.box(0.03, 1.5, 0.22, mat.glass(c, 0.5), [0, 0, 0], g, 0.01); void q; const n = b.box(0.05, 0.9, 0.035, mat.glow(c, 1.6), [0.05, 0, 0], g, 0.005); return n; }, pa = disc(0.24, 0x4fb0f2), pb = disc(-0.24, 0xff6379);
  const er = b.rotator(3, H, 0, 0, 0.95), film = b.film(5.4, 2.6, 640, "#04100d"); film.obj.position.set(6.6, H, 0); film.obj.rotation.y = -Math.PI / 2; b.add(film.obj); b.box(0.12, 2.9, 5.7, mat.black(), [6.72, H, 0]); b.post(6.9, -1.8, H - 1.4); b.post(6.9, 1.8, H - 1.4);
  const wa = b.beam([-1.7, H, 0.24], [6.5, H, 0], 0x4fb0f2, 0.05), wb = b.beam([-1.7, H, -0.24], [6.5, H, 0], 0xff6379, 0.05); const fly = b.sparks(30, 0.22, 0xffd0b0), f = Array.from({ length: 30 }, () => ({ u: 1, z: 0, s: 1 })); let s = s0, k = 0, queue: number[] = [];
  b.tag([-2.1, H + 1.1, 0], "Double slit", 30); b.tag([-1.7, H + 0.7, 0.5], "Marks: two polarisers", 74); b.tag([3, H + 1, 0], "Eraser", 34, () => s.er > 0); b.tag([6.6, H + 1.35, 0], "Screen", 20);
  void THREE;
  return {
    update(q: S) { if (q.n < 0 || q.n < s.n) film.wipe(); s = q; const h = (q.mark * Math.PI) / 360; pa.rotation.x = h; pb.rotation.x = -h; er.g.visible = q.er > 0; er.dial.rotation.x = q.er === 2 ? h : 0; wa.power(0.3); wb.power(0.3); queue.push(...q.hits); if (queue.length > 300) queue = queue.slice(-300); },
    tick(_t: number, dt: number) { let n = 0; while (queue.length && n++ < 8) { const x = queue.shift()!; film.hit(x, (Math.random() + Math.random() - 1) * 0.8, "255,150,120", 4, 0.6); if (Math.random() < 0.3) { const o = f[k++ % 30]; if (o.u >= 1) Object.assign(o, { u: 0, z: x * 2.7, s: Math.random() < 0.5 ? 1 : -1 }); } } f.forEach((o, i) => { if (o.u >= 1) { fly.off(i); return; } o.u += dt * 1.4; const p: P3 = [-1.7 + 8.2 * o.u, H, 0.24 * o.s * (1 - o.u) + o.z * o.u]; fly.put(i, ...p); fly.tint(i, o.s > 0 ? 0x9fd6ff : 0xffb0ba); }); fly.sync(); },
  };
}
