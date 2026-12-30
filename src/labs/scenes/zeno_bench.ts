// A big Bloch ball, a camera with a shutter, and a drive coil. The arrow follows the same rule as the lab's curve.
import { mat, type Bench } from "../bench";

export interface S { N: number; turn: number; k: number }
export function build(b: Bench, s0: S) {
  b.table(22, 12); b.view(0.32, 0.18, 12.4, [0, 2, 0]); const g = b.globe([0, 2.2, 0], 1.55, 0x4fb0f2); b.cyl(0.8, 0.14, mat.black(), [0, 0.07, 0]); b.cyl(0.06, 0.6, mat.steel(), [0, 0.38, 0]); b.coil(1.95, 0.4, 3, [0, 2.2, 0], "x", 0.06); const cam = b.group([4.9, 2.2, 1.6]); cam.rotation.y = 0.3; b.box(1.3, 0.95, 0.9, mat.black(), [0.3, 0, 0], cam, 0.08); b.cyl(0.36, 0.7, mat.dark(), [-0.6, 0, 0], cam, "x"); b.cyl(0.3, 0.05, mat.glass(0x5f8fd0, 0.8), [-0.97, 0, 0], cam, "x"); b.post(4.9, 1.6, 1.7); const fl = b.halo([3.8, 2.2, 1.3], 0xffffff, 3), look = b.beam([3.9, 2.2, 1.3], [1.2, 2.2, 0.4], 0xcfe6ff, 0.08), m = b.meter([-4.3, 0, -1.6], 0.45, "Looks", 2.6, 1.5); b.tag([0, 3.85, 0], "Start: top", 10); b.tag([0, 0.6, 0.2], "End: bottom", -26); b.tag([4.9, 2.8, 1.6], "Camera", 20);
  let s = s0, t = 0, y = 0, z = 1, n = 0, flash = 0; return {
    update(q: S) { s = q; t = 0; y = 0; z = 1; n = 0; },
    tick(_t: number, dt: number) { const w = (s.turn * Math.PI) / 180; t += dt / 7; if (t > 1.18) { t = 0; y = 0; z = 1; n = 0; } if (t <= 1) { const a = (w * dt) / 7, c = Math.cos(a), q = Math.sin(a); [y, z] = [y * c + z * q, z * c - y * q]; if (s.N && t >= (n + 1) / s.N) { n++; y *= 1 - s.k; flash = s.k; } } flash *= Math.exp(-dt * 9); fl.material.opacity = 0.9 * flash; look.power(0.6 * flash); g.aim(y, 0, z); m.say(`${n} / ${s.N}`, z > 0.3 ? "still near the top" : z < -0.3 ? "near the bottom" : "in between"); },
  };
}
