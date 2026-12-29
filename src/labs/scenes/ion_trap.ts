// One ion in a four-rod trap, driven by a laser. Its glow is the exact chance of finding it excited, slowed down a million times.
import { mat, type Bench } from "../bench";

export interface S { om: number; de: number; tmax: number }   // MHz, MHz, μs
export function build(b: Bench, s0: S) {
  b.table(22, 12); b.view(0.62, 0.3, 9.4, [0, 1.85, 0]); const H = 1.95;
  // vacuum chamber: a steel ring with windows
  b.ring(2.75, 0.26, mat.steel(), [0, H, 0], undefined, "z"); for (let i = 0; i < 16; i++) { const a = (i * Math.PI) / 8; b.cyl(0.07, 0.62, mat.dark(), [Math.cos(a) * 2.75, H + Math.sin(a) * 2.75 * 0.999, 0], undefined, "z", 0.07, 6); } b.box(2.2, 0.3, 1.4, mat.black(), [0, -0.0, 0]);
  const gold = mat.gold(); for (const [y, z] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) { b.cyl(0.2, 3.3, gold, [0, H + 0.62 * y, 0.62 * z], undefined, "x"); for (const x of [-1.72, 1.72]) b.cyl(0.24, 0.12, mat.white(), [x, H + 0.62 * y, 0.62 * z], undefined, "x"); }
  for (const x of [-1.15, 1.15]) b.cyl(0.05, 0.9, mat.steel(), [x * 1.5, H, 0], undefined, "x", x < 0 ? 0.012 : 0.05); for (const x of [-1.9, 1.9]) b.box(0.14, 2.2, 2.2, mat.white(), [x, H, 0], undefined, 0.2);
  const ion = b.ball(0.075, mat.glow(0x8fd0ff, 2), [0, H, 0]), h1 = b.halo([0, H, 0], 0x4aa8ff, 1), h2 = b.halo([0, H, 0], 0xff5a86, 1); void ion;
  b.laser(-4.2, H, 3.6, 0xff5a7a, 2.2); b.mount(-3.1, H, 3.6, Math.PI * 0.2, "mirror", 0.42); b.beam([-4, H, 3.6], [-3.1, H, 3.6], 0xff5a7a, 0.03); const las = b.beam([-3.1, H, 3.6], [3.1, H, -3.6], 0xff5a7a, 0.04);
  const cam = b.group([2.6, H, 3.2]); cam.rotation.y = -0.68; void cam; const m = b.meter([4.4, 0, 0.4], -0.75, "Chance excited", 2.7, 1.6), mt = b.meter([-4.3, 0, -1.4], 0.72, "Time", 2.7, 1.6);
  b.tag([0, H, 0], "One ion", 58); b.tag([1.2, H + 0.82, 0.62], "Trap rods", 26); b.tag([-3.1, H + 0.5, 3.6], "Laser", 26);
  let s = s0, u = 0;
  return {
    update(q: S) { s = q; u = 0; },
    tick(t: number, dt: number) {
      const slow = Math.max(0.12, Math.min(0.6, 0.42 / Math.max(0.35, Math.hypot(s.om, s.de)))); u += dt * slow; if (u > s.tmax + slow * 0.7) u = 0; const v = Math.min(u, s.tmax), W = 2 * Math.PI * s.om, D = 2 * Math.PI * s.de, G = Math.hypot(W, D), P = (W / G) ** 2 * Math.sin((G * v) / 2) ** 2;
      const j = 0.012 * Math.sin(t * 9), k = 0.012 * Math.sin(t * 11.3); for (const o of [ion, h1, h2]) o.position.set(j, H + k, 0);
      h1.scale.setScalar(0.7 + 0.5 * (1 - P)); h1.material.opacity = 0.35 + 0.5 * (1 - P); h2.scale.setScalar(0.4 + 2.6 * P); h2.material.opacity = P; las.power(0.25 + 0.55 * Math.min(1, s.om / 2)); m.say(P.toFixed(2), Math.abs(s.de) < 0.01 ? "laser on resonance" : `detuned by ${s.de.toFixed(2).replace("-", "−")} MHz`, P > 0.5 ? "#ff9fb6" : "#bfe9ff"); mt.say(`${v.toFixed(2)} μs`, `of ${s.tmax.toFixed(1)} μs, slowed down`);
    },
  };
}
