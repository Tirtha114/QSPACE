// Guides for the labs of Part VIII, quantum materials.
import type { Guide } from "../guide-types";
export default {
  ssh_lab: {
    ask: { q: "A chain has strong and weak bonds in turn. When does a state appear at its ends?", o: ["When the chain ends with a strong bond", "When it ends with a weak bond"], a: 1, why: "The last atom has no strong partner. Its electron stays at the end, at zero energy." },
    tour: [
      { do: [["Intra-cell hopping", 1.5], ["Inter-cell hopping", 1]], say: "Strong bonds inside the cells: an ordinary insulator, no states in the gap." },
      { do: [["Intra-cell hopping", 1]], say: "All bonds alike: the gap closes. Only here can the phase change." },
      { do: [["Intra-cell hopping", 0.4]], say: "Strong bonds between the cells: two states in the middle of the gap, one at each end." },
    ],
    goals: [{ t: "Make a chain without edge states.", is: [["says", "has", "winding number 0"]], hint: "The bond inside the cell must be the stronger one.", by: [["Intra-cell hopping", 1.6], ["Inter-cell hopping", 0.8]] }],
  },
  qhall_lab: {
    ask: { q: "The sample is dirty and irregular. How exact are the steps of the Hall resistance?", o: ["Good to a few per cent", "Exact to nine digits and more"], a: 1, why: "The steps count something whole. Dirt even makes them wider, because it traps the electrons between the levels." },
    tour: [
      { do: [["Temperature", 0.1]], say: "Cold and in a strong field: the Hall resistance climbs in flat steps, and the ordinary resistance vanishes on them." },
      { do: [["Disorder broadening", 0.8]], say: "Too much disorder washes out the small steps." },
      { do: [["Temperature", 12], ["Disorder broadening", 0.25]], say: "Warm: the steps become the straight line of the classical Hall effect." },
      { do: [["Temperature", 0.1], ["Electron density", 6]], say: "More electrons: the same steps, at higher fields." },
    ],
    goals: [{ t: "Shift the step ν = 2 above 10 tesla.", is: [["Filling factor", ">", 10]], hint: "More electrons need more field.", by: [["Electron density", 6]] }],
  },
  haldane_lab: {
    ask: { q: "Can there be a quantum Hall effect without any magnetic field?", o: ["No", "Yes, if the hops of the electrons carry a phase"], a: 1, why: "Haldane showed it on paper in 1988. In 2013 it was measured in a magnetic film." },
    tour: [
      { do: [["tab", "Berry"], ["Phase of the diagonal", 0]], say: "Without a phase the two valleys cancel: Chern number zero." },
      { do: [["Phase of the diagonal", 0.5]], say: "With a phase both valleys have the same sign: Chern number one." },
      { do: [["Energy difference", 0.9]], say: "Make the two sites very different, and it is an ordinary insulator again." },
      { do: [["tab", "Edges"], ["Ribbon made of", "Chern"]], say: "A ribbon: at each edge one channel, and it runs in one direction only." },
    ],
    goals: [
      { t: "Reach Chern number −1.", is: [["Chern number", "has", "−1"]], hint: "Reverse the phase.", by: [["tab", "Berry"], ["Phase of the diagonal", -0.5]] },
    ],
  },
  graphene_lab: {
    ask: { q: "An electron in graphene hits a high wall head-on. How much of it gets through?", o: ["Almost nothing", "Half", "All"], a: 2, why: "Its pseudospin would have to turn round, and the wall cannot do that. At an angle the protection is lost." },
    tour: [
      { do: [["tab", "Klein"], ["Angle to read off", 0]], say: "Head-on: 100 %, however high and thick the wall." },
      { do: [["Angle to read off", 40]], say: "At an angle it depends on whether the waves fit between the two sides." },
      { do: [["tab", "Twisted"], ["Twist angle", 10]], say: "Two sheets, slightly turned: a large pattern appears." },
      { do: [["Twist angle", 1.1]], say: "Near 1.1°, the magic angle, the electrons almost stand still. In 2018 superconductivity was found there." },
    ],
    goals: [
      { t: "Turn the sheets until the electrons lose nearly all their speed.", is: [["Speed left", "<", 5]], hint: "Magic angle.", by: [["tab", "Twisted"], ["Twist angle", 1.08]] },
    ],
  },
  wannier_lab: {
    ask: { q: "Bloch waves fill the whole crystal. Can chemistry's picture of a bond between two atoms be right as well?", o: ["No", "Yes: add up the waves with the right phases, and a bond appears"], a: 1, why: "These are Wannier functions. Both descriptions span the same states." },
    tour: [
      { do: [["tab", "Choosing"], ["Randomness", 1]], say: "Random phases: a function spread over many cells." },
      { do: [["Randomness", 0]], say: "The right phases: it shrinks to a single bond." },
      { do: [["Extra turns", 1]], say: "One extra turn of the phase moves it by exactly one cell." },
      { do: [["tab", "A pump"], ["press", "Play"]], say: "Change the chain round a loop, and each electron moves on by exactly one cell. Thouless found this in 1983." },
    ],
    goals: [
      { t: "Stop the pump: make the charge per loop zero.", is: [["Charge pumped", "=", 0]], hint: "Shift the loop until it no longer goes round the closing point.", by: [["tab", "A pump"], ["Shift the loop", 1.2]] },
    ],
  },
  topo_surface_lab: {
    ask: { q: "You scratch the surface of a topological insulator. What happens to its conducting layer?", o: ["It is destroyed", "It forms again below the scratch"], a: 1, why: "The layer comes from the inside of the crystal. Wherever the crystal ends, it has to appear." },
    tour: [
      { do: [["Warping", 0], ["Magnetic coating", 0]], say: "A simple cone. The arrows show the spin: it turns with the direction of motion." },
      { do: [["Warping", 200], ["Fermi level", 0.3]], say: "In bismuth telluride the cone is warped. The Fermi line looks like a snowflake." },
      { do: [["Magnetic coating", 60]], say: "A magnetic coating opens a gap. The protection is gone." },
      { do: [["Fermi level", 0.03]], say: "With the Fermi level inside the gap the surface insulates." },
    ],
    goals: [
      { t: "Open a gap of 200 meV at the surface.", is: [["Gap", "~", 200]], hint: "Use the magnetic coating.", by: [["Magnetic coating", 100]] },
      { t: "Raise the chance to be thrown straight back above 10 %.", is: [["Straight back", ">", 10]], hint: "Magnet on, Fermi level close to the gap.", by: [["Magnetic coating", 100], ["Fermi level", 0.15]] },
    ],
  },
  cdw_lab: {
    ask: { q: "A chain of atoms with one electron each would be a metal. Is an even chain stable at absolute zero?", o: ["Yes", "No, the atoms move together in pairs"], a: 1, why: "Pairing opens a gap, and the electrons gain more than the springs cost. Peierls noticed this in the 1930s." },
    tour: [
      { do: [["tab", "A chain"], ["Push the atoms", 0.1]], say: "Push the atoms together a little. The total energy falls." },
      { do: [["press", "Let the chain"]], say: "The chain finds its best distortion. A gap has opened: an insulator." },
      { do: [["Temperature", 0.4]], say: "Warm: the gain is lost, and the chain is even again." },
      { do: [["tab", "Solitons"], ["Place of the soliton", 20]], say: "Where the two patterns meet there is a soliton. It can move freely and holds one state in the middle of the gap." },
    ],
    goals: [
      { t: "Find a stiffness for which the best distortion is below 0.05, but not zero.", is: [["Best distortion", "<", 0.05], ["Best distortion", ">", 0]], hint: "Make the chain stiff.", by: [["tab", "A chain"], ["Stiffness", 4.6]] },
      { t: "Melt the pattern: make the best distortion zero.", is: [["Best distortion", "=", 0]], hint: "Heat it.", by: [["tab", "A chain"], ["Temperature", 0.4]] },
    ],
  },
} as Record<string, Guide>;
