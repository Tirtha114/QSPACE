// Diagram counter: pair up fields every possible way (Wick's theorem), sort the pairings into diagrams, read off symmetry factors.
import { bench, C, controls, el, note, seg, stats, tabs, toggle, verdict } from "../kit";

type Leg = [string, number, number]; // kind, index, leg number
function* matchings(items: Leg[]): Generator<[Leg, Leg][]> {
  if (!items.length) { yield []; return; }
  const a = items[0];
  for (let i = 1; i < items.length; i++) for (const m of matchings([...items.slice(1, i), ...items.slice(i + 1)])) yield [[a, items[i]], ...m];
}
function permutations(n: number): number[][] {
  if (n === 0) return [[]];
  const out: number[][] = [];
  for (const p of permutations(n - 1)) for (let i = 0; i <= p.length; i++) out.push([...p.slice(0, i), n - 1, ...p.slice(i)]);
  return out.sort((x, y) => { for (let i = 0; i < x.length; i++) if (x[i] !== y[i]) return x[i] - y[i]; return 0; });
}
type Diagram = { edges: [string, string][]; count: number; connected: boolean; bubble: boolean };
const cache: Record<string, Diagram[]> = {};
/** Every Wick contraction of n external fields and k vertices of degree `deg`, grouped into topologies. */
function countDiagrams(n: number, k: number, deg: number): Diagram[] {
  const key = `${n}|${k}|${deg}`;
  if (cache[key]) return cache[key];
  const legs: Leg[] = [...Array.from({ length: n }, (_, i): Leg => ["e", i, 0])];
  for (let j = 0; j < k; j++) for (let l = 0; l < deg; l++) legs.push(["v", j, l]);
  if (legs.length % 2) return (cache[key] = []);
  const perms = permutations(k), classes = new Map<string, number>();
  for (const mt of matchings(legs)) {
    // canonical form: the smallest sorted edge list over all relabellings of the vertices
    let best = "";
    for (const pm of perms) {
      const node = (x: Leg) => (x[0] === "e" ? `e${x[1]}` : `v${pm[x[1]]}`);
      const e = mt.map(([a, b]) => { const p = node(a), q = node(b); return p < q ? `${p}|${q}` : `${q}|${p}`; }).sort().join(",");
      if (!best || e < best) best = e;
    }
    classes.set(best, (classes.get(best) ?? 0) + 1);
  }
  const out: Diagram[] = [];
  for (const [key2, count] of classes) {
    const edges = (key2 ? key2.split(",") : []).map((e) => e.split("|") as [string, string]);
    const nodes = [...Array.from({ length: n }, (_, i) => `e${i}`), ...Array.from({ length: k }, (_, j) => `v${j}`)];
    const adj = new Map(nodes.map((x) => [x, new Set<string>()]));
    for (const [a, b] of edges) { adj.get(a)!.add(b); adj.get(b)!.add(a); }
    const seen = new Set<string>(), comps: string[][] = [];
    for (const nd of nodes.slice().sort()) {
      if (seen.has(nd)) continue;
      const comp = new Set<string>(), stack = [nd];
      while (stack.length) { const y = stack.pop()!; if (comp.has(y)) continue; comp.add(y); for (const z of adj.get(y)!) if (!comp.has(z)) stack.push(z); }
      comp.forEach((c) => seen.add(c));
      comps.push([...comp]);
    }
    out.push({ edges, count, connected: comps.length === 1, bubble: comps.some((c) => c.every((x) => x[0] === "v")) });
  }
  // connected first, then without vacuum bubbles, then by number of pairings (stable, like Python's sort)
  out.sort((a, b) => Number(!a.connected) - Number(!b.connected) || Number(a.bubble) - Number(b.bubble) || b.count - a.count);
  return (cache[key] = out);
}
function diagramSvg(edges: [string, string][], n: number, k: number) {
  const W = 210, H = 130, pos: Record<string, [number, number]> = {};
  if (n === 2) { pos.e0 = [16, 65]; pos.e1 = [194, 65]; }
  else if (n === 4) Object.assign(pos, { e0: [16, 18], e1: [16, 112], e2: [194, 18], e3: [194, 112] });
  else if (n === 3) Object.assign(pos, { e0: [16, 18], e1: [16, 112], e2: [194, 65] });
  else if (n === 1) pos.e0 = [16, 65];
  ({ 1: [105], 2: [72, 138], 3: [55, 105, 155], 4: [45, 85, 125, 165] } as Record<number, number[]>)[k]?.forEach((x, j) => (pos[`v${j}`] = [x, k === 3 && j === 1 ? 50 : 65]));
  let b = `<rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="10" fill="#fff" stroke="${C.line}"/>`;
  const mult = new Map<string, number>();
  for (const [a, c] of edges) mult.set(`${a}|${c}`, (mult.get(`${a}|${c}`) ?? 0) + 1);
  for (const [key, m] of mult) {
    const [a, c] = key.split("|"), [x1, y1] = pos[a], [x2, y2] = pos[c];
    if (a === c) { for (let q = 0; q < m; q++) { const ang = -Math.PI / 2 + q * Math.PI; b += `<circle cx="${x1 + 15 * Math.cos(ang)}" cy="${y1 + 15 * Math.sin(ang)}" r="15" fill="none" stroke="${C.cyan}" stroke-width="1.8"/>`; } continue; }
    for (const o of m === 1 ? [0] : m === 2 ? [-16, 16] : [-22, 0, 22]) {
      const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, L = Math.hypot(x2 - x1, y2 - y1) || 1, nx = -(y2 - y1) / L, ny = (x2 - x1) / L;
      b += `<path d="M${x1} ${y1} Q${(mx + 2 * o * nx).toFixed(1)} ${(my + 2 * o * ny).toFixed(1)} ${x2} ${y2}" fill="none" stroke="${C.cyan}" stroke-width="1.8"/>`;
    }
  }
  for (const [nd, [x, y]] of Object.entries(pos)) {
    if (nd[0] === "v") b += `<circle cx="${x}" cy="${y}" r="4.5" fill="${C.text}"/>`;
    else b += `<circle cx="${x}" cy="${y}" r="3.5" fill="#fff" stroke="${C.text}" stroke-width="1.4"/><text x="${x + (x < 100 ? -9 : 9)}" y="${y + 4}" text-anchor="middle" font-size="10" fill="${C.muted}">${+nd.slice(1) + 1}</text>`;
  }
  return `<svg viewBox="0 0 ${W} ${H}" class="chart" style="max-width:220px;margin:0 auto" role="img" aria-label="Feynman diagram">${b}</svg>`;
}
const fact = (n: number): number => (n <= 1 ? 1 : n * fact(n - 1));

export function mount(root: HTMLElement) {
  const [p] = tabs(root, [""]);
  const s = { deg: 4, n: 2, k: 1, all: false };
  const rig = bench(p, () => import("../scenes/feynman"), { list: [] as { edges: [string, string][]; S: string; count: number }[], n: 2, k: 1, id: "" }, { title: "The diagrams as wire models", line: "Red balls: vertices, where lines meet. Loops that begin and end at the same vertex are amber." });
  const row = controls(p), dyn = el("div", "ctl-row", p);
  seg(row, "Theory", ["φ⁴", "φ³"], "φ⁴", (v) => { s.deg = v === "φ⁴" ? 4 : 3; s.n = 2; s.k = 1; build(); draw(); });
  toggle(row, "Include disconnected", false, (v) => { s.all = v; draw(); });
  const st = el("div", "", p), msg = el("div", "", p), grid = el("div", "", p), more = el("p", "labnote", p), nt = note(p, "");
  grid.style.cssText = "display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:10px;margin:8px 0";
  function build() {
    dyn.innerHTML = "";
    seg(dyn, "External legs", s.deg === 4 ? [0, 2, 4] : [0, 1, 2, 3, 4], s.n, (v) => { s.n = v; s.k = Math.min(s.k, Math.floor((12 - v) / s.deg)); build(); draw(); });
    const kmax = Math.floor((12 - s.n) / s.deg); // at most 12 fields: 10 395 pairings
    seg(dyn, "Order (number of vertices)", Array.from({ length: kmax + 1 }, (_, i) => i), s.k, (v) => { s.k = v; draw(); });
  }
  function draw() {
    const { n, k, deg } = s, total = n + deg * k;
    grid.innerHTML = ""; more.textContent = ""; msg.innerHTML = "";
    if (total % 2) { st.innerHTML = ""; nt.innerHTML = ""; verdict(msg, "info", `${n} external legs and ${k} vertices of degree ${deg} give an odd number of fields (${total}): they cannot all be paired, so this correlation function vanishes at this order.`); return; }
    const res = countDiagrams(n, k, deg), pairings = res.reduce((a, r) => a + r.count, 0), norm = fact(k) * fact(deg) ** k, shown = res.filter((r) => r.connected || s.all);
    stats(st, [["Fields to pair", String(total), `${n} external + ${k} × ${deg}`], ["Wick pairings", pairings.toLocaleString("en"), `(${total} − 1)!! = ${pairings.toLocaleString("en")}`], ["Distinct diagrams", String(res.length), `${res.filter((r) => r.connected).length} connected`], ["Vertex factor", k ? `1/(${k}!·${deg}!${"⁰¹²³⁴"[k]})` : "1", "from expanding the exponential"]]);
    nt.innerHTML = `Each diagram's weight is (number of pairings that draw it) × (1/${k}!)(1/${deg}!)^${k} = 1/S, so the symmetry factor is S = ${k}!·(${deg}!)^${k} ÷ pairings. A loop that can be flipped over, or two lines that can be swapped, makes S bigger. Vacuum bubbles (pieces with no external legs) cancel when you divide by the vacuum amplitude, which is why only connected diagrams matter in the end.`;
    rig.set({ list: shown.slice(0, 16).map((r) => { const S = norm / r.count; return { edges: r.edges, count: r.count, S: Math.abs(S - Math.round(S)) < 1e-9 ? String(Math.round(S)) : String(Number(S.toPrecision(3))) }; }), n, k, id: `${n}|${k}|${deg}|${s.all}` });
    if (!shown.length) { verdict(msg, "info", "No connected diagrams here: switch on 'Include disconnected'."); return; }
    shown.slice(0, 16).forEach((r) => {
      const c = el("div", "", grid), S = norm / r.count, Stxt = Math.abs(S - Math.round(S)) < 1e-9 ? String(Math.round(S)) : String(Number(S.toPrecision(3)));
      c.innerHTML = diagramSvg(r.edges, n, k) + `<div style="text-align:center;font-size:0.9rem;line-height:1.45">${r.count.toLocaleString("en")} pairings<br>symmetry factor <b>${Stxt}</b><br><span style="color:${C.muted}">${r.connected ? "connected" : r.bubble ? "vacuum bubble" : "disconnected"}</span></div>`;
    });
    if (shown.length > 16) more.textContent = `…and ${shown.length - 16} more.`;
  }
  build(); draw();
}
