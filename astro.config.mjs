import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import { unified } from "@astrojs/markdown-remark";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import { readdir, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { join } from "node:path";
import { createHash } from "node:crypto";

// The folder the site is served from: "/" at home, "/QSPACE" on GitHub Pages (set by the build workflow).
const base = process.env.SITE_BASE || "/";
// The site's own address, e.g. "https://name.github.io". Link previews, the sitemap and canonical links need it.
const site = process.env.SITE_URL || undefined;

// Pages and chapters write their links from the top of the site ("/labs/"). When the site is served
// from a folder, put that folder in front of them once the pages are built.
const linksUnderBase = {
  name: "links-under-base",
  hooks: {
    "astro:build:done": async ({ dir, logger }) => {
      const root = base.replace(/\/+$/, "");
      // the files to keep for reading without a connection, and a stamp so that browsers notice a new version
      const all = (await readdir(dir, { recursive: true, withFileTypes: true })).filter((e) => e.isFile()).map((e) => join(e.parentPath, e.name).slice(fileURLToPath(dir).length).replaceAll("\\", "/"));
      const keep = all.filter((f) => !/^(og\/|sw\.js|robots|sitemap|404)|\.(ttf|woff)$/.test(f)).map((f) => f.replace(/index\.html$/, "")).map((f) => f || "./").sort();
      await writeFile(new URL("offline.json", dir), JSON.stringify(keep));
      const stamp = createHash("sha256").update(keep.join("\n")); for (const f of all.filter((f) => f.endsWith(".html")).sort()) stamp.update(await readFile(new URL(f, dir)));
      const sw = new URL("sw.js", dir); await writeFile(sw, (await readFile(sw, "utf8")).replaceAll('"__BUILD__"', JSON.stringify(stamp.digest("hex").slice(0, 12))));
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
  site,
  integrations: [mdx(), linksUnderBase],
  markdown: {
    processor: unified({
      remarkPlugins: [remarkMath],
      rehypePlugins: [[rehypeKatex, { strict: false }]],
    }),
  },
  devToolbar: { enabled: false },
});
