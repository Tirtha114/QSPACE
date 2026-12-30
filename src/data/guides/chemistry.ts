// Guides for the labs of Part IX, quantum chemistry.
import type { Guide } from "../guide-types";
export default {
  lcao_lab: {
    ask: { q: "What holds two protons together in H₂⁺?", o: ["The single electron between them", "Nothing, they repel each other"], a: 0, why: "The electron spreads over both. It gains energy from the larger space and draws both nuclei toward the middle." },
    tour: [
      { do: [["tab", "Energy curves"], ["Internuclear distance", 4]], say: "Far apart: two separate atoms, no gain." },
      { do: [["Internuclear distance", 1.32]], say: "At this distance the energy is lowest: the length of the bond in this simple theory." },
      { do: [["Internuclear distance", 0.5]], say: "Too close: the protons push each other away." },
      { do: [["tab", "Electron clouds"], ["Internuclear distance", 1.32]], say: "The bonding cloud gathers between the nuclei. The antibonding one has a gap there." },
    ],
    goals: [{ t: "Pull the atoms apart until their orbitals hardly overlap (S below 0.1).", is: [["Overlap S", "<", 0.1]], hint: "More than 3 Å.", by: [["tab", "Energy curves"], ["Internuclear distance", 3.5]] }],
  },
  h2_lab: {
    ask: { q: "The Hartree–Fock method describes H₂ well. What happens when you pull the atoms apart?", o: ["It stays good", "It goes badly wrong"], a: 1, why: "It forces both electrons into one shared orbital. Half of the time both would sit on the same atom, even at great distance." },
    tour: [
      { do: [["tab", "Potential energy"], ["Bond length", 1.4]], say: "At the bond length the two curves are close together." },
      { do: [["Bond length", 6]], say: "Far apart, Hartree–Fock is wrong by nearly 8 eV. The exact curve ends at two free atoms." },
      { do: [["Slater exponent", 1]], say: "Change the size of the orbitals. With 1.0 you have unchanged hydrogen atoms: the bond is worse." },
      { do: [["tab", "Orbitals"], ["Bond length", 5]], say: "The exact state mixes two arrangements. Far apart both have the same weight." },
    ],
    goals: [{ t: "Break the molecule into two free hydrogen atoms: an exact energy of −1.00 hartree.", is: [["E(full CI)", ">", -1.002], ["E(full CI)", "<", -0.98]], hint: "Pull them far apart. Free atoms have the exponent 1.", by: [["tab", "Potential energy"], ["Bond length", 6], ["Slater exponent", 1]] }],
  },
  two_electron_lab: {
    ask: { q: "How much memory would the exact wavefunction of 10 electrons need, on a coarse grid of 10 points per direction?", o: ["A gigabyte", "10³⁰ numbers"], a: 1, why: "Each electron multiplies the size by 1000. This exponential wall is why chemistry needs clever approximations." },
    tour: [
      { do: [["tab", "Two electrons"], ["Strength of the repulsion", 0]], say: "Without repulsion each electron ignores the other." },
      { do: [["Strength of the repulsion", 1], ["Put electron 1", 1]], say: "With it, the second electron moves out of the way of the first. This is correlation." },
      { do: [["System", "molecule"]], say: "In a stretched molecule this becomes decisive." },
      { do: [["tab", "Heavy nuclei"]], say: "Nuclei are thousands of times heavier than electrons, so they can be treated separately." },
      { do: [["tab", "The exponential wall"], ["Number of electrons", 30]], say: "The density needs three coordinates only. The wavefunction needs ninety." },
    ],
    goals: [{ t: "Exceed the number of atoms in the universe (10⁸⁰) with the wavefunction.", is: [["Wavefunction on the grid", ">", 1e80]], hint: "You need fewer than 30 electrons.", by: [["tab", "The exponential wall"], ["Number of electrons", 28]] }],
  },
  kohn_sham_lab: {
    ask: { q: "Density-functional theory uses only the density of the electrons. Can that be enough?", o: ["No, information is lost", "Yes, in principle exactly"], a: 1, why: "Hohenberg and Kohn proved it in 1964. Only the exact functional is not known, so it has to be approximated." },
    tour: [
      { do: [["tab", "Solve"], ["Atomic number", 2], ["Show the density", 1]], say: "Start with a guess for helium." },
      { do: [["Show the density", 12]], say: "The density makes a potential, the potential makes a new density, and so on, until nothing changes any more." },
      { do: [["Atomic number", 18]], say: "Argon: three shells can be seen in the density." },
      { do: [["Electron–electron", "Plain repulsion"]], say: "Without exchange and correlation each electron repels itself. The energy gets much worse." },
      { do: [["tab", "All atoms"]], say: "All atoms from hydrogen to argon in one view." },
    ],
    goals: [{ t: "Find an atom whose total energy comes out with an error below 0.4 %.", is: [["Error", "<", 0.4]], hint: "Heavier atoms do better.", by: [["tab", "Solve"], ["Atomic number", 18]] }],
  },
  basis_lab: {
    ask: { q: "Why do chemists use Gaussians, although atoms have a sharp tip at the nucleus?", o: ["They look nicer", "Their integrals can be done exactly and fast"], a: 1, why: "A product of two Gaussians is again a Gaussian. A few of them together imitate the tip well enough." },
    tour: [
      { do: [["tab", "Building"], ["Number of Gaussians", 1], ["press", "Find the best"]], say: "One Gaussian: too round at the nucleus, too short outside." },
      { do: [["Number of Gaussians", 3], ["press", "Find the best"]], say: "Three: much better." },
      { do: [["Number of Gaussians", 6], ["press", "Find the best"]], say: "Six: nearly exact, only the tip itself is still missing." },
      { do: [["tab", "Smoothing"], ["Valence orbital", "Silicon 3s"]], say: "The other way: replace the wild part near the nucleus by a smooth one. Then a few plane waves are enough." },
    ],
    goals: [{ t: "Bring the error of hydrogen below 1 meV.", is: [["Error", "<", 1]], hint: "Take many Gaussians and let the lab find the best values.", by: [["tab", "Building"], ["Number of Gaussians", 8], ["press", "Find the best"]] }],
  },
  quasiparticle_lab: {
    ask: { q: "Simple density-functional theory predicts a band gap for silicon that is…", o: ["too large", "about half as large as measured", "exact"], a: 1, why: "It describes the ground state, not the energy to add an electron. The GW method repairs this." },
    tour: [
      { do: [["tab", "A dressed"], ["Coupling", 0]], say: "A bare electron: one sharp line." },
      { do: [["Coupling", 1]], say: "Coupled to the others it drags a cloud along. The main line gets weaker, and satellites appear." },
      { do: [["tab", "Excitons"], ["Semiconductor", "GaN"]], say: "Light makes an electron and a hole. They orbit each other like a hydrogen atom, just below the gap." },
      { do: [["tab", "The band-gap"], ["Material", "ZnO"]], say: "Zinc oxide: the simple theory is far off, GW much closer." },
    ],
    goals: [
      { t: "Find an exciton that survives at room temperature.", is: [["Survives up to", ">", 295]], hint: "Gallium nitride in a very thin layer.", by: [["tab", "Excitons"], ["Semiconductor", "GaN"], ["Shape", "very thin layer"]] },
    ],
  },
  molecular_dynamics_lab: {
    ask: { q: "You simulate atoms with a time step that is a little too large. What happens?", o: ["The result is a bit less exact", "The energy explodes"], a: 1, why: "Beyond a limit the errors build on themselves. A step should be about a fiftieth of the fastest vibration." },
    tour: [
      { do: [["tab", "Atoms in motion"], ["Temperature", 0.1], ["press", "Run"]], say: "Cold: a crystal. Each atom has six neighbours." },
      { do: [["Temperature", 1]], say: "Hot: it melts. The order disappears." },
      { do: [["tab", "Choosing"], ["Time step", 0.02]], say: "The Verlet method swings about the right energy, and does not drift." },
      { do: [["Time step", 0.07]], say: "A step that is too large." },
      { do: [["tab", "Where forces"]], say: "The forces come from the electrons. With an incomplete basis an additional force is needed, named after Pulay." },
    ],
    goals: [{ t: "Choose a time step for which the Verlet energy swings by less than 10⁻³.", is: [["Verlet: swing", "<", 1e-3]], hint: "The swing falls as the square of the step.", by: [["tab", "Choosing"], ["Time step", 0.008]] }],
  },
  reaction_lab: {
    ask: { q: "You give an electron transfer more and more driving force. The rate…", o: ["grows without end", "grows, then falls again"], a: 1, why: "Marcus predicted this inverted region in 1956. It was found in 1984, and he received the Nobel Prize in 1992." },
    tour: [
      { do: [["tab", "Finding"], ["press", "Relax the path"]], say: "A chain of points slides into the lowest pass between two valleys. Its top is the transition state." },
      { do: [["tab", "How fast"], ["Barrier", 80]], say: "The height of the pass decides the speed. A little lower means much faster: that is what enzymes do." },
      { do: [["Temperature", 400]], say: "Heat helps too." },
      { do: [["tab", "Electron transfer"], ["Reaction free energy", -0.8]], say: "Here the barrier is gone: the greatest speed." },
      { do: [["Reaction free energy", -1.8]], say: "Even more driving force, and it gets slower: the inverted region." },
    ],
    goals: [
      { t: "Make a reaction whose half-life is shorter than a millisecond at 298 K.", is: [["Rate", ">", 700], ["ctl:Temperature", "=", 298]], hint: "Lower the barrier.", by: [["tab", "How fast"], ["Barrier", 50]] },
      { t: "Enter the inverted region.", is: [["says", "has", "Inverted"]], hint: "The driving force must be greater than λ.", by: [["tab", "Electron transfer"], ["Reaction free energy", -1.6]] },
    ],
  },
  huckel_lab: {
    ask: { q: "Benzene has six π electrons, cyclobutadiene has four. Which ring is stable?", o: ["Both", "Only benzene"], a: 1, why: "Rings with 4n + 2 electrons fill their levels completely. With 4n two electrons are left in half-filled levels." },
    tour: [
      { do: [["tab", "Molecules"], ["Molecule", "Ethylene"]], say: "Two carbon atoms: one bonding and one antibonding level." },
      { do: [["Molecule", "Butadiene"]], say: "Four in a chain: spreading out brings a little." },
      { do: [["Molecule", "Benzene"]], say: "Benzene gains 2β by spreading over the ring." },
      { do: [["Molecule", "Cyclobutadiene"]], say: "Four in a ring gain nothing. The molecule is extremely reactive." },
      { do: [["tab", "Rings"], ["Number of carbons", 10]], say: "The rule for larger rings: 2, 6, 10, 14 … are the good numbers." },
    ],
    goals: [{ t: "Find another aromatic molecule: 6 π electrons in a ring of five.", is: [["ctl:Molecule", "has", "ring of 5"], ["says", "has", "Aromatic"]], hint: "Cyclopentadienyl needs one more electron.", by: [["tab", "Molecules"], ["Molecule", "Cyclopentadienyl"], ["Charge", -1]] }],
  },
  rovib_lab: {
    ask: { q: "How do we know the distance between the two atoms in a molecule of gas?", o: ["From a microscope", "From the spacing of its infrared lines"], a: 1, why: "The spacing tells how easily the molecule turns. With known masses that gives the distance." },
    tour: [
      { do: [["tab", "The spectrum"], ["Molecule", "H³⁵Cl"], ["Temperature", 300]], say: "Two groups of lines with a gap between them. The amber dots are measured." },
      { do: [["Temperature", 30]], say: "Cold: only a few lines remain, since hardly any molecule turns." },
      { do: [["Molecule", "CO"], ["Temperature", 300]], say: "Heavier atoms turn more slowly: the lines lie close together." },
      { do: [["tab", "Measure"], ["press", "Find the best"]], say: "Fit your molecule to the measured lines, and you have measured its bond." },
    ],
    goals: [
      { t: "Measure the bond of HCl by hand: misfit below 1 /cm.", is: [["Typical misfit", "<", 1]], hint: "Put the centre at 2886, then change the length.", by: [["tab", "Measure"], ["Your centre", 2886], ["Your bond length", 128.4]] },
      { t: "Heat the gas until the commonest rotation is J = 6 or more in HCl.", is: [["Commonest rotation", ">", 5.5], ["ctl:Molecule", "has", "H³⁵Cl"]], hint: "Above 1000 K.", by: [["tab", "The spectrum"], ["Temperature", 1300]] },
    ],
  },
  molecule_builder_lab: {
    ask: { q: "Carbon and oxygen pull at electrons with different strength. Is CO₂ polar?", o: ["Yes", "No"], a: 1, why: "The two bonds are polar, but they point in opposite directions and cancel. Water is bent, so there they do not." },
    tour: [
      { do: [["press", "Methane"]], say: "Four bonds push each other as far apart as possible: a tetrahedron, 109.5°." },
      { do: [["press", "Ammonia"]], say: "One lone pair (yellow) pushes harder: the angles shrink." },
      { do: [["press", "Water"]], say: "Two lone pairs: bent, and strongly polar. Life depends on it." },
      { do: [["press", "CO₂"]], say: "Straight: polar bonds, no dipole." },
      { do: [["press", "XeF₄"]], say: "Even a noble gas can be bound. The two lone pairs sit above and below a square." },
    ],
    goals: [
      { t: "Build chloroform, CHCl₃, a molecule with a dipole.", is: [["Molecule", "has", "CHCl₃"]], hint: "Carbon with one H and three Cl.", by: [["press", "Methane"], ["press", "H ✕"], ["press", "H ✕"], ["press", "H ✕"], ["press", "Cl"], ["press", "Cl"], ["press", "Cl"]] },
      { t: "Build an octahedral molecule.", is: [["Shape", "has", "octahedral"]], hint: "Six partners.", by: [["press", "SF₆"]] },
    ],
  },
} as Record<string, Guide>;
