// A glass cell between two field coils with cooling beams. The cloud holds the computed thermal and condensed shares.
import { mat, type Bench } from "../bench";

export interface S { frac: number; wt: number; wc: number; lost: number; T: number }
const N = 5200;
export function build(b: Bench, s0: S) {
  b.table(24, 12); b.view(0.42, 0.26, 12.4, [0, 2.1, 0]); const H = 2.3;
  for (const y of [-1.55, 1.55]) { b.coil(1.5, 0.5, 5, [0, H + y, 0], "y", 0.09); b.ring(1.5, 0.05, mat.black(), [0, H + y + 0.32, 0]); } for (const x of [-1.75, 1.75]) b.rod([x, 0, -0.9], [x, H + 2, -0.9], 0.06, mat.steel()); b.box(2.7, 2.1, 2.1, mat.glass(0xbfe2ff, 0.09), [0, H, 0], undefined, 0.06); for (const [x, y] of [[-1.35, -1.05], [1.35, -1.05], [-1.35, 1.05], [1.35, 1.05]]) b.rod([x, H + y, -1.05], [x, H + y, 1.05], 0.018, mat.steel());
  const beams = [b.beam([-9, H, 0], [9, H, 0], 0xff3a2e, 0.06), b.beam([0, H, -5.4], [0, H, 5.4], 0xff3a2e, 0.06)]; b.mount(-5.6, H, 0, 0, "glass", 0.4); b.mount(5.6, H, 0, Math.PI, "glass", 0.4);
  const cloud = b.sparks(N, 0.085, 0x7cc4ff), G = Array.from({ length: N }, () => { const g = () => Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(6.283 * Math.random()); return [g(), g(), g(), Math.random(), Math.random() * 6]; }), core = b.halo([0, H, 0], 0xffd9a0, 1), esc = b.sparks(60, 0.07, 0xff8a6a), E = Array.from({ length: 60 }, () => ({ u: 1, a: 0, c: 0 })), m = b.meter([-4.4, 0, -3.4], 0.3, "Temperature", 3, 1.6), mf = b.meter([4.4, 0, -3.4], -0.3, "Condensed", 3, 1.6); b.tag([1.4, H + 1.6, 0], "Magnetic trap", 30); b.tag([1.1, H - 0.7, 1], "Vacuum cell", -40); let s = s0, wt = 1, fr = 0, k = 0;
  return {
    update(q: S) { if (q.lost > s.lost) for (let i = 0; i < 30; i++) { const o = E[k++ % 60]; o.u = 0; o.a = Math.random() * 6.28; o.c = 2 * Math.random() - 1; } s = q; m.say(`${q.T.toFixed(0)} nK`, "above absolute zero"); mf.say(`${(100 * q.frac).toFixed(0)} %`, "of all atoms", q.frac > 0 ? "#ffd9a0" : "#8ea2b0"); },
    tick(t: number, dt: number) {
      wt += (s.wt - wt) * Math.min(1, dt * 4); fr += (s.frac - fr) * Math.min(1, dt * 3); beams.forEach((q) => q.power(Math.min(0.35, s.T > 400 ? 0.35 : 0.04)));
      for (let i = 0; i < N; i++) { const [x, y, z, u, f] = G[i], c = u < fr, w = c ? 0.16 * s.wc / 0.2 : 0.44 * wt, j = c ? 1 : 1 + 0.05 * Math.sin(t * 3 + f); cloud.put(i, x * w * j, H + y * w * (c ? 0.8 : 1) * j, z * w * j); cloud.tint(i, c ? 0xffd08a : 0x63b2f5, c ? 0.55 : 0.85); } cloud.sync(); core.material.opacity = 0.75 * fr; core.scale.setScalar(0.7 + 1.1 * fr);
      E.forEach((o, i) => { if (o.u >= 1) { esc.off(i); return; } o.u += dt * 0.7; const r = 0.8 + 2.6 * o.u, q = Math.sqrt(1 - o.c * o.c); esc.put(i, r * q * Math.cos(o.a), H + r * o.c - 1.2 * o.u * o.u, r * q * Math.sin(o.a)); }); esc.sync();
    },
  };
}
