// Which labs run in the browser, keyed by the lab id the exporter gives them (the Python function
// name in the Streamlit app). Any lab not listed here shows as a card that opens it in classic QSpace.
//
// - Big hand-built labs are Astro components, listed by hand below.
// - Every file src/labs/live/<id>.ts (exporting `mount(root)`) is picked up automatically and
//   rendered by the generic LiveLab component.
import HydrogenLab from "../components/HydrogenLab.astro";

const liveFiles = Object.keys(import.meta.glob("./live/*.ts"));
const liveIds = liveFiles.map((f) => f.split("/").pop()!.replace(/\.ts$/, ""));

export const PORTED: Record<string, any> = {
  hydrogen_lab: HydrogenLab,
  ...Object.fromEntries(liveIds.map((id) => [id, "live"])),
};
