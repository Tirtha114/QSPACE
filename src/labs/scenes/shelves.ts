// A rack of shelves, one for each energy level, with one ball for each particle of the simulation.
import { mat, type Bench } from "../bench";

export interface S { at: number[]; color: number; name: string }
export function build(b: Bench, s0: S) {
  b.table(22, 12); b.view(0.32, 0.2, 13.4, [0, 2.2, 0]); const n = 14, dy = 0.34, y0 = 0.42, W = 4.4;
  for (const x of [-W / 2 - 0.12, W / 2 + 0.12]) for (const z of [-0.45, 0.45]) b.box(0.1, y0 + n * dy + 0.2, 0.1, mat.dark(), [x, (y0 + n * dy + 0.2) / 2, z]); for (let i = 0; i < n; i++) { b.box(W + 0.3, 0.05, 1.0, mat.glass(0xbfe2ff, 0.3), [0, y0 + i * dy - 0.13, 0], undefined, 0.02); b.rod([-W / 2 - 0.12, y0 + i * dy - 0.13, 0.5], [W / 2 + 0.12, y0 + i * dy - 0.13, 0.5], 0.02, mat.steel()); }
  const pit = b.box(5.6, 0.14, 2.2, mat.black(), [0, 0.07, 0]); void pit; const coil = mat.glow(0xff7a30, 1); for (let i = 0; i < 6; i++) b.rod([-2.3, 0.18, -0.7 + i * 0.28], [2.3, 0.18, -0.7 + i * 0.28], 0.035, coil); b.tag([W / 2 + 0.2, y0 - 0.1, 0.4], "Lowest level", 26); b.tag([W / 2 + 0.2, y0 + 10 * dy, 0.4], "Higher energy", 20);
  const P = b.balls(20, 0.13), pos = Array.from({ length: 20 }, () => [0, 0.5, 0] as [number, number, number]), goal = pos.map((p) => [...p] as [number, number, number]); let s = s0;
  return {
    update(q: S) { s = q; const c = new Map<number, number>(), tot = new Map<number, number>(); q.at.forEach((l) => tot.set(l, (tot.get(l) ?? 0) + 1)); const cl = q.name === "classical"; for (let i = 0; i < 20; i++) { const l = q.at[i]; if (l === undefined) { P.off(i); continue; } const k = c.get(l) ?? 0, m = tot.get(l)!; c.set(l, k + 1); goal[i] = l < n ? [cl ? -2.0 + i * 0.21 : (k - (m - 1) / 2) * Math.min(0.29, 4.2 / m), y0 + l * dy, 0] : [-2 + i * 0.21, y0 + n * dy + 0.25, 0]; P.tint(i, q.color); } },
    tick(t: number, dt: number) { const k = 1 - Math.exp(-dt * 10); for (let i = 0; i < 20; i++) { if (s.at[i] === undefined) continue; for (let j = 0; j < 3; j++) pos[i][j] += (goal[i][j] - pos[i][j]) * k; P.put(i, pos[i][0], pos[i][1] + 0.012 * Math.sin(t * 9 + i), pos[i][2]); } P.sync(); },
  };
}
