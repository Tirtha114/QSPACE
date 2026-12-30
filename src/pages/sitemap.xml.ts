// The list of pages for search engines. Its addresses need the site's own address, SITE_URL in the build.
import parts from "../data/parts.json";
import labs from "../data/labs.json";
import { PAGES } from "../lib/pages";
import type { APIContext } from "astro";

export function GET({ site }: APIContext) {
  const root = site ? new URL(import.meta.env.BASE_URL.replace(/\/*$/, "/"), site).href : "/";
  const paths = ["", "labs/", "study/", "about/", "hi/", "bn/", "or/", ...PAGES.map((p) => p.url.slice(1)), ...parts.flatMap((p) => [`${p.key}/`, `exercises/${p.key}/`, ...p.chapters.map((c) => c.url.slice(1))]), ...labs.map((l) => `labs/${l.id}/`)];
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map((p) => `<url><loc>${root}${p}</loc></url>`).join("\n")}\n</urlset>\n`, { headers: { "Content-Type": "application/xml" } });
}
