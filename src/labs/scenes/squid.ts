// A SQUID: a superconducting loop with two weak spots. The flux through the hole decides how much current the two arms can carry together.
import { THREE, mat, type Bench, type P3 } from "../bench";

export interface S { asym: number; dc: boolean }
export function build(b: Bench, s0: S) {
  b.table(22, 12); b.view(0.36, 0.58, 12, [0, 1.35, 0]); const Y = 1.05, nb = new THREE.MeshPhysicalMaterial({ color: 0xb4c1cd, metalness: 0.85, roughness: 0.22, clearcoat: 0.6 });
  b.box(9.4, 0.26, 5, new THREE.MeshPhysicalMaterial({ color: 0x1e2d42, roughness: 0.15, metalness: 0.3, clearcoat: 1 }), [0, Y - 0.35, 0], undefined, 0.04); b.box(9.8, 0.4, 5.4, mat.copper(), [0, Y - 0.72, 0], undefined, 0.08);
  const loop = b.group([0, Y, 0]), wide = b.group([0, Y, 0]); for (const sg of [-1, 1]) { b.box(2.2, 0.34, 0.9, nb, [sg * 3.0, 0, 0], loop); b.box(0.75, 0.34, 3.6, nb, [sg * 1.8, 0, 0], loop, 0.06); for (const z of [-1, 1]) b.box(1.36, 0.34, 0.7, nb, [sg * 0.76, 0, z * 1.45], loop, 0.04); b.box(3.6, 0.34, 3.6, nb, [sg * 1.9, 0, 0], wide, 0.06); } const J = [-1, 1].map((z) => { const g = b.box(0.13, 0.42, 0.76, mat.glass(0xffd27a, 0.6), [0, 0, z * 1.45], loop, 0.01), h = b.halo([0, 0.25, z * 1.45], 0xffd27a, 1.5, loop); return { g, h }; }); b.box(0.13, 0.42, 3.66, mat.glass(0xffd27a, 0.6), [0, 0, 0], wide, 0.01);
  const flux = Array.from({ length: 9 }, (_, i) => { const a = b.arrow(0xffb43a, 1.5, 0.05); a.at([((i % 3) - 1) * 0.6, Y + 0.45, (Math.floor(i / 3) - 1) * 0.62]); return a; }), coil = b.coil(1.75, 0.5, 5, [0, Y + 2.05, 0], "y", 0.05); void coil; for (const x of [-1.75, 1.75]) b.rod([x, Y, -2.2], [x, Y + 2.05, -0.4], 0.03, mat.steel());
  const m = b.meter([-4.3, 0, -4], 0.25, "Largest supercurrent", 3.2, 1.6), mf = b.meter([4.3, 0, -4], -0.25, "Flux through it", 3.2, 1.6), path = (z: number): P3[] => [[-4, Y + 0.25, 0], [-2.2, Y + 0.25, 0], [-1.75, Y + 0.25, z * 0.8], [-1.2, Y + 0.25, z * 1.45], [1.2, Y + 0.25, z * 1.45], [1.75, Y + 0.25, z * 0.8], [2.2, Y + 0.25, 0], [4, Y + 0.25, 0]], cu = [-1, 1].map((z) => new THREE.CatmullRomCurve3(path(z).map((p) => new THREE.Vector3(...p)))), n = 60, sp = b.sparks(n * 2, 0.28), v = new THREE.Vector3();
  b.tag([0, Y + 0.2, 1.45], "Junction 1", -36, () => s.dc); b.tag([0, Y + 0.2, -1.45], "Junction 2", 40, () => s.dc); b.tag([0, Y + 2.3, 0], "Field coil", 16); let s = s0;
  return {
    update(q: S) { s = q; loop.visible = q.dc; wide.visible = !q.dc; },
    tick(t: number, dt: number) {
      void dt; const f = 2.6 * Math.sin(t * 0.22), i1 = 0.5 * (1 + s.asym), i2 = 0.5 * (1 - s.asym), I = s.dc ? Math.sqrt((i1 - i2) ** 2 + 4 * i1 * i2 * Math.cos(Math.PI * f) ** 2) : Math.abs(f) < 1e-3 ? 1 : Math.abs(Math.sin(Math.PI * f) / (Math.PI * f)); flux.forEach((a) => a.aim(0, f >= 0 ? 1 : -1, 0, 0.04 + 0.4 * Math.abs(f))); m.say(`${I.toFixed(2)} I₀`, s.dc ? (I > 0.9 ? "arms work together" : I < 0.15 + s.asym ? "arms cancel" : "partly out of step") : "one wide junction", I > 0.5 ? "#8fe6b5" : "#ff9aa6"); mf.say(`${f.toFixed(2).replace("-", "−")} Φ₀`, "swept slowly", "#ffd08a"); J.forEach((j, i) => (j.h.material.opacity = 0.15 + 0.75 * I * (i ? i1 : i2) * 1.6));
      for (let i = 0; i < 2 * n; i++) { const a = i % 2, u = ((i / (2 * n)) + t * 0.09) % 1, on = Math.random() < 1; if (!on) continue; if (s.dc) cu[a].getPointAt(u, v); else v.set(-4 + 8 * u, Y + 0.26, (((i * 37) % 100) / 50 - 1) * 1.6 * Math.min(1, Math.max(0.25, 2.2 - Math.abs(8 * u - 4) * 0.5))); sp.put(i, v.x, v.y, v.z); sp.tint(i, 0x8fd4ff, 0.15 + 1.1 * I); } sp.sync();
    },
  };
}
