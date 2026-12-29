// Vortices in a type II superconductor: tubes of magnetic flux, each with a current running round it, on the lattice the lab computes.
import { THREE, mat, type Bench } from "../bench";

export interface S { a: number; ang: number; B: number }   // spacing (nm), lattice angle (degrees), field (T)
export function build(b: Bench, s0: S) {
  b.table(22, 12); b.view(0.5, 0.52, 11, [0, 1.35, 0]); const W = 6.2, D = 4.6, Y = 1.2, SC = W / 150, MAX = 90; b.box(W + 0.7, 0.4, D + 0.7, mat.copper(), [0, 0.5, 0], undefined, 0.08); b.box(W, 0.55, D, new THREE.MeshPhysicalMaterial({ color: 0x1c2a3a, roughness: 0.18, metalness: 0.4, clearcoat: 1 }), [0, Y - 0.28, 0], undefined, 0.03); for (const x of [-2.6, 2.6]) for (const z of [-1.8, 1.8]) b.cyl(0.12, 0.3, mat.black(), [x, 0.15, z]);
  const tube = new THREE.InstancedMesh((() => { const p: THREE.Vector2[] = []; for (let i = 0; i <= 26; i++) { const h = i / 26; p.push(new THREE.Vector2(0.16 + 0.26 * h * h, h)); } return new THREE.LatheGeometry(p, 24); })(), new THREE.MeshPhysicalMaterial({ color: 0xffb43a, transparent: true, opacity: 0.36, roughness: 0.2, emissive: 0xff9a1a, emissiveIntensity: 0.5, side: THREE.DoubleSide, depthWrite: false }), MAX), core = new THREE.InstancedMesh(new THREE.CylinderGeometry(1, 1, 0.02, 28), new THREE.MeshBasicMaterial({ color: 0xffd27a, toneMapped: false }), MAX), spin = b.sparks(MAX * 8, 0.16, 0x7fd0ff); for (const o of [tube, core]) { o.frustumCulled = false; b.add(o); }
  const m = b.meter([-4.9, 0, -2.4], 0.45, "Distance between vortices", 3.3, 1.6), P: [number, number][] = [], M = new THREE.Matrix4(); let s = s0, r = 0.2; b.tag([0.2, Y + 1.5, 0], "Flux tubes: one Φ₀ each", 26); b.tag([W / 2 - 0.4, Y, D / 2 - 0.3], "Superconductor", 26);
  return {
    update(q: S) {
      s = q; P.length = 0; const a = q.a * SC, t = (q.ang * Math.PI) / 180; r = Math.min(0.2, a * 0.2); for (let i = -40; i <= 40; i++) for (let j = -40; j <= 40; j++) { const x = i * a + j * a * Math.cos(t), z = j * a * Math.sin(t); if (Math.abs(x) < W / 2 - r * 1.4 && Math.abs(z) < D / 2 - r * 1.4) P.push([x, z]); } P.sort((u, v) => Math.hypot(...u) - Math.hypot(...v)); P.length = Math.min(P.length, MAX);
      for (let i = 0; i < MAX; i++) { if (i >= P.length) { M.makeScale(0, 0, 0); tube.setMatrixAt(i, M); core.setMatrixAt(i, M); continue; } const [x, z] = P[i]; tube.setMatrixAt(i, M.makeScale(r / 0.18, 1.5, r / 0.18).setPosition(x, Y, z)); core.setMatrixAt(i, M.makeScale(r * 0.85, 1, r * 0.85).setPosition(x, Y + 0.01, z)); } tube.instanceMatrix.needsUpdate = core.instanceMatrix.needsUpdate = true; m.say(`${q.a.toFixed(1)} nm`, `at ${q.B.toFixed(1)} tesla`, "#ffd08a");
    },
    tick(t: number) { for (let i = 0; i < MAX; i++) for (let k = 0; k < 8; k++) { const j = 8 * i + k; if (i >= P.length) { spin.off(j); continue; } const a = (k * Math.PI) / 4 + t * 2.4, R = r * 1.55; spin.put(j, P[i][0] + R * Math.cos(a), Y + 0.05, P[i][1] + R * Math.sin(a)); } spin.sync(); },
  };
}
