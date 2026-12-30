// Guides for the labs of Part I, foundations.
import type { Guide } from "../guide-types";
export default {
  bloch_sphere: {
    ask: { q: "A qubit points along the equator of the Bloch sphere. You measure Z. What do you get?", o: ["Always 0", "0 or 1, half and half", "A value in between"], a: 1, why: "The chance depends only on the height. On the equator the height is zero, so both results are equally likely." },
    tour: [
      { do: [["press", "|0⟩"]], say: "The north pole is the state |0⟩. A Z measurement always gives 0." },
      { do: [["press", "H"]], say: "An H gate turns it to the equator. Now Z is a coin toss." },
      { do: [["press", "S"]], say: "S turns it a quarter round the axis. The Z chances do not notice, but X and Y do." },
      { do: [["Radius r", 0.5]], say: "Noise shortens the arrow. Inside the sphere the state is mixed, and no direction gives a certain result any more." },
    ],
    goals: [
      { t: "Make a state that gives 1 with certainty in the Z basis.", is: [["Bloch vector", "has", "−1.00)"]], hint: "Go to the south pole.", by: [["press", "|1⟩"]] },
      { t: "Make a mixed state with a purity below 0.6.", is: [["Purity", "<", 0.6]], hint: "Shorten the arrow.", by: [["Radius r", 0.2]] },
    ],
  },
  decoherence_lab: {
    ask: { q: "What does the surrounding world destroy first?", o: ["The energy of the qubit", "The fixed phase between its two halves", "Both at the same speed"], a: 1, why: "Usually the phase goes first. T₂ is never longer than 2T₁, and in most devices it is much shorter." },
    tour: [
      { do: [["T₂", 100], ["T₁", 50], ["Look at time", 0]], say: "At the start: an equal superposition with full coherence." },
      { do: [["Look at time", 30]], say: "With long times T₁ and T₂ the coherence fades slowly." },
      { do: [["T₂", 5]], say: "A short T₂: the coherence is gone long before the energy is. What is left looks like an ordinary coin." },
      { do: [["T₁", 5], ["Look at time", 15]], say: "Much later the qubit has lost its energy as well and sits in |0⟩, a pure state again." },
    ],
    goals: [
      { t: "Lose almost all coherence (below 0.02).", is: [["coherence", "<", 0.02]], hint: "Wait many times T₂.", by: [["T₂", 2], ["Look at time", 20]] },
      { t: "Lose the coherence and still get a purity above 0.95.", is: [["purity", ">", 0.95], ["coherence", "<", 0.05]], hint: "Let the qubit fall all the way to |0⟩.", by: [["Look at time", 60]] },
    ],
  },
  chsh_game: {
    ask: { q: "How often can two players win this game if all they have is an agreed plan?", o: ["Half the time", "At most 75 %", "Always, with a good plan"], a: 1, why: "Every plan loses at least one of the four question pairs. With a shared Bell pair they can reach 85.4 %." },
    tour: [
      { do: [["tab", "Classical vs quantum"], ["Number of rounds", 5000], ["press", "Run both teams"]], say: "Two teams play thousands of rounds. The classical one ends near 75 %, the quantum one near 85 %." },
      { do: [["tab", "Angle explorer"], ["press", "All aligned"]], say: "The advantage depends on the directions of the measurements. With all of them aligned, S stays at 2." },
      { do: [["press", "Tsirelson optimum"]], say: "The best choice gives S = 2.83. Nature does not allow more." },
    ],
    goals: [
      { t: "Set the four angles so that no hidden plan can explain the result.", is: [["says", "has", "violation!"], ["ctl:Alice α₀", "~", 10]], hint: "Turn all four directions by the same amount: only differences count. Start Alice at 10°.", by: [["tab", "Angle explorer"], ["Alice α₀", 10], ["Alice α₁", 55], ["Bob β₀", 32.5], ["Bob β₁", -12.5]] },
    ],
  },
  peres_mermin_game: {
    ask: { q: "Can you fill a 3×3 grid with +1 and −1 so that every row multiplies to +1 and every column to −1?", o: ["Yes, with patience", "No"], a: 1, why: "Multiply all nine numbers. By rows you get +1, by columns −1. Both cannot be true." },
    tour: [
      { do: [["tab", "Two-player duel"], ["press", "Start round"]], say: "One player gets a row, the other a column. They must agree where the two cross, without talking." },
      { do: [["tab", "Classical vs quantum"], ["Strategy", "Optimal classical table"], ["press", "Simulate"]], say: "The best table loses one case in nine." },
      { do: [["Strategy", "Quantum (two Bell pairs)"], ["press", "Simulate"]], say: "With two Bell pairs they win every round. The answers did not exist before the measurement." },
    ],
    goals: [{ t: "Play 900 rounds without a single loss.", is: [["says", "has", "100.0%"], ["ctl:Rounds", "=", 900]], hint: "Use the quantum strategy.", by: [["tab", "Classical vs quantum"], ["Rounds", 900], ["Strategy", "Quantum (two Bell pairs)"], ["press", "Simulate"]] }],
  },
  porac_game: {
    ask: { q: "Alice packs two bits into one qubit. Bob wants to read one of them, his choice. How often does it work?", o: ["75 %", "85 %", "100 %"], a: 1, why: "A single classical bit gives 75 % on average. The best quantum code gives cos²(22.5°) = 85.4 %." },
    tour: [
      { do: [["tab", "Encoding geometry"], ["Bit x₀", "0"], ["Bit x₁", "0"]], say: "The four messages are four directions, half-way between the axes that Bob can measure." },
      { do: [["Bob asks for", "x₁"]], say: "Whichever bit he asks for, the arrow is 45° from the right answer. That gives 85 %." },
      { do: [["tab", "Run the protocol"], ["Rounds", 5000], ["press", "Run classical"]], say: "In a long run the quantum team stays clearly ahead, and the parity of the two bits is never revealed." },
    ],
    goals: [{ t: "Send the message 11 and let Bob ask for the second bit.", is: [["says", "has", "encodes 11"], ["says", "has", "x₁ = 1"]], hint: "Second tab: set both bits and choose his question.", by: [["tab", "Encoding geometry"], ["Bit x₀", "1"], ["Bit x₁", "1"], ["Bob asks for", "x₁"]] }],
  },
  antidistinguishability_game: {
    ask: { q: "One of three overlapping states was prepared. Can a measurement always name one that was not?", o: ["Yes", "No, they overlap"], a: 0, why: "For the three trine states there is a measurement whose results each rule out one of them for certain." },
    tour: [
      { do: [["tab", "Measurement lab"], ["Cone angle", 90], ["press", "Run experiment"]], say: "Three states in a plane, 120° apart. Each result excludes one of them, and it is never wrong." },
      { do: [["Cone angle", 60]], say: "Closer together the exclusion starts to fail." },
      { do: [["tab", "You be the excluder"], ["press", "Prepare"]], say: "Try it yourself: a hidden state is measured, and you name one that it cannot have been." },
    ],
    goals: [{ t: "Bring the states so close that exclusion fails in more than 5 % of the cases.", is: [["Exclusion error", ">", 5]], hint: "Make the cone narrow.", by: [["tab", "Measurement lab"], ["Cone angle", 30]] }],
  },
  bell_explorer_lab: {
    ask: { q: "Does a weakly entangled pure state break a Bell inequality?", o: ["No, only strong entanglement does", "Yes, with the right angles"], a: 1, why: "Every entangled pure state breaks it, if you choose the angles well (Gisin's theorem). Mixing with noise is what spoils it." },
    tour: [
      { do: [["tab", "CHSH value"], ["press", "Optimal angles"]], say: "The strongest pair with the best angles: S = 2.83." },
      { do: [["State cos θ", 15]], say: "Weaker entanglement: these angles no longer fit." },
      { do: [["press", "Optimal angles"]], say: "New best angles bring S above 2 again." },
      { do: [["tab", "Hardy's paradox"], ["Visibility", 1], ["State cos θ", 25]], say: "Hardy's paradox: something happens in up to 9 % of the runs that logic with fixed answers forbids entirely." },
    ],
    goals: [
      { t: "Break the inequality with noise in it: visibility 0.8 or less.", is: [["ctl:Visibility", "<", 0.805], ["CHSH S", ">", 2]], hint: "Strongest entanglement, best angles.", by: [["tab", "CHSH value"], ["State cos θ", 45], ["Visibility", 0.8], ["press", "Optimal angles"]] },
      { t: "Reach Hardy's q above 0.08.", is: [["Hardy q", ">", 0.08]], hint: "The best state is neither product nor maximally entangled.", by: [["tab", "Hardy's paradox"], ["State cos θ", 25]] },
    ],
  },
  amplitude_arrows_lab: {
    ask: { q: "Two ways lead to the same result, each with a chance of 25 %. What is the chance if both are open?", o: ["50 %", "Anything from 0 to 100 %"], a: 1, why: "Amplitudes add, not chances. Two arrows of length ½ can cancel to 0 or add to 1." },
    tour: [
      { do: [["tab", "Adding"], ["Phase of ψ₂", 0]], say: "Both arrows point the same way: the chance is 1, twice what you would expect." },
      { do: [["Phase of ψ₂", 90]], say: "At a right angle: the plain sum, as in everyday life." },
      { do: [["Phase of ψ₂", 180]], say: "Opposite: nothing is left. Two ways together lead nowhere." },
      { do: [["tab", "Multiplying"]], say: "Steps that follow each other multiply: lengths multiply, angles add." },
    ],
    goals: [
      { t: "Make two arrows of any length above 0.3 cancel completely.", is: [["P =", "<", 0.001], ["ctl:Length of ψ₁", ">", 0.3]], hint: "Same length, opposite direction.", by: [["tab", "Adding"], ["Phase of ψ₂", 180]] },
      { t: "Turn an arrow by exactly 180° by multiplying.", is: [["angle z + angle w", "~", 180]], hint: "Two angles that add up to 180°.", by: [["tab", "Multiplying"], ["angle of z", 90], ["angle of w", 90]] },
    ],
  },
  basis_switcher_lab: {
    ask: { q: "You describe the same state in another basis. What changes?", o: ["The state", "The numbers that describe it", "Nothing at all"], a: 1, why: "The arrow stays where it is. Its shadows on the new axes are different numbers, and their squares are the chances for that other measurement." },
    tour: [
      { do: [["θ", 0]], say: "The state |0⟩. In the first basis one number is 1 and the other 0." },
      { say: "In the X basis the same state is an equal mixture of both directions. Certainty in one question means ignorance in the other." },
      { do: [["θ", 90], ["φ", 90]], say: "Turn the phase. The first basis sees no difference, but the others do." },
      { do: [["Forget the complex conjugate", true]], say: "A classic mistake: without the complex conjugate the length comes out wrong." },
    ],
    goals: [{ t: "Show the mistake: make the “length” come out below 0.1 without the conjugate.", is: [["ctl:Forget", "has", "true"], ["ctl:θ", "~", 90], ["ctl:φ", "~", 90]], hint: "Take θ = 90° and a phase of 90°, and forget the conjugate.", by: [["θ", 90], ["φ", 90], ["Forget the complex conjugate", true]] }],
  },
  functions_as_vectors_lab: {
    ask: { q: "Which shape needs the most sine waves?", o: ["A smooth bump", "A shape with sharp edges"], a: 1, why: "Sharp edges need very short waves. The sum approaches them only slowly." },
    tour: [
      { do: [["tab", "Expanding"], ["Wavefunction", "Tent"], ["Number of basis functions", 1]], say: "One sine wave already looks a little like the tent." },
      { do: [["Number of basis functions", 8]], say: "Eight waves: nearly right. Each coefficient is a coordinate, like x, y and z of an arrow." },
      { do: [["Wavefunction", "Flat top"], ["Number of basis functions", 20]], say: "Sharp edges stay difficult, even with 20 waves." },
      { do: [["tab", "Sums become integrals"], ["Number of sample points", 60]], say: "With enough points the sum over products becomes the integral. That is the inner product of two functions." },
    ],
    goals: [{ t: "Build the flat top with an error below 0.02.", is: [["ctl:Wavefunction", "has", "Flat top"], ["Error", "<", 0.02]], hint: "Use many functions.", by: [["tab", "Expanding"], ["Wavefunction", "Flat top"], ["Number of basis functions", 40]] }],
  },
  matrix_machine_lab: {
    ask: { q: "First flip, then turn, or first turn, then flip. Same result?", o: ["Yes", "Not in general"], a: 1, why: "Matrices do not commute in general. This is the root of the uncertainty relation." },
    tour: [
      { do: [["tab", "What a matrix does"], ["Start from", "Stretch"]], say: "A matrix moves every point of the plane. This one stretches." },
      { do: [["Start from", "Rotation by 30°"]], say: "A turn keeps all lengths: it is unitary. All steps in time in quantum physics are like that." },
      { do: [["Start from", "Projector"]], say: "A projector squashes the plane onto a line. Its determinant is zero, so there is no way back." },
      { do: [["tab", "Order matters"], ["A", "H"], ["B", "Z"]], say: "Two orders, two results." },
    ],
    goals: [
      { t: "Find a matrix that destroys information: determinant 0.", is: [["det A", "=", 0]], hint: "The projector does it. You can also make the two rows proportional.", by: [["tab", "What a matrix does"], ["Start from", "Projector"]] },
      { t: "Find two different machines whose order does not matter.", is: [["says", "has", "commute"], ["ctl:A", "has", "X"], ["ctl:B", "has", "X"]], hint: "A machine always commutes with itself.", by: [["tab", "Order matters"], ["A", "X"], ["B", "X"]] },
    ],
  },
  eigen_explorer_lab: {
    ask: { q: "Does every matrix have a direction that it only stretches?", o: ["Yes", "No, a turn has none"], a: 1, why: "A turn moves every real direction. Hermitian matrices always have a full set, and that is why they describe measurements." },
    tour: [
      { do: [["Start from", "Symmetric"]], say: "Two directions stay where they are and are only stretched, by 1 and by 3. They stand at a right angle." },
      { do: [["Start from", "Rotation 60°"]], say: "A turn: no real direction survives." },
      { do: [["Start from", "Shear"]], say: "A shear has only one." },
      { do: [["Start from", "Pauli X"]], say: "Pauli X: eigenvalues +1 and −1. These are the two results of a spin measurement along x." },
    ],
    goals: [{ t: "Make a matrix with the eigenvalues −2 and 2.", is: [["eigenvalues", "has", "2.00, 2.00"], ["product", "~", -4]], hint: "Set b = c = 0 and put the values on the diagonal.", by: [["Start from", "Pauli Z"], ["a", 2], ["d", -2], ["b", 0], ["c", 0]] }],
  },
  entanglement_builder_lab: {
    ask: { q: "Can gates on single qubits create entanglement?", o: ["Yes, if you use enough of them", "No"], a: 1, why: "Each of them acts on its own qubit only. You need a gate that touches both, such as CNOT." },
    tour: [
      { do: [["press", "Reset"], ["press", "H on A"]], say: "H on the first qubit: a superposition, but still two separate states." },
      { do: [["press", "CNOT"]], say: "Now the second follows the first. The number ad − bc is no longer zero: they are entangled." },
      { do: [["press", "Measure A"]], say: "Measure one, and the other one is decided too. The entanglement is used up." },
    ],
    goals: [
      { t: "Build a state with concurrence 1.", is: [["Concurrence", ">", 0.999]], hint: "Two gates are enough.", by: [["press", "Reset"], ["press", "H on A"], ["press", "CNOT"]] },
    ],
  },
  hidden_variable_sandbox: {
    ask: { q: "Is there an answer sheet that wins all four rounds?", o: ["Yes, if you search long enough", "No"], a: 1, why: "Add the four conditions. The left side is even, the right side is odd. So one round is always lost." },
    tour: [
      { do: [["tab", "Design one answer sheet"]], say: "This sheet answers 0 to everything and wins three rounds out of four." },
      { do: [["Alice, if x = 1", "1"], ["Bob, if y = 1", "1"]], say: "Change it as you like. The number of wins is never above three." },
      { do: [["tab", "Mix sheets"]], say: "Mixing sheets at random cannot help either: an average is never above the best." },
    ],
    goals: [{ t: "Write a sheet that wins only one of the four rounds.", is: [["wins", "=", 1]], hint: "Try to be wrong on purpose.", by: [["tab", "Design one answer sheet"], ["Bob, if y = 0", "1"], ["Bob, if y = 1", "1"]] }],
  },
  stern_gerlach_lab: {
    ask: { q: "Atoms leave a Z magnet as “up”. They pass an X magnet, and then another Z magnet. What does it say?", o: ["All up", "Half up, half down", "All down"], a: 1, why: "The X magnet erased the first answer. The atoms no longer have a value for Z." },
    tour: [
      { do: [["press", "Z then Z"]], say: "Ask the same question twice, and you get the same answer." },
      { do: [["press", "Z then X"]], say: "Ask another question: half and half." },
      { do: [["press", "Z, X, then Z again"]], say: "Go back to the first question. The answer is random, although all atoms were “up” before." },
      { do: [["press", "Z then a magnet tilted 60°"]], say: "At 60° three quarters come out “up”: cos²(30°)." },
    ],
    goals: [{ t: "Two magnets: turn the second so that fewer than 10 % of the atoms at the screen are “up”, without turning it right over.", is: [["ctl:Number of magnets", "=", 2], ["ctl:Magnet 2", ">", 140], ["ctl:Magnet 2", "<", 170]], hint: "Try angles near 150°.", by: [["press", "Z then X"], ["Magnet 2", 150]] }],
  },
  incompatibility_lab: {
    ask: { q: "Can one device measure spin along X and along Z at the same time?", o: ["No, never", "Yes, if both results may be blurred"], a: 1, why: "If the sharpness is below 1/√2 = 0.707, one device can give both. Exactly there the Bell violation dies too." },
    tour: [
      { do: [["tab", "Joint measurability"], ["Sharpness", 1]], say: "Two perfectly sharp measurements: they do not fit into one device." },
      { do: [["Sharpness", 0.7]], say: "Blur both to 0.70. Now a common device exists." },
      { do: [["tab", "Uncertainty relations"], ["State: θ", 90], ["State: φ", 0]], say: "A state that is sharp for X has no value for Z. The sum of the two entropies is never below 1 bit." },
    ],
    goals: [
      { t: "Find the sharpest pair of measurements that one device can still do.", is: [["parent's lowest", ">", -0.0001], ["ctl:Sharpness", ">", 0.695]], hint: "The limit is 1/√2.", by: [["tab", "Joint measurability"], ["Sharpness", 0.7]] },
      { t: "Find a state where the sum of the entropies is above 1.9 bits.", is: [["H(X) + H(Z)", ">", 1.9]], hint: "It must be undecided for both. There is a third axis.", by: [["tab", "Uncertainty relations"], ["State: θ", 90], ["State: φ", 90]] },
    ],
  },
  hidden_arrow_lab: {
    ask: { q: "Can a model with fixed hidden answers copy all measurements on one single qubit?", o: ["Yes", "No, Bell forbids it"], a: 0, why: "For a single qubit it works. Bell's theorem needs two particles far apart." },
    tour: [
      { do: [["tab", "Run the model"], ["Angle γ", 60], ["Hidden arrows", "3000"]], say: "Each run draws a hidden arrow that decides the result. The shares agree with quantum theory." },
      { do: [["tab", "Why it works"]], say: "The reason is geometry: a disc's shadow gives the factor cos γ." },
      { do: [["tab", "Spekkens"], ["press", "Prepare and measure"]], say: "A toy with four cells in which you may know only half. It looks quantum in many ways, but there is nothing strange inside." },
    ],
    goals: [{ t: "Find an angle where the quantum prediction is 0.25.", is: [["quantum prediction", "~", 0.25]], hint: "cos²(γ/2) = 0.25.", by: [["tab", "Run the model"], ["Angle γ", 120]] }],
  },
  ghz_game: {
    ask: { q: "Three players with a GHZ state play this game. How often do they win?", o: ["75 %", "85 %", "Always"], a: 2, why: "With three particles there is no need for statistics. A plan with fixed answers fails for certain in one case, and quantum players never do." },
    tour: [
      { do: [["tab", "Play rounds"], ["press", "Play"]], say: "The classical team wins three quarters of the rounds, the quantum team all of them." },
      { do: [["tab", "Mermin's inequality"], ["Visibility", 1]], say: "Perfect states reach the value 4. Fixed answers give 2 at most." },
      { do: [["Visibility", 0.5]], say: "Even at a visibility of one half the limit is only just reached." },
    ],
    goals: [{ t: "Mix in noise until fixed answers can explain everything.", is: [["ctl:Visibility", "<", 0.5], ["says", "has", "2"]], hint: "Go below one half.", by: [["tab", "Mermin's inequality"], ["Visibility", 0.4]] }],
  },
  loophole_lab: {
    ask: { q: "A Bell test keeps only the rounds in which both detectors clicked. Is that harmless?", o: ["Yes, lost particles are lost by chance", "No, it can be faked"], a: 1, why: "If a particle may refuse to be seen when the question does not suit it, a purely local model can show any value of S." },
    tour: [
      { do: [["tab", "Fake it"], ["Alice's detection efficiency", 0.7]], say: "A local cheat: particles go missing when the question does not suit them. The remaining rounds show S = 2.8." },
      { say: "Count every round honestly, and S stays below 2." },
      { do: [["tab", "Real detectors"], ["Efficiency", 0.8]], say: "To be safe the detectors must be better than 82.8 % for the strongest pairs." },
      { do: [["tab", "Locality"], ["Distance", 10]], say: "The stations must also be far apart, so that no signal can reach the other one in time." },
    ],
    goals: [
      { t: "Close the detection loophole with the smallest margin.", is: [["says", "has", "closed"], ["ctl:Efficiency", "<", 0.835]], hint: "The limit is 82.8 %.", by: [["tab", "Real detectors"], ["Efficiency", 0.83]] },
      { t: "Set up two stations within 500 m that cannot signal to each other.", is: [["ctl:Distance", "<", 501], ["says", "has", "Spacelike"]], hint: "Light needs 1.6 µs for 490 m. Be faster.", by: [["tab", "Locality"], ["Distance", 490], ["Time to choose", 1]] },
    ],
  },
  one_bit_lab: {
    ask: { q: "How much would two classical computers have to tell each other to copy an entangled pair?", o: ["Infinitely much", "One bit per run"], a: 1, why: "Toner and Bacon showed in 2003 that shared randomness plus a single bit is enough for projective measurements on a singlet." },
    tour: [
      { do: [["Show the best model with no", true]], say: "The curve is −cos γ. The straight line is the best that is possible without any message." },
      { do: [["Runs per angle", "20000"]], say: "With one bit per run the points fall on the quantum curve." },
    ],
    goals: [{ t: "Bring the largest deviation below 0.02.", is: [["largest deviation", "<", 0.02]], hint: "Take more runs.", by: [["Runs per angle", "20000"]] }],
  },
  bohm_lab: {
    ask: { q: "In Bohm's theory every particle has a path. Can these paths cross the middle line behind the two slits?", o: ["Yes", "No"], a: 1, why: "The paths never cross. Those from the upper slit stay above, those from the lower slit below. The stripes form anyway." },
    tour: [
      { do: [["tab", "Double slit"], ["Both slits open", true]], say: "Each line is the path of one particle, guided by the wave. They bunch into stripes." },
      { do: [["Both slits open", false]], say: "Close one slit. The paths change, even for particles that go through the other one." },
      { do: [["tab", "GRW"], ["Number of particles", 0]], say: "Another idea: waves collapse by themselves, but very seldom. One particle waits hundreds of millions of years." },
      { do: [["Number of particles", 23]], say: "In a visible object there are so many particles that it happens at once." },
    ],
    goals: [{ t: "Collapse theory: find an object that collapses within a microsecond.", is: [["mean collapse time", "has", "ns"]], hint: "Use more particles.", by: [["tab", "GRW"], ["Number of particles", 23]] }],
  },
  kcbs_lab: {
    ask: { q: "Does it take entanglement to rule out fixed answers?", o: ["Yes", "No, one system with three levels is enough"], a: 1, why: "The Kochen–Specker theorem works with a single system. The answer depends on which other questions are asked with it." },
    tour: [
      { do: [["tab", "KCBS"], ["Tilt", 0]], say: "Five questions in a pentagram. Fixed answers can give at most 2 in the sum. The best state gives 2.236." },
      { do: [["Tilt", 40]], say: "Tilt the state, and the advantage is lost." },
      { do: [["tab", "Colour the 18"], ["press", "Let the computer"]], say: "18 directions in nine groups. In each group exactly one should be “yes”. It cannot be done." },
    ],
    goals: [{ t: "Tilt the state just enough that fixed answers can explain it (sum below 2).", is: [["Σ", "<", 2]], hint: "Try around 25° and more.", by: [["tab", "KCBS"], ["Tilt", 40]] }],
  },
  usd_lab: {
    ask: { q: "Two states overlap. Can you tell them apart without ever being wrong?", o: ["No", "Yes, if “I don't know” is allowed"], a: 1, why: "A third result takes all the doubt. If one of the other two comes, it is certainly right." },
    tour: [
      { do: [["Angle between", 89]], say: "At nearly a right angle they can always be told apart." },
      { do: [["Angle between", 45]], say: "At 45° the answer is “don't know” in 71 % of the cases, but never wrong." },
      { do: [["Angle between", 10]], say: "Nearly equal states: almost always “don't know”." },
    ],
    goals: [{ t: "Choose states for which “don't know” comes in fewer than 100 of 1000 rounds.", is: [["don't know", "<", 100], ["ctl:Rounds", "=", 1000]], hint: "The share of “don't know” is the cosine of the angle.", by: [["Angle between", 87]] }],
  },
  pbr_lab: {
    ask: { q: "Is the wavefunction perhaps only our knowledge, so that two states can fit the same reality?", o: ["Yes, that is quite possible", "Not if systems prepared separately are independent"], a: 1, why: "This is the theorem of Pusey, Barrett and Rudolph (2012). Overlapping realities would sometimes force a result that quantum theory forbids." },
    tour: [
      { do: [["tab", "The measurement"]], say: "Two qubits, each prepared in |0⟩ or |+⟩. The entangled measurement has four results, and each of them never occurs for one of the four preparations." },
      { do: [["tab", "The argument"], ["Suppose", 0.3]], say: "If the two states shared a hidden reality with chance q, both systems would be there with chance q². Then every result would be forbidden, but one must come." },
      { do: [["Suppose", 0]], say: "Only q = 0 agrees with quantum theory." },
    ],
    goals: [{ t: "Remove the contradiction.", is: [["ctl:Suppose", "=", 0]], hint: "How large may the shared region be?", by: [["tab", "The argument"], ["Suppose", 0]] }],
  },
  wigner_friend_lab: {
    ask: { q: "A friend measures inside a sealed lab. For the friend there is a result. And for Wigner outside?", o: ["The same result, only unknown to Wigner", "A superposition of both, in principle testable"], a: 1, why: "If quantum theory holds for the whole lab, Wigner can do an experiment whose result depends on it. In practice the lab is never sealed well enough." },
    tour: [
      { do: [["How isolated", 1]], say: "A perfectly sealed lab. The two descriptions predict different results: 1 and 0.5." },
      { do: [["How isolated", 0.5]], say: "A little leaks out. The difference shrinks." },
      { do: [["How isolated", 0]], say: "An ordinary lab: every photon that leaves carries a record. The two descriptions agree." },
    ],
    goals: [{ t: "Make the disagreement disappear.", is: [["difference", "<", 0.01]], hint: "Let the environment know.", by: [["How isolated", 0]] }],
  },
  recipe_mixer_lab: {
    ask: { q: "One box mixes |0⟩ and |1⟩, the other |+⟩ and |−⟩, both half and half. Can you find out which is which?", o: ["Yes, by measuring X", "No, not even in principle"], a: 1, why: "Both have the same density matrix. All that can be measured is in it." },
    tour: [
      { do: [["Recipe", "50/50 of |0⟩"], ["Recipe (2)", "50/50 of |+⟩"]], say: "Two different recipes, and the two stars fall on the same point." },
      { do: [["Recipe (2)", "Three trine"]], say: "Even three states in the right mixture give the same." },
      { do: [["Recipe (2)", "Two states 60° apart"]], say: "This one is different: its star lies elsewhere, and a measurement can tell." },
    ],
    goals: [{ t: "Find two recipes that can be told apart.", is: [["says", "has", "Different"]], hint: "The stars must not coincide.", by: [["Recipe (2)", "Two states 60° apart"]] }],
  },
  maths_lab: {
    ask: { q: "Which function is its own derivative?", o: ["x²", "sin x", "eˣ"], a: 2, why: "At every place the slope of eˣ is equal to its height. That is why it turns up wherever something changes in proportion to itself." },
    tour: [
      { do: [["tab", "Slope"], ["Function", "x²"], ["Step h", 1]], say: "A line through two points of the curve. Its slope is “rise over run”." },
      { do: [["Step h", 0.01]], say: "Bring the points together, and it becomes the tangent. Its slope is the derivative." },
      { do: [["tab", "Area"], ["Number of strips", 100]], say: "An integral is a sum of very many thin strips." },
      { do: [["tab", "Hugging a curve"], ["Highest power", 9]], say: "A polynomial can follow a sine wave, longer and longer with every term." },
      { do: [["tab", "Euler's spiral"], ["Angle θ", 720]], say: "e^(iθ) runs round a circle. Its two shadows are cosine and sine." },
    ],
    goals: [
      { t: "Find a place where the slope of x³ − 3x is zero.", is: [["ctl:Function", "has", "x³"], ["Derivative here", "=", 0]], hint: "Look for the top or the bottom of the curve.", by: [["tab", "Slope"], ["Function", "x³ − 3x"], ["Place x", -1]] },
      { t: "Compute the area under x² from 0 to 2 with an error below 0.05.", is: [["Exact integral", "~", 2.6667], ["Error", "<", 0.05]], hint: "Twice as many strips halve the error.", by: [["tab", "Area"], ["Number of strips", 200]] },
      { t: "Find the angle where e^(iθ) = −1.", is: [["Real part", "~", -1]], hint: "This is Euler's famous formula.", by: [["tab", "Euler's spiral"], ["Angle θ", 180]] },
    ],
  },
} as Record<string, Guide>;
