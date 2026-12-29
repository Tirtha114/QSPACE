// A neutrino detector: a cavern of water lined with light sensors. Each event is drawn from the flavour mix the lab computes.
import { THREE, mat, rim, type Bench } from "../bench";

export interface S { P: number[]; low: boolean; anti: boolean; exp: string }   // chances of e, μ, τ; low: reactor energies, where only electron antineutrinos can be seen
export function build(b: Bench, s0: S) {
  const R = 4.6, H = 6.6; b.view(0.5, 0.36, 17.4, [0, 3.2, 0]); b.lo = 0.02; b.room(); b.key.position.set(-6, 17, 9); b.key.intensity = 700;
  b.cyl(R + 0.5, 0.4, mat.dark(), [0, -0.2, 0]); const N = 46, M = 15, side = N * M, pos: THREE.Vector3[] = [], nor: THREE.Vector3[] = [];
  for (let j = 0; j < M; j++) for (let i = 0; i < N; i++) { const a = ((i + (j % 2) * 0.5) / N) * 2 * Math.PI; pos.push(new THREE.Vector3(R * Math.cos(a), 0.4 + (j * (H - 0.6)) / (M - 1), R * Math.sin(a))); nor.push(new THREE.Vector3(-Math.cos(a), 0, -Math.sin(a))); } for (let i = -9; i <= 9; i++) for (let j = -9; j <= 9; j++) { const x = i * 0.47, z = j * 0.47; if (Math.hypot(x, z) < R - 0.25) { pos.push(new THREE.Vector3(x, 0.12, z)); nor.push(new THREE.Vector3(0, 1, 0)); } }
  const n = pos.length, bulb = b.balls(n, 0.15, new THREE.MeshPhysicalMaterial({ color: 0xffffff, metalness: 0.35, roughness: 0.18, clearcoat: 1 }), undefined, 14), hot = b.sparks(n, 1.7); const eye = new THREE.Vector3(1e3, 0, 0), hide = new Uint8Array(n); pos.forEach((p, i) => { bulb.put(i, p.x, p.y, p.z); bulb.tint(i, 0xc98f3a); }); bulb.sync();
  const water = new THREE.Mesh(new THREE.CylinderGeometry(R - 0.1, R - 0.1, H, 72, 1, true), rim(0x2f8fd0, 2.2, 0.35, true)); b.add(water, [0, H / 2, 0]); const surf = b.cyl(R - 0.1, 0.02, new THREE.MeshPhysicalMaterial({ color: 0x63b5e8, transparent: true, opacity: 0.12, roughness: 0.05, depthWrite: false }), [0, H, 0]); void surf; b.ring(R + 0.12, 0.09, mat.steel(), [0, H + 0.05, 0]); b.ring(R + 0.12, 0.09, mat.steel(), [0, 0.05, 0]); for (let k = 0; k < 12; k++) { const a = (k * Math.PI) / 6; b.rod([(R + 0.3) * Math.cos(a), 0, (R + 0.3) * Math.sin(a)], [(R + 0.3) * Math.cos(a), H, (R + 0.3) * Math.sin(a)], 0.05, mat.steel()); }
  const nuB = b.beam([0, 0, 0], [1, 0, 0], 0xffffff, 0.02), trk = b.beam([0, 0, 0], [1, 0, 0], 0x7fd0ff, 0.045), cone = new THREE.Mesh(new THREE.ConeGeometry(1, 1, 64, 1, true), rim(0x59b8ff, 1.4, 0.6)); cone.material.side = THREE.DoubleSide; b.add(cone); const fl = b.halo([0, 0, 0], 0x9fdcff, 2.4);
  const m = b.meter([-7.6, 0, 1.6], 0.75, "Seen so far", 3.4, 1.8), me = b.meter([7, 0, -2.8], -0.2, "This event", 3.4, 1.8); b.tag([R * 0.72, 3.4, R * 0.7], "Light sensors", 30); b.tag([0, H, 0], "Pure water", 24);
  let s = s0, u = 9, kind = 0, seen = false, key = ""; const v = new THREE.Vector3(), d = new THREE.Vector3(), q = new THREE.Vector3(), lvl = new Float32Array(n), late = new Float32Array(n), cnt = [0, 0, 0]; const hue = new THREE.Color();
  function event() {
    // neutrinos that leave no trace go by uncounted by eye: skip to the next one the detector can see
    for (let i = 0; i < 400; i++) { const r = Math.random(); kind = r < s.P[0] ? 0 : r < s.P[0] + s.P[1] ? 1 : 2; seen = s.low ? kind === 0 : kind < 2; cnt[kind]++; if (seen) break; }
    const a = Math.random() * 6.283, h = 1.8 + Math.random() * 3, rr = Math.random() * 1.7; v.set(rr * Math.cos(a), h, rr * Math.sin(a)); d.set(0.86, (Math.random() - 0.5) * 0.7, 0.5 * (Math.random() - 0.2)).normalize(); lvl.fill(0);
    for (let i = 0; i < n; i++) { q.copy(pos[i]).sub(v); const L = q.length(); q.divideScalar(L); late[i] = L; if (!seen) continue; if (s.low) lvl[i] = 0.75 * Math.exp(-L / 6) * (Math.random() < 0.65 ? 0.6 + 0.4 * Math.random() : 0.1); else { const w = Math.acos(Math.max(-1, Math.min(1, q.dot(d)))) - 0.72, width = kind ? 0.075 : 0.17; let k = Math.exp(-((w / width) ** 2)); if (kind === 0) k *= 0.45 + 0.8 * Math.random(); else if (w < 0) k = Math.max(k, 0.12 * Math.random()); lvl[i] = k * Math.min(1, 6 / (L + 2)); } }
    const o = d.clone(); nuB.set([v.x - o.x * 14, v.y - o.y * 14, v.z - o.z * 14], v); trk.set(v, v.clone().addScaledVector(d, kind ? 1.5 : 0.6)); trk.tint(kind ? 0xa48bff : 0x7fd0ff); fl.position.copy(v); cone.quaternion.setFromUnitVectors(new THREE.Vector3(0, -1, 0), d);
  }
  const bar = s0.anti ? "" : ""; void bar;
  return {
    update(w: S) { s = w; const k = JSON.stringify(w); if (k !== key) { key = k; cnt.fill(0); u = 9; } },
    tick(_t: number, dt: number) {
      u += dt; if (u > (seen ? 2.6 : 0.75)) { u = 0; event(); const nm = `${s.anti ? "ν̄" : "ν"}`; me.say(seen ? (s.low ? `${nm}ₑ flash` : kind ? `${nm}_μ` : `${nm}ₑ`) : `${nm}_${"eμτ"[kind]}`, seen ? (s.low ? "light in all directions" : kind ? "sharp ring: a muon" : "fuzzy ring: an electron") : "passes unseen", seen ? (kind ? "#c9b8ff" : "#8fd8ff") : "#8ea2b0"); m.say(s.low ? `${cnt[0]} flashes` : `${cnt[1]} μ   ${cnt[0]} e`, `${s.low ? cnt[1] + cnt[2] : cnt[2]} went unseen of ${cnt[0] + cnt[1] + cnt[2]}`); }
      // sensors on the near wall are seen from behind: leave them out so you can look in
      if (b.cam.position.distanceTo(eye) > 0.4) { eye.copy(b.cam.position); for (let i = 0; i < side; i++) { const near = nor[i].x * (eye.x - pos[i].x) + nor[i].z * (eye.z - pos[i].z) < 1.2; if (near) bulb.off(i); else bulb.put(i, pos[i].x, pos[i].y, pos[i].z); hide[i] = near ? 1 : 0; } bulb.sync(); }
      const f = Math.max(0, u - 0.18) * 9, fade = Math.exp(-Math.max(0, u - 1.1) * 1.7); nuB.power(u < 0.5 ? 0.35 * (1 - u / 0.5) : 0); trk.power(seen && !s.low ? Math.max(0, 1 - u * 1.4) : 0); fl.material.opacity = seen ? Math.max(0, 1 - u * 1.8) : 0; cone.visible = seen && !s.low && f < 7 && f > 0.1; if (cone.visible) { cone.scale.set(f * Math.tan(0.72) * 0.75, f * 0.75, f * Math.tan(0.72) * 0.75); cone.position.copy(v).addScaledVector(d, f * 0.375); (cone.material as any).uniforms.k.value = 0.5 * Math.max(0, 1 - f / 7); }
      for (let i = 0; i < n; i++) { const on = lvl[i] > 0.05 && f > late[i] ? lvl[i] * fade : 0; if (on < 0.02 || hide[i]) { hot.off(i); continue; } hot.put(i, pos[i].x + nor[i].x * 0.15, pos[i].y + nor[i].y * 0.15, pos[i].z + nor[i].z * 0.15); hue.setHSL(0.62 - 0.55 * Math.min(1, late[i] / 9), 0.95, 0.6); hot.tint(i, hue, 0.25 + 1.3 * on); } hot.sync();
    },
  };
}
