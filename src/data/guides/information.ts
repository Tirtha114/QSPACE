// Guides for the labs of Part IV, quantum information.
import type { Guide } from "../guide-types";
export default {
  entanglement_lab: {
    ask: { q: "Does every entangled state break a Bell inequality?", o: ["Yes", "No"], a: 1, why: "Noise spoils the Bell test earlier than it spoils the entanglement. Between the two limits a state is entangled, yet passes for ordinary in this test." },
    tour: [
      { do: [["tab", "Pure states"], ["Mixing angle", 0]], say: "At 0° the two qubits are independent: no entropy, no concurrence." },
      { do: [["Mixing angle", 45]], say: "At 45° they are entangled as strongly as possible: one ebit." },
      { do: [["tab", "Werner states"], ["Visibility", 0.8]], say: "Now noise is mixed in. At 80 % visibility the Bell inequality is still broken." },
      { do: [["Visibility", 0.5]], say: "At 50 % the pair is still entangled, but the Bell test no longer shows it." },
      { do: [["Visibility", 0.3]], say: "Below one third the entanglement is gone." },
    ],
    goals: [
      { t: "Make a pure state with half an ebit (0.49 to 0.51).", is: [["Entanglement entropy", ">", 0.49], ["Entanglement entropy", "<", 0.51]], hint: "Try angles near 19°.", by: [["tab", "Pure states"], ["Mixing angle", 19.5]] },
      { t: "Find a Werner state that breaks the Bell limit of 2 by the smallest margin.", is: [["Max CHSH", ">", 2], ["Max CHSH", "<", 2.04]], hint: "The visibility must be a little above 1/√2.", by: [["tab", "Werner states"], ["Visibility", 0.71]] },
    ],
  },
  grover_lab: {
    ask: { q: "You run Grover's search for twice as many steps as recommended. The chance of success…", o: ["gets even better", "falls almost to zero", "stays the same"], a: 1, why: "Each step turns the state by a fixed angle. If you go on after reaching the goal, you turn past it." },
    tour: [
      { do: [["Grover iterations", 0]], say: "At the start all boxes have the same small chance." },
      { do: [["Grover iterations", 1]], say: "One step: the marked box has grown at the expense of the others." },
      { do: [["Grover iterations", 4]], say: "The best number of steps, about π/4 · √N. The marked box is found almost for certain." },
      { do: [["Grover iterations", 8]], say: "Too far! The state has turned past the goal." },
    ],
    goals: [
      { t: "Search 1024 boxes with a success above 99 %.", is: [["Search space", "has", "1024"], ["Success now", ">", 99]], hint: "Ten qubits need about 25 steps.", by: [["Qubits", 10], ["Grover iterations", 25]] },
      { t: "Overshoot: bring the success below 2 %.", is: [["Success now", "<", 2]], hint: "Take twice the best number of steps.", by: [["Qubits", 5], ["Grover iterations", 8]] },
    ],
  },
  qec_lab: {
    ask: { q: "How can you find a flipped qubit without looking at the stored bit?", o: ["You cannot", "By asking only whether neighbours agree", "By making copies"], a: 1, why: "Whether two neighbours agree tells where the error is, but says nothing about the bit itself." },
    tour: [
      { do: [["tab", "Syndrome decoder"], ["Flip these", "2"]], say: "The middle qubit has flipped. Both checks report a disagreement, so it must be the middle one. The decoder flips it back." },
      { do: [["Flip these", "3"]], say: "Two errors at once: the decoder believes the wrong story, and the logical bit is lost." },
      { do: [["tab", "Logical error rate"], ["Physical error probability", 0.05]], say: "With 5 % errors per qubit the protected bit fails in less than 1 % of the runs." },
      { do: [["Physical error probability", 0.5]], say: "At 50 % no code can help." },
    ],
    goals: [
      { t: "Make the code at least 30 times better than a bare qubit.", is: [["Gain", ">", 30]], hint: "The gain is about 1/(3p).", by: [["tab", "Logical error rate"], ["Physical error probability", 0.01]] },
      { t: "Fool the decoder: make it restore the wrong bit.", is: [["says", "has", "error"]], hint: "It can handle one flip, but not two.", by: [["tab", "Syndrome decoder"], ["Flip these", "1"], ["Flip these", "2"]] },
    ],
  },
  bb84_lab: {
    ask: { q: "Eve measures every qubit on the way and sends it on. How many errors does she cause?", o: ["None, if she is careful", "In 25 % of the compared bits", "In all of them"], a: 1, why: "In half of the cases she picks the wrong basis, and then half of Bob's results are random: ½ × ½ = 25 %." },
    tour: [
      { do: [["Fraction Eve intercepts", 0], ["Channel noise", 0]], say: "No Eve, no noise. After sorting out the rounds with different bases, all bits agree." },
      { do: [["Fraction Eve intercepts", 1]], say: "Eve measures everything. A quarter of the bits are now wrong. She has given herself away." },
      { do: [["Fraction Eve intercepts", 0.2]], say: "She measures only every fifth qubit. The error rate is about 5 %, and a shorter but secure key remains." },
      { do: [["tab", "Error rate"]], say: "The whole relation. Above 11 % errors Alice and Bob throw the key away." },
    ],
    goals: [
      { t: "Let Eve be so greedy that no secure key is left.", is: [["Secure fraction", "<", 0.005]], hint: "Push the error rate above 11 %.", by: [["Fraction Eve intercepts", 1]] },
      { t: "Get a raw key of more than 1200 bits.", is: [["Raw key bits", ">", 1200]], hint: "Send more qubits.", by: [["Qubits sent", 5000]] },
    ],
  },
  teleport_lab: {
    ask: { q: "Bob has not yet received Alice's two bits. What does he know about the state?", o: ["Everything", "Half of it", "Nothing"], a: 2, why: "Averaged over the four outcomes his qubit is completely random. So nothing travels faster than light." },
    tour: [
      { do: [["tab", "Bob's state"], ["Polar angle", 60]], say: "Alice's measurement has four outcomes, each with chance 1/4. Bob's qubit points in four different directions." },
      { say: "With two bits he learns which turn to make. Then his qubit is an exact copy, and Alice's original is gone." },
      { do: [["tab", "Fidelity vs pair quality"], ["Quality", 0.6]], say: "A poor shared pair makes a poor result." },
      { do: [["Quality", 0.3]], say: "Below one third you could do just as well without any entanglement." },
    ],
    goals: [
      { t: "Find the pair quality that is only just better than no entanglement at all (fidelity 0.67–0.70).", is: [["Fidelity after", ">", 0.669], ["Fidelity after", "<", 0.701]], hint: "The limit is at p = 1/3.", by: [["Quality", 0.35]] },
    ],
  },
  trotter_lab: {
    ask: { q: "You double the number of steps in the symmetric (second-order) formula. The error becomes…", o: ["half as large", "a quarter", "a sixteenth"], a: 1, why: "The error of the state falls as 1/r². The loss of fidelity, which is its square, falls as 1/r⁴, that is to a sixteenth." },
    tour: [
      { do: [["tab", "Magnetisation"], ["Trotter steps", 4], ["Formula", "first order"]], say: "Four coarse steps: the simulated curve runs away from the exact one." },
      { do: [["Trotter steps", 20]], say: "Twenty steps follow it much better." },
      { do: [["Trotter steps", 8], ["Formula", "second order"]], say: "Same number of steps, but each one arranged symmetrically: a great improvement at almost no cost." },
      { do: [["tab", "Error scaling"]], say: "On logarithmic axes the errors are straight lines with slopes near −2 and −4." },
    ],
    goals: [
      { t: "Reach a fidelity above 0.999 with at most 30 steps.", is: [["Final-state fidelity", ">", 0.999], ["ctl:Trotter steps", "<", 30.5]], hint: "Use the symmetric formula.", by: [["Formula", "second order (symmetric)"], ["Trotter steps", 30]] },
    ],
  },
  randomness_meter_lab: {
    ask: { q: "Two boxes from a manufacturer you do not trust give a CHSH value of 2.7. Can their bits be known in advance?", o: ["Yes, if the maker is clever", "Not entirely"], a: 1, why: "Everything that is fixed in advance stays at 2 or below. A value above 2 guarantees true randomness, whoever built the boxes." },
    tour: [
      { do: [["Visibility", 1]], say: "Perfect pairs: S = 2.83, and one random bit per round in the best case." },
      { do: [["Visibility", 0.85]], say: "With some noise less randomness can be guaranteed." },
      { do: [["Visibility", 0.7]], say: "At or below 2 nothing can be guaranteed." },
      { do: [["Visibility", 0.75], ["Rounds", "10³"]], say: "With few rounds the uncertainty is large. You have to subtract it to be safe." },
    ],
    goals: [
      { t: "Guarantee more than 0.7 random bits per round.", is: [["random bits per round", ">", 0.7]], hint: "Very good pairs, many rounds.", by: [["Visibility", 1], ["Rounds", "10⁷"]] },
    ],
  },
  circuit_lab: {
    ask: { q: "An H gate and then a CNOT on two qubits in |00⟩. What do you read out?", o: ["Always 00", "00 or 11, never anything else", "All four, equally often"], a: 1, why: "The H makes the first qubit undecided, and the CNOT lets the second follow. The two always agree." },
    tour: [
      { do: [["Start from", "Bell pair"]], say: "Two gates make the most famous state of all: a Bell pair." },
      { do: [["Start from", "GHZ: three that agree"]], say: "Another CNOT, and three qubits agree." },
      { do: [["Start from", "H twice does nothing"]], say: "Two H gates cancel. With real coins, mixing twice would leave them mixed. Here the paths interfere." },
      { do: [["Start from", "Hidden phase"]], say: "A Z between the two H gates changes no chance by itself, and yet the result flips." },
      { do: [["Start from", "Grover, 4 boxes, looking for 11"]], say: "Grover's search among four boxes finds the right one with a single question." },
    ],
    goals: [
      { t: "Entangle three qubits.", is: [["Entangled qubits", "=", 3]], hint: "Load the GHZ circuit, or build it: H, then two CNOTs.", by: [["Start from", "GHZ: three that agree"]] },
      { t: "Make a circuit that gives 11 with certainty.", is: [["Most likely", "has", "11"], ["Results that can occur", "=", 1]], hint: "Two X gates do it. Grover's circuit does it too.", by: [["Start from", "Grover, 4 boxes, looking for 11"]] },
    ],
  },
  shor_lab: {
    ask: { q: "Which part of Shor's algorithm needs the quantum computer?", o: ["Finding the period", "Computing the greatest common divisor", "Everything"], a: 0, why: "Only the search for the period. All other steps are school mathematics that a normal computer does at once." },
    tour: [
      { do: [["Number to factor", "15"], ["Base", "7"]], say: "Choose a base without a factor in common with 15. Multiply again and again, and keep only the remainder after division by 15." },
      { do: [["press", "Next step"]], say: "The remainders repeat. The length of this rhythm is the key." },
      { do: [["press", "Next step"]], say: "The register holds all steps at once. Measuring the remainder leaves a comb with regular gaps." },
      { do: [["press", "Next step"]], say: "The quantum Fourier transform turns the comb into a few sharp peaks." },
      { do: [["press", "Next step"]], say: "One reading gives the period, and the period gives the factors." },
    ],
    goals: [
      { t: "Find the factors of 15.", is: [["Factors", "has", "3"]], hint: "Press “Next step” until the end. If you are unlucky, read the register again.", by: [["Number to factor", "15"], ["Base", "7"], ["press", "Next step"], ["press", "Next step"], ["press", "Next step"], ["press", "Next step"]] },
    ],
  },
  cloning_lab: {
    ask: { q: "How good is the best possible copy of an unknown qubit?", o: ["Perfect", "5/6 right", "Half right"], a: 1, why: "The theorem forbids perfect copies. The Bužek–Hillery machine reaches a fidelity of 5/6, and nothing can do better for all states." },
    tour: [
      { do: [["Machine", "CNOT copier"], ["Angle from", 0]], say: "This machine copies 0 and 1 perfectly. At the pole there is no problem." },
      { do: [["Angle from", 90]], say: "But a superposition comes out as a useless mixture." },
      { do: [["Machine", "Bužek–Hillery"]], say: "This one treats all states alike: the arrows of the copies are 2/3 as long as the original." },
      { do: [["Copies wanted", 30]], say: "More copies, each one worse. In the limit it is as good as measuring and guessing: 2/3." },
    ],
    goals: [
      { t: "Make two copies with a fidelity of 1.", is: [["Fidelity of a copy", ">", 0.999]], hint: "It works for states you know belong to a fixed set.", by: [["Machine", "CNOT copier (made for 0 and 1)"], ["Angle from", 0]] },
      { t: "Bring the largest possible fidelity below 0.70.", is: [["Largest possible", "<", 0.7]], hint: "Ask for many copies.", by: [["Copies wanted", 30]] },
    ],
  },
  compression_lab: {
    ask: { q: "A source sends two quantum states with equal chance, 45° apart. How many qubits per letter does a long message need?", o: ["1", "0.60", "0.50"], a: 1, why: "The states overlap, so they carry less than one bit each. The von Neumann entropy of the mixture is 0.60." },
    tour: [
      { do: [["tab", "Ordinary messages"], ["Share of ones", 0.11], ["Bits kept", 0.6]], say: "A message with few ones can be pressed to about half its length: that is Shannon's theorem." },
      { do: [["Length of the message", 2000]], say: "The longer the message, the sharper the limit." },
      { do: [["Bits kept", 0.45]], say: "Just below the entropy, everything is lost." },
      { do: [["tab", "Quantum messages"], ["Angle between", 20]], say: "Quantum letters that are nearly alike can be pressed very hard. This is Schumacher's theorem." },
    ],
    goals: [
      { t: "Press an ordinary message to 60 % and recover more than 99.9 %.", is: [["Recovered", ">", 99.9], ["ctl:Bits kept", "<", 0.61]], hint: "Make it long.", by: [["tab", "Ordinary messages"], ["Bits kept", 0.6], ["Length of the message", 2000]] },
      { t: "Quantum: use fewer than 0.3 qubits per letter with a fidelity above 0.95.", is: [["Fidelity", ">", 0.95], ["ctl:Qubits kept", "<", 0.3]], hint: "Take states that are close together, and a long message.", by: [["tab", "Quantum messages"], ["Angle between", 20], ["Length of the message", 1000], ["Qubits kept", 0.29]] },
    ],
  },
  surface_code_lab: {
    ask: { q: "Does a larger code always protect better?", o: ["Yes", "Only if the qubits are good enough", "No, never"], a: 1, why: "Below the threshold every enlargement helps. Above it more qubits only mean more errors." },
    tour: [
      { do: [["tab", "Make errors"], ["Size of the code", "5"], ["press", "Random errors"]], say: "Some qubits have flipped (you would not see which ones). The checks at the ends of each chain light up." },
      { do: [["press", "Repair"]], say: "The decoder joins the lit checks in pairs by the shortest way and flips what lies between." },
      { do: [["tab", "The threshold"], ["press", "Run the experiment"]], say: "Thousands of sheets, three sizes. Left of the crossing the large code wins, right of it the small one." },
    ],
    goals: [
      { t: "Repair a sheet of size 9 with errors on it.", is: [["ctl:Size of the code", "=", 9], ["Repaired", ">", 0]], hint: "Few errors: set the chance to about 3 %.", by: [["tab", "Make errors"], ["Size of the code", "9"], ["Chance that a qubit flips", 2], ["press", "Random errors"], ["press", "Repair"]] },
    ],
  },
  zeno_lab: {
    ask: { q: "A pulse would turn an atom completely over. You look 50 times while it acts. What do you find?", o: ["It turns faster", "It stays where it was, mostly", "No difference"], a: 1, why: "Each look throws it back to the start, and in a short time it has hardly moved. The chance to leave falls as the square of the time." },
    tour: [
      { do: [["How often you look", 0]], say: "Nobody looks: the pulse turns the arrow from the top to the bottom." },
      { do: [["How often you look", 5]], say: "Five looks: it stays at the top in two thirds of the runs." },
      { do: [["How often you look", 50]], say: "Fifty looks: it hardly ever leaves." },
      { do: [["How closely you look", 20]], say: "Weak looks hold it less well. It is the information taken that counts." },
    ],
    goals: [
      { t: "Hold the atom at the top with more than 95 %.", is: [["Still at the top", ">", 95]], hint: "Look very often.", by: [["How often you look", 60]] },
      { t: "Anti-Zeno: use looks to move an atom that would otherwise come back to the top.", is: [["If nobody looks", ">", 99], ["Still at the top", "<", 60]], hint: "A drive of 360° brings it back. A few looks spoil that.", by: [["The drive would turn", 360], ["How often you look", 3]] },
    ],
  },
} as Record<string, Guide>;
