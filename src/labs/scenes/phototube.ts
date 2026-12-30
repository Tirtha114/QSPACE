// A vacuum tube with a metal plate and a collector, lit from the side. Electrons are drawn with their computed speeds.
import { THREE, mat, type Bench } from "../bench";

export interface S { nm: number; rgb: number; I: number; E: number; V: number; cur: number }
export function build(b: Bench, s0: S) {
  b.table(24, 12); b.view(0.1, 0.24, 13.6, [0, 1.75, 0]); const H = 1.9, L = -2.7, R = 2.7;
  const tube = b.pipe(-3.9, 3.9, H, 0, 1.15, true); void tube; for (const x of [-3.3, 3.3]) b.post(x, 0, H - 1.15);
  const plate = b.cyl(0.85, 0.1, mat.steel(), [L, H, 0], undefined, "x"); plate.rotation.y = 0.25; const ring = b.ring(0.75, 0.06, mat.copper(), [R, H, 0], undefined, "x"); void ring; for (let i = -3; i <= 3; i++) b.rod([R, H - Math.sqrt(0.56 - (i * 0.2) ** 2 > 0 ? 0.56 - (i * 0.2) ** 2 : 0), i * 0.2], [R, H + Math.sqrt(Math.max(0, 0.56 - (i * 0.2) ** 2)), i * 0.2], 0.015, mat.copper());
  b.rod([-3.9, H, 0], [L, H, 0], 0.05, mat.steel()); b.rod([R, H, 0], [3.9, H, 0], 0.05, mat.steel()); b.cable([-4, H, 0], [-3.4, 0.2, -3], 0.6, 0xb8323f); b.cable([4, H, 0], [3.6, 0.2, -3], 0.6, 0x2f78b7);
  const lamp = b.group([-0.4, 4.3, 3.2]); b.cyl(0.42, 1.1, mat.black(), [0, 0, 0], lamp).lookAt(new THREE.Vector3(L, H, 0)); const beam = b.beam([-0.5, 4.1, 3.0], [L, H, 0], 0x66aaff, 0.1), spot = b.halo([L + 0.12, H, 0.1], 0x66aaff, 1.7); b.rod([0.4, 0, 3.6], [-0.3, 4.2, 3.4], 0.06, mat.steel()); b.cyl(0.5, 0.1, mat.black(), [0.4, 0.05, 3.6]);
  const mc = b.meter([3.4, 0, -3.2], -0.25, "Current", 2.8, 1.6), mv = b.meter([-3.4, 0, -3.2], 0.25, "Voltage", 2.8, 1.6); b.tag([L, H + 0.8, 0], "Metal plate", 40); b.tag([R, H + 0.8, 0], "Collector", 40); b.tag([-0.4, 4.6, 3.2], "Lamp", 20);
  const n = 90, sp = b.sparks(n, 0.13, 0x9fe0ff), e = Array.from({ length: n }, () => ({ x: 0, y: 0, z: 0, v: 0, u: 0, w: 0, on: false })); let s = s0, due = 0;
  return {
    update(q: S) { s = q; const k = q.I / 100; beam.tint(q.rgb).power(0.05 + 0.85 * k * (k > 0 ? 1 : 0)); spot.material.color.set(q.rgb); spot.material.opacity = 0.8 * k; mc.say((100 * q.cur).toFixed(1), "percent of the largest", q.cur > 0 ? "#8fe6b5" : "#ff9aa6"); mv.say(`${q.V.toFixed(2)} V`, "collector against plate"); },
    tick(_t: number, dt: number) {
      if (s.E > 0) due += dt * 0.42 * s.I; const W = R - L, acc = s.V * 1.35;          // the field between plate and collector, in the units of the drawing
      for (const o of e) if (!o.on && due > 1) { due--; const En = s.E * (0.15 + 0.85 * Math.sqrt(Math.random())), a = Math.random() * 6.28, r = 0.55 * Math.sqrt(Math.random()), tilt = 0.18 * (Math.random() - 0.5); Object.assign(o, { on: true, x: L + 0.12, y: H + r * Math.cos(a), z: r * Math.sin(a), v: Math.sqrt(2 * 1.35 * En * W) / Math.sqrt(W), u: tilt, w: 0.18 * (Math.random() - 0.5) }); o.v = Math.sqrt(2 * 1.35 * En); }
      if (due > 3) due = 3;
      e.forEach((o, i) => { if (!o.on) { sp.off(i); return; } o.v += (acc / W) * dt * 1.6; o.x += o.v * dt * 1.6; o.y += o.u * o.v * dt; o.z += o.w * o.v * dt; if (o.x > R || o.x < L) { o.on = false; sp.off(i); return; } sp.put(i, o.x, o.y, o.z); }); sp.sync();
    },
  };
}
