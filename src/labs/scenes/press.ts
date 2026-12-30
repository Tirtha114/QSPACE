// A press on rollers: a row of cubes goes in, a shorter row comes out. How clean they come out is the computed fidelity.
import { mat, type Bench } from "../bench";

export interface S { n: number; m: number; q: number; quantum: boolean }
export function build(b: Bench, s0: S) {
  b.table(26, 11); b.view(0.0, 0.3, 14.8, [0, 1.2, 0]); b.box(20, 0.3, 1.5, mat.black(), [0, 0.72, 0]); for (const x of [-9, -4, 4, 9]) for (const z of [-0.5, 0.5]) b.box(0.18, 0.6, 0.18, mat.dark(), [x, 0.3, z]); for (let i = 0; i < 40; i++) b.cyl(0.1, 1.3, mat.steel(), [-9.75 + i * 0.5, 0.86, 0], undefined, "z");
  for (const z of [-0.95, 0.95]) b.box(1.6, 3.0, 0.3, mat.paint(0x2a4a63, 0.45), [0, 1.9, z], undefined, 0.08); b.box(1.8, 0.6, 2.3, mat.paint(0x2a4a63, 0.45), [0, 3.5, 0], undefined, 0.1); const ram = b.group([0, 2.6, 0]); b.cyl(0.26, 1.2, mat.steel(), [0, 0.3, 0], ram); b.box(1.2, 0.3, 1.4, mat.brass(), [0, -0.35, 0], ram, 0.05); const lamp = mat.glow(0x46d3a0, 1); b.cyl(0.13, 0.1, lamp, [0.6, 3.85, 0.9]);
  const IN = b.balls(30, 0.2), OUT = b.balls(30, 0.2), m = b.meter([-4.4, 1, -2.8], 0.15, "In", 2.4, 1.4), mo = b.meter([4.4, 1, -2.8], -0.15, "Out", 2.4, 1.4); b.tag([0, 3.9, 0], "Press", 14); let s = s0, u = 0; const col = (i: number) => (s.quantum ? (i * 7) % 5 < 3 ? 0xa27bf0 : 0x4fb0f2 : (i * 11) % 9 === 0 ? 0xff6379 : 0x4fb0f2);
  return {
    update(q: S) { s = q; m.say(String(q.n), q.quantum ? "qubits" : "letters"); mo.say(String(q.m), q.quantum ? "qubits" : "bits", q.q > 0.9 ? "#8fe6b5" : "#ff9aa6"); },
    tick(t: number, dt: number) { u = (u + dt * 0.12) % 1; const n = 24, bad = s.q < 0.5; for (let i = 0; i < 30; i++) { if (i >= n) { IN.off(i); } else { const x = -9.6 + (((i / n + u) % 1) * 9.4); IN.put(i, x, 1.17, 0); IN.tint(i, col(i)); } const k = i < s.m; if (!k) OUT.off(i); else { const v = (i / Math.max(1, s.m) + u) % 1, w = bad ? 0.12 * Math.sin(i * 9.1 + t * 9) : 0; OUT.put(i, 0.9 + v * 8.8, 1.17 + Math.abs(w), w, 0.2 * (bad ? 0.75 : 1)); OUT.tint(i, bad ? 0x7a5a5a : s.quantum ? 0xc79bff : 0x8fd8ff); } } IN.sync(); OUT.sync(); ram.position.y = 2.35 - 0.62 * Math.max(0, Math.sin(t * 5)) ** 2; lamp.color.setHex(bad ? 0xff5040 : 0x46d3a0).multiplyScalar(1.6); },
  };
}
