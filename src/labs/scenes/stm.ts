// A tunnelling microscope: the vacuum gap between the last atom of the tip and the gold is the lab's barrier.
import { THREE, mat, v3, type Bench } from "../bench";

export interface S { V0: number; a: number; E: number; T: number; kap: number }   // eV, nm, eV, transmission, 1/nm
export function build(b: Bench, s0: S) {
  b.view(0.5, 0.26, 9.2, [0, 1.15, 0]); b.room(); b.lo = 0.02;
  const R = 0.36, gold = new THREE.MeshPhysicalMaterial({ color: 0xffffff, metalness: 0.85, roughness: 0.24, clearcoat: 0.4 }), N = 23, M = 15, cnt = N * M * 2, sur = b.balls(cnt, R, gold, undefined, 24); let c = 0;
  for (let l = 0; l < 2; l++) for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) { const x = (i - (N - 1) / 2 + (j % 2) * 0.5 + (l ? 0.5 : 0)) * 2 * R, z = (j - (M - 1) / 2 + (l ? 0.33 : 0)) * 2 * R * 0.866; sur.put(c, x, -l * 2 * R * 0.816 - R, z); sur.tint(c++, l ? 0xb87f2a : 0xf0b445); } sur.sync();
  const tip = b.group(), W = new THREE.MeshPhysicalMaterial({ color: 0xffffff, metalness: 0.8, roughness: 0.3, clearcoat: 0.3 }), rows = [1, 3, 7, 12, 19, 27, 37, 48], tot = rows.reduce((p, q) => p + q, 0), tb = b.balls(tot, 0.33, W, tip, 20); c = 0;
  rows.forEach((n, l) => { let k = 0, ring = 0; while (k < n) { const m = ring === 0 && n !== 3 ? 1 : n === 3 ? 3 : 6 * ring; for (let i = 0; i < m && k < n; i++, k++) { const a = (i / m) * 2 * Math.PI + l * 0.5, r = n === 3 ? 0.38 : ring * 0.62; tb.put(c, r * Math.cos(a), 0.33 + l * 0.53, r * Math.sin(a)); tb.tint(c++, l ? 0x9fb2c0 : 0xdff0fb); } ring++; } }); tb.sync();
  b.cyl(1.9, 2.6, mat.steel(), [0, 5.9, 0], tip, "y", 2.0); b.ring(1.92, 0.06, mat.copper(), [0, 5, 0], tip);
  const n = 90, sp = b.sparks(n, 0.26, 0x7fd0ff), P = Array.from({ length: n }, () => ({ u: Math.random(), x: 0, z: 0 })), glow = b.halo([0, 0, 0], 0x58b9ff, 1.6), up = b.sparks(40, 0.2, 0x7fd0ff), fuzz = b.halo([0, 0, 0], 0x58b9ff, 1.2);
  const lead = b.trace([[0, 4, 0], [0, 5, 0]], 0x58b9ff, 0.01); lead.obj.visible = false;
  const tagT = b.tag([0.1, 2, 0], "Tip", 26), tagG = b.tag([0, 0, 0], "Gap", 4); b.tag([-2.8, 0, 1.6], "Gold surface", 30);
  let s = s0, y = 1, scan = 0;
  return {
    update(q: S) { s = q; tagG.text = `Vacuum gap ${q.a.toFixed(2)} nm`; },
    tick(t: number, dt: number) {
      const g = 0.1 + s.a * 1.25; y += (g - y) * Math.min(1, dt * 6); scan = 1.7 * Math.sin(t * 0.28); tip.position.set(scan, y, 0); tagG.at.set(scan, y / 2, 0); tagT.at.set(scan + 0.4, y + 1.6, 0.4);
      // the current: a decade of transmission is one step in the number of electrons on their way
      const dec = Math.log10(Math.max(s.T, 1e-14)), flow = Math.max(0.02, Math.min(1, 1 + dec / 9)); glow.position.set(scan, y * 0.5, 0); glow.scale.set(0.7 + 0.5 * flow, y + 0.4, 1); glow.material.opacity = 0.75 * flow ** 1.4; fuzz.position.set(scan, 0.02, 0); fuzz.material.opacity = 0.35 + 0.3 * flow;
      P.forEach((p, i) => { if (i / n > flow) { sp.off(i); return; } p.u += dt * (1.1 + 0.5 * ((i * 7) % 5) / 5); if (p.u > 1) { p.u = 0; p.x = (Math.random() - 0.5) * 0.24; p.z = (Math.random() - 0.5) * 0.24; } sp.put(i, scan + p.x, p.u * y, p.z); sp.tint(i, 0x7fd0ff, 0.5 + 0.7 * Math.sin(Math.PI * p.u)); }); sp.sync();
      for (let i = 0; i < up.n; i++) { if (i / up.n > flow) { up.off(i); continue; } const u = (t * 0.35 + i / up.n) % 1; up.put(i, scan + 0.5 * u * Math.sin(i * 5), y + 0.3 + u * 4, 0.6 * u * Math.cos(i * 3) + 0.4); } up.sync();
    },
  };
  void v3;
}
