// Guides of all labs, collected from src/data/guides/*.ts (one file per part of the library).
import type { Guide } from "./guide-types";
const files = import.meta.glob("./guides/*.ts", { eager: true, import: "default" }) as Record<string, Record<string, Guide>>;
export const GUIDES: Record<string, Guide | undefined> = Object.assign({}, ...Object.values(files));
