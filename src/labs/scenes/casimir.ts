// The Casimir effect: two gold plates in empty space. Only waves that fit live between them; outside, all of them do.
import { THREE, mat, type Bench, type P3 } from "../bench";

export interface S { d: number; P: number }   // nm, Pa
export function build(b: Bench, s0: S) {
  b.table(22, 12); b.view(0.52, 0.27, 10.6, [0, 1.75, 0]); const H = 1.95, gold = new THREE.MeshStandardMaterial({ color: 0xffc04a, metalness: 0.5, roughness: 0.3 });
  const L = b.group(), Rr = b.group(); for (const [g, sg] of [[L, -1], [Rr, 1]] as [THREE.Group, number][]) { b.box(0.14, 2.7, 2.7, gold, [sg * 0.07, H, 0], g, 0.02); b.box(0.2, 2.9, 0.16, mat.dark(), [sg * 0.2, H, 0], g, 0.03); b.box(0.2, 0.16, 2.9, mat.dark(), [sg * 0.2, H, 0], g, 0.03); }
  b.rod([-0.3, H, 0], [-2.6, H, 0], 0.09, mat.steel(), L); b.box(1.5, 1.3, 1.6, mat.paint(0x2a333b), [-3.2, H, 0], L, 0.1); b.post(-3.2, 0, H - 0.6);
  // the right plate hangs on two fine wires and is pulled in
  for (const z of [-1, 1]) b.rod([0.2, H + 1.4, z], [0.2, 5.4, z], 0.015, mat.steel(), Rr); b.rod([0.2, 5.4, -1.3], [0.2, 5.4, 1.3], 0.05, mat.steel(), Rr); const beam = b.beam([5, H, 0], [0.4, H, 0], 0xff5a5a, 0.025); b.laser(4.2, H, 0, 0xff5a5a, 1.8).rotation.y = Math.PI; void beam;
  const inside = [1, 2, 3, 4].map((n) => b.trace([[0, 0, 0], [1, 0, 0]], [0x58b9ff, 0x35d0a0, 0xffb43a, 0xff6b7f][n - 1], 0.02)), outside = Array.from({ length: 12 }, (_, i) => b.trace([[0, 0, 0], [1, 0, 0]], 0xa9c6dc, 0.012)); outside.forEach((o) => (o.m.opacity = 0.45));
  const push = [[-1, 1], [-1, -1], [1, 1], [1, -1]].map(([sg, z]) => { const a = b.arrow(0xff6b7f, 1, 0.06); return { a, sg, z }; }), m = b.meter([-0.4, 0, -4.2], 0.12, "Pressure on the plates", 3.4, 1.6);
  b.tag([-0.2, H + 1.4, 1], "Fixed plate", 30); const t2 = b.tag([0.3, H + 1.4, 1], "Hanging plate", 30), t3 = b.tag([0, H - 1.2, 1.35], "", -40);
  let s = s0, g = 0.8, aim = 0.8; const wave = (x0: number, x1: number, y: number, z: number, n: number, a: number, ph: number): P3[] => Array.from({ length: 41 }, (_, i) => [x0 + ((x1 - x0) * i) / 40, y + a * Math.sin((Math.PI * n * i) / 40) * ph, z] as P3);
  const f = (v: number) => (v >= 1000 ? v.toExponential(1).replace("e+", "×10^") : v >= 1 ? v.toFixed(1) : v.toPrecision(2));
  return {
    update(q: S) { s = q; aim = 0.32 + 0.85 * Math.log10(q.d / 10); t3.text = `Gap ${q.d} nm (drawn on a log scale)`; m.say(`${f(q.P)} Pa`, `${f(q.P / 101325)} of atmospheric pressure`); },
    tick(t: number, dt: number) {
      g += (aim - g) * Math.min(1, dt * 5); const w = g + 0.006 * Math.sin(t * 5); L.position.x = -g / 2; Rr.position.x = w - g / 2; t2.at.x = w - g / 2 + 0.2;
      inside.forEach((o, i) => o.set(wave(-g / 2, w - g / 2, H + 0.85 - i * 0.56, 0.9, i + 1, 0.17, Math.cos(t * (2 + i * 1.4)))));
      outside.forEach((o, i) => { const sg = i % 2 ? 1 : -1, k = Math.floor(i / 2), x = sg * g * 0.5 + (sg > 0 ? w - g : 0) + sg * 0.32; o.set(wave(x, x + sg * 2.1, H + 1.1 - k * 0.43, 1.05, 1.3 + k * 1.15, 0.13, Math.cos(t * (1.4 + k * 0.7) + k))); });
      const k = Math.max(0.25, Math.min(1, 0.35 + 0.09 * Math.log10(Math.max(s.P, 1e-3)))); push.forEach(({ a, sg, z }) => { a.aim(-sg, 0, 0, k * 0.9); a.at([sg * (g / 2 + 0.75) + (sg > 0 ? w - g : 0), H - 1.05, z * 0.9]); });
    },
  };
}
