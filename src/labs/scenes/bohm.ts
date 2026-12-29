// Bohmian particles riding the two-slit wave: time runs along the bench, |ψ|² is painted on it, and each bead follows its own path.
import { THREE, mat, type Bench, type P3 } from "../bench";

export interface S { X: number[][]; map: number[][]; d: number; both: boolean; s0: number }   // paths X[i][time], brightness map[x][time]
const x0 = -6.4, x1 = 7, K = 0.2, Y = 0.75;

export function build(b: Bench, s0: S) {
  b.table(26, 12); b.view(-0.55, 0.62, 15.6, [0, 0.6, 0]);
  const cv = document.createElement("canvas"), tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; const sheet = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, 44 * K), new THREE.MeshBasicMaterial({ map: tex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, side: THREE.DoubleSide })); sheet.rotation.x = -Math.PI / 2; b.add(sheet, [(x0 + x1) / 2, Y, 0]);
  const metal = mat.dark(), pl = [0, 1, 2].map(() => b.box(0.16, 1.9, 1, metal, [x0, 0.95, 0], undefined, 0.02)); b.box(0.5, 0.14, 9.2, mat.black(), [x0, 0.07, 0]);
  const film = b.film(44 * K, 1.7, 1000, "#03100c"); film.obj.position.set(x1 + 0.05, 1, 0); film.obj.rotation.y = -Math.PI / 2; b.add(film.obj); b.box(0.12, 1.95, 44 * K + 0.3, mat.black(), [x1 + 0.14, 1, 0]);
  b.beam([x0 - 3.2, Y, 0], [x0, Y, 0], 0x7fd0ff, 0.05).power(0.5); b.cyl(0.5, 1.4, mat.steel(), [x0 - 3.6, Y, 0], undefined, "x");
  const lines: ReturnType<Bench["trace"]>[] = [], N = 90, sp = b.sparks(N, 0.4), at = Array.from({ length: N }, () => ({ u: Math.random(), k: 0 })); let s = s0, hits = 0, key = "";
  b.tag([x0, 1.95, 1.4], "Slits"); b.tag([x1, 1.9, -2.6], "Screen"); b.tag([0, Y, 1.6], "Particle paths", 40);
  return {
    update(q: S) {
      s = q; if (!q.X.length) return; const cut = [-22 * K, (-q.d / 2 - 1.6 * q.s0) * K, (-q.d / 2 + 1.6 * q.s0) * K, (q.d / 2 - 1.6 * q.s0) * K, (q.d / 2 + 1.6 * q.s0) * K, 22 * K]; pl.forEach((p, i) => { const a = i === 2 && !q.both ? cut[3] : cut[2 * i], e = cut[2 * i + 1]; p.scale.z = Math.max(1e-3, e - a); p.position.z = -(a + e) / 2; });
      const nx = q.map.length, nt = q.map[0].length; cv.width = nt; cv.height = nx; const g = cv.getContext("2d")!, im = g.createImageData(nt, nx); for (let i = 0; i < nx; i++) for (let j = 0; j < nt; j++) { const v = q.map[nx - 1 - i][j] ** 0.8, k = 4 * (i * nt + j); im.data[k] = 40 * v; im.data[k + 1] = 130 * v; im.data[k + 2] = 220 * v; im.data[k + 3] = 200 * v; } g.putImageData(im, 0, 0); tex.dispose(); tex.needsUpdate = true;
      const P = q.X.map((X) => X.filter((_, j) => j % 6 === 0 || j === X.length - 1).map((v, j, A) => [x0 + ((x1 - x0) * j) / (A.length - 1), Y + 0.03, -Math.max(-22, Math.min(22, v)) * K] as P3)); while (lines.length < P.length) lines.push(b.trace([[0, 0, 0], [1, 0, 0]], lines.length % 2 ? 0xffb43a : 0xff6b7f, 0.011)); lines.forEach((l, i) => { l.obj.visible = i < P.length; if (i < P.length) l.set(P[i]); l.m.opacity = 0.5; });
      const k = [q.d, q.s0, q.both].join(); if (k !== key) { key = k; film.wipe(); hits = 0; } at.forEach((a) => (a.k = Math.floor(Math.random() * q.X.length)));
    },
    tick(_t: number, dt: number) { if (!s.X.length) return; at.forEach((a, i) => { a.u += dt * 0.2; const X = s.X[Math.min(a.k, s.X.length - 1)]; if (a.u >= 1) { const z = X[X.length - 1]; if (Math.abs(z) < 22 && hits < 3000) { film.hit(-z / 22, (Math.random() * 2 - 1) * 0.8, "165,255,205", 6, 0.6); hits++; } a.u = 0; a.k = Math.floor(Math.random() * s.X.length); } const j = a.u * (X.length - 1), q = Math.floor(j), z = X[q] + ((X[q + 1] ?? X[q]) - X[q]) * (j - q); if (Math.abs(z) > 22) sp.off(i); else sp.put(i, x0 + (x1 - x0) * a.u, Y + 0.08, -z * K); sp.tint(i, a.k % 2 ? 0xffd08a : 0xff9fae); }); sp.sync(); },
  };
}
