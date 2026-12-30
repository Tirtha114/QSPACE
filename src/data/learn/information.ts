import type { Learn } from "../learn-types";
const r = String.raw;
export default {
  "qubits-and-gates": {
    needs: ["foundations/formalism"],
    simple: r`An ordinary bit is a switch: off or on. A **qubit** is more like an arrow that can point anywhere on a globe. The north pole is 0, the south pole is 1, and all other places are blends of the two.

A **gate** turns the arrow. Every step of a quantum computer is a turn of this kind, or a turn of one arrow that depends on another.

But when you look, you only ever get 0 or 1. The art of quantum computing is to turn the arrows so cleverly that the right answer comes out when you finally look.`,
    deeper: { t: "Every gate from two kinds of turn", x: r`Any single-qubit unitary can be written $U = e^{i\alpha}R_z(\beta)R_y(\gamma)R_z(\delta)$, so two axes are enough. Hardware uses this directly: $R_z$ is done "virtually", by shifting the phase of all later pulses, in zero time and with no error. That leaves one calibrated pulse, usually $\sqrt X$. For a **finite** set such as $\{H,T\}$, the Solovay–Kitaev theorem says that any gate can be approximated to accuracy ε with $O(\log^c(1/\epsilon))$ gates. The best modern methods need about $3\log_2(1/\epsilon)$ T gates for a z-rotation.` },
    worked: { q: r`Show that $HZH = X$, and use it to say what a phase flip does to $|+\rangle$.`, s: [r`$HZ = \tfrac1{\sqrt2}\begin{pmatrix}1&-1\\1&1\end{pmatrix}$.`, r`Multiply by $H$: $\tfrac12\begin{pmatrix}1-1&1+1\\1+1&1-1\end{pmatrix} = \begin{pmatrix}0&1\\1&0\end{pmatrix}$.`, r`$Z|+\rangle = Z H|0\rangle = HX|0\rangle = H|1\rangle$.`], a: r`$HZH=X$, so $Z|+\rangle=|-\rangle$: a phase flip is a bit flip in the $\pm$ basis.` },
    quiz: [
      { q: r`What is the probability of 0 after applying $H$ twice to $|0\rangle$?`, n: 1, tol: 0.001, why: r`$H^2=1$: interference brings the qubit back.`, calc: "1" },
      { q: r`$T^2$ equals which gate?`, o: ["X", "S", "H", "the identity"], a: 1, why: r`$T$ turns by $45^\circ$ about z, $S$ by $90^\circ$ and $Z$ by $180^\circ$.` },
      { q: r`$R_y(\theta)$ with $\theta=\pi/3$ acts on $|0\rangle$. What is the probability of 1?`, n: 0.25, tol: 0.01, why: r`$\sin^2(\theta/2) = \sin^230^\circ$.`, calc: "sin(pi/6)**2" },
      { q: r`How many real numbers fix a pure qubit state (up to overall phase)?`, n: 2, tol: 0.001, why: r`Two angles on the Bloch sphere.`, calc: "4-2" },
    ],
    story: { y: 1995, t: "A name born as a joke", x: r`Benjamin Schumacher and William Wootters were talking about quantum information when Wootters asked how many "qubits" a message would take. It was a pun on the cubit, the old measure of length that Noah used for his ark. They laughed. Schumacher used the word in his 1995 paper anyway, with a note of thanks for the joke.` },
  },
  "quantum-circuits-and-universality": {
    needs: ["information/qubits-and-gates", "foundations/tensor-products"],
    simple: r`A quantum program looks like sheet music. Each line is a qubit, time runs from left to right, and the boxes on the lines are gates.

One gate for single qubits and one that connects two of them are enough to build **every** possible quantum computation, just as a few kinds of brick can build any house.

It is tempting to say that a quantum computer "tries all answers at once". That is only half true. You can put all inputs in at once, but looking gives you just one random output. The clever part is to make wrong answers cancel before you look. In the lab below you can build circuits yourself.`,
    deeper: { t: "What Clifford circuits cannot do", x: r`Circuits of $H$, $S$ and CNOT gates, with inputs $|0\rangle$ and Pauli measurements, can create huge entanglement. Yet the Gottesman–Knill theorem says that an ordinary computer simulates them easily: it follows $n$ stabiliser generators, $2n^2$ bits, not $2^n$ amplitudes. So entanglement alone gives no speed-up. Adding a single extra gate, $T$, makes the set universal. The best known classical simulations cost about $2^{0.4\,t}$ for $t$ T gates, so the number of $T$ gates is a fair measure of how quantum a computation is.` },
    worked: { q: r`Follow $|00\rangle$ through $H$ on the first qubit and then a CNOT.`, s: [r`$H$: $\tfrac{1}{\sqrt2}(|0\rangle+|1\rangle)|0\rangle = \tfrac1{\sqrt2}(|00\rangle+|10\rangle)$.`, r`CNOT flips the second qubit where the first is 1: $|10\rangle\to|11\rangle$.`], a: r`$\tfrac1{\sqrt2}(|00\rangle+|11\rangle)$, a Bell pair from two gates.` },
    quiz: [
      { q: r`Which set is universal?`, o: ["{X, Z}", "{H, CNOT}", "{H, T, CNOT}", "{CNOT} alone"], a: 2, why: r`$H$, $S$ and CNOT only give Clifford circuits; $T$ is the missing piece.` },
      { q: r`How many amplitudes does a full simulation of 50 qubits store, in units of $10^{15}$?`, n: 1.126, unit: r`$\times10^{15}$`, why: r`$2^{50}$: about 18 petabytes at 16 bytes each.`, calc: "2**50/1e15" },
      { q: r`Why must quantum gates be reversible?`, o: ["To save energy", "Because they are unitary", "Because of noise", "They need not be"], a: 1, why: r`A unitary always has an inverse. AND, for example, needs an extra qubit to keep its inputs.` },
      { q: r`CNOT with control $|+\rangle$ and target $|-\rangle$ gives…`, o: [r`$|+\rangle|-\rangle$`, r`$|-\rangle|-\rangle$`, r`$|+\rangle|+\rangle$`, "a Bell pair"], a: 1, why: r`Phase kickback: the target stays the same and the **control** picks up the sign.` },
    ],
  },
  "quantum-entanglement": {
    needs: ["foundations/tensor-products", "foundations/density-matrices-and-the-bloch-ball"],
    simple: r`Two particles are **entangled** when the pair has a clear state but neither one has a state of its own. It is like a perfect dance couple with no solo steps.

Look at one alone, and it is pure chance. Compare the two, and they always match. The information is not in the first and not in the second. It lives between them.

Entanglement cannot be made by talking on the phone, only by bringing the particles together or by using a shared source. That makes it a real resource, like fuel, which can be counted, stored and spent.`,
    deeper: { t: "Monogamy", x: r`If A is maximally entangled with B, it cannot be entangled with C at all: the state of AB is pure, so $\rho_{ABC} = \rho_{AB}\otimes\rho_C$. For qubits there is an exact trade-off, the Coffman–Kundu–Wootters inequality $C_{AB}^2+C_{AC}^2\le C_{A(BC)}^2$, with the concurrence $C$. This is why quantum key distribution is safe: if Alice and Bob check that their pairs are close to maximally entangled, an eavesdropper cannot be correlated with them. Classical correlations have no such rule. You may tell the same secret to a hundred people.` },
    worked: { q: r`Find the Schmidt coefficients and the entanglement entropy of $\tfrac{1}{\sqrt{10}}(3|00\rangle+|11\rangle)$.`, s: [r`The state is already in Schmidt form with probabilities $0.9$ and $0.1$.`, r`$S = -0.9\log_20.9-0.1\log_20.1$.`, r`$= 0.1368+0.3322$.`], a: r`$S\approx0.469$ ebits, less than half of a full Bell pair.` },
    quiz: [
      { q: r`What is the entanglement entropy of a Bell pair, in ebits?`, n: 1, tol: 0.001, why: r`Each half is completely mixed: $\log_22$.`, calc: "1" },
      { q: r`What is the entropy for Schmidt probabilities 0.9 and 0.1?`, n: 0.469, why: r`The binary entropy $H(0.1)$.`, calc: "H2(0.1)" },
      { q: r`For two qubits, a negative eigenvalue of the partial transpose means that the state is…`, o: ["pure", "entangled", "separable", "unphysical"], a: 1, why: r`For $2\times2$ and $2\times3$ systems this test (PPT) is exact.` },
      { q: r`Which of these can local operations and phone calls do?`, o: ["Create entanglement from nothing", "Increase the average entanglement", "Turn many weakly entangled pairs into fewer strong ones", "Copy an entangled state"], a: 2, why: r`This is entanglement distillation. The total never grows.` },
    ],
    story: { y: 1935, t: "A word for the main thing", x: r`Reading the paper by Einstein, Podolsky and Rosen, Erwin Schrödinger saw that it was about something quite general. He gave it a name, *Verschränkung*, and translated it himself as **entanglement**. "I would not call that *one* but rather *the* characteristic trait of quantum mechanics," he wrote, "the one that enforces its entire departure from classical lines of thought."` },
  },
  "distinguishability-and-no-cloning": {
    needs: ["information/qubits-and-gates", "foundations/generalised-measurements"],
    simple: r`You can photocopy a page. You cannot copy an unknown qubit. This is not a lack of skill. If a perfect copier existed, the basic rule that states can be added would fail.

The reason is closely tied to another fact: two different quantum states usually cannot be told apart with certainty. If you could copy, you would make a million copies and then simply measure.

What looks like a weakness is a gift. It is exactly why a quantum message cannot be secretly read: the spy cannot make a copy and must leave traces. In the lab you can try the best imperfect copier. It reaches 83%.`,
    deeper: { t: "The best possible copier", x: r`The Bužek–Hillery machine copies every qubit state equally well with fidelity $F=\tfrac56$. In general the best $1\to M$ copier reaches $F = \tfrac{2M+1}{3M}$, which tends to $\tfrac23$ for $M\to\infty$. That limit is no accident: $\tfrac23$ is the best you can do by measuring the state and preparing as many copies as you like from the answer. Copying infinitely often **is** measuring. The same number separates real teleportation from fakes: an experiment must beat an average fidelity of $\tfrac23$.` },
    worked: { q: r`Prove the no-cloning theorem from inner products.`, s: [r`Suppose $U|\psi\rangle|0\rangle = |\psi\rangle|\psi\rangle$ and $U|\phi\rangle|0\rangle = |\phi\rangle|\phi\rangle$.`, r`Take the inner product of both sides. Unitaries preserve it: $\langle\psi|\phi\rangle = \langle\psi|\phi\rangle^2$.`, r`$x=x^2$ has only two solutions.`], a: r`$\langle\psi|\phi\rangle$ is 0 or 1: only identical or orthogonal states can be copied by the same machine.` },
    quiz: [
      { q: r`What is the fidelity of the best universal $1\to2$ copier?`, n: 0.8333, why: r`$5/6$.`, calc: "5/6" },
      { q: r`Two equally likely pure states have $|\langle\psi|\phi\rangle|=0.8$. With what probability does the best measurement guess right?`, n: 0.8, tol: 0.01, why: r`Helstrom: $\tfrac12(1+\sqrt{1-0.64})$.`, calc: "0.5*(1+sqrt(1-0.64))" },
      { q: r`Classical information can be copied because…`, o: ["it is large", "its states are orthogonal", "it is not physical", "it is encrypted"], a: 1, why: r`A CNOT copies 0 and 1 perfectly.` },
      { q: r`What is the trace distance of two orthogonal pure states?`, n: 1, tol: 0.001, why: r`They can be told apart with certainty.`, calc: "1" },
    ],
    story: { y: 1982, t: "A mistake that paid off", x: r`Nick Herbert proposed a device called FLASH that would send signals faster than light by copying photons. The referee Asher Peres knew that it had to be wrong but could not find the error, and he recommended publication so that others would look for it. William Wootters, Wojciech Zurek and Dennis Dieks found it quickly: quantum states cannot be copied. One wrong paper led to one of the most useful theorems in the field.` },
  },
  "teleportation-and-superdense-coding": {
    needs: ["information/quantum-entanglement", "information/distinguishability-and-no-cloning"],
    simple: r`Alice has a particle in an unknown state and wants Bob to have it. She may not look, for that would spoil it. But if the two share an entangled pair, there is a way.

She measures her particle **together** with her half of the pair and phones Bob the result: two ordinary bits. Bob then turns his particle in one of four ways, and it is now exactly in the unknown state. Alice's own copy is gone.

No matter has moved, and nothing went faster than light, because Bob must wait for the call. But the state itself never crossed the space in between.`,
    deeper: { t: "Teleporting a gate", x: r`Feed the pair through a gate $U$ **before** you teleport. Bob then holds $U\sigma|\psi\rangle$ with a random Pauli error σ in front, and he repairs it with $U\sigma U^\dagger$. If $U$ is a Clifford gate, this is again a Pauli. If $U=T$, it is a Clifford gate. So a hard gate can be prepared and tested in advance, off to the side, and then "teleported" in when it is needed (Gottesman and Chuang, 1999). This is how fault-tolerant machines are expected to do their $T$ gates, and the idea grew into measurement-based computing.` },
    worked: { q: r`Alice's result is $\Phi^-$ (bits 10), so Bob holds $Z|\psi\rangle$. What must he do, and what is his state before he gets the call?`, s: [r`$Z^2=1$, so he applies $Z$.`, r`Before the call each of the four results has probability $\tfrac14$.`, r`$\tfrac14(\rho+X\rho X+Y\rho Y+Z\rho Z) = \tfrac12\cdot1$.`], a: r`He applies $Z$. Without the bits he has the completely mixed state: no information at all.` },
    quiz: [
      { q: r`How many classical bits does teleporting one qubit need?`, n: 2, tol: 0.001, why: r`One of four Bell results.`, calc: "log2(4)" },
      { q: r`How many classical bits can one qubit carry if the partners already share a Bell pair?`, n: 2, tol: 0.001, why: r`Superdense coding: teleportation the other way round.`, calc: "2" },
      { q: r`After teleportation, Alice's original particle is…`, o: ["unchanged", "a perfect copy", "destroyed as matter", "in a random state unrelated to the message"], a: 3, why: r`Its state has moved on. Otherwise you would have made a copy.` },
      { q: r`Entanglement swapping lets you…`, o: ["entangle two particles that never met", "send signals faster than light", "copy a Bell pair", "undo a measurement"], a: 0, why: r`Teleport one half of an entangled pair. This is the basic step of a quantum repeater.` },
    ],
    story: { y: 1993, t: "Six authors, one good name", x: r`Charles Bennett, Gilles Brassard, Claude Crépeau, Richard Jozsa, Asher Peres and William Wootters worked out the scheme largely by e-mail. Peres disliked the word "teleportation", and suggested "telepheresis". Four years later Anton Zeilinger's group in Innsbruck did it with photons. In 2017 states were sent from a mountain in Tibet to the satellite Micius, up to 1400 km away.` },
  },
  "quantum-key-distribution": {
    needs: ["information/distinguishability-and-no-cloning", "information/quantum-entanglement"],
    simple: r`If two people share a long secret list of random numbers, they can talk in perfect safety. The hard part is sharing the list in the first place.

Quantum physics offers a way. Alice sends single photons, each prepared in one of two ways chosen by coin toss. Bob also measures in one of two ways. A spy who looks at a photon must guess which way to look, and when she guesses wrong she leaves a mark.

So Alice and Bob compare a small sample. If it is clean, nobody listened, and the rest becomes the key. If it is not, they throw it away. Safety does not rest on hard sums but on the laws of nature.`,
    deeper: { t: "Why 11%?", x: r`Alice and Bob can correct errors at a cost of $h(e)$ bits per sifted bit, and remove what Eve might know at another cost of $h(e)$, since bit errors and phase errors are estimated separately in the two bases. The secret key rate is $r = 1-2h(e)$ (Shor and Preskill, 2000). It reaches zero at $h(e)=\tfrac12$, that is $e = 11.0\%$. Real sources sometimes send two photons at once, which Eve could split. **Decoy states**, pulses with varied brightness, reveal this trick and restore a rate proportional to the channel's transmission.` },
    worked: { q: r`Eve intercepts every photon of BB84, measures in a random basis and sends on what she found. What error rate do Alice and Bob see in the sifted key?`, s: [r`Eve picks the wrong basis half of the time.`, r`Then her photon gives Bob a random result: wrong half of the time.`, r`$\tfrac12\times\tfrac12$.`], a: r`25%, far above the 11% limit: they notice at once.` },
    quiz: [
      { q: r`What error rate does a full intercept–resend attack cause, in %?`, n: 25, tol: 0.005, unit: "%", why: r`$\tfrac12\cdot\tfrac12$.`, calc: "25" },
      { q: r`What fraction of the photons survives sifting in standard BB84?`, n: 0.5, tol: 0.005, why: r`The two bases agree half of the time.`, calc: "0.5" },
      { q: r`What is the key rate $1-2h(e)$ for an error rate of 5%?`, n: 0.427, why: r`$h(0.05)=0.286$.`, calc: "1-2*H2(0.05)" },
      { q: r`They compare 20 bits after a full attack. What is the chance that Eve goes unnoticed, in %?`, n: 0.317, tol: 0.05, unit: "%", why: r`$0.75^{20}$.`, calc: "100*0.75**20" },
      { q: r`Which of these is perfectly safe if the key is random, as long as the message, and used once?`, o: ["RSA", "The one-time pad", "AES", "Caesar's cipher"], a: 1, why: r`Shannon proved it in 1949. QKD supplies the key.` },
    ],
    story: { y: 1984, t: "Swimming in Puerto Rico", x: r`Gilles Brassard was swimming off a beach in San Juan when a stranger swam up and began to talk about quantum banknotes that nobody could forge. It was Charles Bennett, who had noticed Brassard's name on the conference list. Out of this came the BB84 protocol. Their first machine worked over 32 centimetres and hummed so loudly, differently for each setting, that it was safe only against a deaf spy.` },
  },
  "device-independent-quantum-information": {
    needs: ["foundations/quantum-nonlocality", "information/quantum-key-distribution"],
    simple: r`Suppose you buy two sealed boxes from someone you do not trust. They claim that the boxes make perfect random numbers. Can you check without opening them?

Surprisingly, yes. Play Bell's game with them. If they win more often than 75%, no plan made in advance can be inside. Their answers **must** be fresh, and no one, not even the maker, could have known them.

If they reach the highest possible score, you even know what is inside: an entangled pair, measured in just the right way. The boxes have introduced themselves.`,
    deeper: { t: "From S to certified bits", x: r`For a CHSH value $S$, the best anyone can do at guessing Alice's result is $p_{\rm guess}\le\tfrac12+\tfrac12\sqrt{2-S^2/4}$. At $S=2$ this is 1: no certified randomness. At $S=2\sqrt2$ it is $\tfrac12$: one full bit. The min-entropy per round is $-\log_2p_{\rm guess}$. For $n$ rounds, where the boxes may use memory and be entangled with an eavesdropper, the entropy accumulation theorem shows that the total still grows in proportion to $n$, minus a correction of order $\sqrt n$. In 2022 three groups used these ideas in the first device-independent key experiments.` },
    worked: { q: r`A device shows $S=2.6$. How many random bits per round can you certify?`, s: [r`$2-S^2/4 = 2-1.69 = 0.31$.`, r`$p_{\rm guess} = \tfrac12+\tfrac12\sqrt{0.31} = 0.778$.`, r`$-\log_2(0.778)$.`], a: r`0.36 bits per round. Randomness extractors then turn a long run into fewer, nearly perfect bits.` },
    quiz: [
      { q: r`How many bits per round does $S=2\sqrt2$ certify?`, n: 1, tol: 0.001, why: r`$p_{\rm guess}=\tfrac12$.`, calc: "1" },
      { q: r`And $S=2.6$?`, n: 0.361, why: r`See the formula in the advanced box.`, calc: "-log2(0.5+0.5*sqrt(2-2.6**2/4))" },
      { q: r`"Self-testing" means…`, o: ["the device repairs itself", "the statistics alone fix the state and the measurements", "the user calibrates the device", "running the device twice"], a: 1, why: r`Up to local changes of basis and extra unused systems.` },
      { q: r`What must you still trust in a device-independent protocol?`, o: ["The source", "The detectors", "The maker of the boxes", "That no information leaks out of your own lab"], a: 3, why: r`And that your setting choices are free. Everything inside the boxes may be malicious.` },
    ],
  },
  "quantum-algorithms": {
    needs: ["information/quantum-circuits-and-universality"],
    simple: r`You have a phone book with a million names in no order, and you look for one number. An ordinary computer checks half a million entries on average. A quantum computer needs about 800 steps.

It does not look at everything at once. It starts with a small equal wave on every entry. Each step turns the wave of the right entry upside down and then reflects all waves about their average. The right one grows a little each time, until it towers over the rest.

Stop at the right moment! If you go on, it shrinks again. For some special problems the gain is far greater still.`,
    deeper: { t: "Nobody can beat Grover", x: r`Bennett, Bernstein, Brassard and Vazirani proved that $\sqrt N$ is the limit. The idea: after $T$ steps, compare the run with and without a marked item $w$. One query changes the state by at most $2|\alpha_w|$, so after $T$ queries by $2\sum_t|\alpha_{w,t}|$. To find $w$ for **every** $w$, all these must be of order 1. But $\sum_w|\alpha_{w,t}|^2=1$, which forces $T\gtrsim\sqrt N$. So a quantum computer cannot solve NP-complete problems by blind search in polynomial time. If it can at all, it must use their structure.` },
    worked: { q: r`How many Grover steps are best for one item among $N=10^6$, and what happens for $N=4$?`, s: [r`$\sin\theta = 1/\sqrt N$, and after $k$ steps $P = \sin^2((2k+1)\theta)$.`, r`Best: $(2k+1)\theta\approx\pi/2$, so $k\approx\tfrac\pi4\sqrt N$.`, r`$N=4$: $\theta=30^\circ$, so $k=1$ gives $3\theta=90^\circ$.`], a: r`785 steps for a million. For four items, **one** query finds it with certainty.` },
    quiz: [
      { q: r`How many Grover steps are best for $N=10^6$?`, n: 785, tol: 0.01, why: r`$\tfrac\pi4\sqrt N$.`, calc: "pi/4*1000" },
      { q: r`Deutsch–Jozsa decides whether a function is constant or balanced with how many queries?`, n: 1, tol: 0.001, why: r`A classical computer that must be certain needs $2^{n-1}+1$.`, calc: "1" },
      { q: r`What makes Grover's algorithm work?`, o: ["Trying all answers at once and reading them all", "Interference that raises the right amplitude", "Faster hardware", "Entanglement with the phone book"], a: 1, why: r`Only amplitudes can be negative and so cancel.` },
      { q: r`There are 4 marked items among $10^6$. By what factor does the number of steps change?`, n: 0.5, tol: 0.005, why: r`$\sqrt{N/M}$.`, calc: "1/sqrt(4)" },
    ],
    story: { y: 1985, t: "Deutsch asks the right question", x: r`David Deutsch in Oxford asked what a computer could do if it obeyed quantum physics through and through. His first example was a toy: a one-bit problem solved with one question in place of two. It took nine years until Peter Shor showed that the toy's great-grandchild could break the world's codes.` },
  },
  "quantum-fourier-transform-and-shor-s-algorithm": {
    needs: ["information/quantum-algorithms"],
    simple: r`Multiplying two big prime numbers is easy. Going back, finding them from the product, is terribly hard. The safety of much of the internet rests on this.

In 1994 Peter Shor found that a quantum computer could do it quickly. He turned the problem into finding a **rhythm**: a certain sequence of numbers repeats after some steps, and the length of that repeat gives away the factors.

A quantum computer hears rhythms very well. It plays all the notes together, and only the true beat survives the interference. Step through it in the lab, with small numbers. For the numbers used today we would need a machine far better than any that exists.`,
    deeper: { t: "What it costs to break RSA-2048", x: r`The textbook circuit needs about $2n$ logical qubits and $O(n^3)$ gates for $n$ bits. With real error rates around $10^{-3}$, each logical qubit takes hundreds of physical ones. In 2019 Gidney and Ekerå estimated 20 million noisy qubits running for 8 hours. In 2025 Gidney reduced this to under one million qubits and less than a week, with better arithmetic and denser storage. Nothing close exists yet, but data stolen today can be read later. This is why new, quantum-safe standards were published in 2024 and are being rolled out now.` },
    worked: { q: r`Factor 15 with $a=7$.`, s: [r`Powers of 7 modulo 15: 7, 4, 13, 1. The order is $r=4$.`, r`$r$ is even, and $7^{r/2} = 49\equiv4\ (\text{mod }15)$, which is not $-1$.`, r`$\gcd(4-1,15)=3$ and $\gcd(4+1,15)=5$.`], a: r`$15=3\times5$.` },
    quiz: [
      { q: r`What is the order of 2 modulo 21?`, n: 6, tol: 0.001, why: r`2, 4, 8, 16, 11, 1.`, calc: "(()=>{let x=2,k=1;while(x!==1){x=x*2%21;k++}return k})()" },
      { q: r`The quantum Fourier transform on $n$ qubits needs about how many gates?`, o: [r`$2^n$`, r`$n^2/2$`, r`$n$`, r`$n!$`], a: 1, why: r`$n(n+1)/2$ plus swaps, against $n2^n$ for the classical fast version.` },
      { q: r`Why can you not simply read the Fourier transform out?`, o: ["A measurement gives one random sample, not all amplitudes", "It is too fast", "It has no output", "The qubits evaporate"], a: 0, why: r`It helps only if the result is concentrated on a few values, as for periodic functions.` },
      { q: r`Shor's algorithm finds a frequency $\approx0.6667$. What order does it suggest?`, n: 3, tol: 0.001, why: r`$0.6667=2/3$: the denominator, found with continued fractions.`, calc: "3" },
    ],
    story: { y: 1994, t: "Friday at Bell Labs", x: r`Peter Shor gave a talk at Bell Labs on a quantum method for a related problem, the discrete logarithm. Over the weekend the news spread by telephone that he had factored numbers. He had not, yet. But he saw how it would go, and by the time people called him, a few days later, it was true. A year later he also found the first quantum error-correcting code, which made it thinkable to build the machine.` },
  },
  "hidden-subgroups-and-quantum-search": {
    needs: ["information/quantum-fourier-transform-and-shor-s-algorithm"],
    simple: r`Many quantum algorithms are one idea in different clothes: find a hidden pattern of repetition. The factoring algorithm does this for numbers on a line. Others do it for shapes, codes or symmetries.

Another idea is the **quantum walk**. A drunkard who stumbles left or right at random gets about 10 steps away after 100 steps. A quantum walker, who goes both ways at once, gets about 70 steps away.

There are also limits. Quantum computers are not magic. For most problems, as far as we know, they help only a little, or not at all.`,
    deeper: { t: "Amplitude estimation and quantum counting", x: r`Grover's step $G$ is a rotation by $2\theta$ in a plane, with $\sin^2\theta=M/N$. Its eigenvalues are $e^{\pm2i\theta}$. Use phase estimation on $G$ and you learn θ, and so the **number** of solutions $M$, without finding a single one. With $T$ uses the error in $p=M/N$ is about $2\pi\sqrt{p(1-p)}/T$. Classical sampling has $\sqrt{p(1-p)/T}$. The square of the effort is saved, for any average that can be estimated by sampling, which is why banks take an interest.` },
    worked: { q: r`You want a probability near $p=0.1$ to an accuracy of $0.001$. Compare classical and quantum sample numbers.`, s: [r`Classical: $T = p(1-p)/\epsilon^2 = 0.09/10^{-6}$.`, r`Quantum: $T\approx2\pi\sqrt{p(1-p)}/\epsilon = 2\pi\times0.3/10^{-3}$.`], a: r`90 000 against about 1900. But each quantum use is far slower on today's hardware.` },
    quiz: [
      { q: r`How many classical samples give $p=0.1$ to $\pm0.001$ (one sigma)?`, n: 90000, tol: 0.01, why: r`$p(1-p)/\epsilon^2$.`, calc: "0.09/1e-6" },
      { q: r`The spread of a quantum walk grows with the number of steps $n$ as…`, o: [r`$\sqrt n$`, r`$n$`, r`$n^2$`, r`$\log n$`], a: 1, why: r`Ballistic, not diffusive.` },
      { q: r`Which group makes the hidden subgroup problem easy for quantum computers?`, o: ["Every finite group", "Commutative (abelian) groups", "The symmetric group", "The dihedral group"], a: 1, why: r`The symmetric group (graph isomorphism) and the dihedral group (lattices) resist so far.` },
      { q: r`Are quantum computers known to solve NP-complete problems quickly?`, o: ["Yes, by trying everything", "Yes, with Shor's algorithm", "No, and most experts doubt it", "It has been proved impossible"], a: 2, why: r`It has not been proved either way.` },
    ],
  },
  "quantum-simulation": {
    needs: ["information/quantum-circuits-and-universality", "mechanics/time-dependent-perturbation-theory"],
    simple: r`Simulating a molecule on an ordinary computer quickly becomes hopeless, because the number of possibilities doubles with each electron. Richard Feynman's idea: let one quantum system imitate another.

You chop time into short slices. In each slice you do the simple parts of the motion one after another. If the slices are thin enough, the result is almost the same as doing them all at once, like the still pictures that make a film.

This may be the first truly useful job for quantum computers: better catalysts, batteries and medicines.`,
    deeper: { t: "Errors of Trotter's formula", x: r`$e^{-i(A+B)t} = (e^{-iAt/n}e^{-iBt/n})^n+O\!\big(\tfrac{t^2}{n}\|[A,B]\|\big)$. The symmetric version $e^{-iA\tau/2}e^{-iB\tau}e^{-iA\tau/2}$ has an error of $O(t^3/n^2)$ at almost no extra cost. For local Hamiltonians the error depends on nested commutators, not on the full norm, so it is much smaller than older estimates said. Newer methods such as **qubitization** reach the optimal cost $O\!\big(t+\log\tfrac1\epsilon\big)$, at the price of extra qubits.` },
    worked: { q: r`A first-order simulation has an error of 0.08 with 100 slices. How many slices give 0.001? And how many with the second-order formula, if it starts at the same error?`, s: [r`First order: error $\propto1/n$, so $n = 100\times80 = 8000$.`, r`Second order: error $\propto1/n^2$, so $n = 100\times\sqrt{80}$.`], a: r`8000 against about 900.` },
    quiz: [
      { q: r`Halving the slice length in second-order Trotter reduces the error by a factor of…`, n: 4, tol: 0.005, why: r`Error $\propto1/n^2$ at fixed total time.`, calc: "4" },
      { q: r`If $A$ and $B$ commute, the Trotter error is…`, n: 0, tol: 0.001, why: r`$e^{A+B}=e^Ae^B$ exactly.`, calc: "0" },
      { q: r`The Jordan–Wigner transformation is used to…`, o: ["cool qubits", "write fermions as qubits with the right signs", "correct errors", "draw circuits"], a: 1, why: r`Strings of $Z$ keep track of the exchange sign.` },
      { q: r`How many amplitudes describe 50 electrons in 100 spin orbitals, in units of $10^{29}$?`, n: 1.009, unit: r`$\times10^{29}$`, why: r`$\binom{100}{50}$.`, calc: "(()=>{let x=1;for(let i=1;i<=50;i++)x=x*(50+i)/i;return x/1e29})()" },
    ],
    story: { y: 1981, t: "Nature isn't classical, dammit", x: r`At a conference on physics and computation at MIT, Richard Feynman asked whether physics can be simulated by a computer. He ended with a line that is now on the walls of many laboratories: "Nature isn't classical, dammit, and if you want to make a simulation of nature, you'd better make it quantum mechanical, and by golly it's a wonderful problem, because it doesn't look so easy."` },
  },
  "quantum-channels-and-open-systems": {
    needs: ["foundations/generalised-measurements", "information/quantum-entanglement"],
    simple: r`No qubit is alone. Heat, stray fields and light nibble at it, and its arrow slowly shrinks into the globe. This is **noise**, the great enemy of quantum computers.

Two clocks measure it. One says how long the qubit takes to fall from 1 to 0. The other says how long it keeps its direction around the equator. The second is never longer than twice the first.

A **channel** is the general rule for everything that can happen to a state, noise included. There is also a surprising trick against slow noise: look very often, and the change is stopped. A watched quantum pot never boils.`,
    deeper: { t: "Why complete positivity", x: r`A map must send density matrices to density matrices. That is not enough. The transpose $\rho\to\rho^T$ does so, but apply it to one half of a Bell pair and you get a matrix with eigenvalue $-\tfrac12$. So we demand that $\mathcal E\otimes1$ is positive as well: **complete** positivity. Choi's theorem gives a simple test: $\mathcal E$ is completely positive exactly when its action on half of a maximally entangled state is a positive matrix. The same matrix gives the Kraus operators, and its rank is the smallest number of them.` },
    worked: { q: r`A qubit has $T_1=100$ µs and $T_2=80$ µs. What is the pure dephasing time $T_\phi$, and how much coherence is left after 20 µs?`, s: [r`$\dfrac1{T_2} = \dfrac1{2T_1}+\dfrac1{T_\phi}$.`, r`$\dfrac1{T_\phi} = \dfrac1{80}-\dfrac1{200} = 0.0075\ \mathrm{\mu s^{-1}}$.`, r`Coherence: $e^{-20/80}$.`], a: r`$T_\phi = 133$ µs, and 78% of the coherence is left.` },
    quiz: [
      { q: r`What is the longest possible $T_2$ if $T_1=50$ µs, in µs?`, n: 100, tol: 0.005, unit: "µs", why: r`$T_2\le2T_1$.`, calc: "2*50" },
      { q: r`What is $T_\phi$ for $T_1=100$ µs, $T_2=80$ µs, in µs?`, n: 133.3, unit: "µs", why: r`$1/(1/80-1/200)$.`, calc: "1/(1/80-1/200)" },
      { q: r`Kraus operators must satisfy…`, o: [r`$\sum_kK_kK_k = 1$`, r`$\sum_kK_k^\dagger K_k = 1$`, r`$\sum_kK_k=1$`, r`$[K_i,K_j]=0$`], a: 1, why: r`This keeps the trace equal to 1.` },
      { q: r`A depolarising channel shrinks the Bloch ball…`, o: ["evenly toward the centre", "toward the north pole", "onto the z axis", "not at all"], a: 0, why: r`Amplitude damping moves it toward $|0\rangle$, dephasing squeezes it onto the z axis.` },
      { q: r`You check $N=10$ times during a π pulse whether the qubit has flipped. With what probability is it found in the starting state every time?`, n: 0.7805, tol: 0.01, why: r`$\cos^{2N}(\pi/2N)$: the quantum Zeno effect.`, calc: "cos(pi/20)**20" },
    ],
  },
  "quantum-information-theory": {
    needs: ["information/quantum-entanglement", "foundations/probability-basics"],
    simple: r`How much is there to learn from a message? Claude Shannon's answer: as much as it surprises you. "The sun rose today" tells you nothing. The winning lottery numbers tell you a lot. This amount is called **entropy** and is counted in bits.

The quantum version has a twist. For entangled particles you can know the whole better than its parts, so the uncertainty about one, given the other, can be **less than zero**. No ordinary thing does this.

And although a qubit's arrow can point in infinitely many directions, you can never get more than one ordinary bit out of it.`,
    deeper: { t: "What negative entropy buys", x: r`$S(A|B) = S(AB)-S(B)$ is $-1$ for a Bell pair. Horodecki, Oppenheim and Winter gave it a meaning in 2005. Bob holds $B$ and wants $A$ as well. If $S(A|B)>0$, Alice must send that many qubits. If it is **negative**, she can transfer her part with classical messages alone, and afterwards they still have $-S(A|B)$ fresh ebits left to use. So negative conditional entropy is the potential to send quantum information in the future. Classical entropies have no such region.` },
    worked: { q: r`A source sends $|0\rangle$ with probability $\tfrac12$ and $|+\rangle$ with probability $\tfrac12$. How many qubits per letter does Schumacher compression need?`, s: [r`Bloch vectors $(0,0,1)$ and $(1,0,0)$ average to $(\tfrac12,0,\tfrac12)$, length $\tfrac1{\sqrt2}$.`, r`Eigenvalues: $\tfrac12(1\pm0.7071) = 0.8536,\ 0.1464$.`, r`$S = h(0.1464)$.`], a: r`0.601 qubits per letter, although each letter looks like a full qubit.` },
    quiz: [
      { q: r`A coin gives heads with probability 0.9. What is its entropy in bits?`, n: 0.469, unit: "bits", why: r`$h(0.1)$.`, calc: "H2(0.1)" },
      { q: r`What is $S(A|B)$ for a Bell pair, in bits?`, n: -1, tol: 0.001, why: r`$S(AB)=0$ and $S(B)=1$.`, calc: "0-1" },
      { q: r`How many bits can at most be read from one qubit (without shared entanglement)?`, n: 1, tol: 0.001, why: r`Holevo's bound.`, calc: "1" },
      { q: r`How many qubits per letter does the $|0\rangle,|+\rangle$ source need?`, n: 0.601, why: r`The von Neumann entropy of the average state.`, calc: "H2((1-1/sqrt(2))/2)" },
    ],
    story: { y: 1948, t: "Call it entropy", x: r`Claude Shannon did not know what to call his measure of missing information. He told a friend that John von Neumann had advised him: "You should call it entropy, for two reasons. In the first place your uncertainty function has been used in statistical mechanics under that name. In the second place, and more important, no one really knows what entropy is, so in a debate you will always have the advantage."` },
  },
  "quantum-shannon-theory": {
    needs: ["information/quantum-information-theory", "information/quantum-channels-and-open-systems"],
    simple: r`How much can you send through a noisy line? For ordinary messages Shannon gave a complete answer. For quantum ones the question has several answers: how many ordinary bits, how many qubits, how many secret bits, and what changes if both ends share entanglement.

There are wonders here. Two lines, each of which is useless for sending qubits, can be useful **together**. Zero plus zero is more than zero.

The basic trick behind it all is compression: typical messages are few, so you only need names for those. You can squeeze quantum messages in the lab below and see how much is lost if you squeeze too hard.`,
    deeper: { t: "Superactivation", x: r`The quantum capacity is $Q = \lim_n\tfrac1nQ^{(1)}(\mathcal E^{\otimes n})$, where $Q^{(1)}$ is the best coherent information. The limit cannot be dropped in general. In 2008 Smith and Yard found two channels with $Q=0$: one symmetric (a 50% erasure channel, which must have zero capacity because the environment gets as much as the receiver) and one that only produces bound entanglement. Used together they have $Q>0$. So a channel's worth depends on the company it keeps, and no single number can describe it.` },
    worked: { q: r`What are the capacities of a quantum erasure channel that loses each qubit with probability $p=0.3$ (and tells you when)?`, s: [r`Classical bits: $C = 1-p$.`, r`Qubits: $Q = 1-2p$ for $p<\tfrac12$: the environment's share counts against you.`, r`With shared entanglement: $C_E = 2(1-p)$.`], a: r`$C=0.7$, $Q=0.4$ and $C_E=1.4$ per use.` },
    quiz: [
      { q: r`What is the quantum capacity of an erasure channel with $p=0.3$?`, n: 0.4, tol: 0.01, why: r`$1-2p$.`, calc: "1-0.6" },
      { q: r`From which loss probability on is it zero?`, n: 0.5, tol: 0.005, why: r`Otherwise the state could be recovered on both sides, which would be cloning.`, calc: "0.5" },
      { q: r`What is the classical capacity of a bit-flip line with error 0.11?`, n: 0.5001, tol: 0.01, why: r`$1-h(0.11)$.`, calc: "1-H2(0.11)" },
      { q: r`Typical sequences: a source with entropy $H$ makes, for $n$ letters, about how many likely messages?`, o: [r`$2^n$`, r`$2^{nH}$`, r`$nH$`, r`$n^H$`], a: 1, why: r`So $nH$ bits are enough to name them.` },
    ],
  },
  "quantum-error-correction": {
    needs: ["information/quantum-channels-and-open-systems", "information/quantum-circuits-and-universality"],
    simple: r`To protect a word on a bad phone line, you say it three times. With qubits this seems impossible. You cannot copy them, you cannot look at them without spoiling them, and their errors can be of any size.

The way out is beautiful. Spread one qubit over several, and then ask only questions **about the errors**, never about the data: "Are qubits one and two the same?" The answer tells you which one flipped and nothing about what is stored.

And because you asked, a small error of any size snaps to "no error" or "full error". Both are easy to repair.`,
    deeper: { t: "The Knill–Laflamme conditions", x: r`A code with projector $P$ corrects a set of errors $\{E_a\}$ exactly when $PE_a^\dagger E_bP = c_{ab}P$ for a Hermitian matrix $c$. In words: the environment learns nothing about which codeword is stored. If it corrects $E_a$, it also corrects all their linear combinations, and that is why fixing $X$, $Y$ and $Z$ is enough. The quantum Hamming bound for nondegenerate codes, $2^{n-k}\ge\sum_{j\le t}\binom nj3^j$, gives $n\ge5$ for one logical qubit and one error. The five-qubit code meets it exactly.` },
    worked: { q: r`Each qubit of a three-qubit repetition code flips with $p=0.1$. How often does the code fail, and for which $p$ does it help?`, s: [r`It fails when two or three flip: $3p^2(1-p)+p^3$.`, r`$= 3\times0.01\times0.9+0.001$.`, r`It helps if $3p^2-2p^3<p$, that is $p<\tfrac12$.`], a: r`2.8% in place of 10%. It helps for every $p<\tfrac12$ (against bit flips only).` },
    quiz: [
      { q: r`What is the failure rate of the three-qubit code for $p=0.01$, in units of $10^{-4}$?`, n: 2.98, unit: r`$\times10^{-4}$`, why: r`$3p^2-2p^3$.`, calc: "(3*1e-4-2e-6)*1e4" },
      { q: r`What is the smallest number of qubits that protects one logical qubit from any single error?`, n: 5, tol: 0.001, why: r`$2^{n-1}\ge1+3n$ holds first at $n=5$: $16\ge16$.`, calc: "5" },
      { q: r`A syndrome measurement tells you…`, o: ["the stored state", "which error happened, not what is stored", "the temperature", "nothing"], a: 1, why: r`Learning about the data would destroy it.` },
      { q: r`A distance-7 code corrects how many errors?`, n: 3, tol: 0.001, why: r`$\lfloor(d-1)/2\rfloor$.`, calc: "(7-1)/2" },
    ],
    story: { y: 1995, t: "Impossible, until it wasn't", x: r`Early critics had a strong point: noise grows, quantum states cannot be copied, so large quantum computers can never work. In October 1995 Peter Shor published a nine-qubit code that repairs any single error. Andrew Steane in Oxford found a seven-qubit one independently within months. In 2024 a chip at Google showed for the first time that making the code **larger** made the stored qubit clearly better, not worse.` },
  },
  "fault-tolerant-quantum-computation": {
    needs: ["information/quantum-error-correction"],
    simple: r`Repairs are also done with faulty tools. A nurse with dirty hands can spread the disease. So the whole procedure must be designed such that one mistake never infects many qubits.

If you manage this, something wonderful happens. Below a certain error rate, the **threshold**, you can make the computation as reliable as you want by adding more qubits. Above it, adding more makes things worse.

The most popular design is the **surface code**: a chessboard of qubits in which neighbours check each other over and over. You can inject errors in the lab below and see whether the decoder catches them.`,
    deeper: { t: "Counting overhead", x: r`For the surface code the logical error per round is about $p_L\approx0.1\,(p/p_{\rm th})^{(d+1)/2}$ with $p_{\rm th}\approx1\%$. At $p=10^{-3}$ each step of 2 in distance wins a factor of 10. For $p_L=10^{-12}$ you need $d\approx21$, and one patch takes $2d^2-1\approx900$ physical qubits. The Eastin–Knill theorem adds a price: no code has a universal set of transversal gates. So $T$ gates need distilled magic states, which used to dominate the cost. New codes with better rates (qLDPC) may cut the overhead by about ten, if long-range links can be built.` },
    worked: { q: r`With $p_L = 0.1(p/0.01)^{(d+1)/2}$ and $p=0.002$, what distance gives $p_L<10^{-9}$?`, s: [r`$0.1\times0.2^{(d+1)/2}<10^{-9}$, so $0.2^{(d+1)/2}<10^{-8}$.`, r`$(d+1)/2>8/\log_{10}5 = 11.45$.`, r`$d>21.9$, and $d$ is odd.`], a: r`$d=23$, about 1060 physical qubits per logical one.` },
    quiz: [
      { q: r`How many physical qubits does a distance-23 rotated surface code use ($2d^2-1$)?`, n: 1057, tol: 0.001, why: r`$d^2$ data and $d^2-1$ check qubits.`, calc: "2*23**2-1" },
      { q: r`Below threshold, going from $d$ to $d+2$ makes logical errors…`, o: ["more common", "rarer by a constant factor", "disappear", "independent of d"], a: 1, why: r`The factor is about $p_{\rm th}/p$.` },
      { q: r`"Fault tolerant" means that one faulty part causes…`, o: ["no error at all", "a complete restart", "at most one error in each code block", "a random result"], a: 2, why: r`The code can then repair it.` },
      { q: r`Why do $T$ gates need magic states?`, o: ["They are slow", "They cannot be done transversally in the usual codes", "They are not unitary", "They need cooling"], a: 1, why: r`Eastin and Knill: some gate must always be done in another way.` },
    ],
  },
  "physical-realisations-of-quantum-computers": {
    needs: ["information/qubits-and-gates", "mechanics/time-dependent-perturbation-theory"],
    simple: r`What do you make a qubit from? You need something small that keeps still, that you can push around precisely, and that you can read out. These wishes pull against each other: what is easy to push is also easily disturbed.

Today's main candidates are single atoms floating in vacuum, held by electric fields or by light, and little electrical circuits colder than outer space. Atoms are perfect and patient but slow. Circuits are fast, and every one is slightly different.

Others use light, electron spins in silicon, or flaws in diamond. Nobody yet knows which will win. Perhaps, as with ordinary computers, the answer will change several times.`,
    deeper: { t: "The Mølmer–Sørensen gate", x: r`Ions in a trap share their vibrations. Light tuned close to the sum and difference of the qubit and motional frequencies pushes the ions with a force that depends on their spins along x. The motion runs around a small loop in phase space and comes back. The area of the loop is a phase $\propto(\sigma_x^{(1)}+\sigma_x^{(2)})^2$, which entangles the two ions. At the end the motion is untouched, so the gate works even if the ions are not in the ground state of motion. Fidelities above 99.9% have been reached in this way.` },
    worked: { q: r`A superconducting qubit works at 5 GHz. How cold must it be for less than 0.1% thermal excitation?`, s: [r`$e^{-hf/k_BT}<10^{-3}$ gives $hf/k_BT>6.9$.`, r`$hf/k_B = 0.240$ K for 5 GHz.`, r`$T<0.240/6.9$ K.`], a: r`Below 35 mK, which is why these chips hang at the bottom of a dilution refrigerator at 10 to 20 mK.` },
    quiz: [
      { q: r`What temperature corresponds to $hf$ at 5 GHz, in mK?`, n: 240, tol: 0.01, unit: "mK", why: r`$hf/k_B$.`, calc: "h*5e9/kB*1000" },
      { q: r`A gate takes 20 ns and the coherence time is 100 µs. How many gates fit in, about?`, n: 5000, tol: 0.02, why: r`$10^{-4}/2\times10^{-8}$.`, calc: "1e-4/20e-9" },
      { q: r`Why is a transmon not a perfect two-level system?`, o: ["It is too large", "It has further levels, separated by the anharmonicity", "It has no ground state", "It is classical"], a: 1, why: r`About 200 to 300 MHz of anharmonicity limits how fast a pulse may be.` },
      { q: r`Neutral atoms are made to interact by…`, o: ["pushing them together", "lifting them to huge Rydberg states", "charging them", "heating"], a: 1, why: r`One Rydberg atom blocks its neighbours from being excited within several micrometres.` },
    ],
    story: { y: 1995, t: "Cirac and Zoller's string of ions", x: r`Artur Ekert explained quantum computing at an atomic physics meeting in Boulder in 1994, and asked whether anybody knew how to build a gate. Ignacio Cirac and Peter Zoller went home to Innsbruck and wrote the plan: a row of ions, cooled by lasers, talking through their common motion. Within months David Wineland's group, which had been building better clocks, did the key step with a single beryllium ion.` },
  },
} satisfies Record<string, Learn>;
