// What a chapter offers besides its text. Text may use $maths$, **bold**, *italics* and [links](/part/chapter/).
export type Pick = { q: string; o: string[]; a: number; why: string };                                 // choose one; `a` is the index of the right answer
export type Num = { q: string; n: number; tol?: number; unit?: string; why: string; calc?: string };    // type a number; `tol` is relative (default 3 %); `calc` is checked by tools/check_learn.mjs
export type Question = Pick | Num;
export interface Learn {
  needs: string[];                                     // chapters to read first, as "part/slug"
  simple: string;                                      // the idea for a complete beginner, in short paragraphs
  deeper: { t: string; x: string };                    // one step beyond the chapter
  worked: { q: string; s: string[]; a: string };       // a problem, its steps, its answer
  quiz: Question[];
  story?: { y: number; t: string; x: string };         // year, title, text
}
