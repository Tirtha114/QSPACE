// A crystal of spins: each arrow is one atom's magnet. The lab hands over where they sit and where they point.
import { THREE, mat, type Bench } from "../bench";

export interface S { kind: "chain" | "cube" | "sheet" | "ising"; n: number; k?: number; afm?: boolean; m?: number; disorder?: number; ang?: ArrayLike<number>; tri?: boolean; cells?: ArrayLike<number>; color?: number[]; title?: string }
const UP = 0x3fa2e6, DN = 0xf0566e, MIX = [0x3fa2e6, 0xffb43a, 0xf0566e];
export function build(b: Bench, s0: S) {
  const K = s0.kind; b.table(26, 14); const n = K === "chain" ? s0.n : K === "cube" ? 5 * 5 * 3 : s0.n * s0.n, big = K === "ising" && n > 1100, F = big ? null : b.field(n, K === "chain" ? 0.055 : K === "ising" ? 0.075 : 0.06), at = b.balls(n, K === "chain" ? 0.13 : K === "cube" ? 0.14 : 0.1, mat.gloss(0xffffff), undefined, 16), tile = K === "ising" ? new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshPhysicalMaterial({ metalness: 0.2, roughness: 0.3, clearcoat: 0.8 }), n) : null;
  if (tile) { tile.castShadow = tile.receiveShadow = true; b.add(tile); }
  if (K === "chain") { b.view(0.24, 0.24, 15.6, [0, 1.3, 0]); b.box(17.6, 0.24, 0.9, mat.black(), [0, 0.5, 0], undefined, 0.06); for (const x of [-7.6, 7.6]) b.box(0.4, 0.5, 1.3, mat.black(), [x, 0.25, 0]); }
  else if (K === "cube") { b.view(0.55, 0.42, 11.6, [0, 1.85, 0]); b.box(6.6, 0.22, 6.6, mat.black(), [0, 0.12, 0]); } else b.view(0.45, 0.72, K === "ising" ? 14 : 15, [0, 0.4, 0]);
  const wave = K === "chain" ? b.trace([[0, 0, 0], [1, 0, 0]], 0xffb43a, 0.025) : null, rnd = Array.from({ length: n }, () => [Math.random() * 6.283, Math.random() * 6.283, 0.6 + Math.random(), Math.random()]); const M = new THREE.Matrix4(), c = new THREE.Color();
  let s = s0, lift: Float32Array = new Float32Array(n);
  return {
    update(q: S) { s = q; if (K === "sheet") { const L = s.n; for (let i = 0; i < n; i++) F!.tint(i, MIX[s.tri ? ((i % L) + 2 * ((i / L) | 0)) % 3 : ((i % L) + ((i / L) | 0)) % 2 ? 2 : 0]); } },
    tick(t: number, dt: number) {
      if (K === "chain") {
        const N = s.n, D = 16.6 / (N - 1), ka = (2 * Math.PI * (s.k ?? 0)) / N, w = t * 2.6, tl = 0.44; for (let i = 0; i < N; i++) { const up = !s.afm || i % 2 === 0 ? 1 : -1, a = ka * i - (s.k ? w : 0), x = -8.3 + i * D, tx = tl * Math.cos(a) * up, tz = -tl * Math.sin(a); F!.put(i, x, 1.55 + (s.afm ? 0.1 : 0.05), 0, tx, up, tz, 1.45); F!.tint(i, up > 0 ? UP : DN); at.put(i, x, 1.55 + 0.05, 0); at.tint(i, 0xb8c4cc); }
        wave!.set(Array.from({ length: 90 }, (_, j) => { const u = ((N - 1) * j) / 89; return [-8.3 + u * D, 0.78 + 0.12 * Math.cos(ka * u - (s.k ? w : 0)), 0.56] as [number, number, number]; })); F!.sync(); at.sync();
      } else if (K === "cube") {
        const m = s.m ?? 1; let i = 0; for (let x = 0; x < 5; x++) for (let y = 0; y < 3; y++) for (let z = 0; z < 5; z++, i++) { const sg = s.afm && (x + y + z) % 2 ? -1 : 1, r = rnd[i], th = (1 - m) * 1.9 * (0.55 + 0.45 * Math.sin(t * 1.9 * r[2] + r[0])), ph = r[1] + t * (1.2 + r[3]), flip = m < 0.02 ? Math.sin(r[0] * 7 + t * 0.8 * r[2]) : 1; F!.put(i, (x - 2) * 1.25, 0.85 + y * 1.25, (z - 2) * 1.25, Math.sin(th) * Math.cos(ph), sg * Math.cos(th) * (flip < 0 ? -1 : 1), Math.sin(th) * Math.sin(ph), 1); F!.tint(i, sg > 0 ? UP : DN); at.put(i, (x - 2) * 1.25, 0.85 + y * 1.25, (z - 2) * 1.25); at.tint(i, 0xc3ccd2); } F!.sync(); at.sync();
      } else if (K === "sheet") {
        if (!s.ang) return; const L = s.n, D = 0.78; for (let i = 0; i < n; i++) { const x = i % L, z = (i / L) | 0, X = (s.tri ? x + 0.5 * z - (L - 1) * 0.75 : x - (L - 1) / 2) * D, Z = -(z - (L - 1) / 2) * D * (s.tri ? 0.866 : 1), a = s.ang[i]; F!.put(i, X, 0.42, Z, Math.cos(a), 0, -Math.sin(a), 0.66); at.put(i, X, 0.24, Z, 0.09); at.tint(i, 0x8f9ba3); } F!.sync(); at.sync();
      } else if (tile && s.cells) {
        const L = s.n, D = 9.4 / L; for (let i = 0; i < n; i++) { const up = s.cells[i] > 0 ? 1 : 0; lift[i] += (up - lift[i]) * Math.min(1, dt * 9); const h = 0.12 + (0.55 * lift[i] * 12) / Math.max(12, L * 0.6); tile.setMatrixAt(i, M.makeScale(D * 0.9, h, D * 0.9).setPosition(((i % L) - (L - 1) / 2) * D, h / 2 + 0.02, (((i / L) | 0) - (L - 1) / 2) * D)); tile.setColorAt(i, c.set(0x223340).lerp(new THREE.Color(0x4db1f2), lift[i])); } tile.instanceMatrix.needsUpdate = true; if (tile.instanceColor) tile.instanceColor.needsUpdate = true;
      }
    },
  };
}
