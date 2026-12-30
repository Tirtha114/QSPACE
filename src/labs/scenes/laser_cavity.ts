// A laser rod with a flash lamp between two mirrors. The rod's glow is the inversion, the beam the light in the cavity.
import { mat, type Bench } from "../bench";

export interface S { pump: number; inv: number; out: number }
export function build(b: Bench, s0: S) {
  b.table(24, 11); b.view(-0.18, 0.34, 14.2, [0.3, 1.5, 0]); const H = 1.6, RED = 0xff3b30;
  b.box(6.4, 0.3, 1.8, mat.black(), [0, H - 0.75, 0]); for (const x of [-2.4, 2.4]) b.post(x, 0, H - 0.9); const rodM = mat.glass(0xff5a7a, 0.55), rod = b.cyl(0.26, 4.2, rodM, [0, H, 0], undefined, "x"); void rod; for (const x of [-2.2, 2.2]) b.cyl(0.42, 0.24, mat.steel(), [x, H, 0], undefined, "x");
  const flash = mat.glow(0xe6f2ff, 1), coil = b.coil(0.62, 3.6, 7, [0, H, 0], "x", 0.075); coil.material = flash; const glow = b.halo([0, H, 0], 0xcfe6ff, 6), atoms = b.sparks(160, 0.13, RED), A = Array.from({ length: 160 }, () => { const a = Math.random() * 6.28, r = 0.2 * Math.sqrt(Math.random()); return [(Math.random() - 0.5) * 4, r * Math.cos(a), r * Math.sin(a), Math.random()]; });
  b.mount(-4.2, H, 0, 0, "mirror", 0.55); b.mount(4.2, H, 0, Math.PI, "mirror", 0.55); const inside = b.beam([-4.1, H, 0], [4.1, H, 0], RED, 0.09), out = b.beam([4.3, H, 0], [9.6, H, 0], RED, 0.05), pm = b.cyl(0.55, 0.3, mat.black(), [9.7, H, 0], undefined, "x"); void pm; b.post(9.8, 0, H - 0.5); const dot = b.halo([9.5, H, 0], RED, 2.4), m = b.meter([6.6, 0, -2.6], -0.25, "Output", 2.8, 1.6); b.box(2.2, 1.2, 1.4, mat.paint(0x2a333b), [-6.8, 0.6, -2.4]); b.cable([-5.8, 0.8, -2.2], [-2, H - 0.3, -0.6], 0.5, 0xb8323f);
  b.tag([-4.2, H + 0.7, 0], "Mirror", 26); b.tag([4.2, H + 0.7, 0], "Output mirror: lets 1 photon in 50 out", 26); b.tag([0, H + 0.65, 0], "Crystal with flash lamp", 34); let s = s0, sh = 0;
  return {
    update(q: S) { s = q; m.say(q.out > 0 ? q.out.toFixed(2) : "0", q.pump < 1 ? "below threshold" : "lasing", q.out > 0 ? "#ff9d92" : "#8ea2b0"); },
    tick(t: number, dt: number) { sh += (s.out - sh) * Math.min(1, dt * 5); const k = Math.min(1, s.pump / 6), l = sh > 0.001 ? Math.min(1, 0.25 + 0.55 * Math.sqrt(sh / 5)) : 0, fl = 0.92 + 0.08 * Math.sin(t * 40); flash.color.setRGB(0.9, 0.95, 1).multiplyScalar(0.25 + 2.6 * k * fl); glow.material.opacity = 0.1 + 0.35 * k * fl; inside.power(l); out.power(l * 0.8); dot.material.opacity = l; A.forEach(([x, y, z, u], i) => { u < s.inv ? atoms.put(i, x, H + y, z) : atoms.off(i); }); atoms.sync(); },
  };
}
