// Periodic table builder: add electrons one at a time — the aufbau order, Hund's rules and the ground term.
import { bench, C, cols, controls, el, note, Plot, slider, stats, tabs, verdict } from "../kit";

const SYMBOLS = "H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe".split(" ");
const NAMES = "Hydrogen Helium Lithium Beryllium Boron Carbon Nitrogen Oxygen Fluorine Neon Sodium Magnesium Aluminium Silicon Phosphorus Sulfur Chlorine Argon Potassium Calcium Scandium Titanium Vanadium Chromium Manganese Iron Cobalt Nickel Copper Zinc Gallium Germanium Arsenic Selenium Bromine Krypton Rubidium Strontium Yttrium Zirconium Niobium Molybdenum Technetium Ruthenium Rhodium Palladium Silver Cadmium Indium Tin Antimony Tellurium Iodine Xenon".split(" ");
// first ionisation energies (eV), NIST
const IE = [13.598, 24.587, 5.392, 9.323, 8.298, 11.26, 14.534, 13.618, 17.423, 21.565, 5.139, 7.646, 5.986, 8.152, 10.487, 10.36, 12.968, 15.76, 4.341, 6.113, 6.561, 6.828, 6.746, 6.767, 7.434, 7.902, 7.881, 7.64, 7.726, 9.394, 5.999, 7.899, 9.789, 9.752, 11.814, 14.0, 4.177, 5.695, 6.217, 6.634, 6.759, 7.092, 7.28, 7.361, 7.459, 8.337, 7.576, 8.994, 5.786, 7.344, 8.608, 9.01, 10.451, 12.13];
const MADELUNG: [number, number][] = [[1, 0], [2, 0], [2, 1], [3, 0], [3, 1], [4, 0], [3, 2], [4, 1], [5, 0], [4, 2], [5, 1]];
const LETTER = "spdfghik";
const EXCEPTIONS: Record<number, [number, number, number][]> = { 24: [[3, 2, 5], [4, 0, 1]], 29: [[3, 2, 10], [4, 0, 1]], 41: [[4, 2, 4], [5, 0, 1]], 42: [[4, 2, 5], [5, 0, 1]], 44: [[4, 2, 7], [5, 0, 1]], 45: [[4, 2, 8], [5, 0, 1]], 46: [[4, 2, 10], [5, 0, 0]], 47: [[4, 2, 10], [5, 0, 1]] };
const NOBLE: Record<number, string> = { 2: "He", 10: "Ne", 18: "Ar", 36: "Kr" };
const SUP = "⁰¹²³⁴⁵⁶⁷⁸⁹", SUB = "₀₁₂₃₄₅₆₇₈₉";
const sup = (n: number) => String(n).replace(/\d/g, (d) => SUP[+d]), sub = (n: number) => String(n).replace(/\d/g, (d) => SUB[+d]);

type Shell = { n: number; l: number; k: number };
/** Ground-state configuration in filling (Madelung) order, with the known exceptions. */
function configuration(Z: number): Shell[] {
  let left = Z;
  const conf: Shell[] = [];
  for (const [n, l] of MADELUNG) { const k = Math.min(left, 2 * (2 * l + 1)); if (k) conf.push({ n, l, k }); left -= k; }
  for (const [n, l, k] of EXCEPTIONS[Z] ?? []) { const s = conf.find((c) => c.n === n && c.l === l); if (s) s.k = k; else conf.push({ n, l, k }); }
  return conf.filter((c) => c.k);
}
/** Ground term ^{2S+1}L_J from Hund's rules applied to the open subshells. */
function hundTerm(conf: Shell[]) {
  let S = 0, L = 0, unp = 0, decide: [number, number, number] | null = null;
  for (const { l, k } of conf) {
    if (k === 2 * (2 * l + 1)) continue;
    const ml = Array.from({ length: 2 * l + 1 }, (_, i) => l - i), up = Math.min(k, 2 * l + 1), dn = k - up;
    S += (up - dn) / 2;
    L += ml.slice(0, up).reduce((a, b) => a + b, 0) + ml.slice(0, dn).reduce((a, b) => a + b, 0);
    unp += up - dn;
    if (!decide || l >= decide[0]) decide = [l, k, 2 * l + 1];
  }
  const J = !decide ? 0 : decide[1] < decide[2] ? Math.abs(L - S) : L + S, j2 = Math.round(2 * J);
  const term = `${sup(Math.round(2 * S + 1))}${"SPDFGHIK"[Math.round(L)]}${j2 % 2 ? `${sub(j2)}/₂` : sub(j2 / 2)}`;
  return { term, S, L, J, unp };
}
function confString(Z: number, conf: Shell[]) {
  const core = Math.max(0, ...Object.keys(NOBLE).map(Number).filter((z) => z < Z)), cc = core ? configuration(core) : [];
  const parts = conf.slice().sort((a, b) => a.n - b.n || a.l - b.l).filter((s) => !(core && cc.find((c) => c.n === s.n && c.l === s.l)?.k === s.k)).map((s) => `${s.n}${LETTER[s.l]}${sup(s.k)}`);
  return (core ? `[${NOBLE[core]}] ` : "") + parts.join(" ");
}
function ptPosition(Z: number): [number, number] {
  if (Z <= 2) return [1, Z === 1 ? 1 : 18];
  for (const [p, start] of [[2, 3], [3, 11]]) if (Z >= start && Z < start + 8) { const i = Z - start; return [p, i < 2 ? i + 1 : i + 11]; }
  return Z <= 36 ? [4, Z - 18] : [5, Z - 36];
}
const midx = (s: Shell) => MADELUNG.findIndex(([n, l]) => n === s.n && l === s.l);
const txt = (x: number, y: number, s: string | number, size: number, col: string, extra = "") => `<text x="${x}" y="${y}" font-size="${size}" fill="${col}" ${extra}>${s}</text>`;

function ptSvg(Z: number) {
  const cw = 34, W = 18 * cw + 20, H = 5 * cw + 30, fills = ["rgba(31,111,168,0.16)", "rgba(217,142,43,0.18)", "rgba(122,79,176,0.16)"];
  let b = "";
  for (let z = 1; z <= 54; z++) {
    const [p, g] = ptPosition(z), x = 10 + (g - 1) * cw, y = 10 + (p - 1) * cw, conf = configuration(z);
    const last = conf.reduce((a, s) => (midx(s) > midx(a) ? s : a)), blk = z === 2 ? 0 : last.l, on = z <= Z;
    b += `<rect x="${x + 1}" y="${y + 1}" width="${cw - 2}" height="${cw - 2}" rx="4" fill="${on ? fills[Math.min(blk, 2)] : C.paper}" stroke="${z === Z ? C.amber : on ? "#b9b3a5" : "#e3dfd4"}" stroke-width="${z === Z ? 2.6 : 0.8}"/>`;
    b += txt(x + cw / 2, y + 25, SYMBOLS[z - 1], 12.5, on ? C.text : "#b9b3a5", `text-anchor="middle" font-weight="${z === Z ? 700 : 500}"`);
    b += txt(x + 4, y + 11, z, 7.5, C.muted);
  }
  b += txt(10, H - 6, "s block", 10, C.cyan) + txt(80, H - 6, "p block", 10, C.amber) + txt(150, H - 6, "d block", 10, C.violet);
  return `<svg viewBox="0 0 ${W} ${H}" class="chart" role="img" aria-label="Periodic table up to xenon">${b}</svg>`;
}
const spin = (x: number, y0: number, y1: number, col: string) => { const h = y1 < y0 ? -4 : 4; return `<path d="M${x} ${y0} V${y1} M${x - 3.5} ${y1 - h} L${x} ${y1} L${x + 3.5} ${y1 - h}" stroke="${col}" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`; };
function orbitalSvg(conf: Shell[]) {
  const shells = conf.slice().sort((a, b) => midx(a) - midx(b)), rowh = 36, box = 28, W = 350, H = rowh * shells.length + 30;
  let b = txt(14, 16, "energy ↑", 10, C.muted);
  shells.forEach(({ n, l, k }, r) => {
    const y = H - 14 - (r + 1) * rowh, cap = 2 * l + 1, full = k === 2 * cap, up = Math.min(k, cap), dn = k - up, x0 = 70 + ((5 - cap) * box) / 2;
    b += txt(40, y + 19, `${n}${LETTER[l]}`, 13, full ? C.muted : C.text, `text-anchor="middle" font-weight="600"`);
    for (let i = 0; i < cap; i++) {
      const x = x0 + i * box;
      b += `<rect x="${x}" y="${y}" width="${box}" height="${box}" rx="3" fill="${full ? "#f6f4ee" : "#fff"}" stroke="${full ? "#b9b3a5" : C.text}" stroke-width="1.2"/>`;
      if (i < up) b += spin(x + 9, y + 21, y + 5, full ? "#9cb8cf" : C.cyan);
      if (i < dn) b += spin(x + 17, y + 5, y + 21, full ? "#d8a3ab" : C.pink);
    }
    if (!full) b += txt(x0 + cap * box + 14, y + 18, "open", 10, C.amber, `font-style="italic"`);
  });
  return `<svg viewBox="0 0 ${W} ${H}" class="chart" style="max-width:380px" role="img" aria-label="Subshell filling">${b}</svg>`;
}

export function mount(root: HTMLElement) {
  const [p] = tabs(root, [""]);
  let Z = 26;
  const rig = bench(p, () => import("../scenes/pigeonholes"), { shells: configuration(26), name: "Iron", Z: 26 }, { title: "The electrons of the atom, box by box", line: "Each box holds two electrons with opposite spins. Rows stand in filling order, columns for s, p and d." });
  slider(controls(p), "Atomic number Z", 1, 54, 1, Z, (v) => { Z = v; draw(); });
  const pt = el("div", "", p), cap = el("p", "labnote", p);
  const [L, R] = cols(p, [1.15, 1]);
  const orb = el("div", "", L);
  el("p", "labnote", L, "Subshells in filling order (lowest at the bottom); ↑ blue, ↓ pink.");
  const st = el("div", "", R);
  const ip = new Plot(p, { w: 760, h: 320, x: [0, 55], y: [0, 27], title: "First ionisation energy: peaks at noble gases, dips at alkali metals", xLabel: "atomic number Z", yLabel: "eV" });
  const vd = el("div", "", p);
  const zz = IE.map((_, i) => i + 1);
  function draw() {
    const conf = configuration(Z), h = hundTerm(conf);
    rig.set({ shells: conf, name: NAMES[Z - 1], Z }); pt.innerHTML = ptSvg(Z);
    cap.innerHTML = `<b>${NAMES[Z - 1]}</b> (Z = ${Z}). Filled cells are the elements up to Z, coloured by the block of their last electron.`;
    orb.innerHTML = orbitalSvg(conf);
    const g = (v: number) => String(+v.toFixed(4));
    stats(st, [["Configuration", confString(Z, conf), "electrons per subshell"], ["Ground term", h.term, `S = ${g(h.S)}, L = ${g(h.L)}, J = ${g(h.J)}`], ["Unpaired electrons", String(h.unp), "Hund's first rule: spins parallel"], ["First ionisation energy", `${IE[Z - 1].toFixed(3)} eV`, "measured (NIST)"]]);
    ip.clear();
    ip.line(zz, IE, { color: C.cyan, width: 2 });
    zz.forEach((z) => ip.point(z, IE[z - 1], { size: 2.5, color: C.cyan, stroke: "none" }));
    for (const z of [2, 10, 18, 36, 54]) ip.text(z, IE[z - 1] + 1.3, SYMBOLS[z - 1], { color: C.violet, size: 11 });
    for (const z of [3, 11, 19, 37]) ip.text(z, IE[z - 1] - 1.4, SYMBOLS[z - 1], { color: C.pink, size: 11 });
    ip.point(Z, IE[Z - 1], { size: 7.5, color: C.amber, stroke: C.text });
    if (EXCEPTIONS[Z]) verdict(vd, "win", `<b>An exception.</b> Simple aufbau would put two electrons in the outer s shell, but ${NAMES[Z - 1].toLowerCase()} moves one into the d shell to make it half full or full, which lowers the energy. Real atoms follow energy, not a rule of thumb.`);
    else if ([2, 10, 18, 36, 54].includes(Z)) verdict(vd, "win", "<b>A closed shell.</b> Every subshell is full, spins and orbits cancel (¹S₀), and the next electron must start a new, much higher shell: the ionisation energy peaks and the next element is a reactive alkali metal.");
    else { vd.innerHTML = ""; note(vd, "Hund's rules: (1) spread electrons over the boxes with spins parallel, maximising S; (2) then maximise L; (3) J = |L − S| for a less-than-half-full shell, L + S for more than half. They come from exchange: parallel spins keep electrons apart, cutting their repulsion. The dips after N, P and As are the cost of pairing the first spin in a half-full p shell."); }
  }
  draw();
}
