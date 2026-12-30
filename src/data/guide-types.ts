// A lab's guide: a question to think about first, a short tour, and challenges.
export type Move = [control: string, value: number | string | boolean];   // ["tab", "Name"] opens a tab, ["press", "Button"] presses a button
export type Test = [readout: string, op: ">" | "<" | "=" | "~" | "has", value: number | string];   // "~" is within 2 %; "ctl:Name" looks at a control instead
export interface Guide {
  ask: { q: string; o: string[]; a: number; why: string };
  tour: { do?: Move[]; say: string }[];
  goals: { t: string; is: Test[]; hint: string; by: Move[] }[];            // `by` is one way to do it, used by "Show me" and by the tests
}
