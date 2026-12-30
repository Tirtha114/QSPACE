// The figures of all chapters: src/figures/<part>.ts, each exporting { "slug": [{ at, cap, svg }] }.
export interface Figure { at: number; cap: string; svg: string }      // `at` is the number of the section it belongs to
const files = import.meta.glob(["./*.ts", "!./kit.ts", "!./index.ts"], { eager: true, import: "default" }) as Record<string, Record<string, Figure[]>>;
export const FIGS: Record<string, Figure[] | undefined> = Object.fromEntries(Object.entries(files).flatMap(([f, d]) => Object.entries(d).map(([slug, v]) => [`/${f.slice(2, -3)}/${slug}/`, v])));
