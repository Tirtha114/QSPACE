// The full text of the chapters, cut into sections, so a search can open the page at the right place.
import { getCollection, render } from "astro:content";
import parts from "../data/parts.json";
import { plain } from "../lib/plaintext";

export async function GET() {
  const all = await getCollection("chapters"), by = Object.fromEntries(all.map((c) => [`/${c.data.part}/${c.id.split("/").pop()}/`, c]));
  const secs: { d: number; a: string; h: string; x: string }[] = [];
  let d = 0;
  for (const p of parts) for (const c of p.chapters) {
    const e = by[c.url];
    if (e) {
      const heads = (await render(e)).headings.filter((h) => h.depth === 2);
      (e.body ?? "").split(/^## .*$/m).forEach((x, i) => { const t = plain(x); if (t) secs.push({ d, a: i ? heads[i - 1]?.slug ?? "" : "", h: i ? heads[i - 1]?.text ?? "" : "", x: t }); });
    }
    d++;
  }
  return new Response(JSON.stringify(secs), { headers: { "Content-Type": "application/json" } });
}
