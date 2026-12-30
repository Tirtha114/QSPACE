// Short texts with $maths$, **bold**, *italics* and [links](…) as HTML, made when the site is built.
import katex from "katex";
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const math = (x: string, displayMode: boolean) => { try { return katex.renderToString(x, { displayMode, throwOnError: true, strict: false }); } catch (e) { throw new Error(`Formula "${x}": ${(e as Error).message}`); } };
export function rich(s: string): string {
  const keep: string[] = [], put = (h: string) => `\u0001${keep.push(h) - 1}\u0001`;
  return esc(s.replace(/\$\$([\s\S]+?)\$\$/g, (_, x) => put(math(x, true))).replace(/\$([^$]+)\$/g, (_, x) => put(math(x, false))))
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, '<a href="$2">$1</a>').replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>").replace(/\*([^*]+)\*/g, "<em>$1</em>")
    .replace(/\u0001(\d+)\u0001/g, (_, i) => keep[+i]);
}
export const paras = (s: string) => s.trim().split(/\n\s*\n/).map((p) => `<p>${rich(p.trim())}</p>`).join("\n");
export const slug = (s: string) => s.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9α-ω]+/g, "-").replace(/^-|-$/g, "");
