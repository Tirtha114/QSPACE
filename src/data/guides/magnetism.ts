// Guides for the labs of Part VI, magnetism.
import type { Guide } from "../guide-types";
export default {
  magnetism_lab: {
    ask: { q: "Two spins like to be opposite. You turn up a magnetic field slowly. The magnetisation…", o: ["grows evenly", "stays zero, then jumps"], a: 1, why: "The singlet does not notice the field. At a certain strength the triplet becomes cheaper, and the state changes all at once." },
    tour: [
      { do: [["Exchange J", 0.6], ["Magnetic field", 0]], say: "Without a field: the singlet lies lowest, and the two spins cancel each other." },
      { do: [["Magnetic field", 0.4]], say: "The field splits the triplet. One branch comes down." },
      { do: [["Magnetic field", 0.8]], say: "Past the crossing: the ground state is now magnetic." },
      { do: [["Exchange J", -0.5]], say: "With negative J the spins like to be parallel: a tiny ferromagnet." },
    ],
    goals: [{ t: "Set up a pair that turns magnetic only above a field of 0.9.", is: [["Critical field", ">", 0.9]], hint: "The critical field is equal to J.", by: [["Exchange J", 1]] }],
  },
  hubbard_lab: {
    ask: { q: "Two electrons on two atoms repel each other strongly when they meet. What does the material become?", o: ["A better metal", "An insulator"], a: 1, why: "Each stays on its own atom. This is a Mott insulator: half-filled bands and still no current." },
    tour: [
      { do: [["Interaction", 0]], say: "No repulsion: both atoms are doubly occupied a quarter of the time each. That is a chemical bond." },
      { do: [["Interaction", 4]], say: "Repulsion: they avoid each other." },
      { do: [["Interaction", 20]], say: "Strong repulsion: one electron on each atom. What is left is a small preference for opposite spins, J ≈ 4t²/U." },
    ],
    goals: [{ t: "Bring the double occupancy down to 1 %.", is: [["Double occupancy", "<", 0.0105]], hint: "Turn up U.", by: [["Interaction", 20]] }],
  },
  meanfield_lab: {
    ask: { q: "Weiss replaced all neighbours of a spin by their average. Is the Curie temperature he found too high or too low?", o: ["Too high", "Too low", "Exact"], a: 0, why: "The average ignores the fluctuations, and these destroy the order earlier. For the square lattice of Ising spins the true value is 57 % of his." },
    tour: [
      { do: [["tab", "Magnetisation"], ["Temperature", 0.3]], say: "Cold: nearly all spins point the same way." },
      { do: [["Temperature", 0.95]], say: "Close to the Curie temperature the order breaks down quickly." },
      { do: [["Temperature", 1.3], ["Applied field", 0.1]], say: "Above it there is no order, but a field can still turn some of the spins." },
      { do: [["tab", "Susceptibility"]], say: "The inverse susceptibility is a straight line that points to T_C. This is how it is found in experiments." },
    ],
    goals: [{ t: "Take a spin for which more than 0.23 of the order is left at 0.99 T_C.", is: [["m at 0.99", "<", 0.17]], hint: "Compare the spin values: J = ½ has the most. Try the others.", by: [["Spin J", "∞ (classical)"]] }],
  },
  sw_lab: {
    ask: { q: "In which direction is a small magnet easiest to flip?", o: ["Exactly against its axis", "At 45° to it", "At 90°"], a: 1, why: "At 45° half the anisotropy field is enough. This is the tip of the Stoner–Wohlfarth astroid." },
    tour: [
      { do: [["tab", "Hysteresis"], ["Field angle", 0]], say: "A field along the axis: a square loop. The magnet keeps its state until it flips at once." },
      { do: [["Field angle", 90]], say: "Across the axis: no memory at all, only a slow turning." },
      { do: [["Field angle", 45]], say: "At 45° it flips most easily." },
      { do: [["tab", "Astroid"]], say: "All switching fields together form this star. Inside it two states are stable, outside only one." },
    ],
    goals: [{ t: "Find the angle with the lowest switching field.", is: [["Switching field", "<", 0.5015]], hint: "In the middle between 0° and 90°.", by: [["Field angle", 45]] }],
  },
  demag_lab: {
    ask: { q: "Which shape works best for a permanent magnet of a weak material?", o: ["A thin disc", "A long rod"], a: 1, why: "The poles of a magnet make a field against it. If they are far apart, this field is weak. That is why old magnets were long bars or horseshoes." },
    tour: [
      { do: [["tab", "Shape"], ["Length / width", -1.2]], say: "A flat disc: the field of its own poles nearly cancels it." },
      { do: [["Length / width", 1.2]], say: "A needle: almost no opposing field." },
      { do: [["tab", "Magnets that work"], ["Magnet", "Alnico"], ["Length / width", -0.5]], say: "Alnico, short and wide: it demagnetises itself." },
      { do: [["Magnet", "Neodymium"]], say: "Neodymium magnets resist this. That is why they can be small and flat." },
    ],
    goals: [
      { t: "Make a body whose demagnetising factor is below 0.05.", is: [["Factor along", "<", 0.05]], hint: "Long and thin.", by: [["tab", "Shape"], ["Length / width", 1]] },
      { t: "Get at least 330 kJ/m³ out of neodymium.", is: [["Energy product used", ">", 330]], hint: "There is a best shape, a little flatter than a cube.", by: [["tab", "Magnets that work"], ["Magnet", "Neodymium"], ["Length / width", -0.17]] },
    ],
  },
  afm_lab: {
    ask: { q: "Three spins sit on a triangle. Each wants to be opposite to its neighbours. What happens?", o: ["Two win, one loses", "They stand at 120° to each other"], a: 1, why: "Not all wishes can be met. For spins that can turn freely, the best compromise is shared equally." },
    tour: [
      { do: [["tab", "Two opposite"], ["Temperature T/T_N", 0.1]], say: "Two sublattices, up and down. From outside the crystal seems unmagnetic." },
      { do: [["Temperature T/T_N", 0.98]], say: "At the Néel temperature the order disappears. The susceptibility has its peak there." },
      { do: [["tab", "Frustration"], ["Lattice", "Squares"]], say: "On squares every pair can be opposite." },
      { do: [["Lattice", "Triangles"], ["press", "Cool slowly"]], say: "On triangles they cannot. Three colours, three directions." },
    ],
    goals: [{ t: "Destroy the antiferromagnetic order.", is: [["Order at this", "<", 1]], hint: "Heat above T_N.", by: [["tab", "Two opposite"], ["Temperature T/T_N", 1.2]] }],
  },
  magnon_lab: {
    ask: { q: "Can a flat sheet of freely turning spins be a magnet at room temperature?", o: ["Yes", "No, long waves destroy the order"], a: 1, why: "In two dimensions and fewer there are too many cheap long waves (Mermin and Wagner). Real thin magnets need a preferred direction." },
    tour: [
      { do: [["tab", "A wave"], ["Order", "ferromagnet"], ["Waves along", 1], ["press", "Play"]], say: "A magnon: each spin is tilted a little, one after the other. A long wave costs very little energy." },
      { do: [["Waves along", 10]], say: "A short wave costs much more." },
      { do: [["tab", "Heat melts"], ["Dimension", "crystal"]], say: "In a crystal the number of magnons settles, and the order survives." },
      { do: [["Dimension", "sheet"]], say: "In a sheet it grows and grows with the size." },
    ],
    goals: [{ t: "Lose more than 10 % of the magnetisation of a crystal by heat alone.", is: [["Magnetisation lost", ">", 10], ["ctl:Dimension", "has", "crystal"]], hint: "Heat it, or take a small spin.", by: [["tab", "Heat melts"], ["Dimension", "crystal"], ["Spin S", "1/2"], ["Temperature", 1]] }],
  },
  spintronics_lab: {
    ask: { q: "How does a hard disk read its bits?", o: ["With a coil", "From the resistance of a stack of thin layers"], a: 1, why: "If two magnetic layers point the same way, electrons pass easily. This is giant magnetoresistance (Nobel Prize 2007)." },
    tour: [
      { do: [["tab", "Reading"], ["Applied field", 60]], say: "Both layers parallel: low resistance." },
      { do: [["Applied field", -20]], say: "Opposite: high resistance. A difference that can be read as 0 and 1." },
      { do: [["Spacer", "insulator"]], say: "With an insulator between them the electrons tunnel, and the effect becomes much larger." },
      { do: [["tab", "Writing"], ["Current / critical", 2], ["press", "Watch it move"]], say: "A strong current of aligned spins can turn a layer over. That is how magnetic memory chips are written." },
    ],
    goals: [{ t: "Write the bit in less than 3 ns.", is: [["Flips after", "<", 3]], hint: "More current.", by: [["tab", "Writing"], ["Current / critical", 4]] }],
  },
  mri_lab: {
    ask: { q: "What does an MRI scanner look at?", o: ["The electrons in the bones", "The magnetism of hydrogen nuclei, mostly in water"], a: 1, why: "Hydrogen is everywhere in the body. How quickly its nuclei forget a radio pulse depends on the tissue around them." },
    tour: [
      { do: [["tab", "Contrast"], ["press", "Fat bright"]], say: "Short times: tissues that recover quickly are bright. The fluid is dark." },
      { do: [["press", "Water bright"]], say: "Long times: now the fluid shines. The tumour becomes visible because it holds more water." },
      { do: [["tab", "How the picture"], ["Which part", "centre"], ["Lines measured", 8]], say: "The scanner measures a Fourier transform. The middle alone gives a blurred picture." },
      { do: [["Lines measured", 100]], say: "All of it: sharp, but it takes much longer." },
      { do: [["Which part", "every second line"]], say: "Every second line: half the time, but two heads lie on top of each other." },
    ],
    goals: [
      { t: "Wrong settings can hide a tumour. Find some: contrast below 5 %.", is: [["Tumour against", "<", 5]], hint: "Let the echo come early, with a middle time between the pulses.", by: [["tab", "Contrast"], ["Time between", 1000], ["Time to the echo", 10]] },
      { t: "Get a clear picture (error below 5 %) without measuring all lines.", is: [["Error of the picture", "<", 5], ["ctl:Lines measured", "<", 80]], hint: "The centre matters most.", by: [["tab", "How the picture"], ["Which part", "centre"], ["Lines measured", 70]] },
    ],
  },
  domains_lab: {
    ask: { q: "A piece of iron does not attract nails, although all its spins are aligned with their neighbours. Why?", o: ["The spins are too weak", "It is divided into regions that point in different directions"], a: 1, why: "These domains save the energy of the field outside. A magnet from outside makes the good ones grow." },
    tour: [
      { do: [["press", "Shake it"]], say: "Start from disorder. Stripes form by themselves, as in real garnet films." },
      { do: [["Stray field", 0.2]], say: "Without the stray field nothing asks for domains: the regions grow larger and larger." },
      { do: [["Stray field", 1.6], ["press", "Shake it"], ["press", "Sweep the field"]], say: "Sweep the field and watch the walls move. The curve is the hysteresis loop." },
      { do: [["Flaws", 1], ["press", "Sweep the field"]], say: "Flaws hold the walls back. The loop gets wider: a harder magnet." },
    ],
    goals: [
      { t: "Magnetise the film to more than 0.9.", is: [["Magnetisation", ">", 0.9]], hint: "Use the outside field.", by: [["Outside field", 2]] },
    ],
  },
} as Record<string, Guide>;
