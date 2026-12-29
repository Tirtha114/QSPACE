// The Aharonov–Bohm effect: two electron paths pass a long solenoid. No field reaches them, yet the fringes slide.
import { mat, v3, type Bench, type P3 } from "../bench";

export interface S { phi: number; ys: number[]; I: number[] }   // Φ/Φ₀, screen positions and intensity
const H = 1.9, X0 = -7.6, XP = -3.9, XC = -0.9, XS = 7.2, K = 0.082;

export function build(b: Bench, s0: S) {
  b.table(26, 12); b.view(-0.5, 0.42, 16, [-0.2, 1.4, 0]);
  b.cyl(0.6, 1.8, mat.steel(), [X0 - 1, H, 0], undefined, "x"); b.cyl(0.74, 0.16, mat.dark(), [X0 - 0.15, H, 0], undefined, "x"); b.cyl(0.3, 0.5, mat.brass(), [X0 + 0.1, H, 0], undefined, "x", 0.1); b.post(X0 - 1.4, 0, H - 0.55); b.post(X0 - 0.6, 0, H - 0.55); b.halo([X0 + 0.35, H, 0], 0x7fd0ff, 1.4);
  for (const [z, w] of [[-2.05, 2.7], [0, 0.98], [2.05, 2.7]]) b.box(0.14, 2.6, w, mat.dark(), [XP, H - 0.45, z], undefined, 0.02); b.box(0.5, 0.2, 7, mat.black(), [XP, 0.1, 0]);
  // solenoid: core, winding, end caps, and the flux inside it
  b.cyl(0.3, 3.2, mat.paint(0x2b333a), [XC, H, 0]); b.coil(0.36, 3, 26, [XC, H, 0], "y", 0.055); for (const y of [-1.62, 1.62]) b.cyl(0.52, 0.12, mat.black(), [XC, H + y, 0]); b.cyl(0.6, 0.18, mat.black(), [XC, 0.09, 0]);
  const flux = [0, 1, 2, 3].map((i) => { const a = b.arrow(0xffb43a, 1, 0.06); a.at([XC + (i % 2 ? 0.14 : -0.14), H + 2.35, i < 2 ? 0.14 : -0.14]); return a; }), core = b.halo([XC, H + 1.8, 0], 0xffb43a, 1.6), rings = [0.95, 1.5].map((R) => b.ring(R, 0.012, mat.glow(0x8a5ee0, 1), [XC, H, 0]));
  b.cable([XC, 0.3, 0.3], [XC - 1.4, 0.4, -3.6], 0.2, 0x7a2b22); const m = b.meter([XC - 2.2, 0, -4.2], 0.24, "Flux in the solenoid", 3, 1.6);
  const film = b.film(6.6, 2.6, 900, "#03100c"); film.obj.position.set(XS, H, 0); film.obj.rotation.y = -Math.PI / 2; b.add(film.obj); b.box(0.14, 2.9, 6.9, mat.black(), [XS + 0.1, H, 0]); for (const z of [-2.6, 2.6]) b.post(XS + 0.3, z, H - 1.4);
  const curve = (sg: number): P3[] => [[X0 + 0.4, H, 0], [XP - 1.4, H, 0.42 * sg], [XP, H, 0.6 * sg], [XC, H, 1.15 * sg], [XC + 3.4, H, 0.75 * sg], [XS, H, 0]]; const cv = [curve(1), curve(-1)], tr = cv.map((c, i) => b.trace(c, i ? 0xff6b7f : 0x58b9ff, 0.022)); tr.forEach((t) => (t.m.opacity = 0.55));
  const cr = [tr[0], tr[1]].map((t) => (t.obj.geometry as any).parameters.path), n = 70, sp = b.sparks(n * 2, 0.34); for (let i = 0; i < 2 * n; i++) sp.tint(i, i < n ? 0x7fd0ff : 0xff8a9a);
  b.tag([X0 - 0.8, H + 0.65, 0], "Electron source"); b.tag([XC, H + 1.7, 0], "Solenoid", 52); b.tag([XC, H, 1.15], "Path 1", 26); b.tag([XC + 0.6, H, -1.12], "Path 2", 26); b.tag([XS, H + 1.4, 0], "Screen");
  let s = s0, cdf: number[] = [], hits = 0, key = NaN, due = 0; const p = v3(0, 0, 0);
  const drop = () => { const u = Math.random() * cdf[cdf.length - 1]; let lo = 0, hi = cdf.length - 1; while (lo < hi) { const q = (lo + hi) >> 1; if (cdf[q] < u) lo = q + 1; else hi = q; } film.hit((s.ys[lo] * K) / 3.3, (Math.random() * 2 - 1) * 0.92, "165,255,205", 5, 0.6); hits++; };
  return {
    update(q: S) { s = q; if (q.phi !== key && q.I.length) { key = q.phi; let t = 0; cdf = q.I.map((v) => (t += v)); film.wipe(); hits = 0; for (let i = 0; i < 900; i++) drop(); } const k = Math.abs(q.phi); flux.forEach((a) => a.aim(0, q.phi >= 0 ? 1 : -1, 0, 0.05 + 0.95 * k)); core.material.opacity = 0.9 * k; m.say(`${q.phi.toFixed(2).replace("-", "−")} Φ₀`, `fringes slide by ${q.phi.toFixed(2).replace("-", "−")}`, "#ffd08a"); },
    tick(t: number, dt: number) { due += dt * (hits < 5000 ? 120 : 0); while (due > 1) { drop(); due--; } for (let i = 0; i < 2 * n; i++) { const u = (t * 0.16 + (i % n) / n) % 1; cr[i < n ? 0 : 1].getPointAt(u, p); sp.put(i, p.x, p.y, p.z); } sp.sync(); rings.forEach((r, i) => { r.visible = Math.abs(s.phi) > 0.02; (r.material as any).color.set(0x8a5ee0).multiplyScalar(Math.abs(s.phi) * (0.7 + 0.3 * Math.sin(t * 3 - i))); }); },
  };
}
