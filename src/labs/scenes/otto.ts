// Two baths and one atom with two levels: the gap and the population follow the cycle that the lab computes.
import { mat, type Bench } from "../bench";

export interface S { gap: number; p: number; stage: number; Wtot: number }
export function build(b: Bench, s0: S) {
  b.table(24, 12); b.view(0.05, 0.24, 13.4, [0, 1.9, 0]); const hot = mat.glow(0xff6a2a, 1), cold = mat.glow(0x3fa2ff, 1);
  const H = b.group([-5.2, 1.3, 0]), K = b.group([5.2, 1.3, 0]); b.box(2.6, 2.6, 2.6, mat.paint(0x7a2c22, 0.5), [0, 0, 0], H, 0.15); b.box(2.6, 2.6, 2.6, mat.paint(0x1f4a78, 0.5), [0, 0, 0], K, 0.15); for (let i = 0; i < 5; i++) { b.box(0.06, 0.2, 2.2, hot, [1.31, -0.9 + i * 0.45, 0], H, 0.02); b.box(0.06, 0.2, 2.2, cold, [-1.31, -0.9 + i * 0.45, 0], K, 0.02); } const hh = b.halo([-3.7, 1.4, 0], 0xff7a35, 4), hc = b.halo([3.7, 1.4, 0], 0x4fa8ff, 4), ice = b.vapour(12, [2, 1.6, 2], [5.2, 2.6, 0]); b.tag([-5.2, 2.7, 0], "Hot bath", 20); b.tag([5.2, 2.7, 0], "Cold bath", 20);
  for (const x of [-0.5, 0.5]) b.rod([x, 0.1, -1.15], [x, 4.4, -1.15], 0.05, mat.steel()); b.box(1.2, 0.16, 2.2, mat.black(), [0, 0.08, 0]); const lo = b.group([0, 1, 0]), hi = b.group([0, 2.4, 0]); for (const [g, c] of [[lo, 0x4fb0f2], [hi, 0xff6379]] as const) { b.box(2.6, 0.09, 1.9, mat.glass(c, 0.45), [0, 0, 0], g, 0.03); b.box(2.64, 0.03, 0.05, mat.glow(c, 1.4), [0, 0, 0.96], g, 0.01); }
  const n = 40, B = b.balls(n, 0.1, mat.gloss(0xffc95a)), pos = Array.from({ length: n }, () => 1); let s = s0; const m = b.meter([0, 0, -3.6], 0, "Chance to be excited", 3.2, 1.7); b.tag(hi.position, "Upper level", 40); b.tag([0, 1, 0.9], "Lower level", -34);
  return {
    update(q: S) { s = q; m.say(`${(100 * q.p).toFixed(0)} %`, `gap ${q.gap.toFixed(2)}`); },
    tick(t: number, dt: number) {
      const y = 1 + 0.55 * s.gap, k = 1 - Math.exp(-dt * 12); hi.position.y += (y - hi.position.y) * k; const up = Math.round(s.p * n), x = s.stage === 0 ? -1.6 : s.stage === 2 ? 1.6 : 0; lo.position.x += (x - lo.position.x) * k * 0.6; hi.position.x = lo.position.x; hot.color.setRGB(1, 0.42, 0.16).multiplyScalar(s.stage === 0 ? 2.6 : 0.5); cold.color.setRGB(0.25, 0.63, 1).multiplyScalar(s.stage === 2 ? 2.6 : 0.5); hh.material.opacity = s.stage === 0 ? 0.55 : 0.1; hc.material.opacity = s.stage === 2 ? 0.55 : 0.1; ice.tick(dt);
      for (let i = 0; i < n; i++) { const top = i < up, j = top ? i : i - up, c = 8, goal = top ? hi.position.y : lo.position.y; pos[i] += (goal - pos[i]) * k; B.put(i, lo.position.x - 1.05 + (j % c) * 0.3, pos[i] + 0.15 + 0.015 * Math.sin(t * 8 + i), -0.6 + Math.floor(j / c) * 0.3); } B.sync();
    },
  };
}
