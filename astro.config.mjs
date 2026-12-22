import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import { unified } from "@astrojs/markdown-remark";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import { readdir, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { join } from "node:path";

// The folder the site is served from: "/" at home, "/QSPACE" on GitHub Pages (set by the build workflow).
const base = process.env.SITE_BASE || "/";

// Pages and chapters write their links from the top of the site ("/labs/"). When the site is served
// from a folder, put that folder in front of them once the pages are built.
const linksUnderBase = {
  name: "links-under-base",
  hooks: {
    "astro:build:done": async ({ dir, logger }) => {
      const root = base.replace(/\/+$/, "");
      if (!root) return;
      let n = 0;
      for (const f of await readdir(dir, { recursive: true })) {
        if (!f.endsWith(".html")) continue;
        const file = join(fileURLToPath(dir), f);
        const html = await readFile(file, "utf8");
        await writeFile(file, html.replace(/ (href|src)="(\/(?!\/)[^"]*)"/g, (all, attr, url) =>
          url === root || url.startsWith(`${root}/`) ? all : (n++, ` ${attr}="${root}${url}"`)));
      }
      logger.info(`${n} links moved under ${root}/`);
    },
  },
};

export default defineConfig({
  base,
  integrations: [mdx(), linksUnderBase],
  markdown: {
    processor: unified({
      remarkPlugins: [remarkMath],
      rehypePlugins: [[rehypeKatex, { strict: false }]],
    }),
  },
  devToolbar: { enabled: false },
});
