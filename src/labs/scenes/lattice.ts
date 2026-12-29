// Balls and springs. phonon: a crystal of two kinds of atom shaking in one of its waves; ssh: a chain with strong and weak bonds; beads: a chain turning into a field.
import { THREE, mat, type Bench } from "../bench";

export interface S { kind: "phonon" | "ssh" | "beads"; ratio?: number; ka?: number; w?: number; u?: [number, number]; optical?: boolean; prof?: number[]; bonds?: [number, number]; frames?: number[][]; id?: string }
export function build(b: Bench, s0: S) {
  const K = s0.kind; b.table(26, 12); b.view(K === "phonon" ? 0.4 : 0.22, K === "phonon" ? 0.3 : 0.26, K === "phonon" ? 13.4 : 16.8, [0, 1.4, 0]);
  const NX = K === "phonon" ? 16 : K === "ssh" ? 120 : 128, NY = K === "phonon" ? 3 : 1, n = NX * NY * NY, balls = b.balls(n, 0.3, mat.gloss(0xffffff)), glow = b.sparks(K === "phonon" ? 1 : n, K === "ssh" ? 3.3 : 0.01);
  // one spring shape, stretched to fit every gap
  const turns = 6, pts: THREE.Vector3[] = []; for (let i = 0; i <= turns * 14; i++) { const u = i / (turns * 14), a = u * turns * 2 * Math.PI; pts.push(new THREE.Vector3(0.1 * Math.cos(a), u - 0.5, 0.1 * Math.sin(a))); } const spr = new THREE.InstancedMesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 90, 0.02, 5), mat.steel(), (NX - 1) * NY * NY), rod = new THREE.InstancedMesh(new THREE.CylinderGeometry(1, 1, 1, 14), mat.steel(), NX); spr.castShadow = rod.castShadow = true; spr.frustumCulled = rod.frustumCulled = false; b.add(spr); b.add(rod); spr.visible = K === "phonon"; rod.visible = K !== "phonon";
  if (K !== "phonon") { b.box(18, 0.2, 0.7, mat.black(), [0, 0.12, 0]); } const M = new THREE.Matrix4(), q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(1, 0, 0)), p = new THREE.Vector3(), sc = new THREE.Vector3(), ups = new THREE.Vector3(0, 1, 0), dv = new THREE.Vector3(), q2 = new THREE.Quaternion(); let s = s0, f = 0;
  if (K === "phonon") { b.tag([-5.5, 3, 1], "Light atom", 26); b.tag([-4.75, 3, 1], "Heavy atom", 52); }
  return {
    update(w: S) { s = w; if (w.id) f = 0; },
    tick(t: number, dt: number) {
      if (K === "phonon") {
        const D = 0.74, a = 2 * D, [u1, u2] = s.u ?? [0, 0], big = 0.2 * Math.cbrt(Math.min(6, s.ratio ?? 1)), om = 1.2 + 1.7 * (s.w ?? 1); let i = 0, e = 0; for (let y = 0; y < NY; y++) for (let z = 0; z < NY; z++) { let px = 0; for (let x = 0; x < NX; x++, i++) { const hv = x % 2, ph = ((s.ka ?? 0) * (x * D)) / a - om * t, X = (x - (NX - 1) / 2) * D + 0.2 * (hv ? u2 : u1) * Math.cos(ph), Y = 0.85 + y * 0.95, Z = (z - 1) * 0.95, r = hv ? big : 0.2; balls.put(i, X, Y, Z, r); balls.tint(i, hv ? 0xf0566e : 0x3fa2e6); if (x) { p.set((px + X) / 2, Y, Z); spr.setMatrixAt(e++, M.compose(p, q, sc.set(1, Math.max(0.05, X - px), 1))); } px = X; } } balls.sync(); spr.instanceMatrix.needsUpdate = true; return;
      }
      if (K === "ssh") {
        const P = s.prof; if (!P) return; const N = P.length, [v, w] = s.bonds!, top = Math.max(...P), tot = 16.6, g1 = 1 / (0.55 + v), g2 = 1 / (0.55 + w), unit = tot / ((N / 2) * g1 + (N / 2 - 1) * g2), X: number[] = [0]; for (let i = 1; i < N; i++) X.push(X[i - 1] + unit * (i % 2 ? g1 : g2)); const mid = X[N - 1] / 2, r = Math.min(0.26, unit * 0.3);
        for (let i = 0; i < NX; i++) { if (i >= N) { balls.off(i); glow.off(i); rod.setMatrixAt(i, M.makeScale(0, 0, 0)); continue; } balls.put(i, X[i] - mid, 1.4, 0, r); balls.tint(i, i % 2 ? 0xf0566e : 0x3fa2e6); const h = P[i] / top; glow.put(i, X[i] - mid, 1.4, 0.1); glow.tint(i, 0xffd27a, h * (0.85 + 0.15 * Math.sin(t * 3))); if (i + 1 < N) { const k = i % 2 ? w : v, th = 0.02 + 0.075 * Math.min(2, k) * Math.min(1, r / 0.2); p.set((X[i] + X[i + 1]) / 2 - mid, 1.4, 0); rod.setMatrixAt(i, M.compose(p, q, sc.set(th, X[i + 1] - X[i], th))); } else rod.setMatrixAt(i, M.makeScale(0, 0, 0)); if (i % Math.max(1, Math.round(N / 14)) === 0) void 0; }
        balls.sync(); glow.sync(); rod.instanceMatrix.needsUpdate = true; return;
      }
      const F = s.frames; if (!F?.length) return; f = (f + dt * 16) % (F.length - 1); const A = F[Math.floor(f)], C = F[Math.floor(f) + 1], u = f - Math.floor(f), N = A.length, r = Math.min(0.24, 5.2 / N), at = (i: number): [number, number] => [(-0.5 + (i + 0.5) / N) * 16.4, 1.75 + 1.05 * (A[i] + (C[i] - A[i]) * u)];
      for (let i = 0; i < NX; i++) { if (i >= N) { balls.off(i); rod.setMatrixAt(i, M.makeScale(0, 0, 0)); continue; } const [x, y] = at(i); balls.put(i, x, y, 0, r); balls.tint(i, 0x8a5ee0); if (i + 1 < N) { const [x2, y2] = at(i + 1); dv.set(x2 - x, y2 - y, 0); const L = dv.length(); q2.setFromUnitVectors(ups, dv.divideScalar(L)); p.set((x + x2) / 2, (y + y2) / 2, 0); rod.setMatrixAt(i, M.compose(p, q2, sc.set(0.025, L, 0.025))); } else rod.setMatrixAt(i, M.makeScale(0, 0, 0)); } balls.sync(); rod.instanceMatrix.needsUpdate = true;
    },
  };
}
