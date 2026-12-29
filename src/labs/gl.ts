// Shared WebGL for the labs. One renderer draws every 3D view on the page and copies the result into that view's own
// canvas, so a chapter can hold any number of views (browsers allow only a handful of WebGL contexts).
// Loaded only when a page shows a 3D view: see `loadGL` in kit.ts.
import * as THREE from "three";
import { LineSegments2 } from "three/examples/jsm/lines/LineSegments2.js";
import { LineSegmentsGeometry } from "three/examples/jsm/lines/LineSegmentsGeometry.js";
import { LineMaterial } from "three/examples/jsm/lines/LineMaterial.js";
import { scr, type View3D, type V3 } from "./kit";

let R: THREE.WebGLRenderer | null = null, ENV: THREE.Texture | null = null;

/** The one renderer. Throws if the browser has no WebGL; callers fall back to the flat drawing. */
export function renderer(): THREE.WebGLRenderer {
  if (R) return R;
  R = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
  R.setPixelRatio(1);
  R.setSize(16, 16, false);
  R.toneMapping = THREE.ACESFilmicToneMapping;
  R.toneMappingExposure = 1.05;
  R.shadowMap.enabled = true;
  R.shadowMap.type = THREE.PCFShadowMap;
  R.setScissorTest(true);
  ENV = studio(R);
  return R;
}
/** A dark studio with a few soft light boxes: what the metal, glass and lacquer in every scene reflect. */
export function studio(r: THREE.WebGLRenderer) {
  const s = new THREE.Scene();
  s.add(new THREE.Mesh(new THREE.BoxGeometry(20, 20, 20), new THREE.MeshBasicMaterial({ color: 0x1d262e, side: THREE.BackSide })));
  const lamp = (w: number, h: number, p: V3, power: number, tint = 0xffffff) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(tint).multiplyScalar(power), side: THREE.DoubleSide }));
    m.position.set(...p); m.lookAt(0, 0, 0); s.add(m);
  };
  lamp(10, 6, [0, 9.5, 1], 9); lamp(3.4, 10, [-9, 2.5, 4], 7, 0xffefdc); lamp(2.4, 9, [9, 3, 2], 6, 0xcfe4ff);
  lamp(9, 1.6, [0, 3.5, -9.4], 5, 0xbcd8ff); lamp(6, 3, [2, 5, 9.4], 5); lamp(18, 18, [0, -9.8, 0], 0.12);
  const p = new THREE.PMREMGenerator(r), t = p.fromScene(s, 0.025).texture;
  p.dispose();
  return t;
}
export const env = () => { renderer(); return ENV!; };
/** Free a light's shadow map; three.js makes a new one the next time it is needed. */
export function dropShadow(s: any) { if (!s.map) return; s.map.depthTexture?.dispose(); s.map.dispose(); s.map = null; }

/** Height of the view being drawn ÷ height of the shared canvas: three.js sizes points by the second, they should follow the first. */
export const frame = { k: 1 };
/** Draw `scene` at w × h pixels and copy it onto a 2D canvas, stretched to W × H if that is given. */
export function paint(scene: THREE.Scene, camera: THREE.Camera, g: CanvasRenderingContext2D, w: number, h: number, W = w, H = h) {
  const r = renderer(), c = r.domElement;
  if (c.width < w || c.height < h) r.setSize(Math.max(c.width, w), Math.max(c.height, h), false);
  frame.k = h / c.height;
  r.setViewport(0, 0, w, h); r.setScissor(0, 0, w, h);
  r.setClearColor(0x000000, 0); r.clear();
  r.render(scene, camera);
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.clearRect(0, 0, W, H); g.imageSmoothingQuality = "high";
  g.drawImage(c, 0, c.height - h, w, h, 0, 0, W, H);
}

// ------------------------------------------------------------------ colours
const probe = new THREE.Color();
/** CSS colour (hex, rgb, rgba, hsl) → [Color, alpha], after the change to dark-screen colours. */
export function tint(css: string, raw = false): [THREE.Color, number] {
  const s = raw ? css : scr(css), m = s.match(/^rgba?\(([^)]+)\)/);
  if (m) { const v = m[1].split(/[ ,/]+/).map(Number); return [new THREE.Color().setRGB(v[0] / 255, v[1] / 255, v[2] / 255, THREE.SRGBColorSpace), v[3] ?? 1]; }
  return [probe.set(s).clone(), 1];
}

// ------------------------------------------------------------------ reusable pieces
/** Bright on its rim, clear in the middle: the edge of a glass ball or a soft beam. */
export const rim = (color: THREE.ColorRepresentation, power = 2.6, gain = 1, inside = false) => new THREE.ShaderMaterial({
  uniforms: { c: { value: new THREE.Color(color) }, p: { value: power }, k: { value: gain } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
  side: inside ? THREE.BackSide : THREE.FrontSide,
  vertexShader: "varying vec3 n,v;void main(){vec4 q=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-q.xyz);gl_Position=projectionMatrix*q;}",
  fragmentShader: "uniform vec3 c;uniform float p,k;varying vec3 n,v;void main(){float f=pow(1.-abs(dot(normalize(n),normalize(v))),p);gl_FragColor=vec4(c*k*f,f);\n#include <colorspace_fragment>\n}",
});
export const UP = new THREE.Vector3(0, 1, 0);
/** Lay a unit-height cylinder or cone (axis y) from a to b. */
export function span(m: THREE.Object3D, a: THREE.Vector3, b: THREE.Vector3) {
  const d = b.clone().sub(a), L = d.length();
  m.position.copy(a).addScaledVector(d, 0.5); m.scale.y = Math.max(L, 1e-6);
  if (L > 1e-9) m.quaternion.setFromUnitVectors(UP, d.divideScalar(L));
  return m;
}
/** Free the shapes of a part that is being rebuilt. Materials are left to the garbage collector: disposing the last one of a kind
    would throw its compiled shader away, and compiling it again makes every change stutter. */
export const dispose = (o: THREE.Object3D) => o.traverse((x: any) => { x.geometry?.dispose?.(); if (x.isInstancedMesh) x.dispose(); });

// ------------------------------------------------------------------ the GL version of View3D
const BALL = new THREE.SphereGeometry(1, 40, 28), DOT = new THREE.SphereGeometry(1, 14, 10), ROD = new THREE.CylinderGeometry(1, 1, 1, 20), CONE = new THREE.ConeGeometry(1, 1, 28);
/** physics axes (x, y, z up) → three.js axes (y up) */
const T = (p: V3) => new THREE.Vector3(p[0], p[2], -p[1]);

export class GLView {
  scene = new THREE.Scene(); cam: THREE.PerspectiveCamera; body = new THREE.Group(); stand = new THREE.Group(); v: View3D; key: THREE.DirectionalLight;
  constructor(v: View3D) {
    this.v = v;
    this.scene.environment = env(); this.scene.environmentIntensity = 0.75;
    this.cam = new THREE.PerspectiveCamera(22, 1, 0.1, 60);
    this.key = new THREE.DirectionalLight(0xfff1de, 2.2); this.key.position.set(-3, 6, 4); this.key.castShadow = true;
    Object.assign(this.key.shadow.camera, { left: -2.4, right: 2.4, top: 2.4, bottom: -2.4, near: 1, far: 14 });
    this.key.shadow.mapSize.set(1024, 1024); this.key.shadow.bias = -0.0008; this.key.shadow.normalBias = 0.02; this.key.shadow.radius = 5;
    const back = new THREE.DirectionalLight(0x8fc4ff, 1.4); back.position.set(4, 2, -5);
    this.scene.add(this.key, back, this.body, this.stand);
    if (v.sphere) this.globe(); else this.floor();
  }
  /** A glass ball on a turned metal foot. */
  private globe() {
    const g = this.stand, add = (geo: THREE.BufferGeometry, m: THREE.Material, y = 0) => { const q = new THREE.Mesh(geo, m); q.position.y = y; g.add(q); return q; };
    add(new THREE.SphereGeometry(1, 72, 48), rim(0x6fb6e8, 2.2, 0.5, true)).renderOrder = -3;
    add(new THREE.SphereGeometry(1, 72, 48), new THREE.MeshPhysicalMaterial({ color: 0xffffff, transparent: true, opacity: 0.07, roughness: 0.04, metalness: 0, envMapIntensity: 2.6, depthWrite: false })).renderOrder = 5;
    add(new THREE.SphereGeometry(1.002, 72, 48), rim(0x9fd2f5, 3.4, 0.75)).renderOrder = 6;
    const wire = (r: number, tube: number, o: number) => new THREE.Mesh(new THREE.TorusGeometry(r, tube, 8, 128), new THREE.MeshBasicMaterial({ color: 0x9cc7e6, transparent: true, opacity: o, depthWrite: false }));
    const eq = wire(1, 0.0055, 0.75); eq.rotation.x = Math.PI / 2; g.add(eq);
    for (const la of [-60, -30, 30, 60]) { const c = wire(Math.cos((la * Math.PI) / 180), 0.0025, 0.22); c.rotation.x = Math.PI / 2; c.position.y = Math.sin((la * Math.PI) / 180); g.add(c); }
    for (let k = 0; k < 6; k++) { const c = wire(1, 0.0025, k % 3 ? 0.16 : 0.4); c.rotation.y = (k * Math.PI) / 6; g.add(c); }
    const steel = new THREE.MeshStandardMaterial({ color: 0xc9d3da, metalness: 1, roughness: 0.28 });
    for (const [d, L] of [[[1, 0, 0], 1.18], [[0, 1, 0], 1.18], [[0, 0, 1], 1.18]] as [V3, number][]) {
      const r = new THREE.Mesh(ROD, steel); r.scale.set(0.006, 1, 0.006); span(r, T([-d[0], -d[1], -d[2]] as V3), T([d[0] * L, d[1] * L, d[2] * L] as V3)); g.add(r);
    }
    const foot = new THREE.Mesh(new THREE.LatheGeometry([[0, -1.62], [0.62, -1.62], [0.64, -1.6], [0.64, -1.57], [0.6, -1.55], [0.2, -1.53], [0.1, -1.46], [0.075, -1.3], [0.1, -1.12], [0.2, -1.015], [0.24, -0.975], [0.2, -0.985], [0, -1.003]].map(([x, y]) => new THREE.Vector2(x, y)), 72),
      new THREE.MeshStandardMaterial({ color: 0x8d979e, metalness: 1, roughness: 0.34 }));
    foot.receiveShadow = true; g.add(foot);
    const led = new THREE.Mesh(new THREE.TorusGeometry(0.625, 0.006, 8, 96), new THREE.MeshBasicMaterial({ color: 0x59c7ff })); led.rotation.x = Math.PI / 2; led.position.y = -1.6; g.add(led);
    this.ground(-1.63);
  }
  private floor() { this.ground(-1.45); }
  private ground(y: number) {
    const m = new THREE.Mesh(new THREE.CircleGeometry(3.4, 64), new THREE.ShadowMaterial({ opacity: 0.55, color: 0x000000 }));
    m.rotation.x = -Math.PI / 2; m.position.y = y; m.receiveShadow = true; this.stand.add(m);
  }

  /** Rebuild the scene from the view's list of items. */
  build() {
    dispose(this.body); this.body.clear();
    const px = 1 / (this.v.size * 0.33), G = this.body;
    const segs = new Map<string, { w: number; a: number; pos: number[]; col: number[] }>();
    const dot = new THREE.Matrix4(), q0 = new THREE.Quaternion();
    const spheres = (P: V3[], cols: string[], r: (i: number) => number, geo: THREE.BufferGeometry, mat: THREE.Material, shadow: boolean) => {
      if (!P.length) return;
      const m = new THREE.InstancedMesh(geo, mat, P.length); m.userData.keep = false;
      P.forEach((p, i) => { m.setMatrixAt(i, dot.compose(T(p), q0, new THREE.Vector3().setScalar(r(i)))); m.setColorAt(i, tint(cols[i])[0]); });
      m.castShadow = shadow; m.receiveShadow = shadow; m.frustumCulled = false; G.add(m);
    };
    for (const it of this.v.items) {
      if (it.k === "line") {
        const [c, a] = tint(it.color), key = `${it.width}|${a.toFixed(2)}`;
        const S = segs.get(key) ?? { w: it.width, a, pos: [], col: [] }; segs.set(key, S);
        const push = (u: THREE.Vector3, w: THREE.Vector3) => { S.pos.push(u.x, u.y, u.z, w.x, w.y, w.z); S.col.push(c.r, c.g, c.b, c.r, c.g, c.b); };
        const on = (it.dash?.[0] ?? 0) * px, period = on + (it.dash?.[1] ?? 0) * px;
        let run = 0;
        for (let i = 1; i < it.p.length; i++) {
          const u = T(it.p[i - 1]), w = T(it.p[i]);
          if (!it.dash) { push(u, w); continue; }
          const L = u.distanceTo(w); let s = 0;
          while (s < L - 1e-9) { const ph = run % period, step = Math.min(L - s, (ph < on ? on : period) - ph + 1e-9); if (ph < on) push(u.clone().lerp(w, s / L), u.clone().lerp(w, (s + step) / L)); s += step; run += step; }
        }
      } else if (it.k === "pts") spheres(it.p, it.colors, () => it.size * px, DOT.clone(), new THREE.MeshStandardMaterial({ roughness: 0.35, metalness: 0.1, emissive: 0xffffff, emissiveIntensity: 0.12 }), false);
      else if (it.k === "balls") {
        spheres(it.p, it.colors, (i) => it.r[i], BALL.clone(), new THREE.MeshPhysicalMaterial({ roughness: 0.22, metalness: 0.12, clearcoat: 1, clearcoatRoughness: 0.08 }), true);
        if (it.bonds.length) {
          const m = new THREE.InstancedMesh(ROD.clone(), new THREE.MeshStandardMaterial({ color: 0xb9c2c9, metalness: 0.9, roughness: 0.32 }), it.bonds.length), h = new THREE.Object3D();
          const rb = Math.max(0.012, 0.22 * Math.min(...it.r));
          it.bonds.forEach(([a, b], i) => { h.scale.set(rb, 1, rb); span(h, T(it.p[a]), T(it.p[b])); h.updateMatrix(); m.setMatrixAt(i, h.matrix); });
          m.castShadow = true; m.frustumCulled = false; G.add(m);
        }
      } else if (it.k === "arrow") {
        const a = T(it.a), b = T(it.b), L = a.distanceTo(b); if (L < 1e-3) continue;
        const [c] = tint(it.color), mat = new THREE.MeshStandardMaterial({ color: c, metalness: 0.55, roughness: 0.25, emissive: c, emissiveIntensity: 0.28 });
        const r = it.width * 0.0062, head = Math.min(0.17 + it.width * 0.008, L * 0.55), neck = b.clone().lerp(a, head / L);
        const rod = new THREE.Mesh(ROD.clone(), mat); rod.scale.set(r, 1, r); span(rod, a, neck);
        const tip = new THREE.Mesh(CONE.clone(), mat); tip.scale.set(r * 3.1, 1, r * 3.1); span(tip, neck, b);
        rod.castShadow = tip.castShadow = true; G.add(rod, tip);
      } else if (it.k === "face") {
        const g = new THREE.BufferGeometry(), pos: number[] = [], P = it.p.map(T);
        for (let i = 1; i + 1 < P.length; i++) for (const q of [P[0], P[i], P[i + 1]]) pos.push(q.x, q.y, q.z);
        g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals();
        const [c] = tint(it.color);
        G.add(new THREE.Mesh(g, new THREE.MeshPhysicalMaterial({ color: c, transparent: true, opacity: Math.min(0.85, it.opacity * 1.5), side: THREE.DoubleSide, roughness: 0.12, metalness: 0, emissive: c, emissiveIntensity: 0.25, depthWrite: false })));
        const S = { w: 2, a: 1, pos: [] as number[], col: [] as number[] }; segs.set(`f${segs.size}`, S);
        P.forEach((u, i) => { const w = P[(i + 1) % P.length]; S.pos.push(u.x, u.y, u.z, w.x, w.y, w.z); S.col.push(c.r, c.g, c.b, c.r, c.g, c.b); });
      } else if (it.k === "surf") {
        const ny = it.p.length, nx = it.p[0].length, pos = new Float32Array(nx * ny * 3), col = new Float32Array(nx * ny * 3), idx: number[] = [];
        for (let i = 0; i < ny; i++) for (let j = 0; j < nx; j++) {
          const k = 3 * (i * nx + j), q = T(it.p[i][j]), c = tint(it.c[i][j], true)[0];
          pos.set([q.x, q.y, q.z], k); col.set([c.r, c.g, c.b], k);
          if (i + 1 < ny && j + 1 < nx) { const a = i * nx + j; idx.push(a, a + 1, a + nx, a + 1, a + nx + 1, a + nx); }
        }
        const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.BufferAttribute(col, 3)); g.setIndex(idx); g.computeVertexNormals();
        const m = new THREE.Mesh(g, new THREE.MeshPhysicalMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.38, metalness: 0.05, clearcoat: 0.6, clearcoatRoughness: 0.25 }));
        m.castShadow = m.receiveShadow = true; G.add(m);
        // contour-like grid lines over the shaded surface
        const S = { w: 1, a: 0.28, pos: [] as number[], col: [] as number[] }; segs.set(`s${segs.size}`, S);
        const put = (i: number, j: number, u: number, w: number) => { const A = 3 * (i * nx + j), B = 3 * (u * nx + w); S.pos.push(pos[A], pos[A + 1] + 0.004, pos[A + 2], pos[B], pos[B + 1] + 0.004, pos[B + 2]); S.col.push(1, 1, 1, 1, 1, 1); };
        const e = Math.max(1, Math.round(nx / 26)), f = Math.max(1, Math.round(ny / 26));
        for (let i = 0; i < ny; i++) for (let j = 0; j < nx; j++) { if (i % f === 0 && j + 1 < nx) put(i, j, i, j + 1); if (j % e === 0 && i + 1 < ny) put(i, j, i + 1, j); }
      }
    }
    for (const S of segs.values()) {
      if (!S.pos.length) continue;
      const layer = (w: number, a: number, add: boolean) => {
        const g = new LineSegmentsGeometry(); g.setPositions(S.pos); g.setColors(S.col);
        const m = new LineMaterial({ linewidth: w, vertexColors: true, transparent: a < 1 || add, opacity: a, depthWrite: !add, toneMapped: false, blending: add ? THREE.AdditiveBlending : THREE.NormalBlending });
        const L = new LineSegments2(g, m); L.frustumCulled = false; L.renderOrder = add ? 2 : 1; G.add(L);
      };
      layer(S.w, S.a, false);
      if (S.w >= 2) layer(S.w * 3.2 + 2, S.a * 0.2, true);     // a soft glow round the brighter traces
    }
  }
  render() {
    const v = this.v, D = 7.7, ca = Math.cos(v.el), W = v.cv.width;
    // same turn as the flat drawing: az about z, el above the horizon
    const dir = new THREE.Vector3(Math.sin(v.az) * -ca, Math.sin(v.el), Math.cos(v.az) * ca);
    this.cam.position.copy(dir.multiplyScalar(D)); this.cam.lookAt(0, -0.02, 0); this.cam.updateMatrixWorld();
    this.key.position.copy(new THREE.Vector3(-2, 6.6, 2.4).applyAxisAngle(UP, -v.az));
    this.scene.traverse((o: any) => { if (o.material?.isLineMaterial) o.material.resolution.set(v.size, v.size); });
    paint(this.scene, this.cam, v.g, W, W);
    const s = W / v.size; v.g.setTransform(s, 0, 0, s, 0, 0);
  }
  /** Out of sight: hand back the shadow map. */
  rest() { dropShadow(this.key.shadow); }
  /** where a point lands on the canvas, in CSS pixels */
  at(p: V3): [number, number] { const q = T(p).project(this.cam), S = this.v.size; return [((q.x + 1) / 2) * S, ((1 - q.y) / 2) * S]; }
}
