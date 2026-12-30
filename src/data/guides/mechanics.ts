// Guides for the labs of Part II, quantum mechanics.
import type { Guide } from "../guide-types";
export default {
  wavepacket_lab: {
    ask: { q: "A particle is in a mixture of the two lowest states of a box. Does anything move?", o: ["No, both states are stationary", "Yes, the probability goes to and fro"], a: 1, why: "Each state alone stands still. Together their phases run at different speeds, and the probability sloshes with the difference of the energies." },
    tour: [
      { do: [["tab", "Two states slosh"], ["Weight of n₁", 1]], say: "A single state: nothing moves." },
      { do: [["Weight of n₁", 0.5], ["press", "Play"]], say: "Half and half: the probability swings from side to side." },
      { do: [["Second state n₂", "4"]], say: "A greater difference in energy means a faster swing." },
      { do: [["tab", "Quantum carpet"]], say: "Many states at once: a packet spreads, seems lost, and comes back in full after the revival time." },
    ],
    goals: [{ t: "Quantum carpet: go to the moment when the packet is a mirror image of itself.", is: [["ctl:Snapshot", "~", 0.5]], hint: "Half of the revival time.", by: [["tab", "Quantum carpet"], ["Snapshot", 0.5]] }],
  },
  stationary_states_lab: {
    ask: { q: "How many nodes does the fifth state of a box have?", o: ["Five", "Four", "Six"], a: 1, why: "The state number n has n − 1 nodes. More nodes mean shorter waves and more energy." },
    tour: [
      { do: [["Potential", "Infinite square well"], ["Quantum number", 1]], say: "The lowest state: one arch, no nodes, and still not at rest." },
      { do: [["Quantum number", 4]], say: "Level 4 has three nodes. The energy grows as n²." },
      { do: [["Potential", "Harmonic oscillator"]], say: "In the oscillator the steps are all equal." },
      { do: [["Potential", "Finite square well"], ["All levels", true]], say: "With low walls there are only a few levels, and the waves reach a little into the walls." },
    ],
    goals: [{ t: "Find a state of the box with 100 times the lowest energy.", is: [["Energy", "~", 100]], hint: "n² = 100.", by: [["Potential", "Infinite square well"], ["Quantum number", 10]] }],
  },
  hydrogen_lab: {
    ask: { q: "Where is the electron of a hydrogen atom in its lowest state most likely found?", o: ["At a distance of one Bohr radius", "In the nucleus", "On a circular orbit"], a: 0, why: "The density is greatest at the centre, but there is little room there. Counted by distance, the maximum is at one Bohr radius. There is no orbit." },
    tour: [
      { do: [["tab", "3D orbital"], ["Shell n", "n = 1"]], say: "The lowest state: a round cloud. Turn it with the mouse." },
      { do: [["Shell n", "n = 2"], ["Shape l", "p"]], say: "A p orbital: two halves with opposite sign, and a plane between them where the electron is never found." },
      { do: [["Shell n", "n = 4"], ["Shape l", "f"]], say: "Higher shells allow richer shapes." },
      { do: [["tab", "Spectral lines"]], say: "When the electron falls from one shell to another, it sends out light of exactly one colour. This one is the red line of hydrogen." },
    ],
    goals: [
      { t: "Find an orbital with 3 angular nodes.", is: [["Angular nodes", "=", 3]], hint: "The number of angular nodes is l.", by: [["tab", "3D orbital"], ["Shell n", "n = 4"], ["Shape l", "f"]] },
      { t: "Find the jump that gives blue-green light near 486 nm.", is: [["Wavelength", "~", 486]], hint: "It ends in the second shell, like the red line.", by: [["tab", "Spectral lines"], ["Electron jumps from", "4"], ["down to", "2"]] },
    ],
  },
  identical_particles_lab: {
    ask: { q: "Two fermions with equal spin are in one box. How likely is it to find them at the same place?", o: ["As likely as for two bosons", "Impossible"], a: 1, why: "The state changes sign when they swap. At the same place it would have to equal its own negative, so it is zero." },
    tour: [
      { do: [["tab", "Joint probability"]], say: "Three maps of where the two particles are. The diagonal means “at the same place”." },
      { say: "Bosons gather at the diagonal, fermions avoid it, and different particles do neither." },
      { do: [["Single-particle state b", 5]], say: "Higher states, more stripes. The empty diagonal of the fermions stays." },
      { do: [["tab", "How far apart"]], say: "The same as distances: fermions keep apart as if they repelled each other, though there is no force." },
    ],
    goals: [{ t: "Put both particles in the same state and see what becomes of the fermions.", is: [["ctl:Single-particle state a", "=", 2], ["ctl:Single-particle state b", "=", 2]], hint: "Set both states to 2.", by: [["Single-particle state a", 2], ["Single-particle state b", 2]] }],
  },
  perturbation_lab: {
    ask: { q: "You add ever more terms of a perturbation series. Does the result always get better?", o: ["Yes", "No, at some point it gets worse"], a: 1, why: "Many series in physics do not converge. The best result comes from stopping at the smallest term." },
    tour: [
      { do: [["tab", "Energy vs λ"], ["Largest λ", 0.05]], say: "For a small disturbance first and second order fit very well." },
      { do: [["Largest λ", 0.8]], say: "For a large one the curves run off." },
      { do: [["tab", "The series to high order"], ["Largest λ", 0.1]], say: "The error for each order: it falls, reaches a lowest point, and then grows without limit." },
    ],
    goals: [{ t: "Choose a λ so small that the series reaches an error below 10⁻⁴.", is: [["Best possible error", "<", 1e-4]], hint: "The weaker the disturbance, the longer the series helps.", by: [["tab", "The series to high order"], ["Largest λ", 0.02]] }],
  },
  tunnelling_lab: {
    ask: { q: "You make a barrier twice as thick. The current through it…", o: ["is halved", "falls by a constant factor for every added nanometre", "stops"], a: 1, why: "The wave decays exponentially in the wall. That is why a tunnelling microscope is so sensitive." },
    tour: [
      { do: [["tab", "Inside the barrier"], ["Width a", 0.3]], say: "A thin wall: the wave arrives weakened, but not at zero." },
      { do: [["Width a", 1]], say: "Three times as thick: the chance has dropped by many powers of ten." },
      { do: [["Electron energy", 0.9]], say: "More energy helps: the decay in the wall becomes slower." },
      { do: [["tab", "Transmission vs width"]], say: "On a logarithmic scale it is a straight line. The simple formula has the right slope, but not the right height." },
    ],
    goals: [
      { t: "Get more than 10 % through a barrier of 4 eV.", is: [["Exact transmission", ">", 0.1], ["ctl:Barrier height", "=", 4]], hint: "Thin, or with an energy close to the top.", by: [["Width a", 0.15]] },
      { t: "Make a wall that lets fewer than one in 10¹² through.", is: [["Exact transmission", "<", 1e-12]], hint: "Thick and high.", by: [["Width a", 2], ["Barrier height", 6]] },
    ],
  },
  rabi_lab: {
    ask: { q: "The laser is slightly off resonance. What happens to the swings of the atom?", o: ["They get slower and smaller", "They get faster and smaller", "They stop"], a: 1, why: "The detuning adds to the frequency, as in Pythagoras' theorem, and it lowers the largest transfer." },
    tour: [
      { do: [["tab", "Population in time"], ["Detuning", 0]], say: "Exactly on resonance: the atom swings fully between its two states." },
      { do: [["Detuning", 1]], say: "Off resonance: faster, but it reaches only half." },
      { do: [["tab", "On the Bloch sphere"]], say: "On the sphere the arrow now turns about a tilted axis and never reaches the other pole." },
      { do: [["tab", "Resonance line"]], say: "The largest transfer against the detuning: the resonance line. A weak drive gives a narrow one." },
    ],
    goals: [
      { t: "Make a π pulse that lasts 2 µs.", is: [["π-pulse length", "~", 2]], hint: "Twice as weak means twice as long.", by: [["Rabi frequency", 0.25], ["Detuning", 0]] },
      { t: "Bring the largest transfer below 10 %.", is: [["Largest transfer", "<", 0.1]], hint: "Go far off resonance.", by: [["Detuning", 4]] },
    ],
  },
  phase_space_lab: {
    ask: { q: "A cloud of pendulums with slightly different starts gets longer and thinner. What about its area in phase space?", o: ["It grows", "It shrinks", "It stays the same"], a: 2, why: "This is Liouville's theorem. The area is conserved, however bent the cloud becomes. Only friction makes it smaller." },
    tour: [
      { do: [["tab", "Phase-space flow"], ["System", "Harmonic oscillator"], ["press", "Play"]], say: "In a harmonic oscillator the cloud turns like a solid disc." },
      { do: [["System", "Pendulum"]], say: "In a pendulum the swings have different periods. The cloud is sheared to a spiral, with the same area." },
      { do: [["Friction", true]], say: "Friction: now the area shrinks." },
      { do: [["tab", "Least action"], ["Wiggle a", 0]], say: "The real path is the one whose action does not change for small wiggles." },
    ],
    goals: [{ t: "Find the real path: bring ΔS to zero.", is: [["ΔS", "=", 0]], hint: "No wiggles at all.", by: [["tab", "Least action"], ["Wiggle a", 0], ["Wiggle b", 0]] }],
  },
  wavepacket_sandbox_lab: {
    ask: { q: "A packet has more energy than the barrier is high. Does all of it pass?", o: ["Yes", "Not necessarily"], a: 1, why: "A wave is partly thrown back wherever the potential changes quickly, even if there is enough energy." },
    tour: [
      { do: [["Potential", "Barrier"], ["press", "Play"]], say: "The packet hits the barrier and splits: one part goes through, one comes back." },
      { do: [["Potential", "Double barrier"]], say: "Two walls: at certain energies the wave is caught between them and passes almost completely." },
      { do: [["Potential", "Free space"], ["Packet width", 1]], say: "Without any force a narrow packet spreads quickly." },
      { do: [["Potential", "Harmonic trap"]], say: "In a trap it swings to and fro, like a ball on a spring." },
    ],
    goals: [{ t: "Send at least 90 % through the barrier although it is higher than 1.", is: [["Transmitted", ">", 0.9], ["ctl:Height", ">", 0.99], ["ctl:Potential", "has", "Barrier"]], hint: "Give the packet more momentum.", by: [["Potential", "Barrier"], ["Height", 1], ["Momentum", 2.6]] }],
  },
  shooting_lab: {
    ask: { q: "You solve the Schrödinger equation with a wrong energy. What goes wrong?", o: ["There is no solution", "The solution explodes on one side"], a: 1, why: "Every energy has a solution, but only at the allowed ones does it fade away on both sides." },
    tour: [
      { do: [["tab", "Shoot"], ["Trial energy", 0.45]], say: "A little too low: the tail shoots upward." },
      { do: [["Trial energy", 0.55]], say: "A little too high: it goes the other way. In between lies the level." },
      { do: [["press", "Snap"]], say: "Exactly at the level the tail dies out." },
      { do: [["tab", "Double well"]], say: "Two wells: the levels come in close pairs. The gap is the speed of tunnelling from one side to the other." },
    ],
    goals: [
      { t: "Hit the level with 3 nodes.", is: [["Nodes inside", "=", 3], ["ctl:Trial energy", "~", 3.5]], hint: "In the oscillator the levels lie at n + ½.", by: [["tab", "Shoot"], ["Trial energy", 3.5]] },
      { t: "Make the tunnelling time longer than 1000.", is: [["Tunnelling time", ">", 1000]], hint: "A higher barrier, wells further apart.", by: [["tab", "Double well"], ["Barrier height", 8], ["Well position", 1.8]] },
    ],
  },
  oscillator_phase_space_lab: {
    ask: { q: "Which state of an oscillator behaves most like a swinging ball?", o: ["A state with an exact number of quanta", "A coherent state", "A cat state"], a: 1, why: "It keeps its shape and swings like the classical ball. A state with an exact number does not swing at all." },
    tour: [
      { do: [["tab", "Phase-space map"], ["State", "Coherent state"], ["Elapsed time", 90]], say: "A coherent state: a round spot that runs round the circle." },
      { do: [["State", "Squeezed state"]], say: "Squeezed: narrow in one direction, wide in the other. The product stays as small as possible." },
      { do: [["State", "Number state"]], say: "Exactly n quanta: rings, and nothing moves. Inside there are negative regions." },
      { do: [["tab", "3D landscape"], ["State", "Cat state"]], say: "A cat state: two hills and ripples between them." },
    ],
    goals: [{ t: "Find a state with no negative region and the smallest possible Δx · Δp.", is: [["Δx · Δp", "~", 0.5], ["Negative volume", "<", 0.001]], hint: "Coherent and squeezed states both do it.", by: [["tab", "Phase-space map"], ["State", "Coherent state"]] }],
  },
  ehrenfest_lab: {
    ask: { q: "How long does a quantum packet follow Newton's path?", o: ["For ever", "Until it is so wide that it feels the bend of the force", "Not at all"], a: 1, why: "In a harmonic trap it is for ever. In other potentials the time grows only slowly as ħ gets smaller." },
    tour: [
      { do: [["Potential", "Harmonic"]], say: "In the harmonic trap the middle of the packet follows the ball exactly." },
      { do: [["Potential", "Quartic"], ["Size of ħ", "0.4"]], say: "In another potential the two part soon." },
      { do: [["Size of ħ", "0.02"]], say: "With a small ħ they agree for longer. This is how the classical world comes out." },
    ],
    goals: [{ t: "Keep packet and ball together for more than 4 units of time in the quartic well.", is: [["ctl:Potential", "has", "Quartic"], ["Ehrenfest time", ">", 4]], hint: "Make ħ small.", by: [["Potential", "Quartic"], ["Size of ħ", "0.02"]] }],
  },
  sum_over_paths_lab: {
    ask: { q: "In Feynman's picture a particle takes all paths. Why do we see only one?", o: ["The others are too long", "The arrows of the others cancel each other"], a: 1, why: "Near the classical path all arrows point the same way. Everywhere else they turn quickly and add up to nothing." },
    tour: [
      { do: [["tab", "Arrows from every path"], ["Size of ħ", "0.05"]], say: "Each path gives a small arrow. Joined together they make a spiral. Only the straight middle part counts." },
      { do: [["Size of ħ", "0.01"]], say: "A smaller ħ: the arrows turn faster, and fewer paths count." },
      { do: [["tab", "Two slits"]], say: "Paths through two slits: the two groups of arrows add or cancel, and stripes appear." },
      { do: [["Both slits open", false]], say: "One slit: no stripes." },
    ],
    goals: [{ t: "Find a dark place on the screen: brightness below 0.05 with both slits open.", is: [["Brightness here", "<", 0.05], ["ctl:Both slits open", "has", "true"]], hint: "Half a fringe away from the middle.", by: [["tab", "Two slits"], ["Detector position", 3]] }],
  },
  symmetry_lab: {
    ask: { q: "Two states of a square box have exactly the same energy. Why?", o: ["By chance", "Because the square can be turned by 90°"], a: 1, why: "A turn makes one state into the other, and it cannot change the energy. Spoil the symmetry, and the levels split." },
    tour: [
      { do: [["tab", "Square"], ["Shape of the box", 1]], say: "A square: many levels lie on top of each other in pairs." },
      { do: [["Shape of the box", 1.15]], say: "Squash it a little, and the pairs split." },
      { do: [["tab", "Ring"], ["Magnetic flux", 0]], say: "A ring: left and right turning have the same energy." },
      { do: [["Magnetic flux", 0.25]], say: "A magnetic flux through the hole tells left from right. Everything repeats after one flux quantum." },
    ],
    goals: [
      { t: "Make the ground state of the ring degenerate.", is: [["Degenerate?", "has", "yes"]], hint: "Half a flux quantum.", by: [["tab", "Ring"], ["Magnetic flux", 0.5]] },
    ],
  },
  zeeman_ab_lab: {
    ask: { q: "Electrons pass left and right of a coil. The magnetic field is only inside the coil. Do the stripes behind it move?", o: ["No, the electrons never touch the field", "Yes"], a: 1, why: "This is the Aharonov–Bohm effect. The phase depends on the enclosed flux, even where the field is zero." },
    tour: [
      { do: [["tab", "Zeeman"], ["Magnetic field", 0.05]], say: "In a weak field each fine-structure level splits into evenly spaced lines." },
      { do: [["Magnetic field", 2]], say: "In a strong field the pattern is quite different: spin and orbit follow the field separately." },
      { do: [["tab", "Aharonov"], ["Flux in the solenoid", 0.5]], say: "Half a flux quantum: bright and dark stripes have changed places." },
    ],
    goals: [{ t: "Shift the stripes by exactly one full fringe.", is: [["Fringe shift", "~", 1]], hint: "One flux quantum.", by: [["tab", "Aharonov"], ["Flux in the solenoid", 1]] }],
  },
  periodic_table_lab: {
    ask: { q: "Why does nitrogen have three unpaired electrons and not one?", o: ["Because electrons repel and avoid sharing an orbital", "By chance"], a: 0, why: "This is Hund's rule. In separate orbitals with parallel spins the electrons keep further apart, which costs less energy." },
    tour: [
      { do: [["Atomic number", 2]], say: "Helium: the first shell is full. It is hard to take away an electron." },
      { do: [["Atomic number", 3]], say: "Lithium: one electron in the next shell, easily lost." },
      { do: [["Atomic number", 7]], say: "Nitrogen: three p orbitals with one electron each, all spins parallel." },
      { do: [["Atomic number", 24]], say: "Chromium breaks the simple rule: a half-filled d shell is worth more." },
    ],
    goals: [
      { t: "Find an atom with 6 unpaired electrons.", is: [["Unpaired electrons", "=", 6]], hint: "Look at chromium and its relatives.", by: [["Atomic number", 24]] },
      { t: "Find the atom with the lowest ionisation energy in this table.", is: [["First ionisation energy", "<", 4.2]], hint: "Alkali metals, far down.", by: [["Atomic number", 37]] },
    ],
  },
  trial_function_lab: {
    ask: { q: "You guess a wavefunction for the ground state and compute its energy. It is…", o: ["always too high or exactly right", "sometimes too low", "always wrong by 10 %"], a: 0, why: "This is the variational principle. The better the guess, the lower the energy, and it never falls below the true one." },
    tour: [
      { do: [["tab", "One parameter"], ["Parameter α", 0.1]], say: "A Gaussian for hydrogen, much too wide." },
      { do: [["Parameter α", 0.285]], say: "The best Gaussian: 85 % of the true binding energy. The shape near the nucleus is wrong." },
      { do: [["System", "Hydrogen, exponential"]], say: "With the right shape you can hit the true value exactly." },
      { do: [["tab", "Many parameters"], ["Number of basis functions", 16]], say: "Mix many functions: the computer finds the best mixture, and the energy sinks step by step to the true one." },
    ],
    goals: [{ t: "Many functions: bring the error below 0.001.", is: [["Error", "<", 0.001]], hint: "Take more functions.", by: [["tab", "Many parameters"], ["Number of basis functions", 24]] }],
  },
  berry_lz_lab: {
    ask: { q: "You lead a spin slowly round a loop and back to the start. Is it the same as before?", o: ["Yes, exactly", "Yes, but its phase has changed by an amount given by the loop"], a: 1, why: "The Berry phase is half of the solid angle that the loop encloses. It does not depend on the speed." },
    tour: [
      { do: [["tab", "Berry phase"], ["Cone half-angle", 60], ["Time for one loop", "256"]], say: "Slowly round a cone: the spin follows the field, and its phase is half the solid angle." },
      { do: [["Time for one loop", "1"]], say: "Too fast: the spin cannot follow." },
      { do: [["tab", "Landau"], ["Sweep rate", "0.1"]], say: "Two levels that nearly cross. If you go slowly, the system stays on its curve." },
      { do: [["Sweep rate", "20"]], say: "If you go fast, it jumps across the gap." },
    ],
    goals: [
      { t: "Make a Berry phase of −π.", is: [["Berry phase", "~", -3.1416]], hint: "The loop must enclose half of the sphere.", by: [["tab", "Berry phase"], ["Cone half-angle", 90]] },
      { t: "Jump the gap with a chance above 90 %.", is: [["Simulated", ">", 0.9]], hint: "Sweep fast.", by: [["tab", "Landau"], ["Sweep rate", "20"]] },
    ],
  },
  scattering_lab: {
    ask: { q: "Slow particles meet a small ball. How large does the ball look to them?", o: ["Exactly its cross-section", "It can look far larger"], a: 1, why: "At a resonance the target catches waves from a wide area. The cross-section can be much larger than the ball." },
    tour: [
      { do: [["tab", "Phase shifts"], ["Well depth", 8], ["Wave number", 0.3]], say: "Slow particles: only the round s-wave counts." },
      { do: [["Wave number", 1]], say: "At this energy the p-wave has a resonance. The cross-section shoots up." },
      { do: [["Wave number", 5]], say: "Fast particles: many partial waves take part." },
      { do: [["tab", "The scattered wave"], ["Show", "|ψ|²"]], say: "The wave itself: a shadow behind the ball, and stripes in front of it." },
    ],
    goals: [{ t: "Find a cross-section above 100 a².", is: [["Cross-section", ">", 100]], hint: "Very slow particles, and a well that almost binds another state: depth near 2.5.", by: [["tab", "Phase shifts"], ["Well depth", 2.5], ["Wave number", 0.1]] }],
  },
  dirac_lab: {
    ask: { q: "An electron runs against a wall that is higher than its energy plus twice its rest energy. What happens?", o: ["It is thrown back completely", "Much of it gets through"], a: 1, why: "Inside the wall there are states of negative energy at this height. This is Klein's paradox, and it can be seen in graphene." },
    tour: [
      { do: [["tab", "Klein"], ["Step height", 0.4]], say: "A low step: most passes." },
      { do: [["Step height", 1.5]], say: "Higher: total reflection, as expected." },
      { do: [["Step height", 5]], say: "Much higher: the electron gets through again! A single-particle picture is no longer enough here." },
      { do: [["tab", "Zitterbewegung"], ["Packet width", 0.4]], say: "A very narrow packet trembles. It needs states of negative energy to be so narrow." },
    ],
    goals: [
      { t: "Reflect the electron completely.", is: [["Reflected", ">", 0.999]], hint: "The step must lie between E − mc² and E + mc².", by: [["tab", "Klein"], ["Step height", 1.5]] },
      { t: "Stop the trembling.", is: [["Tremble amplitude", "<", 0.002]], hint: "Keep only positive energies.", by: [["tab", "Zitterbewegung"], ["Positive energies only", true]] },
    ],
  },
} as Record<string, Guide>;
