// The quantum Hall effect: a sheet of electrons between two superconducting coils. The field sweeps up while two voltmeters read it.
import { THREE, mat, type Bench, type P3 } from "../bench";

export interface S { B: number[]; rxy: number[]; rxx: number[]; nu: number[] }   // tesla, kΩ, filling
export function build(b: Bench, s0: S) {
  b.table(24, 13); b.view(0.42, 0.46, 13.6, [0, 1.9, 0]); const H = 1.7, L = 3.1, W = 1.05;
  // split coils above and below, on a frame
  for (const y of [0.42, 4.1]) { b.cyl(2.5, 0.12, mat.steel(), [0, y - 0.36, 0]); b.cyl(2.5, 0.12, mat.steel(), [0, y + 0.36, 0]).visible = y < 1; for (let i = 0; i < 7; i++) b.ring(2.25, 0.052, mat.copper(), [0, y - 0.27 + i * 0.09, 0]); } for (let k = 0; k < 4; k++) { const a = (k * Math.PI) / 2 + 0.6; b.rod([2.45 * Math.cos(a), 0.7, 2.45 * Math.sin(a)], [2.45 * Math.cos(a), 3.8, 2.45 * Math.sin(a)], 0.07, mat.steel()); }
  const chip = b.group([0, H, 0]); b.box(L * 2 + 0.6, 0.16, W * 2 + 1.6, new THREE.MeshPhysicalMaterial({ color: 0x2c3742, roughness: 0.25, metalness: 0.4, clearcoat: 1 }), [0, -0.1, 0], chip, 0.03); b.cyl(0.5, H - 0.9, mat.steel(), [0, (H - 0.9) / 2 + 0.7, 0]);
  const sheet = new THREE.MeshPhysicalMaterial({ color: 0x3a7fb0, roughness: 0.2, metalness: 0.2, emissive: 0x1f6fa8, emissiveIntensity: 0.25, clearcoat: 1 }); b.box(L * 2, 0.05, W * 2, sheet, [0, 0.02, 0], chip, 0.02); for (const x of [-1.6, 1.6]) for (const z of [-1, 1]) { b.box(0.3, 0.05, 0.5, sheet, [x, 0.02, z * (W + 0.22)], chip, 0.01); b.box(0.5, 0.09, 0.4, mat.gold(), [x, 0.04, z * (W + 0.6)], chip, 0.03); } for (const x of [-1, 1]) b.box(0.45, 0.1, W * 2, mat.gold(), [x * (L + 0.05), 0.04, 0], chip, 0.03);
  const mu = (p: P3, name: string, turn: number) => b.meter(p, turn, name, 2.9, 1.6), mxy = mu([-5.5, 0, -1.5], "Across: R_xy", 0.55), mxx = mu([5.1, 0, -2.6], "Along: R_xx", -0.35), mb = mu([0, 0, -5], "Magnetic field", 0.05); b.cable([1.6, H + 0.1, -W - 0.6], [4.2, 0.6, -2], 0.4, 0x7a2b22); b.cable([-1.6, H + 0.1, -W - 0.6], [-4, 0.6, -2], 0.4, 0x2b4f7a);
  // two edge channels, and electrons: along the edges on a plateau, through the bulk between plateaus
  const y = H + 0.1, edge = [1, -1].map((z) => b.beam([-L, y, z * (W - 0.06)], [L, y, z * (W - 0.06)], z > 0 ? 0x58b9ff : 0xff6b7f, 0.03)), n = 150, sp = b.sparks(n, 0.26), P = Array.from({ length: n }, (_, i) => ({ u: Math.random(), z: (Math.random() * 2 - 1) * (W - 0.18), ph: Math.random() * 6.28, e: i < 60 })), f = [-2, -0.7, 0.7, 2].map((x) => { const a = b.arrow(0xffd27a, 1, 0.045); a.at([x, H + 1.35, 0]); return a; });
  b.tag([2.2, 4.1, 0.8], "Magnet coil", 20, () => false); b.tag([0.6, H + 0.1, 0.4], "Electron sheet", 40); b.tag([0, y, W], "Edge channel", -34); b.tag([L + 0.05, H + 0.1, 0.4], "Contact", 26);
  let s = s0, u = 0.12, dir = 1;
  return {
    update(q: S) { s = q; },
    tick(t: number, dt: number) {
      if (!s.B.length) return; u += dt * 0.055 * dir; if (u > 1) { u = 1; dir = -1; } if (u < 0.06) { u = 0.06; dir = 1; } const k = Math.min(s.B.length - 1, Math.floor(u * (s.B.length - 1))), B = s.B[k], top = Math.max(...s.rxx) || 1, x = Math.sqrt(Math.min(1, s.rxx[k] / top)), q = 1 - x, nu = s.nu[k], near = Math.max(2, 2 * Math.round(25.8128 / Math.max(1e-6, s.rxy[k]) / 2)), flat = Math.abs(25.8128 / s.rxy[k] - near) < 0.03 * near && s.rxx[k] < 0.05 * top;
      edge.forEach((e) => e.power(0.1 + 0.9 * q ** 1.5)); sheet.emissiveIntensity = 0.12 + 0.55 * x; const rad = Math.min(0.42, 0.55 / Math.sqrt(B + 0.4));
      P.forEach((p, i) => { p.u += dt * (p.e ? 0.35 : 0.06 + 0.25 * x); if (p.u > 1) { p.u -= 1; p.z = (Math.random() * 2 - 1) * (W - 0.18); } if (p.e) { const sg = i % 2 ? 1 : -1; sp.put(i, sg * (p.u * 2 - 1) * L, y + 0.03, sg * (W - 0.06)); sp.tint(i, sg > 0 ? 0x9bd8ff : 0xffa3b0, 0.3 + 0.9 * q); } else { const a = t * (1.5 + B * 0.55) + p.ph; sp.put(i, (p.u * 2 - 1) * L * 0.97 + rad * 0.5 * Math.cos(a), y + 0.03, Math.max(-W + 0.1, Math.min(W - 0.1, p.z + rad * 0.5 * Math.sin(a)))); sp.tint(i, 0xffd28a, 0.45 + 0.6 * x); } }); sp.sync();
      f.forEach((a) => a.aim(0, 1, 0, 0.25 + 0.75 * (B / 12))); mb.say(`${B.toFixed(2)} T`, `filling ν = ${nu.toFixed(1)}`, "#ffd08a"); mxy.say(`${s.rxy[k].toFixed(3)} kΩ`, flat ? `plateau: h/${near}e²` : "between plateaus", flat ? "#8fe6b5" : "#bfe9ff"); mxx.say(s.rxx[k] < 0.004 * top ? "0.000" : (s.rxx[k] / top).toFixed(3), flat ? "no resistance along the bar" : "of its largest peak", flat ? "#8fe6b5" : "#ffb3bf");
    },
  };
}
