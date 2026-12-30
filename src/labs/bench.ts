// The bench: a dark optics lab in 3D and a kit of parts to build experiments from. Lengths are in units of about 10 cm.
// A scene (src/labs/scenes/*.ts) exports build(bench, state) and returns { update(state), tick(t, dt) }.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { dispose, dropShadow, env, frame, paint, renderer, rim, span } from "./gl";
import type { Rig, RigModule } from "./kit";
import { sound } from "./sound";

export { THREE, dispose, span, rim };
export type P3 = [number, number, number];
export const v3 = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const V = (p: P3 | THREE.Vector3) => (Array.isArray(p) ? new THREE.Vector3(...p) : p.clone());

// ------------------------------------------------------------------ materials
const std = (o: THREE.MeshStandardMaterialParameters) => new THREE.MeshStandardMaterial(o);
export const mat = {
  black: () => std({ color: 0x23282d, metalness: 0.6, roughness: 0.42 }),
  dark: () => std({ color: 0x5a646d, metalness: 0.85, roughness: 0.38 }),
  steel: () => std({ color: 0xc6cdd3, metalness: 1, roughness: 0.3 }),
  mirror: () => std({ color: 0xf4f8fa, metalness: 1, roughness: 0.03 }),
  brass: () => std({ color: 0xdca850, metalness: 0.85, roughness: 0.3 }),
  copper: () => std({ color: 0xe08a52, metalness: 0.72, roughness: 0.36 }),
  gold: () => std({ color: 0xffc860, metalness: 0.8, roughness: 0.26 }),
  white: () => std({ color: 0xe9e6dd, metalness: 0, roughness: 0.55 }),
  paint: (c: THREE.ColorRepresentation, rough = 0.35) => new THREE.MeshPhysicalMaterial({ color: c, metalness: 0.1, roughness: rough, clearcoat: 0.7, clearcoatRoughness: 0.2 }),
  gloss: (c: THREE.ColorRepresentation) => new THREE.MeshPhysicalMaterial({ color: c, metalness: 0.1, roughness: 0.2, clearcoat: 1, clearcoatRoughness: 0.06 }),
  glass: (c: THREE.ColorRepresentation = 0xcfe8f7, o = 0.16) => new THREE.MeshPhysicalMaterial({ color: c, transparent: true, opacity: o, roughness: 0.03, metalness: 0, envMapIntensity: 2.4, depthWrite: false, side: THREE.DoubleSide }),
  glow: (c: THREE.ColorRepresentation, k = 1) => new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), toneMapped: k > 1 }),
};
const canvas = (w: number, h: number, draw: (g: CanvasRenderingContext2D) => void) => { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d")!); return c; };
const texture = (c: HTMLCanvasElement) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
let GLOW: THREE.Texture | null = null, WALL: THREE.Texture | null = null, HOLES: HTMLCanvasElement | null = null;
/** A soft round spot, shared by glows, sparks and vapour. */
const spot = () => (GLOW ??= texture(canvas(128, 128, (g) => { const r = g.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, "rgba(255,255,255,1)"); r.addColorStop(0.18, "rgba(255,255,255,.62)"); r.addColorStop(0.45, "rgba(255,255,255,.17)"); r.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = r; g.fillRect(0, 0, 128, 128); })));

// ------------------------------------------------------------------ the viewer
interface Tag { at: THREE.Vector3; text: string; up: number; on?: () => boolean }
export class Bench {
  scene = new THREE.Scene(); cam = new THREE.PerspectiveCamera(28, 2, 0.1, 200); root = new THREE.Group(); tags: Tag[] = []; key!: THREE.SpotLight;
  target = v3(0, 1, 0); az = 0.5; el = 0.32; dist = 16; lo = 0.05; hi = 1.35; near = 0.45; far = 1.8;
  /** true while the shadows must follow moving parts */
  moving = false;
  constructor() {
    const s = this.scene; s.environment = env(); s.environmentIntensity = 0.85; s.add(this.root);
    const k = (this.key = new THREE.SpotLight(0xfff0dc, 1300, 60, 0.7, 0.75, 2)); k.position.set(-7, 15, 8); k.castShadow = true;
    k.shadow.mapSize.set(2048, 2048); k.shadow.bias = -0.0004; k.shadow.normalBias = 0.03; k.shadow.radius = 4; Object.assign(k.shadow.camera, { near: 4, far: 40 });
    const f = new THREE.DirectionalLight(0x7db8ff, 0.9); f.position.set(8, 5, -9);
    s.add(k, k.target, f);
  }
  /** Where the camera starts: angle round, angle up, distance, and the point it looks at. */
  view(az: number, el: number, dist: number, target: P3 = [0, 1, 0]) { this.az = az; this.el = el; this.dist = dist; this.target.set(...target); this.key.target.position.set(target[0], 0, target[2]); return this; }
  add<T extends THREE.Object3D>(o: T, p?: P3, parent: THREE.Object3D = this.root): T { if (p) o.position.set(...p); parent.add(o); return o; }
  mesh(g: THREE.BufferGeometry, m: THREE.Material, p?: P3, parent?: THREE.Object3D) { const q = new THREE.Mesh(g, m); q.castShadow = !m.transparent; q.receiveShadow = !m.transparent; return this.add(q, p, parent); }
  group(p?: P3, parent?: THREE.Object3D) { return this.add(new THREE.Group(), p, parent); }
  /** A name tag on a leader line. `on` hides it while false. */
  tag(p: P3 | THREE.Vector3, text: string, up = 34, on?: () => boolean) { const t: Tag = { at: Array.isArray(p) ? V(p) : p, text, up, on }; this.tags.push(t); return t; }

  // ---------------------------------------------------------------- parts
  box(w: number, h: number, d: number, m: THREE.Material, p?: P3, parent?: THREE.Object3D, r = 0.05) { return this.mesh(new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2.01, h / 2.01, d / 2.01)), m, p, parent); }
  /** A cylinder standing on axis y, or lying along x or z. */
  cyl(r: number, h: number, m: THREE.Material, p?: P3, parent?: THREE.Object3D, axis: "x" | "y" | "z" = "y", r2 = r, seg = 48) { const q = this.mesh(new THREE.CylinderGeometry(r2, r, h, seg), m, p, parent); if (axis === "x") q.rotation.z = -Math.PI / 2; if (axis === "z") q.rotation.x = Math.PI / 2; return q; }
  ball(r: number, m: THREE.Material, p?: P3, parent?: THREE.Object3D) { return this.mesh(new THREE.SphereGeometry(r, 48, 32), m, p, parent); }
  ring(R: number, r: number, m: THREE.Material, p?: P3, parent?: THREE.Object3D, axis: "x" | "y" | "z" = "y") { const q = this.mesh(new THREE.TorusGeometry(R, r, 20, 96), m, p, parent); if (axis === "y") q.rotation.x = Math.PI / 2; if (axis === "x") q.rotation.y = Math.PI / 2; return q; }
  rod(a: P3 | THREE.Vector3, b: P3 | THREE.Vector3, r: number, m: THREE.Material, parent?: THREE.Object3D) { const q = this.mesh(new THREE.CylinderGeometry(r, r, 1, 20), m, undefined, parent); span(q, V(a), V(b)); return q; }
  tube(pts: P3[], r: number, m: THREE.Material, parent?: THREE.Object3D) { return this.mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(V)), Math.max(24, pts.length * 12), r, 12), m, undefined, parent); }
  /** A black cable drooping between two points. */
  cable(a: P3, b: P3, sag = 0.5, c: THREE.ColorRepresentation = 0x14171a, r = 0.035) { const m = V(a).lerp(V(b), 0.5); return this.tube([a, [a[0], Math.max(0.05, a[1] - sag * 0.5), a[2]], [m.x, Math.max(0.05, Math.min(a[1], b[1]) - sag), m.z], [b[0], Math.max(0.05, b[1] - sag * 0.5), b[2]], b], r, std({ color: c, roughness: 0.6 })); }

  /** The optical table: threaded holes on a grid, in front of a dim room. The top is at y = 0. */
  table(w = 26, d = 12) {
    const t = texture((HOLES ??= canvas(128, 128, (g) => {
      g.fillStyle = "#3b434a"; g.fillRect(0, 0, 128, 128);
      for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${Math.random() < 0.5 ? "255,255,255" : "0,0,0"},${0.03 * Math.random()})`; g.fillRect(Math.random() * 128, Math.random() * 128, 14 * Math.random() + 3, 1); }
      const r = g.createRadialGradient(64, 62, 4, 64, 64, 15); r.addColorStop(0, "#050708"); r.addColorStop(0.72, "#0b0e10"); r.addColorStop(0.8, "#6d7780"); r.addColorStop(1, "rgba(59,67,74,0)"); g.fillStyle = r; g.beginPath(); g.arc(64, 64, 15, 0, 7); g.fill();
    })));
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(w * 1.6, d * 1.6);
    const top = this.mesh(new THREE.PlaneGeometry(w, d), std({ map: t, metalness: 0.62, roughness: 0.44 }), [0, 0, 0]); top.rotation.x = -Math.PI / 2; top.castShadow = false;
    this.box(w, 0.9, d, std({ color: 0x23292e, metalness: 0.5, roughness: 0.5 }), [0, -0.46, 0], undefined, 0.04);
    this.room();
    return top;
  }
  /** The far wall, out of focus: racks, their lamps, a monitor or two. */
  room() {
    let seed = 11; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    const draw = () => canvas(1600, 500, (g) => {
      const bg = g.createLinearGradient(0, 0, 0, 500); bg.addColorStop(0, "#0a0f13"); bg.addColorStop(0.55, "#16212a"); bg.addColorStop(1, "#090d10"); g.fillStyle = bg; g.fillRect(0, 0, 1600, 500);
      g.filter = "blur(14px)";
      for (let i = 0; i < 11; i++) { const x = i * 146 + rnd() * 50, h = 120 + rnd() * 170; g.fillStyle = `rgba(${22 + rnd() * 14},${33 + rnd() * 16},${42 + rnd() * 18},1)`; g.fillRect(x, 470 - h, 90 + 40 * rnd(), h); }
      g.filter = "blur(2.5px)";
      for (let k = 0; k < 95; k++) { g.fillStyle = ["#39d98a", "#ffb347", "#4db8ff", "#ff6a5a", "#e8f4ff"][Math.floor(rnd() * 5)]; g.globalAlpha = 0.08 + 0.26 * rnd() ** 2; g.beginPath(); g.arc(rnd() * 1600, 200 + 240 * rnd(), 4 + 8 * rnd(), 0, 7); g.fill(); } g.globalAlpha = 1; g.filter = "blur(6px)";
      for (const [x, y, col] of [[250, 210, "#1f5d80"], [860, 190, "#23607a"], [1290, 220, "#2b5a48"]] as [number, number, string][]) { g.fillStyle = col; g.fillRect(x, y, 110, 66); g.strokeStyle = "rgba(190,235,255,.8)"; g.lineWidth = 3; g.beginPath(); for (let k = 0; k < 40; k++) g.lineTo(x + 6 + k * 2.5, y + 34 - 18 * Math.sin(k * 0.55) * Math.exp(-(((k - 20) / 11) ** 2))); g.stroke(); }
    });
    const wall = this.add(new THREE.Mesh(new THREE.CylinderGeometry(46, 46, 30, 64, 1, true), new THREE.MeshBasicMaterial({ map: (WALL ??= (() => { const t = texture(draw()); t.wrapS = THREE.RepeatWrapping; t.repeat.set(3, 1); return t; })()), side: THREE.BackSide, toneMapped: false, color: 0xb9c4cc })), [0, 6, 0]);
    const floor = this.add(new THREE.Mesh(new THREE.CircleGeometry(46, 48), new THREE.MeshBasicMaterial({ color: 0x07090b })), [0, -8, 0]); floor.rotation.x = -Math.PI / 2;
    return wall;
  }
  /** An optical post with its holder, standing on the table at (x, z), up to height h. */
  post(x: number, z: number, h: number) { this.cyl(0.3, 0.12, mat.black(), [x, 0.06, z]); this.cyl(0.17, Math.min(h * 0.6, 0.9), mat.black(), [x, 0.12 + Math.min(h * 0.6, 0.9) / 2, z]); this.cyl(0.09, h, mat.steel(), [x, h / 2, z]); const s = this.cyl(0.06, 0.16, mat.brass(), [x + 0.22, Math.min(h * 0.5, 0.75), z], undefined, "x"); return s; }
  /** A laser head at height y, firing along +x from its front at x. */
  laser(x: number, y: number, z: number, color: THREE.ColorRepresentation, L = 2.6) {
    const g = this.group([x, y, z]);
    this.box(L, 0.78, 0.86, mat.paint(0x20272d, 0.4), [-L / 2, 0, 0], g, 0.08);
    for (let i = 0; i < 9; i++) this.box(0.07, 0.86, 0.94, mat.black(), [-L + 0.25 + i * 0.13, 0, 0], g, 0.02);
    this.cyl(0.2, 0.18, mat.steel(), [0.08, 0, 0], g, "x"); this.cyl(0.09, 0.06, mat.glow(color, 2), [0.18, 0, 0], g, "x");
    this.cyl(0.045, 0.03, mat.glow(0x4dff9e, 1.4), [-0.4, 0.4, 0.25], g); this.box(0.7, 0.02, 0.4, mat.paint(0xe9b430), [-0.95, 0.395, 0], g, 0.01);
    this.post(x - L * 0.25, z, y - 0.38); this.post(x - L * 0.8, z, y - 0.38);
    this.cable([x - L, y, z], [x - L - 1.6, 0.05, z - 1.8], 0.4);
    return g;
  }
  /** A round optic in a mount with two adjusting knobs; `turn` is the angle about the vertical. */
  mount(x: number, y: number, z: number, turn: number, optic: "mirror" | "glass" | "none" = "mirror", R = 0.5) {
    const g = this.group([x, y, z]); g.rotation.y = turn;
    this.ring(R + 0.07, 0.09, mat.black(), [0, 0, 0], g, "x");
    if (optic !== "none") this.cyl(R, 0.1, optic === "mirror" ? mat.mirror() : mat.glass(0xbfe2ff, 0.3), [0, 0, 0], g, "x");
    for (const [a, b] of [[0.42, 0.42], [-0.42, -0.42]]) { this.cyl(0.05, 0.34, mat.steel(), [-0.24, a * R * 2, b * R * 2], g, "x"); this.cyl(0.11, 0.14, mat.black(), [-0.44, a * R * 2, b * R * 2], g, "x"); }
    this.post(x, z, y - R - 0.12);
    return g;
  }
  /** A polariser or waveplate in a graduated rotation mount facing x. `dial.rotation.x` turns it; the red mark shows its axis. */
  rotator(x: number, y: number, z: number, turn = 0, R = 0.62) {
    const g = this.group([x, y, z]); g.rotation.y = turn;
    this.ring(R + 0.1, 0.11, mat.black(), [0, 0, 0], g, "x");
    const dial = this.group([0, 0, 0], g);
    this.cyl(R - 0.08, 0.06, mat.glass(0x9fb7c9, 0.42), [0, 0, 0], dial, "x");
    for (let i = 0; i < 36; i++) { const a = (i * Math.PI) / 18, t = this.box(0.03, i % 9 ? 0.07 : 0.14, 0.016, mat.white(), [0.11, Math.cos(a) * (R + 0.02), Math.sin(a) * (R + 0.02)], g, 0.005); t.rotation.x = a; t.castShadow = false; }
    this.box(0.03, 2 * R - 0.2, 0.035, mat.glow(0xff4b5c, 1.2), [0.06, 0, 0], dial, 0.01); this.cyl(0.05, 0.05, mat.glow(0xff4b5c, 1.6), [0.12, R + 0.02, 0], dial, "x");
    this.post(x, z, y - R - 0.2);
    return { g, dial };
  }
  /** A photon counter: black tube, bright rim, a lamp that flashes. Looks towards −(turn direction). */
  detector(x: number, y: number, z: number, turn = 0, color: THREE.ColorRepresentation = 0x6ad0ff) {
    const g = this.group([x, y, z]); g.rotation.y = turn;
    this.cyl(0.3, 0.9, mat.black(), [0.45, 0, 0], g, "x"); this.cyl(0.34, 0.12, mat.steel(), [0.02, 0, 0], g, "x"); this.cyl(0.2, 0.04, mat.glass(0x4060a0, 0.8), [-0.04, 0, 0], g, "x");
    const lamp = mat.glow(color, 1); this.cyl(0.07, 0.05, lamp, [0.6, 0.31, 0], g);
    const halo = this.halo([0, 0, 0], color, 1.6, g);
    this.post(x + 0.45 * Math.cos(turn), z - 0.45 * Math.sin(turn), y - 0.28);
    const base = new THREE.Color(color), pitch = 0.8 + 0.5 * base.r; let level = 0;
    return { g, flash: () => { level = 1; sound.click(pitch); }, tick: (dt: number) => { level *= Math.exp(-dt * 7); lamp.color.copy(base).multiplyScalar(0.12 + 2.6 * level); halo.material.opacity = 0.85 * level; } };
  }
  /** A light spot that always faces you. */
  halo(p: P3, color: THREE.ColorRepresentation, size = 1, parent?: THREE.Object3D) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: spot(), color, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, toneMapped: false })); s.scale.setScalar(size); s.userData.keep = false; return this.add(s, p, parent); }
  /** A light beam from a to b: bright core, soft edge. */
  beam(a: P3, b: P3, color: THREE.ColorRepresentation, r = 0.035, parent?: THREE.Object3D) {
    const g = this.group(undefined, parent), c = new THREE.Color(color);
    const core = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 1, 14, 1, true), new THREE.MeshBasicMaterial({ color: c.clone().lerp(new THREE.Color(0xffffff), 0.45), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }));
    const soft = new THREE.Mesh(new THREE.CylinderGeometry(r * 6, r * 6, 1, 24, 1, true), new THREE.ShaderMaterial({
      uniforms: { c: { value: c }, k: { value: 0.5 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: "varying vec3 n,v;void main(){vec4 q=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-q.xyz);gl_Position=projectionMatrix*q;}",
      fragmentShader: "uniform vec3 c;uniform float k;varying vec3 n,v;void main(){float f=pow(max(dot(normalize(n),normalize(v)),0.),5.)*k;gl_FragColor=vec4(c*f,f);\n#include <colorspace_fragment>\n}" }));
    g.add(core, soft);
    const o = { g, set: (p: P3 | THREE.Vector3, q: P3 | THREE.Vector3) => { span(core, V(p), V(q)); span(soft, V(p), V(q)); return o; }, power: (k: number) => { g.visible = k > 0.003; core.material.opacity = Math.min(1, k); soft.material.uniforms.k.value = 0.5 * k; return o; }, tint: (x: THREE.ColorRepresentation) => { c.set(x); core.material.color.copy(c).lerp(new THREE.Color(0xffffff), 0.45); return o; } };
    return o.set(a, b).power(1);
  }
  /** Many glowing specks with their own positions and colours. Hide one by putting it far below the floor (`off`). */
  sparks(n: number, size: number, color: THREE.ColorRepresentation = 0xffffff, solid = false) {
    size *= 2;
    const g = new THREE.BufferGeometry(), pos = new Float32Array(n * 3).fill(-99), col = new Float32Array(n * 3), c = new THREE.Color(color);
    for (let i = 0; i < n; i++) col.set([c.r, c.g, c.b], 3 * i);
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.BufferAttribute(col, 3));
    const p = new THREE.Points(g, new THREE.PointsMaterial({ size, map: spot(), vertexColors: true, transparent: true, depthWrite: false, blending: solid ? THREE.NormalBlending : THREE.AdditiveBlending, toneMapped: false })); p.frustumCulled = false; this.add(p); p.onBeforeRender = () => { p.material.size = size * frame.k; };
    const q = new THREE.Color();
    return { n, obj: p, pos, put: (i: number, x: number, y: number, z: number) => { pos[3 * i] = x; pos[3 * i + 1] = y; pos[3 * i + 2] = z; }, off: (i: number) => { pos[3 * i + 1] = -99; }, tint: (i: number, x: THREE.ColorRepresentation, k = 1) => { q.set(x).multiplyScalar(k); col[3 * i] = q.r; col[3 * i + 1] = q.g; col[3 * i + 2] = q.b; }, sync: () => { g.attributes.position.needsUpdate = g.attributes.color.needsUpdate = true; } };
  }
  /** Shiny balls that share one draw call. */
  balls(n: number, r: number, m: THREE.Material = mat.gloss(0xffffff), parent?: THREE.Object3D, detail = 28) {
    const q = new THREE.InstancedMesh(new THREE.SphereGeometry(1, detail, Math.round(detail * 0.7)), m, n); q.castShadow = !m.transparent; q.receiveShadow = !m.transparent; q.frustumCulled = false; this.add(q, undefined, parent);
    const M = new THREE.Matrix4(), c = new THREE.Color(); for (let i = 0; i < n; i++) { q.setMatrixAt(i, M.makeScale(0, 0, 0)); q.setColorAt(i, c.set(0xffffff)); }
    return { obj: q, n, put: (i: number, x: number, y: number, z: number, s = r) => q.setMatrixAt(i, M.makeScale(s, s, s).setPosition(x, y, z)), off: (i: number) => q.setMatrixAt(i, M.makeScale(0, 0, 0)), tint: (i: number, x: THREE.ColorRepresentation) => q.setColorAt(i, c.set(x)), sync: () => { q.instanceMatrix.needsUpdate = true; if (q.instanceColor) q.instanceColor.needsUpdate = true; } };
  }
  /** An arrow (a spin, a field, a moment) that can be pointed anywhere. */
  arrow(color: THREE.ColorRepresentation, L = 1, r = 0.07, parent?: THREE.Object3D) {
    const g = this.group(undefined, parent), m = std({ color, metalness: 0.45, roughness: 0.28, emissive: color, emissiveIntensity: 0.3 });
    this.cyl(r, L * 0.64, m, [0, -L * 0.18, 0], g, "y", r, 20); this.mesh(new THREE.ConeGeometry(r * 2.5, L * 0.36, 28), m, [0, L * 0.32, 0], g);
    const d = v3(0, 1, 0), up = v3(0, 1, 0);
    return { g, m, at: (p: P3) => g.position.set(...p), aim: (x: number, y: number, z: number, k = 1) => { d.set(x, y, z); const n = d.length(); if (n > 1e-9) g.quaternion.setFromUnitVectors(up, d.divideScalar(n)); g.scale.setScalar(Math.max(1e-4, k)); } };
  }
  /** A small glass Bloch sphere with an arrow inside. */
  globe(p: P3, R = 0.8, color: THREE.ColorRepresentation = 0xd9922a, parent?: THREE.Object3D) {
    const g = this.group(p, parent); this.add(new THREE.Mesh(new THREE.SphereGeometry(R, 48, 32), mat.glass(0xcfe8f7, 0.08)), undefined, g); this.add(new THREE.Mesh(new THREE.SphereGeometry(R * 1.003, 48, 32), rim(0x8fcbee, 3, 0.8)), undefined, g);
    for (const ax of ["x", "y", "z"] as const) { const r = this.ring(R, 0.008, new THREE.MeshBasicMaterial({ color: 0x9cc7e6, transparent: true, opacity: ax === "y" ? 0.7 : 0.35 }), [0, 0, 0], g, ax); r.castShadow = false; }
    const a = this.arrow(color, R, R * 0.055, g);
    /** physics axes: z is up */
    return { g, a, aim: (x: number, y: number, z: number) => { const L = Math.hypot(x, y, z); a.g.visible = L > 0.02; a.aim(x, z, -y, Math.max(0.02, L)); const u = L > 0 ? (0.5 * R) / 1 : 0; a.at([u * x, u * z, -u * y]); } };
  }
  /** Many small arrows (spins, moments) in two draw calls. */
  field(n: number, r = 0.05, parent?: THREE.Object3D) {
    const m = std({ color: 0xffffff, metalness: 0.4, roughness: 0.3 }), S = new THREE.InstancedMesh(new THREE.CylinderGeometry(1, 1, 1, 12), m, n), K = new THREE.InstancedMesh(new THREE.ConeGeometry(1, 1, 18), m, n), M = new THREE.Matrix4(), q = new THREE.Quaternion(), d = v3(0, 1, 0), up = v3(0, 1, 0), p = v3(0, 0, 0), s = v3(0, 0, 0), c = new THREE.Color();
    for (const o of [S, K]) { o.castShadow = o.receiveShadow = true; o.frustumCulled = false; this.add(o, undefined, parent); for (let i = 0; i < n; i++) { o.setMatrixAt(i, M.makeScale(0, 0, 0)); o.setColorAt(i, c.set(0xffffff)); } }
    return { n, off: (i: number) => { M.makeScale(0, 0, 0); S.setMatrixAt(i, M); K.setMatrixAt(i, M); }, tint: (i: number, x: THREE.ColorRepresentation) => { S.setColorAt(i, c.set(x)); K.setColorAt(i, c); },
      /** centre, direction, length */
      put: (i: number, x: number, y: number, z: number, a: number, b: number, e: number, L: number) => { d.set(a, b, e).normalize(); q.setFromUnitVectors(up, d); p.set(x, y, z).addScaledVector(d, -0.17 * L); S.setMatrixAt(i, M.compose(p, q, s.set(r, L * 0.66, r))); p.set(x, y, z).addScaledVector(d, 0.33 * L); K.setMatrixAt(i, M.compose(p, q, s.set(r * 2.5, L * 0.34, r * 2.5))); },
      sync: () => { for (const o of [S, K]) { o.instanceMatrix.needsUpdate = true; if (o.instanceColor) o.instanceColor.needsUpdate = true; } } };
  }
  /** A screen that remembers where it was hit. Coordinates run from −1 to 1 across it. */
  film(w: number, h: number, res = 512, tint = "#04110c") {
    const cw = Math.round(res * Math.min(1, w / h)), ch = Math.round(res * Math.min(1, h / w)), c = canvas(Math.max(8, cw), Math.max(8, ch), (g) => { g.fillStyle = tint; g.fillRect(0, 0, cw, ch); }), g = c.getContext("2d")!, t = texture(c);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t, toneMapped: false, side: THREE.DoubleSide }));
    return { obj: m, g, w: c.width, h: c.height, dirty: () => { t.needsUpdate = true; }, wipe: () => { g.globalCompositeOperation = "source-over"; g.fillStyle = tint; g.fillRect(0, 0, c.width, c.height); t.needsUpdate = true; },
      hit: (u: number, v: number, color = "150,255,190", r = 5, a = 0.8) => { sound.click(1.3, 0.45); const x = ((u + 1) / 2) * c.width, y = ((1 - v) / 2) * c.height, q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(${color},${a})`); q.addColorStop(0.35, `rgba(${color},${a * 0.45})`); q.addColorStop(1, `rgba(${color},0)`); g.globalCompositeOperation = "lighter"; g.fillStyle = q; g.fillRect(x - r, y - r, 2 * r, 2 * r); t.needsUpdate = true; } };
  }
  /** A bench instrument whose front screen you draw on: draw(g, width, height). Redraws only when `say` gets new text or `paint` is called. */
  meter(p: P3, turn: number, name: string, w = 2.6, h = 1.5) {
    const g = this.group(p); g.rotation.y = turn; this.box(w, h, 1.5, mat.paint(0xd9d4c6, 0.5), [0, h / 2, 0], g, 0.09); this.box(w * 0.94, h * 0.88, 0.06, mat.paint(0x2a3036, 0.5), [0, h / 2, 0.74], g, 0.03);
    const W = 512, H = Math.round((512 * h * 0.56) / (w * 0.86)), c = canvas(W, H, () => {}), t = texture(c), G = c.getContext("2d")!;
    const s = new THREE.Mesh(new THREE.PlaneGeometry(w * 0.86, h * 0.56), new THREE.MeshBasicMaterial({ map: t, toneMapped: false })); this.add(s, [0, h * 0.6, 0.776], g);
    for (let i = 0; i < 4; i++) this.cyl(0.085, 0.12, i ? mat.steel() : mat.paint(0x2f7fbf), [-w * 0.34 + i * w * 0.22, h * 0.17, 0.82], g, "z");
    this.cyl(0.03, 0.03, mat.glow(0x4dff9e, 1.6), [w * 0.4, h * 0.17, 0.79], g, "z");
    for (const x of [-w * 0.4, w * 0.4]) this.cyl(0.09, 0.08, mat.black(), [x, -0.02, 0.5], g);
    const blank = () => { G.fillStyle = "#081016"; G.fillRect(0, 0, W, H); G.fillStyle = "#7f93a1"; G.font = "600 29px 'Instrument Sans Variable', sans-serif"; G.textAlign = "left"; G.fillText(name, 20, 38); };
    let last = "";
    const o = { g, paint: (f: (g: CanvasRenderingContext2D, w: number, h: number) => void) => { blank(); f(G, W, H); t.needsUpdate = true; last = "\0"; }, say: (big: string, small = "", color = "#bfe9ff") => { const k = big + small + color; if (k === last) return; blank(); G.fillStyle = color; let f = Math.min(84, H * 0.44); do { G.font = `500 ${f}px 'JetBrains Mono Variable', monospace`; f -= 6; } while (G.measureText(big).width > W - 44 && f > 24); G.fillText(big, 20, H * 0.68); G.fillStyle = "#8ea2b0"; let q = 29; do G.font = `500 ${q--}px 'Instrument Sans Variable', sans-serif`; while (G.measureText(small).width > W - 36 && q > 16); G.fillText(small, 20, H - 16); t.needsUpdate = true; last = k; } };
    o.say("—"); return o;
  }
  /** Cold vapour: soft puffs that drift and fade. */
  vapour(n: number, area: P3, at: P3, color: THREE.ColorRepresentation = 0xcfe6f5, size = 1.6) {
    const P = Array.from({ length: n }, () => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: spot(), color, transparent: true, opacity: 0, depthWrite: false })); s.scale.setScalar(size * (0.7 + 0.8 * Math.random())); this.add(s); return { s, a: Math.random(), v: 0.12 + 0.12 * Math.random(), x: Math.random() - 0.5, z: Math.random() - 0.5, sp: Math.random() * 6 }; });
    let k = 1;
    return { power: (v: number) => (k = v), tick: (dt: number) => { for (const p of P) { p.a += dt * p.v; if (p.a > 1) { p.a = 0; p.x = Math.random() - 0.5; p.z = Math.random() - 0.5; } p.s.position.set(at[0] + p.x * area[0] * (1 + p.a) + 0.2 * Math.sin(p.sp + p.a * 5), at[1] + area[1] * p.a, at[2] + p.z * area[2] * (1 + p.a)); (p.s.material as THREE.SpriteMaterial).opacity = 0.11 * k * Math.sin(Math.PI * p.a); } } };
  }
  /** Steel vacuum pipe along x with bolted flanges. */
  pipe(x0: number, x1: number, y: number, z: number, r = 0.55, glass = false) {
    const L = x1 - x0, g = this.group([(x0 + x1) / 2, y, z]);
    if (glass) { this.cyl(r, L, mat.glass(0xbfe2ff, 0.14), [0, 0, 0], g, "x"); const e = new THREE.Mesh(new THREE.CylinderGeometry(r * 1.005, r * 1.005, L, 48, 1, true), rim(0x8fcbee, 3, 0.5)); e.rotation.z = -Math.PI / 2; g.add(e); }
    else this.cyl(r, L, mat.steel(), [0, 0, 0], g, "x");
    for (const s of [-1, 1]) { this.cyl(r * 1.36, 0.16, mat.steel(), [(s * L) / 2, 0, 0], g, "x"); for (let i = 0; i < 10; i++) { const a = (i * Math.PI) / 5; this.cyl(0.045, 0.24, mat.dark(), [(s * L) / 2, Math.cos(a) * r * 1.2, Math.sin(a) * r * 1.2], g, "x", 0.045, 6); } }
    return g;
  }
  /** A winding of copper wire round axis x, y or z. */
  coil(R: number, L: number, turns: number, p: P3, axis: "x" | "y" | "z" = "y", wire = 0.07, parent?: THREE.Object3D) {
    const pts: THREE.Vector3[] = []; for (let i = 0; i <= turns * 24; i++) { const a = (i * Math.PI) / 12, h = (i / (turns * 24) - 0.5) * L; pts.push(axis === "y" ? v3(R * Math.cos(a), h, R * Math.sin(a)) : axis === "x" ? v3(h, R * Math.cos(a), R * Math.sin(a)) : v3(R * Math.cos(a), R * Math.sin(a), h)); }
    return this.mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), turns * 40, wire, 8), mat.copper(), p, parent);
  }
  /** A thin glowing line through points (its colour is not changed by the lighting). */
  trace(pts: P3[] | THREE.Vector3[], color: THREE.ColorRepresentation, r = 0.02, parent?: THREE.Object3D, closed = false) {
    const m = new THREE.MeshBasicMaterial({ color, toneMapped: false, transparent: true }), make = (p: (P3 | THREE.Vector3)[]) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p.map(V), closed), Math.min(600, Math.max(8, p.length * 3)), r, 8, closed), q = new THREE.Mesh(make(pts), m); this.add(q, undefined, parent);
    return { obj: q, m, set: (p: (P3 | THREE.Vector3)[]) => { q.geometry.dispose(); q.geometry = make(p); } };
  }
}

/** Runs one bench: camera, frame loop, labels and buttons. */
export class BenchView<S extends object> {
  b = new Bench(); rig: Rig<S>; private host: HTMLElement; private cv: HTMLCanvasElement; private g: CanvasRenderingContext2D; private s: S; private seen = true; private dirty = true; private raf = 0; private t0 = 0; private t = 0;
  private want: { az: number; el: number; zoom: number }; private now: { az: number; el: number; zoom: number }; private names: boolean; private q = Math.min(1.5, devicePixelRatio || 1); private caps: HTMLElement[]; private slow = 0; private still = matchMedia("(prefers-reduced-motion: reduce)").matches; private touched = false; private ready = false; private shown = false;
  constructor(host: HTMLElement, cv: HTMLCanvasElement, tools: HTMLElement, m: RigModule<S>, s: S) {
    this.host = host; this.cv = cv; this.caps = [...host.querySelectorAll<HTMLElement>(".bench-cap b, .bench-cap span"), tools]; this.g = cv.getContext("2d")!; this.s = s;
    this.rig = m.build(this.b, s); this.rig.update?.(s);
    this.want = { az: this.b.az, el: this.b.el, zoom: 1 }; this.now = { ...this.want };
    this.names = host.clientWidth > 560;
    const btn = (t: string, title: string, f: (e: HTMLButtonElement) => void, on = false) => { const e = document.createElement("button"); e.type = "button"; e.textContent = t; e.title = title; e.setAttribute("aria-label", title); e.classList.toggle("on", on); e.addEventListener("click", () => { f(e); this.poke(); }); tools.appendChild(e); };
    if (this.b.tags.length) btn("Names", "Show or hide the names of the parts", (e) => { this.names = !this.names; e.classList.toggle("on", this.names); }, this.names);
    btn("+", "Closer", () => (this.want.zoom = Math.max(this.b.near, this.want.zoom * 0.8))); btn("−", "Further away", () => (this.want.zoom = Math.min(this.b.far, this.want.zoom * 1.25)));
    btn("⤓", "Save a picture", () => { const n = host.querySelector(".bench-cap b")?.textContent ?? "bench"; cv.toBlob((b) => { if (!b) return; const a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = `qspace ${n.replace(/[^\p{L}\p{N}]+/gu, " ").trim()}.png`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); }); });
    // full screen where the browser allows it, otherwise the whole window (iPhones, embedded pages)
    let gap: Comment | null = null; const esc = (e: KeyboardEvent) => { if (e.key === "Escape") fill(false); }; const fill = (on: boolean) => { if (on === !!gap) return; if (on) { gap = document.createComment("bench"); host.replaceWith(gap); document.body.appendChild(host); } else { gap!.replaceWith(host); gap = null; } host.classList.toggle("fill", on); document.documentElement.style.overflow = on ? "hidden" : ""; if (on) addEventListener("keydown", esc); else removeEventListener("keydown", esc); this.poke(); };
    btn("⤢", "Full screen", () => { if (gap) fill(false); else if (document.fullscreenElement) document.exitFullscreen(); else if (host.requestFullscreen) Promise.race([host.requestFullscreen(), new Promise((_, no) => setTimeout(no, 1000))]).catch(() => { if (!document.fullscreenElement) fill(true); }); else fill(true); });
    let drag: [number, number] | null = null;
    cv.addEventListener("pointerdown", (e) => { drag = [e.clientX, e.clientY]; cv.setPointerCapture(e.pointerId); this.touched = true; });
    cv.addEventListener("pointermove", (e) => { if (!drag) return; this.want.az -= (e.clientX - drag[0]) * 0.006; this.want.el = Math.max(this.b.lo, Math.min(this.b.hi, this.want.el + (e.clientY - drag[1]) * 0.005)); drag = [e.clientX, e.clientY]; this.poke(); });
    for (const n of ["pointerup", "pointercancel"]) cv.addEventListener(n, () => (drag = null));
    cv.addEventListener("keydown", (e) => { const d = ({ ArrowLeft: [1, 0], ArrowRight: [-1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1], "+": [0, 0, 0.8], "-": [0, 0, 1.25] } as Record<string, number[]>)[e.key]; if (!d) return; e.preventDefault(); this.touched = true; this.want.az += d[0] * 0.14; this.want.el = Math.max(this.b.lo, Math.min(this.b.hi, this.want.el + d[1] * 0.1)); if (d[2]) this.want.zoom = Math.max(this.b.near, Math.min(this.b.far, this.want.zoom * d[2])); this.poke(); });
    new ResizeObserver(() => this.poke()).observe(host);
    // let the graphics card prepare its programs in the background first, so the page keeps scrolling smoothly
    renderer().compileAsync(this.b.scene, this.b.cam).catch(() => {}).then(() => { this.ready = true; this.poke(); });
  }
  set(s: S) { this.s = s; this.dirty = true; this.poke(); }
  show(v: boolean) {
    this.seen = v; if (v) { this.poke(); return; }
    // out of sight: hand back the shadow map, the biggest thing a scene keeps on the graphics card
    this.b.scene.traverse((o: any) => { if (o.isLight && o.shadow) dropShadow(o.shadow); });
  }
  private poke() { if (!this.raf && this.seen) { this.t0 = 0; this.raf = requestAnimationFrame(this.frame); } }
  private frame = (ts: number) => {
    this.raf = 0;
    if (!this.ready || !this.seen || !this.cv.isConnected || !this.cv.offsetParent) return;
    const raw = this.t0 ? (ts - this.t0) / 1000 : 1 / 60, dt = Math.min(0.05, raw); this.t0 = ts; this.t += dt;
    // fewer pixels on a slow computer, never a slower experiment
    this.slow = raw > 0.045 && raw < 0.4 ? this.slow + 1 : Math.max(0, this.slow - 1); if (this.slow > 40 && this.q > 0.75) { this.q = Math.max(0.75, this.q * 0.8); this.slow = 0; }
    if (this.dirty) { this.rig.update?.(this.s); this.dirty = false; }
    this.rig.tick?.(this.t, dt);
    const n = this.now, w = this.want, k = 1 - Math.exp(-dt * 9); n.az += (w.az - n.az) * k; n.el += (w.el - n.el) * k; n.zoom += (w.zoom - n.zoom) * k;
    this.draw();
    const sway = !this.still && !this.touched;
    if (this.rig.tick || sway || Math.abs(w.az - n.az) + Math.abs(w.el - n.el) + Math.abs(w.zoom - n.zoom) > 1e-3) this.raf = requestAnimationFrame(this.frame);
  };
  private draw() {
    const b = this.b, dpr = Math.min(2, devicePixelRatio || 1), W = Math.max(2, Math.round(this.host.clientWidth * dpr)), H = Math.max(2, Math.round(this.host.clientHeight * dpr)), f = Math.min(1, this.q / dpr);
    if (this.cv.width !== W || this.cv.height !== H) { this.cv.width = W; this.cv.height = H; }
    const sway = this.still || this.touched ? 0 : 0.07 * Math.sin(this.t * 0.22), az = this.now.az + sway, el = this.now.el, asp = W / H;
    // a narrow window sees the same width of bench from further back
    const d = 1.07 * b.dist * this.now.zoom * Math.max(1, Math.min(1.9, 2.1 / asp));
    b.cam.aspect = asp; b.cam.position.set(b.target.x + d * Math.sin(az) * Math.cos(el), b.target.y + d * Math.sin(el), b.target.z + d * Math.cos(az) * Math.cos(el)); b.cam.lookAt(b.target); b.cam.setViewOffset(W, H, 0, -H * 0.055, W, H);          // a little lower, clear of the caption
    b.cam.updateProjectionMatrix(); b.cam.updateMatrixWorld();
    paint(b.scene, b.cam, this.g, Math.round(W * f), Math.round(H * f), W, H);
    if (this.names) this.label(W, H, dpr);
    if (!this.shown) { this.shown = true; this.host.classList.remove("wait"); }          // the "setting up" message stays until there is a picture
  }
  private label(W: number, H: number, s: number) {
    const g = this.g, w = W / s, h = H / s, o = this.host.getBoundingClientRect(), p = v3(0, 0, 0);
    const boxes: [number, number, number, number][] = this.caps.map((e) => { const r = document.createRange(); r.selectNodeContents(e); const q = r.getBoundingClientRect(); return [q.left - o.left, q.top - o.top, q.width, q.height]; });
    g.setTransform(s, 0, 0, s, 0, 0); g.font = "600 12px 'Instrument Sans Variable', sans-serif"; g.textBaseline = "middle"; g.textAlign = "left";
    const L = this.b.tags.filter((t) => !t.on || t.on()).map((t) => { p.copy(t.at).project(this.b.cam); return { t, x: ((p.x + 1) / 2) * w, y: ((1 - p.y) / 2) * h, z: p.z }; }).filter((o) => o.z < 1 && o.x > 4 && o.x < w - 4 && o.y > 4 && o.y < h - 4).sort((a, c) => a.x - c.x);
    for (const { t, x, y } of L) {
      const tw = g.measureText(t.text).width + 16, bx = Math.max(6, Math.min(w - tw - 6, x - tw / 2)), free = (q: number) => q > 5 && q < h - 28 && !boxes.some(([a, c, e, f]) => bx < a + e + 5 && bx + tw > a - 5 && q < c + f + 4 && q + 22 > c - 4);
      let by = y - t.up - 11; for (let k = 0; k < 8 && !free(by); k++) by = k < 6 ? y - t.up - 11 - 13 * (k + 1) : y + 16 + 13 * (k - 6);
      if (!free(by)) continue;          // no room near the part: better no name than one beside the wrong part
      boxes.push([bx, by, tw, 22]);
      g.strokeStyle = "rgba(200,222,236,.65)"; g.lineWidth = 1; g.beginPath(); g.moveTo(x, y); g.lineTo(x, by > y ? by : by + 22); g.stroke();
      g.fillStyle = "#dcefff"; g.beginPath(); g.arc(x, y, 2.4, 0, 7); g.fill();
      g.fillStyle = "rgba(10,15,19,.82)"; g.strokeStyle = "rgba(170,196,212,.35)"; g.beginPath(); g.roundRect(bx, by, tw, 22, 6); g.fill(); g.stroke();
      g.fillStyle = "#e9f2f7"; g.fillText(t.text, bx + 8, by + 11.5);
    }
  }
}
