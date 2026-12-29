// The Fermi sea in three dimensions: each bead is one allowed momentum. Bright beads are occupied.
import { THREE, mat, rim, type Bench } from "../bench";

export interface S { t: number; mu: number; shift: number; name: string }   // k_BT/E_F, μ/E_F, drift of the sea in units of k_F
export function build(b: Bench, s0: S) {
  b.table(22, 12); b.view(0.5, 0.24, 11, [0, 2.35, 0]); const R = 1.75, st = 0.235, P: [number, number, number, number, number][] = []; for (let x = -9; x <= 9; x++) for (let y = -9; y <= 9; y++) for (let z = -9; z <= 9; z++) { const k = Math.hypot(x, y, z) * st; if (k < 1.32) P.push([x * st, y * st, z * st, Math.random(), Math.random() * 6.28]); }
  const n = P.length, B = b.balls(n, 0.1, mat.gloss(0xffffff), undefined, 12), shell = new THREE.Mesh(new THREE.SphereGeometry(R, 64, 40), rim(0x6fc2ff, 3, 0.9)); b.add(shell, [0, 2.45, 0]); b.cyl(1.5, 0.14, mat.black(), [0, 0.07, 0]); b.ring(1.45, 0.02, mat.glow(0x58b9ff, 1.3), [0, 0.15, 0]);
  const steel = mat.steel(); for (const [d, l] of [[[1, 0, 0], "k_x"], [[0, 1, 0], "k_z"], [[0, 0, 1], "k_y"]] as [number[], string][]) { b.rod([-d[0] * 2.4, 2.45 - d[1] * 2.1, -d[2] * 2.4], [d[0] * 2.7, 2.45 + d[1] * 2.3, d[2] * 2.7], 0.014, steel); b.tag([d[0] * 2.7, 2.45 + d[1] * 2.3, d[2] * 2.7], l, 6); }
  const f = b.arrow(0xffb43a, 1.4, 0.06); f.at([0, 4.9, 0]); f.aim(1, 0, 0); f.g.visible = false; b.tag([R * 0.72, 2.45 + R * 0.7, 0], "Fermi surface", 26); let s = s0, sh = 0; const cIn = new THREE.Color(0x3fa2e6), cEdge = new THREE.Color(0xff8296), c = new THREE.Color();
  return {
    update(q: S) { s = q; f.g.visible = q.shift > 0.01; },
    tick(t: number, dt: number) {
      sh += (s.shift - sh) * Math.min(1, dt * 8); shell.position.x = sh * R; P.forEach(([x, y, z, r, ph], i) => { const kx = x - sh, k2 = kx * kx + y * y + z * z, k = Math.sqrt(k2), occ = 1 / (1 + Math.exp(Math.max(-60, Math.min(60, (k2 - s.mu) / Math.max(1e-4, s.t))))), wave = 0.5 + 0.5 * Math.sin(t * (1.5 + 2 * r) + ph), on = occ > 0.985 ? 1 : occ < 0.015 ? 0 : wave < occ ? 1 : 0; if (z > 0.02 && x > 0.02 && y > 0.02 && sh < 0.01) { B.off(i); return; } if (!on) { B.off(i); return; } const edge = Math.max(0, 1 - Math.abs(k - Math.sqrt(Math.max(0, s.mu))) * 7), lead = sh > 0.02 && x * x + y * y + z * z > 1 ? 1 : 0; B.put(i, x * R, 2.45 + y * R, z * R, 0.095); B.tint(i, c.copy(cIn).lerp(cEdge, lead ? 1 : sh > 0.02 ? 0 : edge * 0.85)); }); B.sync();
    },
  };
}
