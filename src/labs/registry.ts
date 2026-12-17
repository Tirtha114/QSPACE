// Labs that have been rebuilt to run in the browser, keyed by the id the exporter gives them
// (the Python function name in the Streamlit app). Any lab not listed here shows as a card that
// opens it in classic QSpace until it is ported.
import HydrogenLab from "../components/HydrogenLab.astro";

export const PORTED: Record<string, any> = {
  hydrogen_lab: HydrogenLab,
};
