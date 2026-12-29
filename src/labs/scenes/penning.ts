// One electron in a Penning trap. It circles in the magnetic field while its spin turns a touch faster: the difference is g − 2.
import { THREE, mat, type Bench } from "../bench";

export interface S { a: number; txt: string; loops: number }
export function build(b: Bench, s0: S) {
  b.table(22, 12); b.view(0.42, 0.34, 10.4, [0, 1.95, 0]); const Y = 2.0, gold = mat.gold();
  // hyperbolic electrodes, the front third cut away
  const cut = Math.PI * 1.28, from = Math.PI * 0.42, ring = [] as THREE.Vector2[], cap = [] as THREE.Vector2[]; for (let i = 0; i <= 24; i++) { const z = -0.62 + (1.24 * i) / 24; ring.push(new THREE.Vector2(Math.sqrt(1.75 ** 2 + 2 * z * z), z)); } ring.push(new THREE.Vector2(2.45, 0.62), new THREE.Vector2(2.45, -0.62), new THREE.Vector2(ring[0].x, -0.62)); for (let i = 0; i <= 24; i++) { const r = (1.9 * i) / 24; cap.push(new THREE.Vector2(r, Math.sqrt(1.05 ** 2 + (r * r) / 2))); } cap.push(new THREE.Vector2(1.9, 2.0), new THREE.Vector2(0, 2.0)); gold.side = THREE.DoubleSide;
  const R = b.mesh(new THREE.LatheGeometry(ring, 72, from, cut), gold, [0, Y, 0]), T = b.mesh(new THREE.LatheGeometry(cap, 72, from, cut), gold, [0, Y, 0]), D = b.mesh(new THREE.LatheGeometry(cap, 72, from, cut), gold, [0, Y, 0]); D.scale.y = -1; void R; void T;
  for (const x of [-3.2, 3.2]) void x; const B = [-2.9, 2.9].map((x) => { const a = b.arrow(0xffb43a, 2.2, 0.06); a.at([x, Y, -0.6]); a.aim(0, 1, 0); return a; }); void B; b.tag([-2.9, Y + 1.1, -0.6], "Magnetic field", 14); b.tag([-1.9, Y + 0.3, -1.2], "Gold electrodes", 60);
  const e = b.ball(0.13, mat.glow(0x9fdcff, 1.8)), h = b.halo([0, 0, 0], 0x58b9ff, 1.2), spin = b.arrow(0xff6b7f, 0.95, 0.055), vel = b.arrow(0x58b9ff, 0.8, 0.045), orb = b.ring(1, 0.012, mat.glow(0x3b7fae, 1), [0, Y, 0]), m = b.meter([-5, 0, -0.4], 0.55, "Extra spin turn a = (g − 2)/2", 3.6, 1.6), m2 = b.meter([4.9, 0, -1.4], -0.45, "Spin has gained", 3, 1.6); void orb; void h; const tg = b.tag(new THREE.Vector3(), "Electron and its spin", 44); let s = s0;
  return {
    update(q: S) { s = q; m.say(q.txt, `${q.loops} loop${q.loops > 1 ? "s" : ""} of theory`, "#ffd08a"); },
    tick(t: number) { const w = t * 1.9, x = Math.cos(w), z = -Math.sin(w), gain = s.a * 60 * w; e.position.set(x, Y, z); h.position.copy(e.position); tg.at.copy(e.position); vel.at([x, Y, z]); vel.aim(-Math.sin(w), 0, -Math.cos(w)); spin.at([x, Y + 0.02, z]); const f = w + gain; spin.aim(-Math.sin(f), 0.35, -Math.cos(f)); m2.say(`${((gain * 180) / Math.PI % 360).toFixed(0)}°`, "on the motion, sped up 60 times", "#ffb3bf"); },
  };
}
