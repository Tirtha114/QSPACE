// Molecules and atoms with their electron clouds. Every speck is one draw from |ψ|² (or from the computed density).
import { THREE, dispose, mat, span, v3, type Bench, type P3 } from "../bench";

export interface S {
  kind: "pair" | "pi" | "atom"; R?: number; zeta?: number; electrons?: number;                                     // pair: two hydrogen nuclei R bohr apart
  xy?: [number, number][]; bonds?: [number, number][]; order?: number[]; c?: number[]; level?: string;             // pi: carbon skeleton and one orbital
  shells?: { r: number[]; cdf: number[]; occ: number; color: number; name: string }[]; sym?: string;               // atom: radial distributions
}
const N = 15000;
export function build(b: Bench, s0: S) {
  b.table(24, 13); const K = s0.kind; K === "pi" ? b.view(0.35, 0.5, 11.4, [0, 1.75, 0]) : K === "atom" ? b.view(0.42, 0.18, 9.6, [0, 2.4, 0]) : b.view(0.1, 0.16, 11.6, [0, 2.0, 0]);
  const cloud = b.sparks(K === "pi" ? 1 : N, K === "atom" ? 0.078 : 0.074), nuc = K === "pair" ? [0, 1, 2, 3].map(() => { const g = b.group(); b.ball(0.13, mat.gloss(0xfff2d8), [0, 0, 0], g); b.halo([0, 0, 0], 0xffc873, 0.9, g); return g; }) : [];
  let s = s0, key = ""; const grp = b.group();
  if (K === "pair") { for (const x of [-3.4, 3.4]) { b.cyl(1.5, 0.12, mat.black(), [x, 0.06, 0]); b.cyl(1.35, 0.05, mat.steel(), [x, 0.14, 0]); b.ring(1.42, 0.02, mat.glow(x < 0 ? 0x58b9ff : 0xff6b7f, 1.3), [x, 0.14, 0]); } b.tag([-3.4, 3.7, 0], "Bonding: charge between the nuclei", 4); b.tag([3.4, 3.7, 0], "Antibonding: a gap in the middle", 4); }
  if (K === "atom") { b.cyl(2.0, 0.12, mat.black(), [0, 0.06, 0]); b.ring(1.95, 0.02, mat.glow(0x58b9ff, 1.3), [0, 0.13, 0]); b.ball(0.07, mat.glow(0xffe2a8, 2.2), [0, 2.5, 0]); b.halo([0, 2.5, 0], 0xffd28a, 0.8); }
  const names = K === "atom" ? [0, 1, 2, 3, 4].map((i) => b.tag([0, 0, 0], "", 10 + i * 3, () => i < (s.shells?.length ?? 0))) : [];
  /** Specks for (e^{−ζ|r−A|} ± e^{−ζ|r−B|})², by rejection against the sum of the two atoms' own clouds. */
  function pair() {
    const R = s.R!, z = s.zeta ?? 1, sc = Math.min(0.62, 4.9 / (R + 5)), e = () => -Math.log(1 - Math.random()); [-R / 2, R / 2, -R / 2, R / 2].forEach((q, i) => nuc[i].position.set((i < 2 ? -3.4 : 3.4) + q * sc, 2.1, 0));
    for (let i = 0; i < N; i++) { const anti = i % 2, X = anti ? 3.4 : -3.4; let x = 0, y = 0, w = 0; for (let t = 0; t < 40; t++) { const r = (e() + e() + e()) / (2 * z), c = 2 * Math.random() - 1, a = Math.random() * 6.283, q = r * Math.sqrt(1 - c * c), sd = Math.random() < 0.5 ? -1 : 1; x = (sd * R) / 2 + r * c; y = q * Math.cos(a); w = q * Math.sin(a); const A = Math.exp(-z * Math.hypot(x + R / 2, y, w)), B = Math.exp(-z * Math.hypot(x - R / 2, y, w)); if (Math.random() * 2 * (A * A + B * B) < (anti ? A - B : A + B) ** 2) break; }
      cloud.put(i, X + x * sc, 2.1 + y * sc, w * sc); cloud.tint(i, anti ? (x < 0 ? 0x58b9ff : 0xff6b7f) : 0x58b9ff, 0.8); } cloud.sync();
  }
  function atom() {
    const S = s.shells!, tot = S.reduce((a, o) => a + o.occ, 0), top = Math.max(...S.map((o) => { const i = o.cdf.findIndex((v) => v > 0.96); return o.r[Math.max(0, i)]; })), sc = 2.05 / Math.sqrt(top); let i = 0;
    S.forEach((o, k) => { const n = k === S.length - 1 ? N - i : Math.round((N * o.occ) / tot), rm = o.r[Math.max(0, o.cdf.findIndex((v) => v > 0.5))]; const p = sc * Math.sqrt(rm), a = 0.5 + k * 0.42; names[k].at.set(p * Math.cos(a), 2.5 + p * Math.sin(a), 0.05); names[k].text = `${o.name}: ${o.occ} electron${o.occ > 1 ? "s" : ""}`;
      for (let j = 0; j < n; j++, i++) { const u = Math.random() * 0.985; let lo = 0, hi = o.cdf.length - 1; while (lo < hi) { const m = (lo + hi) >> 1; if (o.cdf[m] < u) lo = m + 1; else hi = m; } const r = sc * Math.sqrt(o.r[lo] * (1 + 0.02 * (Math.random() - 0.5))); let c = 2 * Math.random() - 1, f = Math.random() * 6.283, y = r * c, q = r * Math.sqrt(1 - c * c), x = q * Math.cos(f), z = q * Math.sin(f); if (z > 0 && y > -0.02) { y = -y; } cloud.put(i, x, 2.5 + y, z); cloud.tint(i, o.color, 0.85); } }); cloud.sync();
  }
  function pi() {
    dispose(grp); grp.clear(); const xy = s.xy!, m = Math.max(1, ...xy.map(([x, y]) => Math.hypot(x, y))), k = Math.min(1.35, 3.6 / m), Y = 1.75, at = (i: number): P3 => [xy[i][0] * k, Y, -xy[i][1] * k], carb = mat.gloss(0x2b3036), hyd = mat.gloss(0xf2f4f5), bar = mat.steel();
    s.bonds!.forEach(([p, q], i) => { const r = b.cyl(1, 1, bar, undefined, grp, "y", 1, 20); r.scale.set(0.05 + 0.07 * Math.max(0, s.order![i]), 1, 0.05 + 0.07 * Math.max(0, s.order![i])); span(r, v3(...at(p)), v3(...at(q))); });
    xy.forEach((_, i) => { b.ball(0.2, carb, at(i), grp); const nb = s.bonds!.filter((o) => o.includes(i)).map((o) => (o[0] === i ? o[1] : o[0])); let dx = 0, dy = 0; for (const j of nb) { dx += xy[i][0] - xy[j][0]; dy += xy[i][1] - xy[j][1]; } const L = Math.hypot(dx, dy); if (nb.length < 3 && L > 0.2) { const h: P3 = [(xy[i][0] + (0.72 * dx) / L) * k, Y, -(xy[i][1] + (0.72 * dy) / L) * k]; b.ball(0.11, hyd, h, grp); const r = b.cyl(1, 1, bar, undefined, grp, "y", 1, 12); r.scale.set(0.04, 1, 0.04); span(r, v3(...at(i)), v3(...h)); }
      const c = s.c![i], a = Math.abs(c); if (a > 0.02) for (const sg of [1, -1]) { const col = c * sg > 0 ? 0x3fa2e6 : 0xf0566e, l = b.mesh(new THREE.SphereGeometry(1, 36, 24), new THREE.MeshPhysicalMaterial({ color: col, transparent: true, opacity: 0.62, roughness: 0.12, clearcoat: 1, emissive: col, emissiveIntensity: 0.25, depthWrite: false }), undefined, grp); const w = 0.62 * Math.sqrt(a) * Math.min(1, k); l.scale.set(w, 1.15 * Math.sqrt(a), w); l.position.set(at(i)[0], Y + sg * (0.1 + 1.0 * Math.sqrt(a)), at(i)[2]); l.castShadow = true; } });
    for (const x of [-1, 1]) b.cyl(0.05, Y - 0.3, mat.black(), [x * m * k * 0.5, (Y - 0.3) / 2, 0], grp);
  }
  return {
    update(q: S) { s = q; const k = JSON.stringify([q.R, q.zeta, q.xy, q.c, q.order, q.sym, q.shells?.map((o) => [o.name, o.occ, o.r[o.cdf.findIndex((v) => v > 0.5)]])]); if (k === key) return; key = k; if (K === "pair" && q.R) pair(); if (K === "atom" && q.shells?.length) atom(); if (K === "pi" && q.xy?.length) pi(); },
    tick(t: number) { if (K === "pi") grp.position.y = 0.05 * Math.sin(t * 1.2); },
  };
}
