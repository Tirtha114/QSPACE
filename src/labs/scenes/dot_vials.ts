// Six vials of quantum dots under a UV lamp, and one enlarged dot in front.
import { THREE, mat, type Bench } from "../bench";

export interface S { rgb: number; R: number; row: number[] }
export function build(b: Bench, s0: S) {
  b.table(22, 12); b.view(0.0, 0.26, 12.2, [0, 1.6, 0]); const V = Array.from({ length: 6 }, (_, i) => { const x = -4 + i * 1.6, m = new THREE.MeshPhysicalMaterial({ color: 0x222222, emissive: 0x22ff66, emissiveIntensity: 1.1, transparent: true, opacity: 0.88, roughness: 0.2 }); b.cyl(0.48, 1.6, mat.glass(0xe6f4ff, 0.22), [x, 1.0, -1.6]); b.cyl(0.43, 1.2, m, [x, 0.8, -1.6]); b.cyl(0.34, 0.3, mat.black(), [x, 1.95, -1.6]); return { m, h: b.halo([x, 0.9, -1.3], 0x22ff66, 2.6) }; }); b.box(10, 0.16, 1.4, mat.black(), [0, 0.08, -1.6]); b.box(9, 0.3, 0.4, mat.paint(0x2a2150, 0.4), [0, 3.6, -1.6], undefined, 0.08); const uv = mat.glow(0x7a4dff, 1.6); b.box(8.6, 0.06, 0.24, uv, [0, 3.42, -1.6], undefined, 0.02); for (const x of [-4.6, 4.6]) b.rod([x, 0, -1.9], [x, 3.6, -1.7], 0.05, mat.steel()); b.halo([0, 3.3, -1.6], 0x7a4dff, 4).material.opacity = 0.35;
  const n = 420, A = b.balls(n, 0.09, mat.gloss(0xffffff), undefined, 14), c = new THREE.Color(), pts: number[][] = []; for (let x = -9; x <= 9; x++) for (let y = -9; y <= 9; y++) for (let z = -9; z <= 9; z++) if ((x + y + z) % 2 === 0) pts.push([x, y, z, x * x + y * y + z * z]); pts.sort((p, q) => p[3] - q[3]); const halo = b.halo([0, 1.7, 2], 0x44ff66, 4); b.tag([0, 0.75, 2.2], "One dot, enlarged", -20); b.tag([-4, 2.1, -1.6], "small", 16); b.tag([4, 2.1, -1.6], "large", 16); let s = s0;
  return {
    update(q: S) { s = q; q.row.forEach((r, i) => { V[i].m.emissive.set(r); V[i].m.color.set(r).multiplyScalar(0.3); V[i].h.material.color.set(r); V[i].h.material.opacity = 0.4; }); halo.material.color.set(q.rgb); const k = Math.round(20 + (n - 20) * Math.min(1, (q.R / 6) ** 3 * 2.2)), g = 0.115; for (let i = 0; i < n; i++) { if (i >= k) { A.off(i); continue; } const p = pts[i]; A.put(i, p[0] * g, 1.7 + p[1] * g, 2 + p[2] * g, 0.085); c.set(q.rgb).lerp(new THREE.Color((p[0] & 1) ? 0xffffff : 0x303840), 0.42); A.tint(i, c); } A.sync(); },
    tick(t: number) { A.obj.rotation.y = 0; halo.material.opacity = 0.42 + 0.05 * Math.sin(t * 2.4); void s; },
  };
}
