// Guides for the labs of Part V, solids.
import type { Guide } from "../guide-types";
export default {
  band_lab: {
    ask: { q: "Why do electrons in a crystal have energy bands with gaps between them?", o: ["Because of the walls of the crystal", "Because waves with certain lengths are thrown back by the row of atoms"], a: 1, why: "Where half a wave fits the spacing, the reflections add up. No travelling wave exists there, and a gap opens." },
    tour: [
      { do: [["tab", "Tight binding"], ["Lattice", "1D chain"]], say: "A row of atoms: the single level widens to a band." },
      { do: [["Lattice", "Square"]], say: "In two dimensions the density of states has a sharp peak in the middle." },
      { do: [["Lattice", "Graphene"]], say: "Graphene: two bands that touch in points. Near them the electrons behave as if they had no mass." },
      { do: [["tab", "Kronig"], ["Barrier strength", 0]], say: "Free electrons: no walls, no gaps." },
      { do: [["Barrier strength", 8]], say: "Strong walls: narrow bands, wide gaps." },
    ],
    goals: [
      { t: "Make a band exactly 8 eV wide with a chain.", is: [["Bandwidth", "~", 8], ["ctl:Lattice", "has", "1D"]], hint: "For a chain the width is 4t.", by: [["tab", "Tight binding"], ["Hopping", 2]] },
      { t: "Close all gaps.", is: [["ctl:Barrier strength", "=", 0]], hint: "Take the walls away.", by: [["tab", "Kronig"], ["Barrier strength", 0]] },
    ],
  },
  phonon_lab: {
    ask: { q: "Why can diamond hardly take up heat at room temperature?", o: ["It is too hard", "Its vibrations need larger portions of energy than the heat can give"], a: 1, why: "Light atoms and stiff bonds make fast vibrations. Their quanta are frozen out until the crystal is much hotter." },
    tour: [
      { do: [["tab", "Dispersion"], ["Branch shown", "acoustic"], ["Wave shown", 0.1]], say: "A long wave: neighbours move together. This is sound." },
      { do: [["Branch shown", "optical"]], say: "The optical branch: neighbours move against each other. Infrared light can excite it." },
      { do: [["tab", "Heat capacity"], ["Debye temperature", 105]], say: "Lead: soft and heavy, and already fully warm at 100 K." },
      { do: [["Debye temperature", 2230]], say: "Diamond: at room temperature most of its vibrations are still frozen." },
      { do: [["tab", "Low temperature"]], say: "Near absolute zero the heat capacity falls as T³. Debye was right, and Einstein's simpler model falls too fast." },
    ],
    goals: [{ t: "Find a solid whose heat capacity at 300 K is below a quarter of the classical value.", is: [["C at 300 K (Debye)", "<", 0.25]], hint: "Diamond has a Debye temperature of 2230 K.", by: [["tab", "Heat capacity"], ["Debye temperature", 2230]] }],
  },
  semiconductor_lab: {
    ask: { q: "Doped silicon is cooled to 20 K. What happens to the electrons?", o: ["They conduct better", "They fall back to their donors"], a: 1, why: "The heat is no longer enough to free them. This is called freeze-out." },
    tour: [
      { do: [["tab", "Carrier density"], ["Material", "Silicon"], ["Donor density", 15]], say: "Three regions: frozen at low temperature, constant in the middle, and rising steeply when the crystal itself gives electrons." },
      { do: [["Donor density", 18]], say: "More donors: the constant region reaches to higher temperatures." },
      { do: [["Material", "Germanium"], ["Donor density", 14]], say: "Germanium has a small gap. It loses its doping character at a moderate heat. That is why silicon won." },
      { do: [["tab", "Chemical potential"]], say: "The chemical potential starts near the donors and sinks to the middle of the gap." },
    ],
    goals: [{ t: "Build a material that stays doped above 800 K.", is: [["Intrinsic above", ">", 800]], hint: "Large gap, many donors.", by: [["Material", "GaAs"], ["Donor density", 18]] }],
  },
  free_electron_lab: {
    ask: { q: "How fast do electrons drift in a copper wire that carries a normal current?", o: ["Near the speed of light", "About as fast as a car", "Less than a millimetre per second"], a: 2, why: "They are very fast (1500 km/s), but in all directions. The drift is only a slight preference. The signal itself runs fast." },
    tour: [
      { do: [["tab", "The Fermi sea"], ["Metal", "Na"], ["Temperature", 300]], say: "At room temperature the edge of the Fermi sea is almost sharp. Only a few electrons near it take part." },
      { do: [["Temperature", 20000]], say: "At 20 000 K the edge is washed out." },
      { do: [["tab", "Drude"], ["Metal", "Al"]], say: "Drude's simple theory against measured values. For some metals even the sign of the carriers comes out differently." },
      { do: [["tab", "Why metals shine"]], say: "Below the plasma energy light cannot enter. Metals shine because their electrons follow the light and throw it back." },
    ],
    goals: [
      { t: "Find a metal whose carriers seem to be positive.", is: [["Sign of the carriers", "has", "positive"]], hint: "Try beryllium, magnesium, aluminium or indium.", by: [["tab", "Drude"], ["Metal", "Be"]] },
      { t: "Heat sodium until its chemical potential falls below 90 % of the Fermi energy.", is: [["Chemical potential", "<", 0.9]], hint: "You need more than 10 000 K.", by: [["tab", "The Fermi sea"], ["Metal", "Na"], ["Temperature", 14000]] },
    ],
  },
  crystal_lab: {
    ask: { q: "Which arrangement of balls fills space best?", o: ["Simple cubic", "Face-centred cubic", "Diamond"], a: 1, why: "74 % of the space is filled, and so it is in the hexagonal close packing. Kepler guessed in 1611 that nothing is better, and it was proved in 1998." },
    tour: [
      { do: [["tab", "Structures"], ["Structure", "Simple cubic"], ["Fill space", true]], say: "Simple cubic: only 52 % filled. Only polonium does it." },
      { do: [["Structure", "Face-centred"]], say: "Face-centred cubic: copper, silver, gold, aluminium." },
      { do: [["Structure", "Diamond"]], say: "Diamond is quite empty: 34 %. Strong bonds in four directions matter more than dense packing." },
      { do: [["tab", "Planes"], ["Miller index h", 1], ["Miller index k", 1], ["Miller index l", 1]], say: "The same crystal cut into planes. X-rays are reflected by them." },
      { do: [["tab", "Allowed rotations"], ["Rotation", 6]], say: "Which turns can bring a lattice back to itself? Only 2, 3, 4 and 6." },
    ],
    goals: [
      { t: "Find a structure in which every atom has exactly 8 nearest neighbours.", is: [["Nearest neighbours", "=", 8]], hint: "Iron has this structure.", by: [["tab", "Structures"], ["Structure", "Body-centred"]] },
      { t: "Find planes that are less than 0.4 a apart.", is: [["Spacing", "<", 0.4]], hint: "Larger indices, closer planes.", by: [["tab", "Planes"], ["Miller index h", 2], ["Miller index k", 2], ["Miller index l", 2]] },
    ],
  },
  diffraction_lab: {
    ask: { q: "In the pattern of iron, about half of the possible lines are missing. Why?", o: ["The detector is too weak", "The atom in the middle of the cell cancels them"], a: 1, why: "Its wave is exactly out of step for these directions. Missing lines tell you the kind of lattice." },
    tour: [
      { do: [["tab", "Powder"], ["Crystal", "Polonium"]], say: "Simple cubic: every plane gives a line." },
      { do: [["Crystal", "Iron"]], say: "Body-centred: only lines with h + k + l even remain." },
      { do: [["Crystal", "KCl"]], say: "Potassium and chlorine ions have the same number of electrons, so the crystal looks simple cubic to X-rays. The Braggs solved this puzzle in 1913." },
      { do: [["tab", "Ewald"], ["press", "Play"]], say: "Turn the crystal: a beam flashes up whenever a point crosses the circle." },
    ],
    goals: [
      { t: "Find the X-rays that put copper's first line below 21°.", is: [["First line", "has", "at 1"]], hint: "Shorter waves are bent less. (The number shown is 2θ.)", by: [["tab", "Powder"], ["Crystal", "Copper"], ["X-rays", "Molybdenum"]] },
      { t: "Take waves so long that no beam is possible at all.", is: [["Lines a powder", "=", 0]], hint: "A wavelength of more than 2a.", by: [["tab", "Ewald"], ["Lattice spacing", 0.4]] },
    ],
  },
  transport_lab: {
    ask: { q: "You cool a very pure metal to almost absolute zero. Its resistance…", o: ["goes to exactly zero", "falls until only the impurities are left"], a: 1, why: "The vibrations die out as T⁵, but the foreign atoms stay. (In a superconductor it is different.)" },
    tour: [
      { do: [["tab", "Resistance"], ["Metal", "Cu"], ["Read off", 300]], say: "At room temperature the resistance comes from the vibrations and grows evenly with T." },
      { do: [["Read off", 10], ["Impurity", 0]], say: "At 10 K a perfectly pure metal would have almost none. It falls as T⁵." },
      { do: [["Impurity", 0.5]], say: "Impurities add a constant part." },
      { do: [["tab", "A shifted"], ["press", "Play"]], say: "A current is nothing more than a tiny shift of the whole Fermi sea." },
    ],
    goals: [
      { t: "Make copper with a resistance ratio above 1000.", is: [["ρ(300 K)", ">", 1000], ["ctl:Metal", "has", "Cu"]], hint: "Take almost all impurities out.", by: [["tab", "Resistance"], ["Impurity", 0]] },
    ],
  },
  screening_lab: {
    ask: { q: "You put a charge into a metal. How far away can it still be noticed?", o: ["Across the whole piece", "Less than one atomic distance, apart from faint ripples"], a: 1, why: "The electrons move in at once and hide it. Only small ripples remain, the Friedel oscillations." },
    tour: [
      { do: [["tab", "What holds"], ["Electron spacing", 2]], say: "Dense electrons: their motion costs too much energy." },
      { do: [["Electron spacing", 4.8]], say: "There is a best density. Real metals lie near it." },
      { do: [["tab", "Screening"]], say: "The charge is surrounded within half an ångström. Then come the ripples." },
      { do: [["tab", "Plasmons"]], say: "All electrons together can swing against the ions, at about 15 eV in aluminium." },
    ],
    goals: [{ t: "Find the best electron spacing (total energy at its lowest).", is: [["ctl:Electron spacing", "~", 4.2]], hint: "Look for the bottom of the curve, near 4.2.", by: [["tab", "What holds"], ["Electron spacing", 4.2]] }],
  },
  cohesion_lab: {
    ask: { q: "Add up the attraction and repulsion of all ions in a salt crystal, sphere by sphere. What do you get?", o: ["Always 1.7476", "The sum jumps about and does not settle"], a: 1, why: "Each sphere has a charge of its own. Only if you make each step neutral do you get Madelung's number." },
    tour: [
      { do: [["tab", "Noble-gas"], ["Element", "Neon"]], say: "Neon atoms are held only by weak van der Waals forces: 0.02 eV each." },
      { do: [["Element", "Xenon"]], say: "Xenon has softer clouds and is bound more strongly." },
      { do: [["tab", "Madelung"], ["Show the neutralised", false]], say: "The plain sum over spheres never comes to rest." },
      { do: [["Show the neutralised", true]], say: "Neutralise each step, and it settles at 1.7476." },
      { do: [["tab", "Ionic"]], say: "Salt: nearly 8 eV per pair of ions. The repulsion takes away only about a tenth." },
    ],
    goals: [{ t: "Find the most strongly bound salt in the list.", is: [["Binding energy", "<", -10]], hint: "Small ions come closest.", by: [["tab", "Ionic"], ["Salt", "LiF"]] }],
  },
  dielectric_lab: {
    ask: { q: "Salt is clear as glass. For which light is it a mirror?", o: ["For ultraviolet", "For far infrared", "For none"], a: 1, why: "There the light shakes the ions against each other, and in a certain band no wave can travel inside." },
    tour: [
      { do: [["tab", "Light meets lattice"], ["Crystal", "NaCl"]], say: "Light and lattice vibration mix. Between the two branches there is a gap, and there the crystal reflects." },
      { do: [["Damping", 0.2]], say: "With damping the mirror gets worse." },
      { do: [["tab", "Ferroelectric"], ["Temperature", 0.4]], say: "Warm: the crystal has no polarisation of its own." },
      { do: [["Temperature", -0.6], ["Electric field", 0.2]], say: "Cold: two valleys, up and down. The field can flip it from one to the other, which is a memory." },
    ],
    goals: [
      { t: "Make a mirror that reflects more than 98 %.", is: [["Peak reflectivity", ">", 98]], hint: "Little damping.", by: [["tab", "Light meets lattice"], ["Damping", 0.004]] },
      { t: "Heat the ferroelectric until its own polarisation is gone.", is: [["Spontaneous", "=", 0]], hint: "Go above T₀.", by: [["tab", "Ferroelectric"], ["Temperature", 0.4]] },
    ],
  },
  disorder_lab: {
    ask: { q: "A chain of atoms has slightly irregular energies. Can an electron run through it for ever?", o: ["Yes, if the disorder is weak", "No, in one dimension any disorder traps it"], a: 1, why: "This is Anderson localisation. Weak disorder only makes the patch longer." },
    tour: [
      { do: [["tab", "Waves trapped"], ["Disorder strength", 0]], say: "A perfect chain: the wave fills all of it." },
      { do: [["Disorder strength", 1.5]], say: "Some disorder: the wave sits in one patch." },
      { do: [["Disorder strength", 5], ["Logarithmic scale", true]], say: "Strong disorder: only a few atoms. On a logarithmic scale the sides are straight, so it decays exponentially." },
      { do: [["tab", "Vacancies"], ["Metal", "Aluminium"], ["Temperature", 900]], say: "Atoms move too: by jumping into empty places." },
    ],
    goals: [{ t: "Trap the electron on 6 sites or fewer.", is: [["Sites the state", "<", 6.5]], hint: "Turn the disorder up.", by: [["tab", "Waves trapped"], ["Disorder strength", 6]] }],
  },
  fermi_surface_lab: {
    ask: { q: "How can you measure the shape of a surface that exists only in momentum space?", o: ["Not at all", "From wiggles in a strong magnetic field"], a: 1, why: "The wiggles repeat evenly in 1/B, and their spacing gives the area of the orbit. That is how the Fermi surfaces of the metals were mapped." },
    tour: [
      { do: [["tab", "Shape"], ["Electrons per atom", 0.3]], say: "Few electrons: a small circle, like free electrons." },
      { do: [["Electrons per atom", 1]], say: "Exactly half filled: a square standing on its corner." },
      { do: [["Electrons per atom", 1.6]], say: "More than half: the orbit now surrounds empty states. The carriers behave as if they were positive." },
      { do: [["tab", "Quantum oscillations"], ["Temperature", 1]], say: "The magnetisation wiggles as the field changes. The peak on the right gives the frequency, and so the area." },
      { do: [["Temperature", 15]], say: "Warm: the wiggles are smeared out." },
    ],
    goals: [
      { t: "Make a hole-like orbit.", is: [["says", "has", "Hole-like"]], hint: "Fill the band more than half.", by: [["tab", "Shape"], ["Electrons per atom", 1.5]] },
      { t: "Set up an orbit with an area of 0.10 Å⁻² (within 2 %).", is: [["Orbit area", "~", 0.1]], hint: "The area grows in proportion to the frequency.", by: [["tab", "Quantum oscillations"], ["Frequency", 1050]] },
    ],
  },
  junction_lab: {
    ask: { q: "Why does a white LED lamp need about 3 V, and a red one only 2 V?", o: ["It is brighter", "Blue photons carry more energy, and each electron must bring it along"], a: 1, why: "The voltage gives each electron its energy. White LEDs are blue LEDs with a yellow coating." },
    tour: [
      { do: [["tab", "The junction"], ["Voltage", 0]], say: "p and n joined: at the border the carriers cancel, and a hill of 0.7 eV is left. Nothing flows." },
      { do: [["Voltage", 0.6]], say: "A forward voltage lowers the hill. The current grows ten times for every 60 mV." },
      { do: [["Voltage", -3]], say: "Backwards: the hill grows, and the empty zone gets wider. That is a diode." },
      { do: [["tab", "Light from current"], ["Indium", 20]], say: "In gallium nitride electrons and holes meet and send out blue light. This was worth a Nobel Prize in 2014." },
      { do: [["tab", "Current from light"], ["Voltage at the load", 0.75]], say: "The other way round: sunlight makes pairs, and the field at the junction separates them." },
    ],
    goals: [
      { t: "Make green light near 530 nm.", is: [["Wavelength", "~", 530]], hint: "More indium.", by: [["tab", "Light from current"], ["Indium", 30]] },
      { t: "Get an efficiency above 30 % from one solar cell.", is: [["Efficiency", ">", 30]], hint: "Choose a gap near 1.3 eV and the best voltage.", by: [["tab", "Current from light"], ["Gap of the material", 1.34], ["Voltage at the load", 0.98]] },
    ],
  },
  transistor_lab: {
    ask: { q: "What does the gate of a transistor do?", o: ["It sends electrons into the channel", "Its field pulls electrons together under the oxide"], a: 1, why: "No current flows through the gate. That is why such switches need so little energy." },
    tour: [
      { do: [["tab", "One transistor"], ["Gate voltage", 0.2]], say: "Gate low: no channel, almost no current." },
      { do: [["Gate voltage", 1.5]], say: "Gate high: a thin layer of electrons joins source and drain." },
      { do: [["Drain voltage", 3]], say: "More voltage at the drain hardly helps: the channel is pinched off at its end." },
      { do: [["Length of the channel", 15]], say: "Very short: the drain reaches the source, and the switch no longer closes well. This limits how small transistors can be." },
      { do: [["tab", "Two make"], ["Input", 1]], say: "Two transistors, one opens when the other closes: a NOT gate. Billions of them work in a phone." },
    ],
    goals: [
      { t: "Switch the inverter: a high input, an output below 0.1 V.", is: [["Output", "<", 0.1], ["Input", ">", 0.5]], hint: "Raise the input.", by: [["tab", "Two make"], ["Input", 1.1]] },
      { t: "Halve the supply voltage and see what a switching costs: below 0.4 fJ.", is: [["Energy per switching", "<", 0.4]], hint: "The energy goes as the square of the voltage.", by: [["tab", "Two make"], ["Supply voltage", 0.6]] },
    ],
  },
  qdot_lab: {
    ask: { q: "Two flasks hold crystals of the same material. One glows green, the other red. Which crystals are larger?", o: ["The green ones", "The red ones"], a: 1, why: "More room means less energy for the electron, and so redder light." },
    tour: [
      { do: [["tab", "One electron at a time"], ["Gate voltage", 1], ["Temperature", 0.3]], say: "A tiny island. One more electron would cost 2 meV, so no current flows." },
      { do: [["Gate voltage", 1.5]], say: "At this gate voltage one and two electrons cost the same. They pass one after the other." },
      { do: [["Temperature", 20]], say: "Too warm: the heat pays for it, and the steps are gone." },
      { do: [["tab", "Dots that glow"], ["Radius", 1.6]], say: "Small dots glow blue." },
      { do: [["Radius", 4]], say: "Large ones glow red. Television screens use this." },
    ],
    goals: [
      { t: "Make cadmium selenide glow at 620 nm.", is: [["Wavelength", "~", 620]], hint: "Make them larger.", by: [["tab", "Dots that glow"], ["Radius", 3.35]] },
      { t: "Make an island that counts electrons with an energy above 10 meV.", is: [["Energy to add one", ">", 10]], hint: "Make it small: little capacitance.", by: [["tab", "One electron"], ["Capacitance", 10]] },
    ],
  },
  qpc_lab: {
    ask: { q: "You slowly widen a narrow passage for electrons. The conductance grows…", o: ["evenly", "in equal steps"], a: 1, why: "Each new half wave that fits across opens one more lane, and each lane conducts exactly 2e²/h." },
    tour: [
      { do: [["Width of the gap", 15]], say: "Too narrow: not even half a wave fits. No current." },
      { do: [["Width of the gap", 32]], say: "One lane, one step: 2e²/h." },
      { do: [["Width of the gap", 95]], say: "Four lanes." },
      { do: [["Temperature", 15]], say: "Warm: the steps are washed out." },
      { do: [["Temperature", 0.5], ["Magnetic field", 3]], say: "A magnetic field pushes the lanes apart, and fewer are open." },
    ],
    goals: [
      { t: "Open exactly three lanes: a conductance of 3.", is: [["Conductance", "~", 3]], hint: "Look at the staircase. The width must hold between 3 and 4 half waves.", by: [["Width of the gap", 76]] },
    ],
  },
  raman_lab: {
    ask: { q: "Green laser light hits a sample. Some of the light that comes back is slightly redder. Where did the energy go?", o: ["It was lost in the lens", "Into vibrations of the sample"], a: 1, why: "The photon left one quantum of vibration behind. The amount is a fingerprint of the material." },
    tour: [
      { do: [["Sample", "Diamond"]], say: "Diamond has one sharp line at 1332 per centimetre." },
      { do: [["Sample", "Graphene"]], say: "A single layer of carbon looks quite different from diamond, although both are pure carbon." },
      { do: [["Sample", "Silicon"], ["Temperature", 1200]], say: "Hot silicon: now the line on the left is strong as well. The ratio of the two is a thermometer." },
      { do: [["Sample", "Water"], ["The sample also", true]], say: "In practice fluorescence often covers the faint signal. A redder laser helps." },
    ],
    goals: [
      { t: "Heat silicon until the left line is more than half as high as the right one.", is: [["Left / right", ">", 0.5], ["ctl:Sample", "has", "Silicon"]], hint: "Above 1000 K.", by: [["Sample", "Silicon"], ["Temperature", 1400]] },
      { t: "Choose a laser so that the light from diamond comes back beyond 850 nm.", is: [["Its wavelength", ">", 850], ["ctl:Sample", "has", "Diamond"]], hint: "Use an infrared laser.", by: [["Sample", "Diamond"], ["Laser", 785]] },
    ],
  },
} as Record<string, Guide>;
