// Guides for the labs of Part VII, superconductivity.
import type { Guide } from "../guide-types";
export default {
  bcs_lab: {
    ask: { q: "What do the electrons in a superconductor need in order to carry a current without loss?", o: ["Perfect order of the atoms", "A gap: a smallest energy for breaking a pair"], a: 1, why: "If every disturbance costs at least 2Δ, small ones cannot do anything at low temperature." },
    tour: [
      { do: [["Temperature T / T_c", 0.05]], say: "Near absolute zero: the gap is at its largest, and no states exist inside it." },
      { do: [["Temperature T / T_c", 0.9]], say: "Warmer: pairs break, and the gap closes quickly." },
      { do: [["Temperature T / T_c", 1.1]], say: "Above T_c: an ordinary metal." },
      { do: [["Critical temperature", 1.2]], say: "Aluminium becomes superconducting at 1.2 K. In simple theory 2Δ/k_BT_c is 3.53 for every material." },
    ],
    goals: [
      { t: "Make a superconductor with a gap Δ(0) above 6 meV.", is: [["Δ(0)", ">", 6]], hint: "The gap grows with T_c.", by: [["Critical temperature", 45]] },
      { t: "Destroy the superconductivity by heat.", is: [["State", "has", "Normal"]], hint: "Go above T_c.", by: [["Temperature T / T_c", 1.1]] },
    ],
  },
  josephson_lab: {
    ask: { q: "Two superconductors are separated by a thin insulator. You apply a constant voltage. What flows?", o: ["Nothing", "A constant current", "An alternating current with an exact frequency"], a: 2, why: "The frequency is 483.6 GHz for each millivolt. Because of this the volt is now realised with such junctions." },
    tour: [
      { do: [["tab", "I–V"], ["Microwave amplitude", 0]], say: "Without microwaves: up to the critical current there is no voltage at all." },
      { do: [["Microwave amplitude", 1]], say: "With microwaves steps appear, at exact voltages." },
      { do: [["tab", "SQUID"], ["Junction asymmetry", 0]], say: "Two junctions in a ring: the greatest current swings with the magnetic flux. It can feel the field of a beating heart." },
      { do: [["Device", "Single wide junction"]], say: "One wide junction gives the same pattern as light behind a slit." },
    ],
    goals: [
      { t: "Make step n = 1 wider than 0.9 I_c.", is: [["Step n = 1", ">", 0.9]], hint: "Tune amplitude and frequency. High frequency and a large amplitude.", by: [["tab", "I–V"], ["Microwave amplitude", 2], ["Drive frequency", 1.1]] },
      { t: "Spoil the SQUID: bring the modulation depth below 0.5.", is: [["Modulation depth", "<", 0.5]], hint: "Make the two junctions unequal.", by: [["tab", "SQUID"], ["Junction asymmetry", 0.6]] },
    ],
  },
  vortex_lab: {
    ask: { q: "A strong magnet is brought to a type-II superconductor. What does the field do?", o: ["It stays out completely", "It enters in thin tubes, each with the same flux"], a: 1, why: "Each tube carries exactly one flux quantum h/2e. Superconducting magnets work in this state." },
    tour: [
      { do: [["tab", "Inside a vortex"], ["Ginzburg", 5]], say: "In the core the superconductivity vanishes. The field reaches further out than the core." },
      { do: [["Ginzburg", 0.75]], say: "Close to the border between the two types both lengths are alike." },
      { do: [["tab", "Type I or"], ["κ", -0.8]], say: "Type I: a wall costs energy, so the field is not let in." },
      { do: [["κ", 0.5]], say: "Type II: walls bring energy. As many as possible are made: vortices." },
      { do: [["tab", "A lattice"], ["Magnetic field", 5]], say: "They repel each other and form a regular lattice. The triangle is best, by a little." },
    ],
    goals: [
      { t: "Pack the vortices closer than 20 nm.", is: [["Distance between", "<", 20]], hint: "Raise the field.", by: [["tab", "A lattice"], ["Magnetic field", 8]] },
      { t: "Find the border between type I and type II.", is: [["Wall energy", "<", 0.05], ["Wall energy", ">", -0.05]], hint: "κ = 1/√2, on this scale −0.15.", by: [["tab", "Type I or"], ["κ", -0.15]] },
    ],
  },
  andreev_lab: {
    ask: { q: "An electron with little energy comes from a metal to a superconductor. There are no states for it inside. What happens?", o: ["It bounces back as an electron", "A hole comes back, and a pair goes on"], a: 1, why: "It takes a partner along. Two charges cross for one that arrived, so the conductance is doubled." },
    tour: [
      { do: [["tab", "Through"], ["Barrier strength", 0]], say: "A clean contact: twice the normal conductance inside the gap." },
      { do: [["Barrier strength", 2]], say: "A barrier: now it is a tunnel contact, and the gap appears as it really is." },
      { do: [["Barrier strength", 0], ["Spin polarisation", 0.8]], say: "In a magnet most electrons find no partner of opposite spin. The effect measures the polarisation." },
      { do: [["tab", "Bound states"], ["Transparency", 1]], say: "Between two superconductors: bound states whose energy depends on the phase. They carry the Josephson current." },
    ],
    goals: [{ t: "Bring the conductance at zero voltage below 0.1.", is: [["Conductance at zero", "<", 0.1]], hint: "A strong barrier.", by: [["tab", "Through"], ["Barrier strength", 3]] }],
  },
  pairing_lab: {
    ask: { q: "How was it shown that the pair wave in cuprates changes its sign from one direction to the other?", o: ["With a microscope", "With a junction round the corner of a crystal"], a: 1, why: "At the corner the two sides cancel each other. At zero field the current has a minimum and not a maximum." },
    tour: [
      { do: [["tab", "Shape"], ["Pairing", "s-wave"]], say: "s-wave: the same gap in all directions, as in lead or aluminium." },
      { do: [["Pairing", "d-wave"]], say: "d-wave: four lobes with changing sign, and four directions without any gap." },
      { do: [["tab", "The corner"], ["Sign change", 1]], say: "The corner test: a dip at zero field is the mark of d-wave." },
      { do: [["Sign change", 0]], say: "Without a sign change: the usual peak." },
      { do: [["tab", "Doping"], ["Compound", "HgBa"]], say: "The record holder at normal pressure: 135 K." },
    ],
    goals: [
      { t: "Find a compound and a doping with T_c above 130 K.", is: [["Critical temperature", ">", 130]], hint: "The mercury compound, at its best doping.", by: [["tab", "Doping"], ["Compound", "HgBa"], ["Holes per copper", 0.16]] },
      { t: "Kill the superconductivity by too much doping.", is: [["Critical temperature", "has", "none"]], hint: "Above 0.27 holes per copper.", by: [["tab", "Doping"], ["Holes per copper", 0.29]] },
    ],
  },
  transmon_lab: {
    ask: { q: "Why did the transmon replace the older charge qubit?", o: ["It is faster", "Stray charges hardly change its frequency"], a: 1, why: "The sensitivity to charge falls exponentially with E_J/E_C. The price is small: the levels become a little more evenly spaced." },
    tour: [
      { do: [["tab", "Charge box"], ["E_J/E_C", -0.3]], say: "A charge qubit: the levels go up and down with every stray electron." },
      { do: [["E_J/E_C", 1.7]], say: "At a ratio of 50 the levels are flat. Charge noise no longer matters." },
      { do: [["tab", "Levels in"], ["E_J/E_C", 1.7]], say: "The levels in the cosine well are not quite evenly spaced. That is needed: otherwise a pulse would also drive the next step." },
    ],
    goals: [{ t: "Bring the wobble below 1 kHz and keep the steps apart by more than 150 MHz.", is: [["Wobble", "has", " Hz"], ["Next step differs", "<", -150]], hint: "A ratio near 60 to 100.", by: [["tab", "Charge box"], ["E_J/E_C", 1.95]] }],
  },
} as Record<string, Guide>;
