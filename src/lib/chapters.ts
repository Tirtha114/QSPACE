import parts from "../data/parts.json";
import labs from "../data/labs.json";
export const CHAPTERS = parts.flatMap((p) => p.chapters.map((c, i) => ({ ...c, n: i + 1, part: p })));
export const chapterAt = (url: string) => CHAPTERS.find((c) => c.url === url);
export const labAt = (id: string) => labs.find((l) => l.id === id);
