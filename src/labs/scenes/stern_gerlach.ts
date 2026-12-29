// The Stern–Gerlach sequencer: an oven, up to three shaped magnets that can be turned about the beam, stops, and a screen.
import { THREE, mat, v3, type Bench, type P3 } from "../bench";

export interface Mag { label: string; angle: number; nIn: number; nUp: number; nDn: number; keep: "+" | "−" | null }
export interface S { mags: Mag[]; N: number; shot: number }
const H = 2.05, UP = 0xff6b7f, DN = 0x55b8ff, SPLIT = 0.62;

export function build(b: Bench, s0: S) {
  b.table(28, 11); b.view(-0.42, 0.34, 17.5, [0.3, 1.7, 0]);
  const x0 = -9.6, xs = 9.3;
  // oven
  b.cyl(0.95, 1.7, mat.paint(0xb9ada0, 0.6), [x0 - 0.4, H, 0], undefined, "x"); b.coil(1.02, 1.3, 9, [x0 - 0.4, H, 0], "x", 0.055); b.cyl(0.5, 0.1, mat.glow(0xff7a2a, 2.2), [x0 + 0.47, H, 0], undefined, "x"); b.cyl(1.02, 0.16, mat.steel(), [x0 + 0.42, H, 0], undefined, "x").scale.set(1, 1, 1);
  b.halo([x0 + 0.75, H, 0], 0xff8a3a, 3.2); b.post(x0 - 0.9, 0, H - 0.9); b.post(x0 + 0.1, 0, H - 0.9); b.cable([x0 - 1.2, H - 0.4, 0], [x0 - 2, 0.05, -2.8], 0.4, 0x7a2b22);
  b.box(0.12, 1.7, 1.7, mat.brass(), [x0 + 1.5, H, 0], undefined, 0.03); b.post(x0 + 1.5, 0, H - 0.85);
  // magnets: a wedge pole over a grooved pole, in a steel yoke with copper windings
  const wedge = (() => { const s = new THREE.Shape(); s.moveTo(-0.62, 0.62); s.lineTo(0.62, 0.62); s.lineTo(0.62, 0.34); s.lineTo(0, -0.04); s.lineTo(-0.62, 0.34); s.closePath(); return new THREE.ExtrudeGeometry(s, { depth: 2, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 2 }); })();
  const groove = (() => { const s = new THREE.Shape(); s.moveTo(-0.62, -0.62); s.lineTo(0.62, -0.62); s.lineTo(0.62, -0.14); s.lineTo(0.34, -0.14); s.lineTo(0, -0.4); s.lineTo(-0.34, -0.14); s.lineTo(-0.62, -0.14); s.closePath(); return new THREE.ExtrudeGeometry(s, { depth: 2, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 2 }); })();
  const M = [0, 1, 2].map(() => {
    const g = b.group(), turn = b.group([0, H, 0], g), poles = b.group([-1, 0, 0], turn); poles.rotation.y = Math.PI / 2;
    b.mesh(wedge, mat.paint(0xc23b4c), undefined, poles); b.mesh(groove, mat.paint(0x2f78b7), undefined, poles);
    for (const y of [0.88, -0.88]) { b.box(1.7, 0.34, 1.5, mat.copper(), [0, y, 0], turn, 0.1); for (let i = 0; i < 6; i++) b.box(1.74, 0.022, 1.54, mat.dark(), [0, y - 0.13 + i * 0.052, 0], turn, 0.01); }
    b.box(1.7, 2.5, 0.2, mat.dark(), [0, 0, -0.98], turn, 0.04); for (const y of [1.2, -1.2]) b.box(1.9, 0.26, 2.1, mat.dark(), [0, y, 0], turn, 0.04);
    const frame = b.group(undefined, g); for (const x of [-1.12, 1.12]) b.ring(1.66, 0.045, mat.steel(), [x, H, 0], frame, "x"); b.box(2.6, 0.24, 2.2, mat.black(), [0, 0.12, 0], frame); for (const z of [-0.8, 0.8]) for (const x of [-1.12, 1.12]) b.box(0.14, 0.7, 0.2, mat.black(), [x, 0.45, z], frame);
    const stop = b.box(0.14, 0.8, 0.8, mat.black(), [2.1, H, 0], g, 0.03), arrow = b.arrow(0xffd27a, 0.95, 0.05, turn); arrow.at([0, 1.95, 0]);
    return { g, turn, stop, a: 0 };
  });
  const film = b.film(2.9, 2.9, 420, "#04100d"); film.obj.position.set(xs, H, 0); film.obj.rotation.y = -Math.PI / 2; b.add(film.obj); b.box(0.14, 3.2, 3.2, mat.black(), [xs + 0.1, H, 0]); b.post(xs + 0.3, 0, H - 1.5);
  const beams = Array.from({ length: 12 }, () => b.beam([0, 0, 0], [1, 0, 0], 0xffffff, 0.02)), n = 260, sp = b.sparks(n, 0.3), at = Array.from({ length: n }, () => ({ u: -1, r: [] as number[], v: 0 }));
  b.tag([x0 - 0.3, H + 1, 0], "Oven"); const tags = M.map((_, i) => b.tag([0, H + 1.7, 0], "", 46, () => i < s.mags.length)); b.tag([xs, H + 1.5, 0], "Screen");
  let s = s0, px: number[] = [], dir: P3[] = [], land = 0;
  // a path: which way the atom went at each magnet (+1, −1), ended by a stop or by the screen
  const point = (r: number[], x: number, out: THREE.Vector3) => { out.set(x, H, 0); for (let i = 0; i < r.length; i++) { const d = x - (px[i] + 0.2); if (d <= 0) break; const k = Math.min(1, d / 1.9), last = i === s.mags.length - 1, back = i < s.mags.length - 1 && r[i + 1] !== undefined && x > px[i] + 2.3 ? Math.max(0, 1 - (x - px[i] - 2.3) / Math.max(0.3, px[i + 1] - 1.05 - px[i] - 2.3)) : 1, a = SPLIT * k * k * back * r[i] * (last ? 1 + Math.max(0, d - 1.9) * 0.12 : 1); out.y += dir[i][1] * a; out.z += dir[i][2] * a; } return out; };
  const p = v3(0, 0, 0), q = v3(0, 0, 0);
  function launch(a: { u: number; r: number[]; v: number }, u = 0) { a.u = u; a.v = 0.85 + 0.3 * Math.random(); a.r = []; for (const m of s.mags) { const up = Math.random() < (m.nIn ? m.nUp / m.nIn : 0.5) ? 1 : -1; a.r.push(up); if (m.keep && (m.keep === "+" ? 1 : -1) !== up) break; } }
  return {
    update(w: S) {
      const fresh = w.shot !== s.shot || !px.length; s = w; const k = s.mags.length, span = (xs - x0 - 3.4) / k;
      px = s.mags.map((_, i) => x0 + 3.6 + span * (i + (k === 1 ? 0.35 : 0.12)) + (k === 3 ? 0 : 0.5)); dir = s.mags.map((m) => { const a = (m.angle * Math.PI) / 180; return [0, Math.cos(a), Math.sin(a)]; });
      M.forEach((m, i) => { m.g.visible = i < k; if (i >= k) return; m.g.position.x = px[i]; m.a = (s.mags[i].angle * Math.PI) / 180; const kp = s.mags[i].keep, sg = kp === "+" ? -1 : 1; m.stop.visible = kp !== null; m.stop.position.set(2.25, H + dir[i][1] * SPLIT * sg * 1.05, dir[i][2] * SPLIT * sg * 1.05); m.stop.rotation.x = m.a; tags[i].at.set(px[i], H + 1.62, 0); tags[i].text = `Magnet ${i + 1}: ${s.mags[i].angle}°`; });
      // steady beams, as bright as the number of atoms in them
      let j = 0; const put = (a: THREE.Vector3, c: THREE.Vector3, col: number, frac: number) => { if (j < beams.length) beams[j++].set(a, c).tint(col).power(0.08 + 0.75 * Math.sqrt(frac)); };
      put(v3(x0 + 0.6, H, 0), v3(px[0], H, 0), 0xffd9a8, 1);
      s.mags.forEach((m, i) => { for (const [sg, cnt] of [[1, m.nUp], [-1, m.nDn]] as [number, number][]) { if (!cnt) continue; const stopd = m.keep !== null && (m.keep === "+" ? 1 : -1) !== sg, r = s.mags.slice(0, i).map((t) => (t.keep === "+" ? 1 : -1)).concat(sg), x1 = px[i] + 2.1, end = stopd ? px[i] + 2.2 : i === k - 1 ? xs : px[i + 1] - 1.05; if (!stopd && i < k - 1) r.push(1); point(r, px[i] + 0.9, p); point(r, x1, q); put(v3(px[i] + 0.2, H, 0), p, sg > 0 ? UP : DN, cnt / s.N); put(p.clone(), q.clone(), sg > 0 ? UP : DN, cnt / s.N); if (!stopd && beams.length > j) { point(r, end, p); put(q.clone(), p.clone(), sg > 0 ? UP : DN, cnt / s.N); } } });
      for (; j < beams.length; j++) beams[j].power(0);
      if (fresh) { film.wipe(); land = 0; } for (const a of at) launch(a, Math.random() * -1.2);
    },
    tick(_t: number, dt: number) {
      for (const m of M) { const d = m.a - m.turn.rotation.x; m.turn.rotation.x += Math.atan2(Math.sin(d), Math.cos(d)) * Math.min(1, dt * 7); }
      at.forEach((a, i) => {
        a.u += dt * a.v * 0.34; if (a.u < 0) { sp.off(i); return; } const x = x0 + 0.6 + a.u * (xs - x0 - 0.6), dead = a.r.length < s.mags.length, end = dead ? px[a.r.length - 1] + 2.2 : xs;
        if (x >= end) { if (!dead && land < 2600) { land++; point(a.r, xs, p); film.hit((p.z + (Math.random() - 0.5) * 0.34) / 1.45, (p.y - H + (Math.random() - 0.5) * 0.2) / 1.45, a.r[a.r.length - 1] > 0 ? "255,140,155" : "130,205,255", 5, 0.5); } else if (!dead) { const g = film.g; g.globalCompositeOperation = "source-over"; g.fillStyle = "rgba(4,16,13,.02)"; g.fillRect(0, 0, film.w, film.h); land = 2300; } launch(a); return; }
        point(a.r, x, p); sp.put(i, x, p.y + 0.04 * Math.sin(i * 7.1), p.z + 0.05 * Math.sin(i * 3.7)); let c = 0xffe2b8; for (let j = 0; j < a.r.length; j++) if (x > px[j] + 0.3) c = a.r[j] > 0 ? UP : DN; sp.tint(i, c, 1);
      }); sp.sync();
    },
  };
}
