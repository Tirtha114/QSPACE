// Guides for the labs of Part III, quantum field theory.
import type { Guide } from "../guide-types";
export default {
  running_coupling_lab: {
    ask: { q: "You look at a quark with more and more energy. The strong force between quarks becomes…", o: ["stronger", "weaker", "it stays the same"], a: 1, why: "This is asymptotic freedom. Gluons carry the strong charge themselves and spread it out. Near a quark there is less of it." },
    tour: [
      { do: [["tab", "Strong coupling"]], say: "The strong coupling falls from about 0.27 at 2 GeV to 0.09 at 1 TeV." },
      { do: [["Pretend all scales", true], ["Number of flavours", 17]], say: "With 17 kinds of quark the effect would be reversed: no asymptotic freedom, no protons as we know them." },
      { do: [["tab", "Electromagnetic"]], say: "Electric charge does the opposite. Pairs in the vacuum hide it, so it seems larger from close by." },
      { do: [["tab", "All three"], ["Add supersymmetric", true]], say: "With additional particles all three forces would meet at one energy. None of them has been found so far." },
    ],
    goals: [{ t: "Destroy asymptotic freedom: make b₀ negative.", is: [["b₀", "<", 0]], hint: "Add quark flavours. The limit is 16½.", by: [["Pretend all scales", true], ["Number of flavours", 18]] }],
  },
  causality_lab: {
    ask: { q: "Can a relativistic particle be found outside its light cone?", o: ["In the theory of one particle, yes, a little", "Never, in any theory"], a: 0, why: "The one-particle picture leaks. In the field theory it does no harm: measurements outside the cone do not influence each other." },
    tour: [
      { do: [["tab", "One particle leaks"], ["Mass m", 0.5]], say: "A light particle, started at one point. Part of the probability lies outside the light cone." },
      { do: [["Mass m", 6]], say: "A heavy particle leaks much less. The tail is as long as its Compton wavelength." },
      { do: [["tab", "Fields commute"]], say: "In field theory the commutator is exactly zero outside the cone. Nothing done there can have an effect here." },
    ],
    goals: [{ t: "Bring the leak below one part in 10⁴.", is: [["Probability outside", "<", 1e-4]], hint: "Heavy, and not too early.", by: [["tab", "One particle leaks"], ["Mass m", 6], ["Time t", 3]] }],
  },
  chain_to_field_lab: {
    ask: { q: "What does the mass of a field mean for a chain of beads?", o: ["Heavier beads", "A spring that holds each bead at its place", "Fewer beads"], a: 1, why: "With such springs even the longest wave costs energy. This lowest frequency is the mass." },
    tour: [
      { do: [["Number of beads", "8"], ["Mode number", 1], ["press", "Play"]], say: "Eight beads on a string. You see the single beads." },
      { do: [["Number of beads", "128"]], say: "128 beads: it looks like a smooth field." },
      { do: [["Pinning", 20]], say: "Now each bead is tied to its place. Even the slowest wave has a lowest frequency: the field has a mass." },
      { do: [["Start with", "A pluck"]], say: "A pluck contains many waves. With a mass they travel at different speeds, and the pulse falls apart." },
    ],
    goals: [{ t: "Give the field a gap of at least 25.", is: [["Gap at k", ">", 24.9]], hint: "Tie the beads down.", by: [["Pinning", 28]] }],
  },
  fock_casimir_lab: {
    ask: { q: "Two uncharged metal plates stand very close together in a vacuum. What happens?", o: ["Nothing", "They attract each other", "They repel each other"], a: 1, why: "Between the plates fewer waves fit than outside, even in the vacuum. This is the Casimir effect, and it has been measured." },
    tour: [
      { do: [["tab", "Fock space"], ["press", "Reset to vacuum"], ["press", "a†3"]], say: "Start with the vacuum and create one quantum of the third wave." },
      { do: [["press", "a†3"]], say: "Another one: the factor is √2. Bosons like to join their own kind." },
      { do: [["Fermions", true], ["press", "Reset to vacuum"], ["press", "a†3"], ["press", "a†3"]], say: "Fermions: the second attempt gives zero. That is Pauli's rule in the language of fields." },
      { do: [["tab", "Casimir"], ["Plate separation", 20]], say: "Even an empty vacuum has energy. At 20 nm the plates are pressed together quite strongly." },
    ],
    goals: [{ t: "Bring the plates so close that the pressure reaches one atmosphere.", is: [["Compare", ">", 1]], hint: "The pressure grows as 1/d⁴. About 10 nm.", by: [["tab", "Casimir"], ["Plate separation", 10]] }],
  },
  helicity_lab: {
    ask: { q: "The pion can decay to an electron or to a muon, which is 200 times heavier. Which is more common?", o: ["The electron, since it is lighter", "The muon, by far"], a: 1, why: "The weak force makes the charged particle with the wrong handedness. A light particle hardly has any of it, so the decay to electrons is 10 000 times rarer." },
    tour: [
      { do: [["tab", "Mix"], ["Momentum p", -1]], say: "A slow particle is an even mixture of left- and right-handed." },
      { do: [["Momentum p", 2]], say: "Near the speed of light, chirality and helicity are almost the same thing." },
      { do: [["tab", "Why the pion"]], say: "This decides how a pion decays. The simple prediction misses the measured ratio by only 4 %, and quantum corrections explain the rest." },
    ],
    goals: [{ t: "Make the wrong-handed part smaller than 10⁻⁵.", is: [["Wrong-chirality", "<", 1e-5]], hint: "Faster!", by: [["tab", "Mix"], ["Momentum p", 3]] }],
  },
  mandelstam_lab: {
    ask: { q: "Three numbers s, t and u describe a collision of two particles. How many of them are free?", o: ["Three", "Two", "One"], a: 1, why: "Their sum is fixed by the masses. Two remain: the energy and the angle." },
    tour: [
      { do: [["Centre-of-mass energy", 2], ["Massless", false]], say: "At the threshold: all the energy is in the masses, and nothing moves." },
      { do: [["Centre-of-mass energy", 4], ["Scattering angle", 30]], say: "s is the energy squared. t and u tell how much momentum is handed over." },
      { do: [["Scattering angle", 150]], say: "Turn the angle round, and t and u change places." },
      { do: [["Massless", true]], say: "Without masses the sum is zero." },
    ],
    goals: [{ t: "Find a collision with t = u.", is: [["ctl:Scattering angle", "=", 90]], hint: "The same amount to both sides.", by: [["Scattering angle", 90]] }],
  },
  diagram_counter_lab: {
    ask: { q: "What is a Feynman diagram?", o: ["A picture of the paths of the particles", "A name for a group of terms in a sum"], a: 1, why: "Each diagram stands for all pairings that look alike. The symmetry factor says how many there are." },
    tour: [
      { do: [["Theory", "φ⁴"], ["External legs", "2"], ["Order", "1"]], say: "One vertex and two legs: 15 ways to pair the fields, but only two different pictures." },
      { do: [["Order", "2"]], say: "Second order: many more pairings, still only a few diagrams." },
      { do: [["Include disconnected", true]], say: "Pictures that fall apart cancel in the end. That is why they are usually left out." },
      { do: [["Theory", "φ³"]], say: "Another theory, with three lines at each vertex." },
    ],
    goals: [{ t: "Find a case with more than 10 000 pairings.", is: [["Wick pairings", ">", 10000]], hint: "φ⁴ at second order with four legs.", by: [["Theory", "φ⁴"], ["External legs", "4"], ["Order", "2"]] }],
  },
  gauge_freedom_lab: {
    ask: { q: "You change the vector potential by the gradient of any function. What can an experiment notice?", o: ["A changed field", "Nothing"], a: 1, why: "The magnetic field is the curl of A, and a gradient has no curl. The wave takes on a phase that hides the change." },
    tour: [
      { do: [["Gauge function", "none"]], say: "The arrows of A for an even magnetic field." },
      { do: [["Gauge function", "wiggles"], ["Strength", 3]], say: "Wild changes in the arrows, and the magnetic field stays the same to the last digit." },
      { do: [["Magnetic field", "Flux tube"]], say: "A tube of flux: outside there is no field, but A is not zero. It cannot be removed there, and electrons notice." },
    ],
    goals: [{ t: "Change A by more than 2 somewhere, without changing B.", is: [["Largest change in A", ">", 2], ["Largest change in B", "<", 1e-9]], hint: "Turn up the strength.", by: [["Gauge function", "a ramp"], ["Strength", 3]] }],
  },
  qed_processes_lab: {
    ask: { q: "How do we know that quarks come in three colours?", o: ["They were photographed", "Collisions make hadrons three times as often as one colour would give"], a: 1, why: "Every colour is another way for the collision to end. The measured ratio fits three." },
    tour: [
      { do: [["tab", "e⁺e⁻"], ["Collision energy", 0.25]], say: "Just enough energy for two muons: they come out evenly in all directions." },
      { do: [["Collision energy", 10]], say: "High energy: the shape 1 + cos²θ, the mark of particles with spin ½." },
      { do: [["tab", "Counting colours"], ["Number of quark colours", "1"]], say: "With one colour the line lies far below the data." },
      { do: [["tab", "Compton"], ["Photon energy", 1]], say: "Hard gamma rays hit electrons and fly mostly forward, with less energy than before." },
    ],
    goals: [
      { t: "Choose the number of colours that fits.", is: [["says", "has", "Three colours fit"], ["ctl:Include the first", "has", "false"]], hint: "Switch off the correction and see whether three still fits best.", by: [["tab", "Counting colours"], ["Number of quark colours", "3"], ["Include the first", false]] },
    ],
  },
  lattice_pi_lab: {
    ask: { q: "In a double well the paths sometimes jump from one side to the other. What do these jumps tell?", o: ["Nothing, they are errors", "How large the gap between the two lowest levels is"], a: 1, why: "Each jump is an instanton, a tunnelling event. The more jumps, the greater the splitting." },
    tour: [
      { do: [["Potential", "Harmonic"]], say: "Random paths in a harmonic trap. Their average gives the ground-state energy, about one half." },
      { do: [["Potential", "Double well"], ["Monte Carlo sweeps", "4000"]], say: "In the double well the path sits on one side and now and then hops over." },
      { do: [["Lattice spacing", "0.5"]], say: "A coarse lattice gives wrong numbers. You have to go to small steps." },
    ],
    goals: [{ t: "Find the ground-state energy of the harmonic trap: between 0.45 and 0.55.", is: [["Ground-state energy", ">", 0.45], ["Ground-state energy", "<", 0.55], ["ctl:Potential", "has", "Harmonic"]], hint: "Many sweeps, small spacing.", by: [["Potential", "Harmonic"], ["Lattice spacing", "0.2"], ["Monte Carlo sweeps", "4000"]] }],
  },
  g2_lab: {
    ask: { q: "How many digits of the electron's magnetism agree between theory and experiment?", o: ["About 4", "About 8", "About 12"], a: 2, why: "It is the most exact comparison in all of science." },
    tour: [
      { do: [["Loops included", 1]], say: "One loop: Schwinger's α/2π from 1948. Already three digits are right." },
      { do: [["Loops included", 3]], say: "Three loops, 72 diagrams." },
      { do: [["Loops included", 5]], say: "Five loops, 12 672 diagrams, computed on supercomputers." },
      { do: [["Value of the fine-structure", "α from caesium"]], say: "Two measurements of α do not agree with each other. This is now the greatest uncertainty." },
    ],
    goals: [{ t: "Reach 9 digits with as few loops as possible.", is: [["Digits that agree", ">", 8.5], ["ctl:Loops included", "<", 4.5]], hint: "Three or four loops.", by: [["Loops included", 4]] }],
  },
  counterterm_lab: {
    ask: { q: "A loop diagram gives infinity. What do physicists do?", o: ["They give up the theory", "They use one measurement to fix the coupling, and then predict all others"], a: 1, why: "The dependence on the cutoff cancels as soon as you compare measurable things with each other." },
    tour: [
      { do: [["Cutoff", 2]], say: "Choose a highest energy, the cutoff. The bare coupling is set so that the measured value comes out." },
      { do: [["Cutoff", 8]], say: "A very different cutoff needs another bare coupling, but the prediction hardly changes." },
      { do: [["Measured coupling", 6]], say: "A strong coupling grows faster with energy." },
    ],
    goals: [{ t: "Get a prediction above 6 at Q = 100 m.", is: [["Prediction at Q", ">", 6]], hint: "Start with a larger measured coupling.", by: [["Measured coupling", 5]] }],
  },
  block_spin_lab: {
    ask: { q: "You look at a magnet from further and further away. At which temperature does it always look the same?", o: ["At a very low one", "At the critical temperature", "At a very high one"], a: 1, why: "There are islands of all sizes. No length stands out, so the picture does not change when you zoom out." },
    tour: [
      { do: [["Temperature", 0.8]], say: "Below the critical temperature: with each blocking step the picture becomes more orderly." },
      { do: [["Temperature", 1.3]], say: "Above it: it becomes more and more random." },
      { do: [["Temperature", 1]], say: "Exactly at it: the same kind of picture at every size." },
    ],
    goals: [{ t: "Make the flow run to complete disorder.", is: [["Flows to", "has", "disorder"]], hint: "Heat it.", by: [["Temperature", 1.3]] }],
  },
  mexican_hat_lab: {
    ask: { q: "A ball rolls from the top of a perfectly round hat into the rim. Is the symmetry gone?", o: ["Yes, from the laws", "Only from the state, not from the laws"], a: 1, why: "All directions were equally good. The ball had to choose one. This is called spontaneous symmetry breaking." },
    tour: [
      { do: [["tab", "The potential"], ["Temperature", 1.2]], say: "Hot: the lowest point is in the middle. Everything is symmetric." },
      { do: [["Temperature", 0.2]], say: "Cold: a ring-shaped valley. The ball lies somewhere in it." },
      { do: [["Which way", 200]], say: "Another nudge, another place, the same energy. Rolling along the valley costs nothing: a particle without mass." },
      { do: [["tab", "Higgs"], ["Vacuum value", 3]], say: "Joined to a gauge field, the photon takes up this motion and becomes heavy. In a superconductor this is why magnetic fields are kept out." },
    ],
    goals: [
      { t: "Restore the symmetry.", is: [["Vacuum value", "=", 0]], hint: "Heat above T_c.", by: [["tab", "The potential"], ["Temperature", 1.2]] },
      { t: "Make a force with a range below 0.5.", is: [["Range of the force", "<", 0.5]], hint: "A heavy carrier means a short range.", by: [["tab", "Higgs"], ["Vacuum value", 3], ["Gauge coupling", 1]] },
    ],
  },
  neutrino_lab: {
    ask: { q: "Muon neutrinos start in Tokai and arrive in Kamioka, 295 km away. What are they then?", o: ["Still muon neutrinos", "Mostly another kind"], a: 1, why: "A neutrino is made as one flavour but travels as a mixture of masses. The parts get out of step on the way." },
    tour: [
      { do: [["Experiment", "T2K"]], say: "At this energy and distance almost all muon neutrinos have vanished. A few appear as electron neutrinos." },
      { do: [["Experiment", "Daya Bay"]], say: "Reactors in China: a small dip measured the last unknown mixing angle in 2012." },
      { do: [["Experiment", "KamLAND"]], say: "Far from many reactors: the slow oscillation shows up." },
      { do: [["Experiment", "DUNE"], ["Antineutrinos", true]], say: "Do antineutrinos behave differently? DUNE is meant to find out." },
    ],
    goals: [{ t: "Find an experiment in which more than 80 % survive at its energy.", is: [["Survival", ">", 0.8]], hint: "Look at the reactor experiments.", by: [["Experiment", "Daya Bay"]] }],
  },
  spectral_flow_lab: {
    ask: { q: "Can a theory that treats left and right alike lose this symmetry when it becomes quantum?", o: ["No", "Yes"], a: 1, why: "This is an anomaly. A neutral pion could hardly decay without it." },
    tour: [
      { do: [["tab", "Spectral flow"], ["press", "Play"]], say: "An electric field pushes all levels along. On one side particles come out of the sea, on the other they disappear in it." },
      { do: [["tab", "π⁰"], ["Number of quark colours", 1]], say: "The decay of the pion depends on it. With one colour the predicted width is nine times too small." },
      { do: [["Number of quark colours", 3]], say: "Three colours give the measured value." },
      { do: [["tab", "Anomaly cancellation"], ["e_R", false]], say: "In the forces themselves anomalies are not allowed. Take out one particle, and the Standard Model breaks down." },
    ],
    goals: [{ t: "Remove quarks and leptons in the Standard Model and see whether the rest can stand: keep all quarks, remove both leptons.", is: [["ctl:L_L", "has", "false"], ["ctl:e_R", "has", "false"], ["ctl:Q_L", "has", "true"]], hint: "Switch off L_L and e_R.", by: [["tab", "Anomaly cancellation"], ["L_L", false], ["e_R", false]] }],
  },
  unruh_lab: {
    ask: { q: "Which black hole is hotter, a small one or a big one?", o: ["The small one", "The big one"], a: 0, why: "The temperature goes as 1/M. A black hole gets hotter as it loses mass, and ends in a flash." },
    tour: [
      { do: [["tab", "Unruh"], ["Acceleration", 1]], say: "The acceleration of a falling stone: the vacuum looks colder than anything that could be measured." },
      { do: [["Acceleration", 20.4]], say: "For one kelvin you need 10²⁰ metres per second squared." },
      { do: [["tab", "Hawking"], ["Black-hole mass", 30.3]], say: "A black hole as heavy as the Sun: 60 billionths of a kelvin. It takes in more from the background than it gives off." },
      { do: [["Black-hole mass", 11]], say: "As heavy as a mountain chain: extremely hot, and it evaporates in a time shorter than the age of the universe." },
    ],
    goals: [{ t: "Find a black hole that is warmer than the cosmic background (2.7 K).", is: [["Hawking temperature", ">", 2.7]], hint: "Less than the mass of the Moon.", by: [["tab", "Hawking"], ["Black-hole mass", 22]] }],
  },
} as Record<string, Guide>;
