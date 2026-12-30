// The search index of names: chapters, labs, glossary terms, formulas and pages. The full text is in search-text.json.
import { getCollection, render } from "astro:content";
import parts from "../data/parts.json";
import labs from "../data/labs.json";
import glossary from "../data/glossary.json";
import { mathText } from "../lib/plaintext";
import { PAGES } from "../lib/pages";
import { FORMULAS } from "../data/formulas";

export async function GET() {
  const all = await getCollection("chapters"), by = Object.fromEntries(all.map((c) => [`/${c.data.part}/${c.id.split("/").pop()}/`, c]));
  const docs: object[] = [];
  for (const p of parts) for (const c of p.chapters) {
    const e = by[c.url], heads = e ? (await render(e)).headings.filter((h) => h.depth === 2).map((h) => h.text) : [];
    docs.push({ k: "chapter", t: c.title, s: c.summary, u: c.url, p: p.title, h: heads.join(" · "), w: e?.data.plain });
  }
  for (const l of labs) docs.push({ k: "lab", t: l.title, s: l.line, u: `/labs/${l.id}/`, p: "", h: l.name === l.title ? "" : l.name, w: l.home.title });
  for (const g of glossary as { t: string; d: string; id: string; a?: string[] }[]) docs.push({ k: "term", t: g.t, s: g.d, u: `/glossary/#${g.id}`, p: "", h: (g.a ?? []).join(" ") });
  for (const s of FORMULAS) for (const f of s.items) docs.push({ k: "formula", t: f.name, s: mathText(f.tex), u: `/formulas/#${s.part}`, p: s.title, h: "" });
  for (const p of PAGES) docs.push({ k: "page", t: p.title, s: p.line, u: p.url, p: "", h: "" });
  return new Response(JSON.stringify(docs), { headers: { "Content-Type": "application/json" } });
}
