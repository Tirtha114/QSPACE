// The fountain clock: laser beams below, the cavity, and a ball of atoms that rises and falls with the chosen flight time.
import { mat, type Bench } from "../bench";

export interface S { T: number; p: number; d: number }
export function build(b: Bench, s0: S) {
  b.table(22, 12); b.view(0.35, 0.16, 14.6, [0, 2.9, 0]); const y0 = 1.0, yc = 2.3, top = 6.1;
  b.cyl(0.85, 5.6, mat.glass(0xbfe2ff, 0.1), [0, 3.2, 0]); for (const y of [0.45, 6.0]) b.cyl(1.1, 0.14, mat.steel(), [0, y, 0]); b.ball(0.8, mat.glass(0xcfe8f7, 0.16), [0, y0, 0]); for (let i = 0; i < 4; i++) { const a = (i * Math.PI) / 2 + 0.6; b.beam([4.6 * Math.cos(a), y0, 4.6 * Math.sin(a)], [0, y0, 0], 0xff4a3a, 0.05).power(0.5); b.cyl(0.24, 0.5, mat.black(), [4.7 * Math.cos(a), y0, 4.7 * Math.sin(a)]).lookAt(0, y0, 0); b.post(4.7 * Math.cos(a), 4.7 * Math.sin(a), y0 - 0.2); }
  for (const s of [-1, 1]) b.cyl(1.0, 0.1, mat.copper(), [0, yc + s * 0.26, 0]); b.ring(1.0, 0.26, mat.copper(), [0, yc, 0]).scale.set(1, 1, 1); const wave = b.halo([0, yc, 0], 0x6fe0b0, 2.6); b.cable([1.1, yc, 0], [3.6, 0.6, -2.6], 0.3, 0x2f78b7);
  const n = 420, sp = b.sparks(n, 0.075, 0x7cc4ff), G = Array.from({ length: n }, () => { const g = () => Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(6.283 * Math.random()); return [g(), g(), g(), Math.random()]; }), probe = b.beam([-3.2, 0.62, 0], [3.2, 0.62, 0], 0xffb43a, 0.05), g1 = b.globe([-3.9, 3.5, -0.6], 0.85, 0xffb43a), m = b.meter([3.9, 0, -2.8], -0.3, "Changed atoms", 3, 1.6); b.tag([1, yc, 0], "Microwave cavity", 30); b.tag([0, top - 0.3, 0], "Turning point", 14); b.tag([-3.9, 4.4, -0.6], "State of one atom", 18); let s = s0, u = 0;
  return {
    update(q: S) { s = q; m.say(`${(100 * q.p).toFixed(0)} %`, "found in the other state", "#ffd9a0"); },
    tick(_t: number, dt: number) {
      const hgt = 0.25 + 3.35 * Math.min(1, s.T) ** 0.8, up = 0.9 + 1.5 * Math.min(1, s.T), all = up * 2 + 1.6; u += dt; if (u > all) u = 0; const f = u / (2 * up), fly = f < 1, yTop = yc + hgt, y = fly ? y0 + (yTop - y0) * 4 * f * (1 - f) : y0 - (u - 2 * up) * 0.6, r = 0.1 + 0.2 * Math.min(1, f);
      const f1 = 0.5 * (1 - Math.sqrt(Math.max(0, 1 - (yc - y0) / (yTop - y0)))), f2 = 1 - f1, near = Math.min(Math.abs(f - f1), Math.abs(f - f2)); wave.material.opacity = 0.75 * Math.exp(-((near / 0.03) ** 2)); probe.power(fly ? 0.05 : 0.8);
      G.forEach(([a, c, e, w], i) => { sp.put(i, a * r, Math.max(0.5, y) + c * r * 0.8, e * r); sp.tint(i, !fly && w < s.p ? 0xff6379 : f > f1 && f < f2 ? 0xc79bff : 0x7cc4ff, !fly ? 1 : 0.8); }); sp.sync();
      const ph = 2 * Math.PI * s.d * s.T * Math.max(0, Math.min(1, (f - f1) / Math.max(0.01, f2 - f1))); if (f < f1) g1.aim(0, 0, -1); else if (f < f2) g1.aim(Math.cos(ph), Math.sin(ph), 0); else g1.aim(0, Math.sin(ph) * 0.2, 2 * s.p - 1);
    },
  };
}
