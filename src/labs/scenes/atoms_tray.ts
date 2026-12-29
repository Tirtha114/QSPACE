// Molecular dynamics on a hot plate: the same atoms, at the same positions, as in the lab's simulation.
import { THREE, mat, type Bench } from "../bench";

export interface S { x: ArrayLike<number>; n: number; Lx: number; Ly: number; T: number; psi: number; tick: number }
export function build(b: Bench, s0: S) {
  b.table(24, 14); b.view(0.4, 0.68, 12.6, [0, 0.8, 0]); const D = 7.4; b.box(D + 1.7, 0.7, D + 1.7, mat.paint(0x2a3036, 0.4), [0, 0.35, 0], undefined, 0.14); const plate = new THREE.MeshStandardMaterial({ color: 0x3a4148, metalness: 0.8, roughness: 0.4, emissive: 0xff4a12, emissiveIntensity: 0 }); b.box(D + 0.9, 0.12, D + 0.9, plate, [0, 0.74, 0], undefined, 0.05); for (const [x, z, w, d] of [[0, D / 2 + 0.36, D + 0.8, 0.08], [0, -D / 2 - 0.36, D + 0.8, 0.08], [D / 2 + 0.36, 0, 0.08, D + 0.8], [-D / 2 - 0.36, 0, 0.08, D + 0.8]]) b.box(w, 0.75, d, mat.glass(0xcfe8f7, 0.2), [x, 1.15, z], undefined, 0.02);
  const n = s0.n || 100, B = b.balls(n, 0.3, mat.gloss(0xffffff)), dial = b.group([D / 2 + 0.2, 0.35, D / 2 + 0.88]); b.cyl(0.24, 0.16, mat.steel(), [-0.7, 0, 0], dial, "z"); const m = b.meter([-6.6, 0, -1], 0.7, "Temperature", 2.6, 1.5), hot = new THREE.Color(0xff7a4a), cold = new THREE.Color(0x3fa2e6), c = new THREE.Color(), px = new Float32Array(2 * n), pv = new Float32Array(n); let s = s0, first = true, seen = -1;
  b.tag([D / 2, 0.8, D / 2], "Heated plate", 20); b.tag([-D / 2 - 0.36, 1.5, 0], "Glass wall", 20);
  return {
    update(q: S) { s = q; if (!q.n) return; m.say(q.T.toFixed(2), q.psi > 0.62 ? "solid: rows in step" : q.psi > 0.38 ? "on the edge of melting" : "melted", q.psi > 0.62 ? "#8fd8ff" : q.psi > 0.38 ? "#ffd08a" : "#ff9a7a"); },
    tick(t: number, dt: number) {
      if (!s.n) return; const M = Math.max(s.Lx, s.Ly), k = D / M, r = 0.5 * k * 0.98, fresh = s.tick !== seen; seen = s.tick; plate.emissiveIntensity += (Math.max(0, s.T - 0.12) * 0.75 - plate.emissiveIntensity) * Math.min(1, dt * 3);
      for (let i = 0; i < n; i++) { const X = s.x[2 * i], Z = s.x[2 * i + 1]; if (first) { px[2 * i] = X; px[2 * i + 1] = Z; } let dx = X - px[2 * i], dz = Z - px[2 * i + 1]; if (Math.abs(dx) > s.Lx / 2 || Math.abs(dz) > s.Ly / 2) { px[2 * i] = X; px[2 * i + 1] = Z; dx = dz = 0; } const g = Math.min(1, dt * 16); px[2 * i] += dx * g; px[2 * i + 1] += dz * g; if (fresh) pv[i] += (Math.min(1, Math.hypot(dx, dz) * 9) - pv[i]) * 0.12; const jig = 0.012 * Math.sqrt(s.T); B.put(i, (px[2 * i] - s.Lx / 2) * k + jig * Math.sin(t * 31 + i * 2), 0.8 + r, -(px[2 * i + 1] - s.Ly / 2) * k + jig * Math.cos(t * 27 + i * 3), r); B.tint(i, i === 44 ? 0xffd34a : c.copy(cold).lerp(hot, Math.min(1, pv[i] * 0.8 + s.T * 0.35))); } first = false; B.sync();
    },
  };
}
