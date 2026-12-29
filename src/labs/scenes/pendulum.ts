// The phase-space lab's own motion, as a machine: a swinging pendulum, a mass on a spring, or a marble in a double well.
import { THREE, mat, type Bench, type P3 } from "../bench";

export interface S { kind: string; x: number[]; id: string }   // the coordinate at equal steps of time
export function build(b: Bench, s0: S) {
  b.table(22, 12); b.view(0.35, 0.18, 10.8, [0, 2.3, 0]); const Y = 4.35, L = 2.7, pen = b.group(), spr = b.group(), wel = b.group(), brass = mat.brass();
  for (const x of [-1.6, 1.6]) { b.rod([x, 0, -0.9], [0, Y + 0.1, -0.35], 0.08, mat.steel(), pen); b.cyl(0.2, 0.1, mat.black(), [x, 0.05, -0.9], pen); } b.cyl(0.1, 0.9, brass, [0, Y, 0], pen, "z"); const arm = b.group([0, Y, 0.15], pen); b.rod([0, 0, 0], [0, -L, 0], 0.035, mat.steel(), arm); b.ball(0.42, brass, [0, -L, 0], arm); const dial = b.ring(L + 0.65, 0.02, mat.steel(), [0, Y, -0.2], pen, "z"); void dial;
  b.box(9, 0.22, 1.4, mat.black(), [0, 0.6, 0], spr); b.box(0.4, 1.8, 1.4, mat.dark(), [-4.4, 1.3, 0], spr); const car = b.group([0, 0, 0], spr); b.box(1.1, 0.7, 1, brass, [0, 1.22, 0], car, 0.08); for (const x of [-0.35, 0.35]) for (const z of [-0.52, 0.52]) b.cyl(0.16, 0.08, mat.steel(), [x, 0.88, z], car, "z"); const sc = b.coil(0.32, 1, 14, [0, 1.25, 0], "x", 0.045, spr);
  const shape = new THREE.Shape(), well = (x: number) => 0.55 + 1.35 * (0.25 * x ** 4 - 0.5 * x * x + 0.25) * 1.5; shape.moveTo(-2, 0); for (let i = 0; i <= 60; i++) { const x = -2 + i / 15; shape.lineTo(x, Math.min(3.2, well(x))); } shape.lineTo(2, 0); shape.closePath(); const w = new THREE.Mesh(new THREE.ExtrudeGeometry(shape, { depth: 1.2, bevelEnabled: false }), mat.paint(0x2f78b7, 0.25)); w.scale.set(1.9, 1.15, 1); w.position.z = -0.6; w.castShadow = w.receiveShadow = true; wel.add(w); b.add(wel); const marb = b.ball(0.28, mat.gloss(0xffd34a), undefined, wel); let s = s0, k = 0; const ghost = b.sparks(26, 0.5, 0xffb43a);
  return {
    update(q: S) { if (q.id !== s.id) k = 0; s = q; pen.visible = q.kind === "Pendulum"; spr.visible = q.kind.startsWith("Harm"); wel.visible = q.kind.startsWith("Double"); },
    tick(_t: number, dt: number) {
      const X = s.x; if (!X.length) return; k += dt * 12; if (k > X.length - 1) k = 0; const at = (f: number) => { const i = Math.max(0, Math.min(X.length - 2, Math.floor(f))), u = Math.max(0, Math.min(1, f - i)); return X[i] + (X[i + 1] - X[i]) * u; }, tip = (x: number): P3 => (pen.visible ? [Math.sin(x) * L, Y - Math.cos(x) * L, 0.15] : spr.visible ? [Math.max(-3.2, Math.min(3.8, x * 1.35)), 1.25, 0.55] : [x * 1.9, well(x) * 1.15 + 0.28, 0]), x = at(k);
      if (pen.visible) arm.rotation.z = x; if (spr.visible) { const p = tip(x)[0]; car.position.x = p; const l = Math.max(0.3, p - 0.55 + 4.2); sc.scale.x = l; sc.position.x = -4.2 + l / 2; } if (wel.visible) { marb.position.set(...tip(x)); marb.rotation.z = -x * 6; } for (let i = 0; i < ghost.n; i++) { const f = k - i * 0.22; if (f < 0) { ghost.off(i); continue; } ghost.put(i, ...tip(at(f))); ghost.tint(i, 0xffb43a, 0.5 * (1 - i / ghost.n)); } ghost.sync();
    },
  };
}
