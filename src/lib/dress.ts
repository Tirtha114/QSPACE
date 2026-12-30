// Finishes a chapter's HTML when the site is built: sets figures in their sections and gives key words a hover definition.
import glossary from "../data/glossary.json";
import { FIGS } from "../figures";

const G = (glossary as { id: string; t: string; d: string; u?: string; a?: string[]; no?: boolean }[]);
const escRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const NAMES = G.filter((g) => !g.no).flatMap((g) => [g.t, ...(g.a ?? [])].map((n) => ({ n, g }))).sort((a, b) => b.n.length - a.n.length);
const BY = new Map(NAMES.map(({ n, g }) => [n.toLowerCase(), g]));
// an ordinary word may carry a plural s; words with inner capitals (QED, SQUID) must match exactly
const RE = NAMES.length ? new RegExp(`(?<![\\p{L}\\p{N}-])(${NAMES.map(({ n }) => escRe(n)).join("|")})(s?)(?![\\p{L}\\p{N}-])`, "iu") : null;
const attr = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export const figure = (f: { svg: string; cap: string }, n: number) => `<figure class="fig"><div class="frame">${f.svg}</div><figcaption><b>Figure ${n}. </b>${f.cap}</figcaption></figure>`;

export function dress(html: string, url: string): string {
  const figs = FIGS[url] ?? [];
  // figures go after the first paragraph of their section
  figs.forEach((f, i) => { let at = -1; for (let k = 0; k < Math.max(1, f.at); k++) at = html.indexOf("<h2", at + 1); const p = at < 0 ? -1 : html.indexOf("</p>", at); if (p < 0) throw new Error(`${url}: no section ${f.at} for figure ${i + 1}`); html = `${html.slice(0, p + 4)}\n${figure(f, i + 1)}${html.slice(p + 4)}`; });
  if (!RE) return html;
  const used = new Set<string>(), skip: string[] = []; let spans = 0, here = 0, total = 0;
  return html.replace(/<!--[\s\S]*?-->|<[^>]+>|[^<]+/g, (tok) => {
    if (tok[0] === "<") {
      const m = tok.match(/^<(\/?)([a-z0-9]+)/i); if (!m) return tok; const [, close, tag0] = m, tag = tag0.toLowerCase();
      if (spans) { if (tag === "span") spans += close ? -1 : 1; return tok; }                       // inside a formula
      if (tag === "span" && /class="katex/.test(tok)) { spans = 1; return tok; }
      if (/^(a|code|pre|h[1-6]|figure|table|svg|strong)$/.test(tag) || (tag === "div" && (skip.length || /takeaways/.test(tok)))) { if (close) { const i = skip.lastIndexOf(tag); if (i >= 0) skip.splice(i); } else skip.push(tag); }
      if (tag === "p" && !close) here = 0;
      return tok;
    }
    if (spans || skip.length || total >= 12 || here >= 2) return tok;
    let out = "", rest = tok;
    while (here < 2 && total < 12) {
      const m = rest.match(RE); if (!m) break;
      const g = BY.get(m[1].toLowerCase())!, exact = !/[A-Z]/.test(g.t.slice(1)) || m[1] === g.t || (g.a ?? []).includes(m[1]);
      const upto = m.index! + m[0].length;
      if (!exact || used.has(g.id) || g.u === url) { out += rest.slice(0, upto); rest = rest.slice(upto); continue; }
      used.add(g.id); here++; total++;
      out += `${rest.slice(0, m.index)}<span class="term" tabindex="0">${m[0]}<span class="tip" role="tooltip">${attr(g.d)}</span></span>`; rest = rest.slice(upto);
    }
    return out + rest;
  });
}
