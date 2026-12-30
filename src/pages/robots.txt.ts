import type { APIContext } from "astro";
export const GET = ({ site }: APIContext) => new Response(`User-agent: *\nAllow: /\n${site ? `Sitemap: ${new URL(`${import.meta.env.BASE_URL.replace(/\/*$/, "/")}sitemap.xml`, site).href}\n` : ""}`);
