// A Josephson junction under microwaves. The current is swept up; wherever the voltage locks to the microwaves, it stands still.
import { THREE, mat, type Bench } from "../bench";

export interface S { i: number[]; v: number[]; iac: number; om: number }   // bias current / I_c, voltage / I_cR, microwave amplitude and frequency
export function build(b: Bench, s0: S) {
  b.table(22, 12); b.view(-0.38, 0.34, 11.8, [0, 1.75, 0]); const Y = 1.35, nb = new THREE.MeshPhysicalMaterial({ color: 0xaab8c6, metalness: 0.85, roughness: 0.24, clearcoat: 0.6 });
  b.box(8, 0.3, 3.4, new THREE.MeshPhysicalMaterial({ color: 0x223247, roughness: 0.16, metalness: 0.3, clearcoat: 1 }), [0, Y - 0.5, 0], undefined, 0.04); b.box(8.5, 0.5, 3.9, mat.copper(), [0, Y - 0.92, 0], undefined, 0.08); b.box(3.9, 0.55, 1.3, nb, [-2.02, Y, 0], undefined, 0.05); b.box(3.9, 0.55, 1.3, nb, [2.02, Y, 0], undefined, 0.05); const gap = b.box(0.13, 0.62, 1.36, mat.glass(0xffd27a, 0.55), [0, Y, 0], undefined, 0.01), spark = b.halo([0, Y, 0], 0xffd27a, 2.2); void gap; for (const x of [-3.9, 3.9]) b.box(0.5, 0.75, 1.5, mat.gold(), [x, Y + 0.02, 0], undefined, 0.06);
  // microwave horn above
  const horn = b.group([1.5, 4.3, -1.9]); horn.rotation.x = 0.5; const cone = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 1.05, 1.5, 4, 1, true), mat.brass()); (cone.material as any).side = THREE.DoubleSide; cone.rotation.y = Math.PI / 4; b.add(cone, undefined, horn); b.box(0.5, 0.9, 0.5, mat.brass(), [0, 1.1, 0], horn); b.rod([1.5, 0, -3.4], [1.5, 5.3, -3.4], 0.1, mat.steel()); b.rod([1.5, 5.2, -3.4], [1.5, 5.2, -2.3], 0.08, mat.steel()); const waves = Array.from({ length: 5 }, () => { const r = b.ring(1, 0.02, mat.glow(0xffb43a, 1.2), [0, 0, 0]); (r.material as any).transparent = true; r.castShadow = false; return r; });
  const n = 80, cp = b.sparks(n * 2, 0.24, 0x8fd4ff), P = Array.from({ length: n }, () => ({ u: Math.random(), z: Math.random() - 0.5, y: Math.random() - 0.5 })), mi = b.meter([-5.6, 0, -2.6], 0.3, "Current", 2.9, 1.6), mv = b.meter([5.6, 0, -3.4], -0.3, "Voltage", 2.9, 1.6); b.cable([-3.9, Y + 0.2, 0], [-4.2, 0.6, -2.5], 0.3, 0x7a2b22); b.cable([3.9, Y + 0.2, 0], [4.4, 0.6, -2.5], 0.3, 0x2b4f7a);
  const dial = b.group([0, 3.05, 0.2]), face = b.cyl(0.62, 0.05, mat.white(), [0, 0, 0], dial, "z"), hand = b.group([0, 0, 0.05], dial); void face; b.box(0.05, 0.54, 0.03, mat.paint(0xd1495b), [0, 0.24, 0], hand, 0.01); b.ring(0.64, 0.05, mat.steel(), [0, 0, 0], dial, "z"); b.rod([0, Y + 0.3, 0.2], [0, 2.45, 0.2], 0.03, mat.steel()); b.tag([-0.6, 3.05, 0.2], "Phase", 14); b.tag([-2, Y + 0.3, 0.4], "Superconductor", 26); b.tag([0, Y - 0.1, 0.7], "Thin barrier", -40); b.tag([1.5, 3.6, -1.4], "Microwaves", -30, () => s.iac > 0);
  let s = s0, k = 0, dir = 1, ph = 0, hold = 0;
  return {
    update(q: S) { s = q; waves.forEach((w) => (w.visible = q.iac > 0.02)); },
    tick(t: number, dt: number) {
      if (!s.i.length) return; k += dt * 9 * dir; if (k > s.i.length - 1) { k = s.i.length - 1; dir = -1; } if (k < 0) { k = 0; if ((hold += dt) > 0.6) { hold = 0; dir = 1; } } const j = Math.floor(k), I = s.i[j], V = s.v[j], st = Math.round(V / s.om), lock = V < 0.004 || (s.iac > 0.02 && st > 0 && Math.abs(V - st * s.om) < 0.02);
      ph += dt * V * 3 + (V < 0.004 ? 0 : 0); hand.rotation.z = -(V < 0.004 ? Math.asin(Math.min(1, I)) : ph); spark.material.opacity = 0.2 + 0.45 * Math.min(1, V) + 0.12 * Math.sin(t * 20) * Math.min(1, V);
      mi.say(`${I.toFixed(2)} I_c`, "swept up and down"); mv.say(V < 0.004 ? "0" : `${V.toFixed(2)} I_cR`, V < 0.004 ? "supercurrent: no voltage" : lock ? `locked: step ${st}` : "running", lock ? "#8fe6b5" : "#ffc38a");
      P.forEach((p, i) => { p.u = (p.u + dt * (0.05 + 0.16 * I)) % 1; const x = -3.7 + 7.4 * p.u, w = 0.09; cp.put(2 * i, x - w, Y + 0.3 + p.y * 0.05, p.z * 1.1); cp.put(2 * i + 1, x + w, Y + 0.3 + p.y * 0.05, p.z * 1.1 + 0.05); }); cp.sync();
      waves.forEach((w, i) => { const u = (t * 0.25 * (0.6 + s.om) + i / 5) % 1; w.position.set(1.5 - 1.5 * u, 3.7 - 2.2 * u, -1.6 + 1.6 * u); w.rotation.set(Math.PI / 2 + 0.55, 0, 0); w.scale.setScalar(0.5 + 0.55 * u); (w.material as any).opacity = Math.min(1, s.iac) * 0.8 * Math.sin(Math.PI * u); });
    },
  };
}
