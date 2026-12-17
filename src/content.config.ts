import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// Every chapter of the library. Generated .md files come from tools/export_streamlit.py;
// hand-made .mdx files (with figures and components) take their place one chapter at a time.
const chapters = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/chapters" }),
  schema: z.object({
    title: z.string(),
    key: z.string(),
    part: z.string(),
    order: z.number(),
    summary: z.string().default(""),
    plain: z.string().default(""),
    refs: z.array(z.string()).default([]),
    labs: z.array(z.string()).default([]),
    minutes: z.number().default(10),
    classic: z.string().optional(),
    handmade: z.boolean().default(false),
  }),
});

export const collections = { chapters };
