// The projection table: a 3D bench for every lab page that has none of its own. It shows the lab's own charts as
// solid light: curves as standing ribbons, colour maps as relief, arrows as arrows. The numbers are those of the chart.
import { Plot, bench, scr, type BenchCtl, type Rec } from "./kit";

export interface Item { k: Rec["k"]; x: ArrayLike<number>; y: ArrayLike<number>; color: string; colors?: string[]; each?: string[]; w: number; solid: boolean; dash: boolean; soft: boolean; fill: boolean; label?: string; z?: number[][]; rgb?: (v: number) => [number, number, number]; top?: number }
export interface Shot { items: Item[]; log: boolean; x: [number, number]; y: [number, number]; flat: boolean; xl: string; yl: string; id: string }
const solid = (c: string) => { const q = scr(c).trim(), m = q.match(/^rgba?\(([^)]+)\)/); if (m) { const [r, g, b] = m[1].split(/[ ,/]+/).map(Number); return `rgb(${r},${g},${b})`; } return q.startsWith("var(") ? "#8fb7d4" : q; };
const PTS = 800;
function shot(p: Plot): Shot {
  const lx = (v: number) => (p.o.xLog ? Math.log10(Math.max(v, 1e-300)) : v), ly = (v: number) => (p.o.yLog ? Math.log10(Math.max(v, 1e-300)) : v);
  // charts often draw a curve piece by piece, to colour it: put such pieces together again
  const recs: (Rec & { each?: string[] })[] = [], ends = new Map<string, number>(); for (const r of p.rec) {
    if (r.k !== "line" || r.x.length !== 2 || r.dash || r.x[0] === r.x[1]) { recs.push(r); continue; }
    const a = `${r.x[0]}|${r.y[0]}`, b = `${r.x[1]}|${r.y[1]}`, i = ends.get(a); ends.delete(a);
    if (i !== undefined) { const q = recs[i]; q.x.push(r.x[1]); q.y.push(r.y[1]); q.each!.push(r.color); q.w = Math.max(q.w ?? 2, r.w ?? 2); if (!r.soft) q.soft = false; ends.set(b, i); } else { ends.set(b, recs.length); recs.push({ ...r, x: [...r.x], y: [...r.y], each: [r.color, r.color] }); }
  }
  const items: Item[] = recs.slice(0, 160).map((r) => {
    const n = r.x.length, step = r.k === "line" && n > PTS && r.y.every(isFinite) && r.x.every(isFinite) ? (n - 1) / (PTS - 1) : 1, m = step > 1 ? PTS : n, at = (a: number[], f: (v: number) => number) => Array.from({ length: m }, (_, i) => f(a[Math.round(i * step)]));
    return { k: r.k, x: r.k === "heat" ? r.x : at(r.x, lx), y: r.k === "heat" ? r.y : at(r.y, ly), color: r.color ? solid(r.color) : "#fff", colors: r.colors?.map(solid), each: r.each && r.each.length > 2 ? r.each.map(solid) : undefined, w: r.w ?? 2, solid: r.k === "poly" && r.w === -1, dash: !!r.dash, soft: !!r.soft, fill: !!r.fill, label: r.label, z: r.z, rgb: r.map, top: r.top };
  });
  const text = (t?: string) => (t ?? "").replace(/<[^>]+>/g, "").replace(/\s*\([^)]*\)\s*$/, "").trim();
  return { items, log: !!p.o.yLog, x: [lx(p.o.x[0]), lx(p.o.x[1])], y: [ly(p.o.y[0]), ly(p.o.y[1])], flat: p.svg.classList.contains("square"), xl: text(p.o.xLabel), yl: text(p.o.yLabel), id: p.svg.getAttribute("aria-label") ?? "" };
}
const name = (p: Plot) => (p.o.title?.trim() || [p.o.yLabel, p.o.xLabel].filter(Boolean).join(" against ") || "Chart").replace(/<[^>]+>/g, "");

/** Give each page of the lab its projection table, unless it already has a bench or a 3D view. `first` names the chart to begin with. */
export function holo(root: HTMLElement, first: Record<number, number> = {}) {
  const panels = [...root.querySelectorAll<HTMLElement>(".lab-panel")];
  const fit = (panel: HTMLElement, i: number) => {
    if (root.querySelector(":scope > .bench") || panel.querySelector(".bench, .v3d, .three-view")) return;
    const all = [...panel.querySelectorAll<SVGSVGElement>("svg.lplot")].map((s) => (s as any).plot as Plot).filter(Boolean); if (!all.length) return;
    if (!all.some((p) => p.rec.length)) { let due = false; for (const p of all) p.onDraw = () => { if (!due && p.rec.length) { due = true; requestAnimationFrame(() => { for (const q of all) q.onDraw = null; fit(panel, i); }); } }; return; }
    let cur = all[first[i] ?? Math.max(0, all.findIndex((p) => p.rec.some((r) => r.k === "heat")))] ?? all[0]; if (!cur.rec.length) cur = all.find((p) => p.rec.length)!; let due = false; const box = document.createElement("div"); panel.prepend(box);
    const rig: BenchCtl<Shot & { nothing?: 1 }> = bench(box, () => import("./scenes/projector"), shot(cur), { title: name(cur), line: "This chart, standing on the projection table. It follows the controls." });
    const cap = rig.el.querySelector(".bench-cap b")!; const send = () => { due = false; if (cap.textContent !== name(cur)) cap.textContent = name(cur); rig.set(shot(cur)); };
    for (const p of all) p.onDraw = () => { if (p === cur && !due) { due = true; requestAnimationFrame(send); } };
    if (all.length > 1) {
      const pick = document.createElement("div"); pick.className = "holo-pick"; pick.setAttribute("role", "group"); pick.setAttribute("aria-label", "Chart on the projection table"); rig.el.append(pick);
      all.forEach((p, j) => { const b = document.createElement("button"); b.type = "button"; b.textContent = String(j + 1); b.title = name(p); b.setAttribute("aria-label", `Show chart ${j + 1}: ${name(p)}`); b.classList.toggle("on", p === cur); b.addEventListener("click", () => { cur = p; pick.querySelectorAll("button").forEach((x) => x.classList.toggle("on", x === b)); send(); }); pick.append(b); });
    }
  };
  panels.forEach((p, i) => { if (p.classList.contains("on")) fit(p, i); });
  root.querySelector(".lab-tabs")?.addEventListener("click", () => requestAnimationFrame(() => panels.forEach((p, i) => { if (p.classList.contains("on")) fit(p, i); })));
}
