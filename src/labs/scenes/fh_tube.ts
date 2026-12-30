// The Franck–Hertz tube: cathode, grid and collector in a warm glass bulb. The glow sits where the simulated electrons lost their energy.
import { mat, type Bench } from "../bench";

export interface S { V: number; E1: number; places: number[]; cur: number; neon: boolean }
export function build(b: Bench, s0: S) {
  b.table(24, 12); b.view(0.06, 0.22, 13.2, [0, 1.8, 0]); const H = 1.95, X0 = -3.3, X1 = 2.5;
  b.pipe(-4.2, 4.2, H, 0, 1.25, true); for (const x of [-3.4, 3.4]) b.post(x, 0, H - 1.25); const heat = mat.glow(0xff7a30, 2); b.cyl(0.34, 0.12, heat, [X0 - 0.15, H, 0], undefined, "x"); b.cyl(0.55, 0.08, mat.steel(), [X0 - 0.3, H, 0], undefined, "x"); b.halo([X0, H, 0], 0xff8a3a, 1.5);
  const grid = mat.steel(); b.ring(0.9, 0.05, grid, [X1, H, 0], undefined, "x"); for (let i = -4; i <= 4; i++) { const h = Math.sqrt(0.81 - (i * 0.2) ** 2); b.rod([X1, H - h, i * 0.2], [X1, H + h, i * 0.2], 0.012, grid); b.rod([X1, H + i * 0.2, -h], [X1, H + i * 0.2, h], 0.012, grid); }
  b.cyl(0.85, 0.12, mat.copper(), [X1 + 0.9, H, 0], undefined, "x"); b.cable([X1, H - 0.9, 0], [1.4, 0.1, -3], 0.4, 0xb8323f); b.cable([X1 + 1.6, H, 0], [4, 0.2, -3], 0.4, 0x2f78b7);
  const mv = b.meter([-2.6, 0, -3.2], 0.2, "Accelerating voltage", 3, 1.6), mc = b.meter([2.8, 0, -3.2], -0.2, "Current", 3, 1.6); b.tag([X0, H + 0.6, 0], "Hot cathode", 44); b.tag([X1, H + 0.9, 0], "Grid", 40); b.tag([X1 + 0.9, H + 0.85, 0], "Collector", 60);
  const n = 260, sp = b.sparks(n, 0.09, 0x8fd8ff), e = Array.from({ length: n }, () => ({ x: Math.random(), K: 0, y: 0, z: 0 })), glow = b.sparks(400, 0.34, 0x9a6bff); let s = s0;
  const born = (o: { x: number; K: number; y: number; z: number }) => { o.x = 0; o.K = 0.2 * Math.random(); const a = Math.random() * 6.28, r = 0.5 * Math.sqrt(Math.random()); o.y = r * Math.cos(a); o.z = r * Math.sin(a); };
  e.forEach((o) => { born(o); o.x = Math.random(); });
  return {
    update(q: S) { s = q; mv.say(`${q.V.toFixed(1)} V`, "between cathode and grid"); mc.say((100 * q.cur).toFixed(0), "in % of the largest", "#8fe6b5"); for (let i = 0; i < 400; i++) { const x = q.places[i]; if (x === undefined) { glow.off(i); continue; } const a = i * 2.4, r = 0.95 * Math.sqrt(((i * 37) % 100) / 100); glow.put(i, X0 + x * (X1 - X0), H + r * Math.cos(a), r * Math.sin(a)); glow.tint(i, q.neon ? 0xff7a35 : 0x8a62ff, 0.36); } glow.sync(); },
    tick(t: number, dt: number) {
      glow.obj.material.opacity = 0.8 + 0.12 * Math.sin(t * 7);
      e.forEach((o, i) => { const v = 0.12 + 0.3 * Math.sqrt(o.K / Math.max(1, s.E1)); o.x += v * dt; o.K += s.V * v * dt; o.y += (Math.random() - 0.5) * 0.05; o.z += (Math.random() - 0.5) * 0.05; if (o.K > s.E1 && Math.random() < dt * 14) o.K -= s.E1; const past = o.x > 1; if (o.x > 1.15 || (past && o.K < 1.5 && Math.random() < 0.2)) born(o); const h = Math.hypot(o.y, o.z); if (h > 1) { o.y /= h; o.z /= h; } sp.put(i, X0 + o.x * (X1 - X0), H + o.y, o.z); const k = Math.min(1, o.K / s.E1); sp.tint(i, k > 0.75 ? 0xffffff : 0x6fc3ff, 0.45 + 0.6 * k); }); sp.sync();
    },
  };
}
