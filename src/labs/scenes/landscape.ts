// The energy surface of a reaction as a relief model: valleys are molecules, the pass is the transition state.
import { THREE, mat, type Bench, type P3 } from "../bench";

export interface S { gx: number[]; gy: number[]; Z: number[][]; path: [number[], number[]]; band: number[][]; minima: [number, number][]; passes: [number, number][] }
export function build(b: Bench, s0: S) {
  b.table(24, 14); b.view(-0.5, 0.72, 13.4, [0, 0.9, 0]); const SX = 3.1, SZ = 3.1, TOP = 40, LOW = -150, hgt = (z: number) => 0.35 + 2.5 * ((Math.min(TOP, Math.max(LOW, z)) - LOW) / (TOP - LOW)) ** 0.9; let cx = 0, cy = 0, mesh: THREE.Mesh | null = null;
  const surf = (x: number, y: number) => { const g = s.gx, h = s.gy, i = Math.max(0, Math.min(g.length - 2, ((x - g[0]) / (g[g.length - 1] - g[0])) * (g.length - 1))), j = Math.max(0, Math.min(h.length - 2, ((y - h[0]) / (h[h.length - 1] - h[0])) * (h.length - 1))), a = Math.floor(i), c = Math.floor(j), u = i - a, v = j - c; return (s.Z[c][a] * (1 - u) + s.Z[c][a + 1] * u) * (1 - v) + (s.Z[c + 1][a] * (1 - u) + s.Z[c + 1][a + 1] * u) * v; }, P = (x: number, y: number, up = 0): P3 => [(x - cx) * SX, hgt(surf(x, y)) + up, -(y - cy) * SZ];
  const way = b.trace([[0, 0, 0], [1, 0, 0]], 0xffffff, 0.025), str = b.trace([[0, 0, 0], [1, 0, 0]], 0xff6b7f, 0.03), beads = b.balls(30, 0.09, mat.gloss(0xf0566e)), ball = b.ball(0.17, mat.gloss(0xffd34a)), marks = b.balls(5, 0.12, mat.gloss(0xffffff)); let s = s0, u = 0;
  const tm = [0, 1, 2].map((i) => b.tag([0, 0, 0], `Molecule ${"ABC"[i]}`, 30)), tp = [0, 1].map(() => b.tag([0, 0, 0], "Pass", 44));
  return {
    update(q: S) {
      s = q; if (!q.gx.length) return;
      if (!mesh) {
        cx = (q.gx[0] + q.gx[q.gx.length - 1]) / 2; cy = (q.gy[0] + q.gy[q.gy.length - 1]) / 2; const nx = q.gx.length, ny = q.gy.length, pos: number[] = [], col: number[] = [], idx: number[] = [], c = new THREE.Color(), R = [0x17409a, 0x1f86c4, 0x35a588, 0xc08a35, 0x5d5148].map((v) => new THREE.Color(v));
        for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const z = q.Z[j][i]; pos.push((q.gx[i] - cx) * SX, hgt(z), -(q.gy[j] - cy) * SZ); const v = Math.max(0, Math.min(3.999, ((Math.min(TOP, z) - LOW) / (TOP - LOW)) * 4)), k = Math.floor(v), line = Math.abs((((z % 20) + 20) % 20) - 10) > 8.9 && z < TOP ? 0.62 : 1; c.copy(R[k]).lerp(R[k + 1], v - k).multiplyScalar(0.62 * line); col.push(c.r, c.g, c.b); if (i + 1 < nx && j + 1 < ny) { const a = j * nx + i; idx.push(a, a + 1, a + nx, a + 1, a + nx + 1, a + nx); } }
        const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx); g.computeVertexNormals(); mesh = new THREE.Mesh(g, new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.62, metalness: 0, envMapIntensity: 0.55, side: THREE.DoubleSide })); mesh.castShadow = mesh.receiveShadow = true; b.add(mesh); const w = (q.gx[nx - 1] - q.gx[0]) * SX, d = (q.gy[ny - 1] - q.gy[0]) * SZ; b.box(w + 0.3, 0.36, d + 0.3, mat.black(), [0, 0.18, 0], undefined, 0.05);
      }
      q.minima.forEach(([x, y], i) => { const p = P(x, y, 0.02); marks.put(i, ...p); marks.tint(i, 0x35d08c); tm[i].at.set(...p); }); q.passes.forEach(([x, y], i) => { const p = P(x, y, 0.02); marks.put(3 + i, ...p); marks.tint(3 + i, 0xffb43a); tp[i].at.set(...p); }); marks.sync();
      const [X, Y] = q.path, st = Math.max(1, Math.floor(X.length / 90)), w = X.map((x, i) => [x, Y[i]]).filter((_, i) => i % st === 0 || i === X.length - 1).map(([x, y]) => P(x, y, 0.05)); if (w.length > 1) way.set(w); u = 0; str.set(q.band.map(([x, y]) => P(x, y, 0.07))); for (let i = 0; i < beads.n; i++) i < q.band.length ? beads.put(i, ...P(q.band[i][0], q.band[i][1], 0.07)) : beads.off(i); beads.sync();
    },
    tick(_t: number, dt: number) { const [X, Y] = s.path ?? [[], []]; if (!X.length) return; u = u > 1.35 ? 0 : u + dt * 0.3; const i = Math.min(X.length - 1, Math.floor(Math.min(1, u) ** 1.4 * (X.length - 1))); ball.position.set(...P(X[i], Y[i], 0.16)); },
  };
}
