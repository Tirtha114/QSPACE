import type { Learn } from "./learn-types";
const files = import.meta.glob("./learn/*.ts", { eager: true, import: "default" }) as Record<string, Record<string, Learn>>;
/** Keyed by address, "/part/slug/". */
export const LEARN: Record<string, Learn | undefined> = Object.fromEntries(Object.entries(files).flatMap(([f, d]) => { const part = f.split("/").pop()!.replace(".ts", ""); return Object.entries(d).map(([slug, v]) => [`/${part}/${slug}/`, v]); }));
