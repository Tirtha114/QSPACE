// Measuring a resistance down to a few kelvin: a wire on a cold finger, four contacts, and the electrons and vibrations inside it, magnified.
import { THREE, mat, type Bench } from "../bench";

export interface S { rho: number; T: number; ph: number; imp: number; name: string; txt: string }   // μΩ·cm: total, phonon part, impurity part
export function build(b: Bench, s0: S) {
  b.table(24, 12); b.view(0.26, 0.36, 13, [0, 1.5, 0.3]); const Y = 1.75, L = 4.2, R = 0.95; b.cyl(0.9, 0.5, mat.copper(), [0, 0.3, 0]); b.cyl(1.4, 0.12, mat.gold(), [0, 0.06, 0]); b.box(9, 0.16, 1.7, mat.copper(), [0, 0.6, 0], undefined, 0.04);
  // the wire, opened up to show the lattice inside
  const skin = new THREE.Mesh(new THREE.CylinderGeometry(R, R, L * 2, 56, 1, true), mat.glass(0xe8a15a, 0.22)); skin.rotation.z = Math.PI / 2; b.add(skin, [0, Y, 0]); for (const x of [-1, 1]) { b.cyl(R * 1.02, 0.5, mat.copper(), [x * (L + 0.25), Y, 0], undefined, "x"); b.cyl(0.12, 0.9, mat.gold(), [x * 2.4, Y + R + 0.4, 0]); } b.cable([-2.4, Y + R + 0.8, 0], [-4.6, 0.8, -3], 0.1, 0x2b4f7a); b.cable([2.4, Y + R + 0.8, 0], [4.6, 0.8, -3], 0.1, 0x7a2b22); b.cable([-L - 0.5, Y, 0], [-6.2, 0.4, -2.6], 0.4, 0x14171a); b.cable([L + 0.5, Y, 0], [6.2, 0.4, -2.6], 0.4, 0x14171a);
  const P: [number, number, number][] = []; for (let i = 0; i < 15; i++) for (let y = -1; y <= 1; y++) for (let z = -1; z <= 1; z++) if (Math.abs(y) + Math.abs(z) < 2) P.push([-L + 0.35 + i * 0.555, y * 0.52, z * 0.52]); const ion = b.balls(P.length, 0.13, mat.gloss(0xffffff), undefined, 16), ph = P.map(() => [Math.random() * 6.28, Math.random() * 6.28, Math.random()]), n = 80, el = b.sparks(n, 0.26, 0x7fd0ff), E = Array.from({ length: n }, () => ({ x: (Math.random() * 2 - 1) * L, y: 0, z: 0, vx: 1, vy: 0, vz: 0 })); E.forEach((e) => { e.y = (Math.random() - 0.5) * 1.2; e.z = (Math.random() - 0.5) * 1.2; });
  const m = b.meter([-5, 0, 3], 0.3, "Resistivity", 3.2, 1.6), mt = b.meter([4.6, 0, 3], -0.25, "Cold finger", 2.9, 1.6), vap = b.vapour(24, [8, 0.7, 2], [0, 0.5, 0], 0xd6ecfa, 1.8); b.tag([-0.4, Y + 0.6, 0.5], "Vibrating ions", 40); b.tag([2.4, Y + R + 0.85, 0], "Voltage contact", 14); b.tag([1.6, Y - 0.2, 0.6], "Electrons", -44); let s = s0;
  return {
    update(q: S) { s = q; m.say(q.txt, "μΩ·cm"); mt.say(`${q.T.toFixed(0)} K`, q.T < 30 ? "ions almost still" : "ions shaking", q.T < 30 ? "#8fd8ff" : "#ffc38a"); vap.power(q.T < 90 ? 1.2 : 0); },
    tick(t: number, dt: number) {
      const A = 0.018 + 0.15 * Math.sqrt(Math.min(1.6, s.T / 300)), bad = Math.min(8, Math.round(1 + s.imp * 9)); P.forEach(([x, y, z], i) => { const dirt = s.imp > 0.001 && (i * 37) % P.length < bad; ion.put(i, x + A * Math.sin(t * 9 + ph[i][0]), Y + y + A * Math.sin(t * 10.3 + ph[i][1]), z + A * Math.cos(t * 8.7 + ph[i][0]), dirt ? 0.19 : 0.13); ion.tint(i, dirt ? 0xf0566e : 0xe9a869); }); ion.sync(); vap.tick(dt);
      // the chance of being knocked off course follows the computed resistivity (on a compressed scale, or nothing would be seen when cold)
      const hit = 0.25 + 5 * Math.min(1.4, s.rho / 2) ** 0.45; E.forEach((e, i) => { if (Math.random() < hit * dt) { const a = Math.random() * 6.283, c = 0.15 + 0.85 * Math.random(), q = Math.sqrt(1 - c * c); e.vx = c * (Math.random() < 0.3 ? -0.4 : 1); e.vy = q * Math.cos(a); e.vz = q * Math.sin(a); } e.vx += (1 - e.vx) * dt * 0.8; e.x += e.vx * dt * 3; e.y += e.vy * dt * 2; e.z += e.vz * dt * 2; const r = Math.hypot(e.y, e.z); if (r > R * 0.85) { e.y *= (R * 0.84) / r; e.z *= (R * 0.84) / r; e.vy *= -0.5; e.vz *= -0.5; } if (e.x > L) { e.x = -L; e.y = (Math.random() - 0.5) * 1.2; e.z = (Math.random() - 0.5) * 1.2; e.vx = 1; e.vy = e.vz = 0; } if (e.x < -L) e.x = -L; el.put(i, e.x, Y + e.y, e.z); }); el.sync();
    },
  };
}
