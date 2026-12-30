// A furnace with a small hole. The light of the hole goes through a slit and a prism and falls on a screen as a spectrum.
import { THREE, mat, type Bench, type P3 } from "../bench";
import { hex, waveRGB } from "../optics";

export interface S { T: number; rgb: number; spec: number[] }
export function build(b: Bench, _s: S) {
  b.table(26, 12); b.view(0.1, 0.3, 17, [-0.4, 1.6, 0]); const H = 1.7, x0 = -5.4;
  b.box(4.2, 3.4, 3.4, mat.paint(0x8c6a56, 0.85), [x0 - 1.6, 1.7, 0], undefined, 0.12); for (let i = 0; i < 5; i++) b.box(4.24, 0.03, 3.44, mat.dark(), [x0 - 1.6, 0.5 + i * 0.62, 0], undefined, 0.01);
  b.cyl(0.62, 0.22, mat.steel(), [x0 + 0.55, H, 0], undefined, "x"); const hole = mat.glow(0xffa040, 2), core = b.cyl(0.3, 0.26, hole, [x0 + 0.56, H, 0], undefined, "x"); core.castShadow = false;
  const halo = b.halo([x0 + 0.9, H, 0], 0xffa040, 3), beam = b.beam([x0 + 0.7, H, 0], [1.4, H, 0], 0xffa040, 0.06);
  b.box(0.1, 1.5, 1.7, mat.black(), [-2.1, H, -1.0], undefined, 0.02); b.box(0.1, 1.5, 1.7, mat.black(), [-2.1, H, 1.0], undefined, 0.02); b.post(-2.1, -1.0, H - 0.7); b.post(-2.1, 1.0, H - 0.7);
  const tri = new THREE.Shape(); tri.moveTo(-0.9, -0.55); tri.lineTo(0.9, -0.55); tri.lineTo(0, 0.95); tri.closePath(); const pr = b.mesh(new THREE.ExtrudeGeometry(tri, { depth: 1.3, bevelEnabled: false }), mat.glass(0xd8efff, 0.42), [1.7, H - 0.05, 0.65]); pr.rotation.x = -Math.PI / 2; pr.rotation.z = 0.35; b.cyl(1.1, 0.14, mat.black(), [1.7, H - 0.12, 0]); b.post(1.7, 0, H - 0.2);
  const n = 24, xs = 7.4, at = (i: number): P3 => [xs, H, -0.4 - (i / (n - 1)) * 3.1 + 0], rays = Array.from({ length: n }, (_, i) => b.beam([1.8, H, -0.1], at(i), hex(waveRGB(380 + (370 * (n - 1 - i)) / (n - 1))), 0.022));
  const wall = b.box(0.12, 2.4, 4.6, mat.paint(0x171c20, 0.9), [xs + 0.12, H, -1.9], undefined, 0.02); wall.castShadow = false; b.post(xs + 0.3, -3.4, H - 1.1); b.post(xs + 0.3, -0.4, H - 1.1);
  const stripes = Array.from({ length: n }, (_, i) => { const m = new THREE.MeshBasicMaterial({ color: 0, toneMapped: false, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }), q = new THREE.Mesh(new THREE.PlaneGeometry(0.15, 1.5), m); q.position.set(xs + 0.05, H, at(i)[2]); q.rotation.y = -Math.PI / 2; b.add(q); return m; });
  const m = b.meter([x0 - 1.4, 3.4, 0.2], 0.2, "Thermometer", 2.8, 1.5); b.tag([x0 - 2.4, 3.1, 1.7], "Oven", 24); b.tag([1.7, H + 0.3, 0.4], "Prism", 40); b.tag([xs, H + 1.1, -1.9], "Screen", 20);
  const c = new THREE.Color(); let T = 3000;
  return {
    update(s: S) {
      T = s.T; const k = Math.min(1, ((s.T - 500) / 2600) ** 1.4); c.set(s.rgb); hole.color.copy(c).multiplyScalar(0.25 + 2.4 * k); halo.material.color.copy(c); beam.tint(s.rgb).power(0.05 + 0.85 * k); m.say(`${s.T.toFixed(0)} K`, `${(s.T - 273).toFixed(0)} °C`, s.T > 1700 ? "#ffd9a0" : "#ffab8a");
      rays.forEach((r, i) => { const v = (s.spec[n - 1 - i] ?? 0) * k; r.power(0.32 * v); stripes[i].color.set(hex(waveRGB(380 + (370 * (n - 1 - i)) / (n - 1)))).multiplyScalar(1.15 * v); });
    },
    tick(t: number) { halo.material.opacity = Math.min(1, ((T - 500) / 2600) ** 1.4) * (0.8 + 0.06 * Math.sin(t * 9) * Math.sin(t * 5.3)); },
  };
}
