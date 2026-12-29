// A spin valve: a pinned magnet, a thin spacer and a free magnet, with electrons of both spins trying to get through.
import { mat, type Bench } from "../bench";

export interface S { f: number; q: number; ratio: number; mode: string; H: number }   // free and pinned directions (±1), change in resistance, spacer, field (mT)
export function build(b: Bench, s0: S) {
  b.table(22, 12); b.view(0.4, 0.22, 11.2, [0, 2.2, 0]); const R = 1.75, glass = (c: number) => { const m = mat.glass(c, 0.4); m.roughness = 0.15; return m; };
  b.cyl(2.1, 0.5, mat.copper(), [0, 0.35, 0]); b.cyl(2.3, 0.14, mat.black(), [0, 0.07, 0]); b.cyl(R, 1.15, glass(0x3a8fd0), [0, 1.18, 0]).renderOrder = 1; const sp = b.cyl(R, 0.32, mat.copper(), [0, 1.93, 0]), ox = b.cyl(R, 0.2, mat.glass(0xf5ecd2, 0.75), [0, 1.93, 0]); b.cyl(R, 0.95, glass(0xe0566c), [0, 2.58, 0]).renderOrder = 1; b.cyl(R, 0.35, mat.gold(), [0, 3.25, 0]); b.cyl(0.16, 1.4, mat.gold(), [0, 4.1, 0]); b.cable([0, 4.7, 0], [-4.2, 1, -2.2], 0.3, 0x7a2b22);
  const pin = b.arrow(0x58b9ff, 2.3, 0.1), free = b.arrow(0xff8296, 2.1, 0.1); pin.at([0, 1.18, 0]); free.at([0, 2.58, 0]); const m = b.meter([-5.4, 0, 1.2], 0.75, "Resistance", 2.9, 1.6), mh = b.meter([5.6, 0, 0], -0.45, "Applied field", 2.9, 1.6);
  const coil = [-1, 1].map((x) => b.coil(1.25, 0.9, 8, [x * 3.0, 1.95, 0], "x", 0.075)); void coil; for (const x of [-3, 3]) b.box(0.8, 0.7, 1.6, mat.black(), [x, 0.35, 0]);
  const n = 120, el = b.sparks(n, 0.3), P = Array.from({ length: n }, (_, i) => ({ y: 0.4 + Math.random() * 3, x: 0, z: 0, up: i % 2 ? 1 : -1, w: 0 })); const seat = (p: (typeof P)[0]) => { const a = Math.random() * 6.283, r = Math.sqrt(Math.random()) * R * 0.92; p.x = r * Math.cos(a); p.z = r * Math.sin(a); }; P.forEach(seat);
  b.tag([R * 0.9, 1.18, 0.6], "Pinned magnet", 14); b.tag([R * 0.9, 2.58, 0.6], "Free magnet", 14); const ts = b.tag([-R * 0.9, 1.93, 0.6], "Copper", 60); b.tag([3, 3.25, 0], "Field coil", 22); let s = s0, ang = 0;
  return {
    update(q: S) { s = q; sp.visible = q.mode === "gmr"; ox.visible = !sp.visible; ts.text = sp.visible ? "Copper spacer" : "Oxide, 1 nm"; const hi = q.f !== q.q; m.say(`${(1 + (hi ? q.ratio : 0)).toFixed(2)} ×`, hi ? "magnets opposite: high" : "magnets parallel: low", hi ? "#ff9aa6" : "#8fe6b5"); mh.say(`${q.H} mT`.replace("-", "−"), "along the magnets", "#ffd08a"); },
    tick(_t: number, dt: number) {
      const aim = s.f > 0 ? 0 : Math.PI; ang += (aim - ang) * Math.min(1, dt * 6); free.aim(Math.cos(ang), 0, Math.sin(ang), 1); pin.aim(s.q, 0, 0, 1);
      // an electron slows down in a magnet that points against its spin
      P.forEach((p, i) => { const L = p.y < 1.75 ? s.q : p.y > 2.1 && p.y < 3.05 ? s.f : 0, bad = L !== 0 && L !== p.up; p.y += dt * (bad ? 0.35 / (1 + Math.min(4, s.ratio * 2)) + 0.12 : 1.5); if (bad) { p.x += (Math.random() - 0.5) * dt * 2.2; p.z += (Math.random() - 0.5) * dt * 2.2; const r = Math.hypot(p.x, p.z); if (r > R * 0.93) { p.x *= (R * 0.92) / r; p.z *= (R * 0.92) / r; } } if (p.y > 3.4) { p.y = 0.55; seat(p); } el.put(i, p.x, p.y, p.z); el.tint(i, p.up > 0 ? 0x8fd4ff : 0xff9fb0, bad ? 0.75 : 1.25); }); el.sync();
    },
  };
}
