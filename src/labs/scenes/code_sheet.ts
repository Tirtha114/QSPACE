// The surface code as a glowing sheet: data qubits as balls, checks as tiles that light up.
import { THREE, mat, type Bench } from "../bench";

export interface S { d: number; q: { x: number; y: number }[]; z: { x: number; y: number }[]; e: number[]; f: number[]; syn: number[] }
export function build(b: Bench, s0: S) {
  b.table(22, 14); b.view(-0.3, 0.86, 16.5, [0, 0.2, 0.2]); const n = 170, B = b.balls(n, 0.2), tiles = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 0.08, 1), new THREE.MeshBasicMaterial({ toneMapped: false }), 80), M = new THREE.Matrix4(), Q = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.PI / 4), c = new THREE.Color(); tiles.frustumCulled = false; b.add(tiles); b.box(9.4, 0.2, 9.4, mat.paint(0x161c21, 0.4), [0, 0.1, 0], undefined, 0.08); for (const x of [-4.55, 4.55]) b.box(0.12, 0.5, 9.2, mat.glow(0x4fb0f2, 0.8), [x, 0.35, 0], undefined, 0.03); const L = b.balls(80, 0.1, mat.gloss(0xffffff)); b.tag([-4.5, 0.6, 3], "Border", 24); let s = s0; const lift = new Float64Array(n);
  const X = (v: number) => (v - (s.d - 1)) * (8.2 / (2 * s.d - 1));
  return {
    update(q: S) { s = q; const u = 8.2 / (2 * q.d - 1); for (let i = 0; i < 80; i++) { if (i >= q.z.length) { tiles.setMatrixAt(i, M.makeScale(0, 0, 0)); L.off(i); continue; } const z = q.z[i], on = q.syn[i]; tiles.setMatrixAt(i, M.compose(new THREE.Vector3(X(z.x), 0.24, X(z.y)), Q, new THREE.Vector3(u * 1.2, 1, u * 1.2))); tiles.setColorAt(i, c.set(on ? 0xffa52e : 0x22333f).multiplyScalar(on ? 1.5 : 1)); L.off(i); } tiles.instanceMatrix.needsUpdate = true; if (tiles.instanceColor) tiles.instanceColor.needsUpdate = true; L.sync(); for (let i = 0; i < n; i++) if (i >= q.q.length) B.off(i); else B.tint(i, q.e[i] ? (q.f[i] ? 0xc79bff : 0xff5067) : q.f[i] ? 0x4fb0f2 : 0xdfe6ea); B.sync(); },
    tick(t: number, dt: number) { const u = 8.2 / (2 * s.d - 1), k = 1 - Math.exp(-dt * 9); s.q.forEach((q, i) => { const goal = s.e[i] ? 0.42 : s.f[i] ? 0.26 : 0; lift[i] += (goal - lift[i]) * k; B.put(i, X(q.x), 0.45 + lift[i] + (s.e[i] ? 0.03 * Math.sin(t * 6 + i) : 0), X(q.y), u * 0.29); }); B.sync(); },
  };
}
