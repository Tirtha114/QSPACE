// A complex wave drawn as what it is: at each place, an arrow (Re ψ, Im ψ) turning about the axis. The landscape below is the potential.
import { THREE, mat, type Bench } from "../bench";

/** frames[f] holds re, im, re, im … at the points x (−1 to 1); V is the potential from 0 to 1; loop: start again without a pause. */
export interface S { x: number[]; frames: ArrayLike<number>[]; V: number[]; amp: number; fps: number; loop: boolean; id: string; walls?: boolean }
const W = 8.4, Y = 2.1;
export function build(b: Bench, s0: S) {
  b.table(26, 12); b.view(0.42, 0.3, 14.2, [0, 1.55, 0]); const MAX = 900, axis = b.rod([-W - 0.4, Y, 0], [W + 0.4, Y, 0], 0.02, mat.steel()); axis.castShadow = false; for (const x of [-W - 0.5, W + 0.5]) { b.box(0.16, 3.6, 1.6, mat.black(), [x, 1.8, 0]); b.ring(0.75, 0.04, mat.steel(), [x, Y, 0], undefined, "x"); }
  // spokes from the axis to the tip of ψ, coloured by phase, and a bright line along the tips
  const pos = new Float32Array(MAX * 6), col = new Float32Array(MAX * 6), g = new THREE.BufferGeometry(), idx: number[] = []; for (let i = 0; i + 1 < MAX; i++) idx.push(2 * i, 2 * i + 1, 2 * i + 2, 2 * i + 1, 2 * i + 3, 2 * i + 2); g.setIndex(idx); g.setAttribute("position", new THREE.BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.BufferAttribute(col, 3));
  const fan = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.5, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false })); fan.frustumCulled = false; b.add(fan); const tips = b.sparks(MAX, 0.16), shade = b.sparks(MAX, 0.22);
  let land: THREE.Mesh | null = null; const glass = new THREE.MeshPhysicalMaterial({ color: 0xffb43a, transparent: true, opacity: 0.34, roughness: 0.15, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false }); let s = s0, f = 0, hold = 0, id = ""; const hue = new THREE.Color(), STOPS = [0x338fc7, 0x8a5ee0, 0xe8455c, 0xd9922a, 0x35b689, 0x338fc7].map((c) => new THREE.Color(c));
  b.tag([-W * 0.86, Y, 0], "Real part: up and down", 74); b.tag([W * 0.86, Y, 0.9], "Imaginary part: towards you", 60);
  return {
    update(q: S) {
      s = q; if (!q.x.length || q.id === id) return; id = q.id; f = 0; if (land) { land.geometry.dispose(); land.removeFromParent(); land = null; }
      // one block of glass for each stretch where the potential is not zero
      const parts: THREE.Shape[] = []; let sh: THREE.Shape | null = null; const n = q.x.length, hi = (i: number) => 1.5 * Math.min(1.35, q.V[i] ?? 0); for (let i = 0; i < n; i++) { const on = (q.V[i] ?? 0) > 0.004; if (on && !sh) { sh = new THREE.Shape(); sh.moveTo(q.x[i] * W, 0); } if (on) sh!.lineTo(q.x[i] * W, hi(i)); if (sh && (!on || i === n - 1)) { sh.lineTo(q.x[on ? i : i - 1] * W, 0); sh.closePath(); parts.push(sh); sh = null; } }
      if (parts.length) { land = new THREE.Mesh(new THREE.ExtrudeGeometry(parts, { depth: 2.2, bevelEnabled: false }), glass); land.position.set(0, 0.02, -1.1); land.castShadow = true; b.add(land); }
    },
    tick(_t: number, dt: number) {
      const F = s.frames; if (!F.length) return; const last = F.length - 1; if (f >= last && !s.loop) { hold += dt; if (hold > 1) { hold = 0; f = 0; } } else f += dt * s.fps; if (s.loop) f %= F.length; else f = Math.min(f, last);
      const a = F[Math.floor(f)], c = F[s.loop ? (Math.floor(f) + 1) % F.length : Math.min(last, Math.floor(f) + 1)], u = f - Math.floor(f), step = Math.max(1, Math.ceil(s.x.length / MAX)), n = Math.min(MAX, Math.floor(s.x.length / step)), k = 1.45 / (s.amp || 1);
      for (let i = 0; i < MAX; i++) { const j = Math.min(i, n - 1) * step, ma = Math.hypot(a[2 * j], a[2 * j + 1]), mc = Math.hypot(c[2 * j], c[2 * j + 1]), pa = Math.atan2(a[2 * j + 1], a[2 * j]), pd = Math.atan2(c[2 * j + 1], c[2 * j]) - pa, mm = ma + (mc - ma) * u, pp = pa + Math.atan2(Math.sin(pd), Math.cos(pd)) * u, re = mm * Math.cos(pp), im = mm * Math.sin(pp), x = s.x[j] * W, m = Math.hypot(re, im) / (s.amp || 1), ph = ((((Math.atan2(im, re) + Math.PI) / (2 * Math.PI)) % 1) + 1) % 1, q = ph * 5, w = Math.min(4, Math.floor(q)); hue.copy(STOPS[w]).lerp(STOPS[w + 1], q - w); pos.set([x, Y, 0, x, Y + re * k, im * k], 6 * i); const e = 0.35 + 0.9 * Math.min(1, m); col.set([hue.r * 0.15, hue.g * 0.15, hue.b * 0.15, hue.r * e, hue.g * e, hue.b * e], 6 * i); if (i < n && m > 0.012) { tips.put(i, x, Y + re * k, im * k); tips.tint(i, hue, 0.6 + 1.2 * Math.min(1, m)); shade.put(i, x, 0.04, 0); shade.tint(i, 0x58b9ff, 0.5 * m * m); } else { tips.off(i); shade.off(i); } }
      g.attributes.position.needsUpdate = g.attributes.color.needsUpdate = true; tips.sync(); shade.sync();
    },
  };
}
