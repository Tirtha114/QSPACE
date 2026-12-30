import type { Learn } from "../learn-types";
const r = String.raw;
export default {
  "classical-mechanics-toolkit": {
    needs: ["foundations/maths-refresher"],
    simple: r`Newton told us to add up forces. There is another way that asks a single question: of all the paths a ball could take from here to there, which one does it choose? The answer: the path for which a certain quantity, the **action**, does not change when you nudge the path a little.

This sounds like the ball looks ahead. It does not, but quantum mechanics later explains the trick: a particle tries all paths, and only the special one survives.

The second idea is **energy written with position and momentum**. This way of writing mechanics carries over to quantum physics almost word for word, which is why we start here.`,
    deeper: { t: "Canonical transformations", x: r`Hamilton's equations keep their form under any change $(q,p)\to(Q,P)$ with $\{Q,P\}=1$. Time evolution itself is such a change, and this gives Liouville's theorem: areas in phase space are preserved. The best choice makes $H$ depend on the momenta only. For periodic motion the new momentum is the action $J = \oint p\,dq/2\pi$. It stays constant when the system is changed slowly. Paul Ehrenfest argued that only such **adiabatic invariants** can come in units of $\hbar$: anything else would jump during a slow change.` },
    worked: { q: r`Find the equation of motion for the Lagrangian $L = \tfrac12m\dot x^2-\tfrac12kx^2$, then its Hamiltonian.`, s: [r`$\partial L/\partial\dot x = m\dot x$ and $\partial L/\partial x = -kx$.`, r`Euler–Lagrange: $\frac{d}{dt}(m\dot x) = -kx$.`, r`$p = m\dot x$ and $H = p\dot x-L = \tfrac{p^2}{2m}+\tfrac12kx^2$.`], a: r`$m\ddot x = -kx$, an oscillation with $\omega = \sqrt{k/m}$, and $H$ is the total energy.` },
    quiz: [
      { q: r`The Lagrangian of a simple system is…`, o: ["kinetic plus potential energy", "kinetic minus potential energy", "force times distance", "momentum times time"], a: 1, why: r`$L = T-V$. The sum $T+V$ is the Hamiltonian.` },
      { q: r`What is the Poisson bracket $\{x,p\}$?`, n: 1, tol: 0.001, why: r`It turns into $[x,p]=i\hbar$ in quantum mechanics.`, calc: "1" },
      { q: r`If $L$ does not depend on time, what is conserved?`, o: ["Momentum", "Angular momentum", "Charge", "Energy"], a: 3, why: r`Noether: each continuous symmetry gives a conserved quantity.` },
      { q: r`A mass of 0.5 kg hangs on a spring with $k=200$ N/m. What is $\omega$ in rad/s?`, n: 20, tol: 0.01, unit: "rad/s", why: r`$\sqrt{200/0.5} = 20$.`, calc: "sqrt(200/0.5)" },
      { q: r`What is $\{L_x,L_y\}$ for angular momentum?`, o: [r`$L_z$`, "0", r`$-L_x$`, r`$L^2$`], a: 0, why: r`Exactly the structure of $[L_x,L_y]=i\hbar L_z$.` },
    ],
    story: { y: 1925, t: "Dirac's Sunday walk", x: r`Paul Dirac was puzzled by the strange products in Heisenberg's paper. On a Sunday walk he remembered that something in advanced mechanics, called Poisson brackets, looked similar, but he could not recall the details and the library was shut. He spent an impatient night and was there when it opened on Monday. The link between brackets and commutators was right.` },
  },
  "quantum-states-and-schrodinger-equation": {
    needs: ["mechanics/classical-mechanics-toolkit", "foundations/formalism"],
    simple: r`A quantum particle is described by a wave. Where the wave is strong, you are likely to find the particle. Where it is weak, you rarely will. The total chance of finding it somewhere is always 100%.

The Schrödinger equation tells you how the wave moves. Fast wiggles in space mean high momentum. Fast wiggles in time mean high energy.

Some waves keep their shape for ever: these are the states with definite energy. Mix two of them, and the pattern begins to slosh to and fro. That sloshing is how an atom gives off light.`,
    deeper: { t: "What the phase does", x: r`Write $\psi = \sqrt\rho\,e^{iS/\hbar}$. The current becomes $j = \rho\,\nabla S/m$, so the gradient of the phase is the velocity of the flow. A real wavefunction carries no current at all. Put this form into the Schrödinger equation and it splits into two: the continuity equation for ρ, and a Hamilton–Jacobi equation for $S$ with one extra term, $Q = -\tfrac{\hbar^2}{2m}\tfrac{\nabla^2\sqrt\rho}{\sqrt\rho}$. If $Q$ is negligible, classical mechanics comes out. Bohm took $Q$ seriously and called it the quantum potential.` },
    worked: { q: r`Normalise $\psi(x) = Ae^{-|x|/a}$ and find the probability of $|x|<a$.`, s: [r`$\int|\psi|^2dx = 2A^2\int_0^\infty e^{-2x/a}dx = A^2a = 1$.`, r`So $A = 1/\sqrt a$.`, r`$P = \tfrac2a\int_0^ae^{-2x/a}dx = 1-e^{-2}$.`], a: r`$A = a^{-1/2}$ and $P\approx0.865$.` },
    quiz: [
      { q: r`What does $|\psi(x)|^2$ tell you?`, o: ["The energy at x", "The probability density at x", "The momentum at x", "The charge"], a: 1, why: r`Multiply by $dx$ to get a probability.` },
      { q: r`A state $\psi = \tfrac{1}{\sqrt2}(\psi_1+\psi_2)$ in a box sloshes with angular frequency…`, o: [r`$E_1/\hbar$`, r`$(E_1+E_2)/\hbar$`, r`$(E_2-E_1)/\hbar$`, r`$E_2/\hbar$`], a: 2, why: r`Only the relative phase $e^{-i(E_2-E_1)t/\hbar}$ can be seen.` },
      { q: r`An energy difference of 1 eV sloshes with what period, in femtoseconds?`, n: 4.136, tol: 0.02, unit: "fs", why: r`$T = h/\Delta E$.`, calc: "h/e*1e15" },
      { q: r`What is the momentum operator?`, o: [r`$m\,d/dt$`, r`$i\hbar\,d/dt$`, r`$\hbar^2\,d^2/dx^2$`, r`$-i\hbar\,d/dx$`], a: 3, why: r`Acting on $e^{ikx}$ it gives $\hbar k$, de Broglie's relation.` },
      { q: r`For $\psi\propto e^{-|x|/a}$, what is the probability of finding the particle within $|x|<a$?`, n: 0.8647, tol: 0.01, why: r`$1-e^{-2}$.`, calc: "1-exp(-2)" },
    ],
    story: { y: 1926, t: "Christmas in Arosa", x: r`Erwin Schrödinger was asked to give a talk on de Broglie's matter waves in Zürich. Peter Debye remarked that to deal properly with waves one ought to have a wave equation. Over the Christmas holidays, in the Swiss mountains, Schrödinger found one. In the first half of 1926 he published four papers that solved hydrogen, the oscillator and much else.` },
  },
  "one-dimensional-problems": {
    needs: ["mechanics/quantum-states-and-schrodinger-equation"],
    simple: r`Lock a particle in a box and only certain waves fit, just as a guitar string only plays certain notes. So only certain energies are allowed. The smaller the box, the higher the notes.

The lowest note is not silence. Even at its calmest, a locked-in particle has some energy left and can never lie still.

If the wall is thin rather than infinitely strong, the wave leaks into it and a little comes out on the other side. So there is a small chance of finding the particle beyond a wall it could never climb. This **tunnelling** makes the Sun shine and lets a microscope feel single atoms.`,
    deeper: { t: "A bound state for every dip", x: r`In one dimension every potential that dips below zero on balance ($\int V\,dx<0$, falling off fast enough) holds at least one bound state, however shallow it is. For a weak dip of strength $\lambda$ the energy is $E\approx-\tfrac{m}{2\hbar^2}\big(\int\lambda V\,dx\big)^2$, the result for a delta function. In two dimensions a bound state also always exists, but its energy is exponentially small, $\sim e^{-1/|\lambda|}$. In three dimensions a shallow well may hold nothing. The two-dimensional case is why the Cooper problem has a solution for any attraction, however weak.` },
    worked: { q: r`An electron sits in a box 1 nm wide. Find the ground-state energy and the wavelength of the photon for $1\to2$.`, s: [r`$E_1 = \dfrac{h^2}{8mL^2} = \dfrac{(6.63\times10^{-34})^2}{8\times9.11\times10^{-31}\times10^{-18}} = 6.0\times10^{-20}$ J.`, r`That is 0.376 eV, and $E_n = n^2E_1$.`, r`$\Delta E = 3E_1 = 1.13$ eV, and $\lambda = 1240\ \text{eV nm}/1.13$ eV.`], a: r`$E_1 = 0.376$ eV and $\lambda\approx1100$ nm, in the infrared. Long dye molecules work much like this.` },
    quiz: [
      { q: r`The box is made twice as wide. By what factor does each energy change?`, n: 0.25, tol: 0.005, why: r`$E\propto1/L^2$.`, calc: "0.25" },
      { q: r`What is the ground-state energy of an electron in a 1 nm box, in eV?`, n: 0.376, unit: "eV", why: r`$h^2/8mL^2$.`, calc: "h**2/(8*me*1e-18)/e" },
      { q: r`How many nodes does the state $n=4$ have inside the box?`, n: 3, tol: 0.001, why: r`State $n$ has $n-1$ nodes.`, calc: "4-1" },
      { q: r`A tunnel barrier is made twice as thick. The transmission $T\approx e^{-2\kappa a}$…`, o: ["halves", "falls to a quarter", "is squared", "stays the same"], a: 2, why: r`$e^{-4\kappa a} = (e^{-2\kappa a})^2$. If it was 0.01 it becomes 0.0001.` },
      { q: r`An attractive delta well has…`, o: ["exactly one bound state", "no bound state", "infinitely many bound states", "two bound states"], a: 0, why: r`$E = -m\alpha^2/2\hbar^2$, whatever its strength.` },
    ],
    story: { y: 1981, t: "Feeling atoms with a needle", x: r`Gerd Binnig and Heinrich Rohrer at IBM in Zürich brought a sharp needle within a nanometre of a surface and measured the tunnelling current. Because it falls tenfold for each extra tenth of a nanometre, the needle could feel single atoms. When Binnig first saw the atoms of a silicon surface he could not stop looking at the pictures. The Nobel Prize came just five years later.` },
  },
  "the-harmonic-oscillator": {
    needs: ["mechanics/one-dimensional-problems", "foundations/eigenvalues-and-special-operators"],
    simple: r`A swing, a guitar string, two atoms joined by a bond, even light in a box: near rest they all behave like a weight on a spring.

In quantum physics the energies of such a spring are evenly spaced, like the rungs of a ladder. You can climb one rung at a time, and each step costs the same amount.

The lowest rung is not zero. The spring always trembles a little, even at the coldest temperature. In light, each step up the ladder is one more **photon**.`,
    deeper: { t: "Squeezing", x: r`A coherent state has $\Delta x\,\Delta p=\hbar/2$ with the uncertainty shared equally. You may squeeze it: $|\zeta\rangle = e^{\frac12(\zeta^*a^2-\zeta a^{\dagger2})}|0\rangle$ makes $\Delta x$ smaller by $e^{-r}$ and $\Delta p$ larger by $e^{r}$. A squeezed vacuum contains only even numbers of quanta, because $a^{\dagger2}$ adds them in pairs. Gravitational-wave detectors send squeezed vacuum into their unused port, and so measure lengths better than the shot noise of ordinary laser light would allow.` },
    worked: { q: r`Compute $\langle x^2\rangle$ in the state $|n\rangle$ using ladder operators.`, s: [r`$x = \sqrt{\tfrac{\hbar}{2m\omega}}\,(a+a^\dagger)$, so $x^2 = \tfrac{\hbar}{2m\omega}(a^2+a^{\dagger2}+aa^\dagger+a^\dagger a)$.`, r`$a^2$ and $a^{\dagger2}$ change $n$, so they do not contribute.`, r`$\langle aa^\dagger+a^\dagger a\rangle = (n+1)+n$.`], a: r`$\langle x^2\rangle = \tfrac{\hbar}{2m\omega}(2n+1)$, so the average potential energy is exactly half of $E_n$.` },
    quiz: [
      { q: r`What is $a|3\rangle$?`, o: [r`$|2\rangle$`, r`$\sqrt3\,|2\rangle$`, r`$2|4\rangle$`, r`$3|3\rangle$`], a: 1, why: r`$a|n\rangle = \sqrt n\,|n-1\rangle$.` },
      { q: r`What is the energy of the state $n=2$, in units of $\hbar\omega$?`, n: 2.5, tol: 0.002, why: r`$n+\tfrac12$.`, calc: "2+0.5" },
      { q: r`The H₂ molecule vibrates at $1.32\times10^{14}$ Hz. What is its zero-point energy in eV?`, n: 0.273, unit: "eV", why: r`$\tfrac12hf$.`, calc: "0.5*h*1.32e14/e" },
      { q: r`What is $[a,a^\dagger]$?`, n: 1, tol: 0.001, why: r`This one line contains the whole ladder.`, calc: "1" },
      { q: r`The photon numbers in a coherent state follow…`, o: ["a fixed number", "a flat distribution", "a Bose–Einstein distribution", "a Poisson distribution"], a: 3, why: r`With mean $|\alpha|^2$ and spread $|\alpha|$: the shot noise of a laser.` },
    ],
    story: { y: 1900, t: "An act of desperation", x: r`To explain the colour of glowing bodies, Max Planck had to assume that tiny oscillators take and give energy only in portions of $h\nu$. He later called it "an act of desperation", and for years he tried to get rid of the idea. Nobody could. The oscillator with its evenly spaced levels was the first quantum system in history.` },
  },
  "uncertainty-and-the-classical-limit": {
    needs: ["mechanics/the-harmonic-oscillator", "foundations/measurement-incompatibility"],
    simple: r`To make a wave with a definite place, you must pile up many wavelengths. To have one definite wavelength, the wave must stretch out. So a particle cannot have a sharp place and a sharp speed at once. This is true of sound too: a very short click has no pitch.

For a football the blur is so tiny that nobody could ever notice it. For an electron it is everything: it keeps atoms from collapsing.

On average, quantum particles follow Newton's law. The world of large things is what you see when the blur is much smaller than anything you care about.`,
    deeper: { t: "What ΔE Δt really means", x: r`Time is not an operator, so $\Delta E\,\Delta t\ge\hbar/2$ does not follow from a commutator. The exact statement (Mandelstam and Tamm, 1945) defines $\Delta t = \Delta A/|d\langle A\rangle/dt|$, the time in which some average moves by its own spread. It limits how fast anything can change: a state needs at least $t = \pi\hbar/2\Delta E$ to become orthogonal to itself. It does **not** say that energy can be "borrowed" for a short time. Energy is conserved exactly at every vertex of a real process.` },
    worked: { q: r`Estimate the size and energy of the hydrogen atom from uncertainty alone.`, s: [r`Confine the electron to $r$: then $p\sim\hbar/r$ and $E(r) = \dfrac{\hbar^2}{2mr^2}-\dfrac{e^2}{4\pi\epsilon_0r}$.`, r`Set $dE/dr=0$: $r = \dfrac{4\pi\epsilon_0\hbar^2}{me^2}$.`, r`Put it back into $E(r)$.`], a: r`$r = a_0 = 0.053$ nm and $E=-13.6$ eV. The exact match is luck, but the size of the answer is not.` },
    quiz: [
      { q: r`An electron is confined to $\Delta x=0.1$ nm. What is the smallest $\Delta v$, in km/s?`, n: 579, tol: 0.02, unit: "km/s", why: r`$\hbar/(2m\Delta x)$.`, calc: "hbar/(2*me*1e-10)/1000" },
      { q: r`Which wavefunction reaches $\Delta x\Delta p=\hbar/2$?`, o: ["A plane wave", "A box state", "A Gaussian", "A delta function"], a: 2, why: r`Only Gaussians reach equality.` },
      { q: r`An excited state lives for 10 ns. What is its natural linewidth $\Delta f = 1/(2\pi\tau)$, in MHz?`, n: 15.9, unit: "MHz", why: r`$1/(2\pi\times10^{-8}\ \text{s})$.`, calc: "1/(2*pi*1e-8)/1e6" },
      { q: r`Ehrenfest: $\langle x\rangle$ follows Newton's law exactly when the force is…`, o: ["zero or at most linear in x", "very strong", "periodic", "attractive"], a: 0, why: r`Only then is $\langle F(x)\rangle = F(\langle x\rangle)$.` },
    ],
  },
  "path-integrals": {
    needs: ["mechanics/uncertainty-and-the-classical-limit", "mechanics/classical-mechanics-toolkit"],
    simple: r`How does a particle get from A to B? Feynman's answer: it takes every path at once, even the silly ones that loop around the Moon.

Each path carries a little clock hand that turns as it goes. At the end you add up all the hands. For wild paths the hands of neighbours point every which way and cancel. Near one special path they all point the same way and add up. That is the path you see in daily life.

So ordinary motion is what is left when all the other possibilities have cancelled out.`,
    deeper: { t: "Tunnelling as motion in imaginary time", x: r`Set $t=-i\tau$ and the weight $e^{iS/\hbar}$ becomes $e^{-S_E/\hbar}$ with $S_E = \int(\tfrac12m\dot x^2+V)\,d\tau$. The Euclidean particle moves in the upside-down potential $-V$, so it can roll from one well to the other: this path is an **instanton**. For the double well its action $S_0 = \int\sqrt{2mV}\,dx$ gives the splitting $\Delta E\propto e^{-S_0/\hbar}$, the WKB exponent. In imaginary time $\beta\hbar$ the same integral gives the partition function, so quantum mechanics in $d$ dimensions looks like statistical mechanics in $d+1$.` },
    worked: { q: r`Compare the phases $S/\hbar$ for a 1 g marble and an electron that cover 1 cm in 1 s.`, s: [r`For free motion $S = \tfrac12mv^2t = \tfrac{mx^2}{2t}$.`, r`Marble: $\tfrac12\times10^{-3}\times10^{-4} = 5\times10^{-8}$ J s, so $S/\hbar\approx5\times10^{26}$.`, r`Electron: $\tfrac12\times9.1\times10^{-31}\times10^{-4} = 4.6\times10^{-35}$ J s, so $S/\hbar\approx0.43$.`], a: r`The marble's clock hand turns $10^{26}$ times, so tiny detours cancel at once. The electron's hardly moves, so many paths count.` },
    quiz: [
      { q: r`Each path contributes with the weight…`, o: [r`$e^{-S/\hbar}$`, r`$e^{iS/\hbar}$`, r`$S/\hbar$`, r`$1/S$`], a: 1, why: r`All paths have the same size. Only the phase differs.` },
      { q: r`Why does the classical path win for large objects?`, o: ["It is the shortest", "It has the largest amplitude", "Near it the action hardly changes, so phases add", "Other paths are forbidden"], a: 2, why: r`This is the stationary-phase argument.` },
      { q: r`What is $S/\hbar$ for an electron that covers 1 cm in 1 s?`, n: 0.432, why: r`$mx^2/(2t\hbar)$.`, calc: "me*1e-4/2/hbar" },
      { q: r`Replacing time by imaginary time $\hbar\beta$ turns the path integral into…`, o: ["the scattering matrix", "a classical trajectory", "a wave equation", "the partition function of statistical mechanics"], a: 3, why: r`$Z = \mathrm{tr}\,e^{-\beta H}$ is a sum over closed paths.` },
    ],
    story: { y: 1941, t: "A remark at a beer party", x: r`At a party in Princeton, Richard Feynman asked Herbert Jehle whether anyone had put the action into quantum mechanics. Jehle showed him a paper by Dirac, which said that $e^{iS/\hbar}$ is "analogous" to the step in time. Feynman wondered what "analogous" meant, tried setting them equal up to a constant, and derived the Schrödinger equation on a blackboard while Jehle took notes. Years later he asked Dirac whether he had known they were proportional. "Are they?" said Dirac. "That's interesting."` },
  },
  "symmetries-and-conservation-laws": {
    needs: ["mechanics/quantum-states-and-schrodinger-equation", "foundations/eigenvalues-and-special-operators"],
    simple: r`If an experiment works the same here as over there, momentum is conserved. If it works the same today as tomorrow, energy is conserved. If it works the same after you turn it, angular momentum is conserved. Every symmetry comes with something that never changes.

In quantum physics symmetry does more: it forces different states to have exactly the same energy, and it forbids certain jumps altogether.

A chemist can often say which colours a molecule may absorb without solving any equation, just from its shape.`,
    deeper: { t: "Kramers' theorem", x: r`Time reversal is antiunitary, $T = UK$ with complex conjugation $K$. For a system with half-integer spin, $T^2=-1$. If $H$ commutes with $T$, then $|\psi\rangle$ and $T|\psi\rangle$ have the same energy, and they cannot be the same state: $T|\psi\rangle = c|\psi\rangle$ would give $T^2|\psi\rangle = |c|^2|\psi\rangle$, which contradicts $-1$. So every level of a system with an odd number of electrons is at least doubly degenerate in **any** electric field. Only a magnetic field lifts it. The same pair protects the edge states of topological insulators.` },
    worked: { q: r`Which transitions $n\to n'$ of the harmonic oscillator can light drive through $x$?`, s: [r`$x$ is odd under parity, so $\langle n'|x|n\rangle\neq0$ only if $n$ and $n'$ have opposite parity.`, r`More precisely, $x\propto a+a^\dagger$ changes $n$ by exactly one.`], a: r`$\Delta n=\pm1$ only. Parity alone would also allow $\pm3$, but the ladder operators forbid it.` },
    quiz: [
      { q: r`Which operator generates translations in space?`, o: ["Energy", "Momentum", "Angular momentum", "Parity"], a: 1, why: r`$T(a) = e^{-ipa/\hbar}$.` },
      { q: r`An operator $Q$ is conserved when…`, o: [r`$[Q,H]=0$`, r`$Q^2=1$`, r`$Q$ is unitary`, r`$\langle Q\rangle=0$`], a: 0, why: r`Then $d\langle Q\rangle/dt=0$ in every state.` },
      { q: r`What is the parity of an orbital with angular momentum $l=3$?`, n: -1, tol: 0.001, why: r`Parity is $(-1)^l$.`, calc: "(-1)**3" },
      { q: r`How many states share one energy because of rotation symmetry when $l=2$?`, n: 5, tol: 0.001, why: r`$2l+1$.`, calc: "2*2+1" },
      { q: r`Kramers' theorem guarantees double degeneracy for…`, o: ["any atom", "integer spin", "odd numbers of electrons without a magnetic field", "even numbers of electrons"], a: 2, why: r`Half-integer spin means $T^2=-1$.` },
    ],
    story: { y: 1918, t: "Emmy Noether", x: r`Göttingen's mathematicians asked Emmy Noether for help with energy conservation in Einstein's new theory of gravity. Her answer was one of the deepest theorems in physics: every continuous symmetry gives a conserved quantity. At the time the university would not let a woman lecture under her own name, so her courses were announced as Hilbert's. "This is a university, not a bathhouse," he told the faculty.` },
  },
  "three-dimensional-problems-and-angular-momentum": {
    needs: ["mechanics/symmetries-and-conservation-laws", "mechanics/one-dimensional-problems"],
    simple: r`In three dimensions, waves around a nucleus form beautiful shapes: spheres, dumb-bells, four-leaf clovers. These are the **orbitals** you see in chemistry books.

Three whole numbers label each one: how big it is, what shape it has, and how it is turned. They come out by themselves, because the wave must fit neatly around the nucleus and close on itself.

Electrons also have a built-in twist called **spin**, which comes in just two kinds. Put two electrons of opposite spin into each orbital, and the whole periodic table begins to appear.`,
    deeper: { t: "Hydrogen's hidden symmetry", x: r`Rotation symmetry explains why states with different $m$ share an energy, but not why 2s and 2p do. In a $1/r$ potential there is a second conserved vector, $\vec A = \tfrac1{2m}(\vec p\times\vec L-\vec L\times\vec p)-k\,\hat r$. Classically it points to the closest point of the orbit and keeps the ellipse from turning. Together $\vec L$ and $\vec A$ form the algebra of rotations in **four** dimensions, SO(4). Pauli used this to find the hydrogen spectrum in 1926, before the Schrödinger equation existed. The degeneracy is $\sum_l(2l+1) = n^2$.` },
    worked: { q: r`Find the most likely distance of the electron from the nucleus in the 1s state, and compare it with the average distance.`, s: [r`$P(r) = r^2|R_{10}|^2\propto r^2e^{-2r/a_0}$.`, r`$dP/dr=0$: $2r-2r^2/a_0=0$, so $r=a_0$.`, r`$\langle r\rangle = \int rP\,dr\Big/\int P\,dr = \dfrac{3!\,(a_0/2)^4}{2!\,(a_0/2)^3}$.`], a: r`Most likely $a_0$, on average $\tfrac32a_0$, because of the long tail.` },
    quiz: [
      { q: r`How many orbitals have $n=3$?`, n: 9, tol: 0.001, why: r`$n^2 = 9$: one s, three p, five d.`, calc: "3**2" },
      { q: r`What is the length of $\vec L$ for $l=1$, in units of $\hbar$?`, n: 1.4142, why: r`$\sqrt{l(l+1)}=\sqrt2$, longer than the largest $L_z=1$.`, calc: "sqrt(2)" },
      { q: r`What is the energy of the $n=2$ level of hydrogen, in eV?`, n: -3.4, unit: "eV", why: r`$-13.6/n^2$.`, calc: "-Ry/4" },
      { q: r`What wavelength does the jump $3\to2$ give, in nm?`, n: 656, tol: 0.01, unit: "nm", why: r`$\Delta E = 13.6(\tfrac14-\tfrac19) = 1.89$ eV: the red Hα line.`, calc: "h*c/(Ry*e*(1/4-1/9))*1e9" },
      { q: r`Adding two spins ½ gives total spin…`, o: ["only 1", "0 or 1", "½ or 1", "only 0"], a: 1, why: r`One singlet and three triplet states: $2\times2=1+3$.` },
    ],
    story: { y: 1885, t: "A schoolteacher finds a pattern", x: r`Johann Balmer taught at a girls' school in Basel and loved numbers. Given the wavelengths of four lines of hydrogen, he found that they all fit $\lambda = 364.5\,\tfrac{n^2}{n^2-4}$ nm. He had no idea why. Twenty-eight years later Niels Bohr saw the formula and, as he said, "the whole thing was immediately clear".` },
  },
  "charged-particles-and-spin-in-fields": {
    needs: ["mechanics/three-dimensional-problems-and-angular-momentum"],
    simple: r`Put an electron in a magnet and it runs in circles. In quantum physics only certain circles are allowed, so the energies become a ladder again.

An electron is also a tiny magnet. In a field it does not simply line up. It **wobbles**, like a spinning top. Hospitals use the wobble of hydrogen nuclei to take pictures of the inside of your body.

Strangest of all: an electron can feel a magnetic field it never enters. Send it around both sides of a hidden magnet, and the pattern on the screen shifts, although the field was zero everywhere the electron went.`,
    deeper: { t: "Counting states in a Landau level", x: r`In the Landau gauge $\vec A=(0,Bx,0)$ the states are plane waves in $y$ with centres $x_0 = -\hbar k_y/eB$. In a sample $L_x\times L_y$ the values $k_y=2\pi j/L_y$ give $N = \tfrac{eB}{h}L_xL_y$ states: one for every flux quantum $h/e$ through the sample. At 10 T that is $2.4\times10^{11}$ per cm². The filling factor $\nu = nh/eB$ is the number of filled levels, and an integer number of filled levels gives a Hall conductance of $\nu e^2/h$.` },
    worked: { q: r`Find the cyclotron splitting and the spin splitting for a free electron at 1 T, in meV.`, s: [r`$\hbar\omega_c = \hbar eB/m = 1.055\times10^{-34}\times1.76\times10^{11}$ J.`, r`That is $1.85\times10^{-23}$ J, or 0.116 meV.`, r`$g\mu_BB$ with $g\approx2$: $2\times0.0579$ meV.`], a: r`Both are 0.116 meV: with $g=2$ they are equal, so Landau levels of opposite spin coincide.` },
    quiz: [
      { q: r`At what frequency do protons wobble at 1.5 T, in MHz (42.58 MHz per tesla)?`, n: 63.87, tol: 0.01, unit: "MHz", why: r`This is the working frequency of many hospital scanners.`, calc: "42.58*1.5" },
      { q: r`The Aharonov–Bohm phase depends on…`, o: ["the field at the electron", "the electron's speed", "the enclosed magnetic flux", "the electron's spin"], a: 2, why: r`$\phi = e\Phi/\hbar$.` },
      { q: r`How many lines does an atomic beam with total $J=\tfrac12$ form in a Stern–Gerlach magnet?`, n: 2, tol: 0.001, why: r`$2J+1$.`, calc: "2" },
      { q: r`What flux gives one full Aharonov–Bohm period, in $10^{-15}$ Wb?`, n: 4.136, tol: 0.01, unit: r`$\times10^{-15}$ Wb`, why: r`$h/e$, twice the superconducting flux quantum.`, calc: "h/e*1e15" },
      { q: r`What replaces $\vec p$ when a charge $q$ sits in a vector potential?`, o: [r`$q\vec A$`, r`$\vec p-q\vec A$`, r`$\vec p\cdot\vec A$`, r`$\vec p\times\vec A$`], a: 1, why: r`This is minimal coupling.` },
    ],
    story: { y: 1959, t: "The field that was not there", x: r`Yakir Aharonov and David Bohm predicted that electrons would respond to a magnetic field they never touch. Many physicists did not believe it, and some said the first experiments suffered from stray fields. In 1986 Akira Tonomura's group in Japan wrapped a tiny ring magnet in a superconductor, so that no field could leak at all. The fringes shifted exactly as predicted. Werner Ehrenberg and Raymond Siday had in fact described the effect ten years earlier, and hardly anyone had noticed.` },
  },
  "identical-particles": {
    needs: ["foundations/tensor-products", "mechanics/three-dimensional-problems-and-angular-momentum"],
    simple: r`You can paint two billiard balls in different colours. You cannot paint electrons. Two electrons are not just alike, they are perfectly the same, and no experiment can say which is which.

This has a big consequence. There are two families. **Bosons**, such as photons, like to do the same thing together. **Fermions**, such as electrons, refuse to share a state.

Because electrons refuse to share, atoms have shells, chemistry exists, and you do not fall through the floor. Because photons love to join in, lasers are possible.`,
    deeper: { t: "Only two choices? Not in two dimensions", x: r`Exchanging two particles twice moves one of them all the way around the other. In three dimensions that loop can be shrunk to nothing, so the exchange phase satisfies $e^{2i\theta}=1$: bosons or fermions. In **two** dimensions the loop is caught on the other particle, and any θ is allowed. Such **anyons** appear in the fractional quantum Hall effect. In 2020 a collider for quasiparticles and an interferometer both showed the statistics expected for $\nu=\tfrac13$. If the exchange acts as a matrix, not a phase, the anyons could store protected quantum information.` },
    worked: { q: r`Two identical particles go into two different box states $a,b$. Compare $\langle(x_1-x_2)^2\rangle$ for the symmetric and antisymmetric spatial states.`, s: [r`For distinguishable particles: $\langle x^2\rangle_a+\langle x^2\rangle_b-2\langle x\rangle_a\langle x\rangle_b$.`, r`Symmetrising adds $\mp2|\langle a|x|b\rangle|^2$.`, r`The upper sign is for the symmetric state.`], a: r`Symmetric: closer together. Antisymmetric: further apart. It acts like a force, but no force is there.` },
    quiz: [
      { q: r`Two electrons in a spin singlet have a spatial wavefunction that is…`, o: ["symmetric", "antisymmetric", "zero", "of no definite symmetry"], a: 0, why: r`The spin part is antisymmetric, so the product is antisymmetric in total.` },
      { q: r`Three bosons share two states. How many different states of the whole are there?`, n: 4, tol: 0.001, why: r`(3,0), (2,1), (1,2), (0,3).`, calc: "4" },
      { q: r`And how many for two fermions of the same spin in four states?`, n: 6, tol: 0.001, why: r`$\binom42=6$.`, calc: "6" },
      { q: r`Copper has $8.49\times10^{28}$ free electrons per m³. What is its Fermi energy, in eV?`, n: 7.04, tol: 0.02, unit: "eV", why: r`$\tfrac{\hbar^2}{2m}(3\pi^2n)^{2/3}$.`, calc: "hbar**2/(2*me)*(3*pi**2*8.49e28)**(2/3)/e" },
      { q: r`A ⁴He atom is a boson because…`, o: ["it is electrically neutral", "it is light", "it contains an even number of fermions", "it has no electrons"], a: 2, why: r`2 protons + 2 neutrons + 2 electrons = 6. ³He has 5 and is a fermion.` },
    ],
    story: { y: 1924, t: "A letter from Dhaka", x: r`Satyendra Nath Bose, then a lecturer in Dhaka, sent Einstein a four-page derivation of Planck's law that a British journal had not accepted. "Respected Sir, I have ventured to send you the accompanying article for your perusal and opinion." Einstein saw its importance at once, translated it into German himself and had it published. One of the two great families of particles is now named after Bose.` },
  },
  "atoms-and-solids": {
    needs: ["mechanics/identical-particles"],
    simple: r`Fill the orbitals of an atom with electrons, two at a time, starting from the bottom, and you have built the periodic table. Elements in the same column have the same outermost pattern, and so they behave alike.

Now bring many atoms together to form a solid. Their sharp levels spread out into wide **bands**, with forbidden gaps between them.

If a band is only partly filled, electrons can move and the solid conducts: a metal. If the bands are full and the gap is wide, nothing can move: an insulator. A narrow gap gives a semiconductor, and with it all of electronics.`,
    deeper: { t: "Why helium is hard", x: r`Helium has three bodies, and no exact solution exists. First-order perturbation theory gives the repulsion $\tfrac54Z\,\text{Ry} = 34$ eV, so $E\approx-74.8$ eV against the measured $-79.0$ eV. A variational charge $Z_{\rm eff}=27/16$ gives $-77.5$ eV. Hylleraas had the decisive idea in 1929: let the wavefunction depend on the distance $r_{12}$ between the electrons. With six terms he came within about 0.01 eV. Modern calculations of this type reach more than 40 digits for the idealised problem.` },
    worked: { q: r`Find helium's ground-state energy with the screened charge $Z_{\rm eff} = 2-\tfrac5{16}$.`, s: [r`The variational energy is $E = -2Z_{\rm eff}^2\,\text{Ry}$ at the best value.`, r`$Z_{\rm eff} = 1.6875$, so $Z_{\rm eff}^2 = 2.848$.`, r`$E = -2\times2.848\times13.606$ eV.`], a: r`$-77.5$ eV. The measured value is $-79.0$ eV, so the simple guess is within 2%.` },
    quiz: [
      { q: r`How many electrons fill the shells $n=1$ and $n=2$?`, n: 10, tol: 0.001, why: r`$2+8$: neon.`, calc: "2+8" },
      { q: r`Why does 4s fill before 3d in potassium?`, o: ["4s has a smaller n", "4s has no electrons", "3d is forbidden", "4s reaches closer to the nucleus and is screened less"], a: 3, why: r`Penetration lowers 4s below 3d for K and Ca.` },
      { q: r`A solid with a completely full band and a gap of 5 eV is…`, o: ["a metal", "an insulator", "a semimetal", "a superconductor"], a: 1, why: r`At room temperature $kT=0.025$ eV: nothing gets across.` },
      { q: r`What is the variational energy of helium with $Z_{\rm eff}=27/16$, in eV?`, n: -77.5, tol: 0.01, unit: "eV", why: r`$-2(27/16)^2\times13.606$.`, calc: "-2*(27/16)**2*Ry" },
      { q: r`A crystal of $N$ atoms with one s orbital each has a band with how many states (counting spin), per atom?`, n: 2, tol: 0.001, why: r`$N$ orbital states times two spins.`, calc: "2" },
    ],
    story: { y: 1869, t: "Cards on a table", x: r`Dmitri Mendeleev wrote the elements on cards, with their weights and properties, and played a kind of patience with them. Where the pattern broke, he left gaps and predicted what would be found. Gallium, scandium and germanium turned up within seventeen years, just as described. He knew nothing of electrons: the reason for the pattern came with Pauli's principle, 56 years later.` },
  },
  "time-independent-perturbation-theory": {
    needs: ["mechanics/three-dimensional-problems-and-angular-momentum"],
    simple: r`Few problems in physics can be solved exactly. But often the real problem is close to a solvable one. Then you start from the known answer and add small corrections.

First correction: how much does the small change shift the energy on average? Second correction: the states mix a little, and neighbouring levels push each other apart, like two people who want more room.

If two states have the same energy to begin with, even a tiny nudge decides how they pair up. You must find out what the nudge prefers before you start.`,
    deeper: { t: "Most perturbation series never converge", x: r`Freeman Dyson noticed in 1952 that if a series in the fine-structure constant converged, it would do so for slightly negative α as well. But there like charges would attract and the vacuum would fall apart. So the series must diverge. It is **asymptotic**: the terms shrink at first, then grow like $n!\,\alpha^n$. You get the best answer by stopping near $n\sim1/\alpha$. The quartic oscillator $H = p^2+x^2+gx^4$ shows the same thing in a problem you can check on a computer.` },
    worked: { q: r`A level pair with gap Δ is coupled by $W$. Compare the exact lower energy with second-order theory for $W = 0.1\,\Delta$.`, s: [r`Exact: $E_- = \tfrac\Delta2-\sqrt{\tfrac{\Delta^2}4+W^2}$, measured from the lower level.`, r`$= 0.5\Delta-\sqrt{0.26}\,\Delta = -0.009902\,\Delta$.`, r`Second order: $-W^2/\Delta = -0.01\,\Delta$.`], a: r`They agree to 1%. The small number is $W/\Delta$, not $W$ alone.` },
    quiz: [
      { q: r`The first-order energy shift is…`, o: [r`$\langle n|V|n\rangle$`, r`$|\langle n|V|m\rangle|^2$`, "zero always", r`$\langle V\rangle^2$`], a: 0, why: r`The average of the disturbance in the undisturbed state.` },
      { q: r`At second order the ground-state energy…`, o: ["always rises", "stays the same", "always falls", "may do either"], a: 2, why: r`All other levels lie above and push it down.` },
      { q: r`What is the size of hydrogen's fine-structure splitting $\alpha^2\times13.6$ eV, in meV?`, n: 0.7245, unit: "meV", why: r`About $5\times10^{-5}$ of the binding energy.`, calc: "alpha**2*Ry*1000" },
      { q: r`The 21 cm line of hydrogen has what frequency, in MHz?`, n: 1420, tol: 0.012, unit: "MHz", why: r`$c/0.2111$ m. Radio astronomers map galaxies with it.`, calc: "c/0.21106/1e6" },
      { q: r`For degenerate levels you must first…`, o: ["go to third order", "ignore the perturbation", "raise the temperature", "diagonalise the perturbation inside the degenerate set"], a: 3, why: r`Otherwise the formula divides by zero.` },
    ],
  },
  "the-variational-principle": {
    needs: ["mechanics/atoms-and-solids"],
    simple: r`You want to know the lowest energy of something complicated. Guess a wavefunction, any at all, and work out its energy. The true answer is **never higher** than your guess.

So guessing becomes a game with a clear score: change the guess, and if the energy goes down, you are closer to the truth. A computer can play this game with millions of adjustable knobs.

This simple idea stands behind most of quantum chemistry, and behind one of the main plans for using quantum computers.`,
    deeper: { t: "Good energies from poor wavefunctions", x: r`Write the guess as $|\psi\rangle = |0\rangle+\epsilon|\perp\rangle$. Then $E-E_0 = \epsilon^2(\langle\perp|H|\perp\rangle-E_0)+\dots$: an error of 10% in the wavefunction gives only about 1% in the energy. This is good news for energies and a warning for everything else, since other averages have errors of first order in ε. A low energy does not prove a good wavefunction. The **variance** $\langle H^2\rangle-\langle H\rangle^2$ is the better test: it vanishes only for a true eigenstate.` },
    worked: { q: r`Estimate the energy of hydrogen with a Gaussian guess $\psi\propto e^{-br^2}$. In atomic units $E(b) = \tfrac32b-2\sqrt{\tfrac{2b}{\pi}}$.`, s: [r`$dE/db = \tfrac32-\sqrt{\tfrac{2}{\pi b}} = 0$ gives $b = \tfrac{8}{9\pi}$.`, r`$E = \tfrac{4}{3\pi}-\tfrac{8}{3\pi} = -\tfrac{4}{3\pi}$.`, r`In eV: multiply by 27.21.`], a: r`$-0.424$ hartree $=-11.5$ eV, above the exact $-13.6$ eV, as the theorem demands.` },
    quiz: [
      { q: r`A guess gives $-10.2$ eV. The true ground-state energy is…`, o: ["exactly −10.2 eV", "above −10.2 eV", "at or below −10.2 eV", "unknown in every way"], a: 2, why: r`The variational energy is an upper limit.` },
      { q: r`What is the energy of hydrogen with the best Gaussian, in eV?`, n: -11.55, tol: 0.01, unit: "eV", why: r`$-\tfrac4{3\pi}\times27.21$ eV.`, calc: "-4/(3*pi)*2*Ry" },
      { q: r`How can you use the method for the first excited state?`, o: ["Guess a higher energy", "Use a guess that is orthogonal to the ground state", "Use a complex guess", "It is impossible"], a: 1, why: r`Often symmetry does it for you, for example an odd guess in a symmetric well.` },
      { q: r`Adding more basis functions to a Rayleigh–Ritz calculation makes the lowest energy…`, o: ["fall or stay the same", "rise", "oscillate", "exact at once"], a: 0, why: r`The old guess is still available, so it can only get better.` },
    ],
  },
  "the-wkb-approximation": {
    needs: ["mechanics/one-dimensional-problems"],
    simple: r`If the landscape changes gently, a wave travels through it almost like a ball: short waves where it is fast, long waves where it is slow. This gives good answers with very little work.

It works inside walls too. The wave fades there, and the approximation tells you how much is left on the other side. The answer depends extremely strongly on the height and thickness of the wall.

That is why some radioactive elements live for microseconds and others for billions of years, although their energies differ by only a factor of two.`,
    deeper: { t: "Where the ½ comes from", x: r`Near a turning point $x_0$ the potential is linear, the exact solution is an Airy function, and its two tails must be joined: $\tfrac{1}{\sqrt{\kappa}}e^{-\int_x^{x_0}\kappa}\ \leftrightarrow\ \tfrac{2}{\sqrt k}\cos\!\big(\int_{x_0}^xk\,dx'-\tfrac\pi4\big)$. Each soft turning point costs a phase $\pi/4$, two of them give $\oint p\,dx = (n+\tfrac12)h$. A hard wall costs $\pi/2$ instead, which gives $(n+\tfrac34)h$ for one soft and one hard wall, and $(n+1)h$ for a box. These quarter-units are the **Maslov index**, a count of how often the orbit folds in phase space.` },
    worked: { q: r`Show that Bohr–Sommerfeld gives the exact energies of the oscillator.`, s: [r`The orbit $\tfrac{p^2}{2m}+\tfrac12m\omega^2x^2=E$ is an ellipse with half-axes $\sqrt{2mE}$ and $\sqrt{2E/m\omega^2}$.`, r`Its area is $\oint p\,dx = \pi\sqrt{2mE}\sqrt{2E/m\omega^2} = 2\pi E/\omega$.`, r`Set it equal to $(n+\tfrac12)h$.`], a: r`$E = (n+\tfrac12)\hbar\omega$, exactly right, half-quantum included.` },
    quiz: [
      { q: r`WKB is good when…`, o: ["the energy equals the barrier height", "the potential changes little over one wavelength", "the particle is at rest", "the potential has sharp steps"], a: 1, why: r`It fails near turning points, where the wavelength becomes infinite.` },
      { q: r`An electron meets a barrier 1 eV above its energy and 0.5 nm thick. What is $e^{-2\kappa a}$?`, n: 0.0059, tol: 0.06, why: r`$\kappa=\sqrt{2m\cdot1\,\text{eV}}/\hbar = 5.12\ \text{nm}^{-1}$.`, calc: "exp(-2*sqrt(2*me*e)/hbar*0.5e-9)" },
      { q: r`Gamow's theory explains why alpha-decay lifetimes…`, o: ["are all equal", "depend on temperature", "vary by 24 powers of ten for small changes in energy", "depend on chemistry"], a: 2, why: r`The energy sits in the exponent.` },
      { q: r`Bohr–Sommerfeld for a hard-walled box uses $\oint p\,dx=$ …`, o: [r`$nh$`, r`$(n+\tfrac12)h$`, r`$(n+\tfrac14)h$`, r`$2nh$`], a: 0, why: r`With $n=1,2,\dots$, which gives the exact $n^2h^2/8mL^2$.` },
    ],
    story: { y: 1928, t: "Gamow reads a paper", x: r`George Gamow, 24 years old and on a summer visit to Göttingen, went to the library on his first day and read Rutherford's puzzle: alpha particles come out of uranium with less energy than they would need to climb over the barrier. He saw at once that they do not climb. By the time he put the journal down, the theory was clear in his mind. Ronald Gurney and Edward Condon found it independently in the same weeks. It was the first use of quantum mechanics inside the nucleus.` },
  },
  "time-dependent-perturbation-theory": {
    needs: ["mechanics/time-independent-perturbation-theory"],
    simple: r`Shine light on an atom. If the colour is right, the electron jumps up. If you keep the light on, it comes down again, then up, like a child on a swing that is pushed in time. These are **Rabi oscillations**, and quantum computers are run with them.

With many final states to choose from, the swinging washes out and becomes a steady rate: so many jumps per second.

Light can also push an electron **down**, and then a second, identical photon joins the first. Do this with many atoms and you have a laser.`,
    deeper: { t: "Why the golden rule is a rate", x: r`First-order theory gives $P_{i\to f}(t) = \tfrac{|V_{fi}|^2}{\hbar^2}\,\tfrac{\sin^2(\omega t/2)}{(\omega/2)^2}$ with $\hbar\omega = E_f-E_i$. For a single state this oscillates. Its peak grows as $t^2$ and its width shrinks as $1/t$, so the area grows as $t$. When you sum over a dense set of final states you collect the area, hence a constant rate $\Gamma = \tfrac{2\pi}\hbar|V|^2\rho(E)$. It holds between two limits: long enough that the peak is narrower than the features of ρ, short enough that the starting state is not used up.` },
    worked: { q: r`Drive a qubit on resonance with Rabi frequency $\Omega/2\pi = 10$ MHz. How long is a π pulse? What is the largest excitation if you miss resonance by 10 MHz?`, s: [r`On resonance $P = \sin^2(\Omega t/2)$, so a full flip needs $\Omega t=\pi$.`, r`$t = \pi/(2\pi\times10^7) = 50$ ns.`, r`Off resonance $P_{\max} = \dfrac{\Omega^2}{\Omega^2+\delta^2}$.`], a: r`50 ns, and at most 50% excitation when $\delta=\Omega$.` },
    quiz: [
      { q: r`How long is a π pulse for $\Omega/2\pi=5$ MHz, in ns?`, n: 100, tol: 0.01, unit: "ns", why: r`$t = 1/(2\times5\ \text{MHz})$.`, calc: "1/(2*5e6)*1e9" },
      { q: r`Fermi's golden rule says the rate is proportional to…`, o: ["the coupling V", "the square of V times the density of final states", "the lifetime", "the temperature"], a: 1, why: r`$\Gamma = \tfrac{2\pi}\hbar|V|^2\rho$.` },
      { q: r`Which transition is forbidden for electric-dipole light?`, o: ["2p → 1s", "3d → 2p", "3p → 1s", "2s → 1s"], a: 3, why: r`$\Delta l$ must be $\pm1$. The 2s state lives for 0.12 s and decays by two photons.` },
      { q: r`Detuning equals $2\Omega$. What is the largest excitation probability?`, n: 0.2, tol: 0.01, why: r`$\Omega^2/(\Omega^2+4\Omega^2)$.`, calc: "1/5" },
      { q: r`Spontaneous emission grows with frequency as…`, o: [r`$\omega$`, r`$\omega^2$`, r`$\omega^3$`, "it does not depend on it"], a: 2, why: r`That is why X-ray lasers are so much harder than radio masers.` },
    ],
    story: { y: 1917, t: "Einstein's third process", x: r`Thinking about atoms in balance with heat radiation, Albert Einstein found that absorption and spontaneous emission alone cannot give Planck's law. A third process was needed: light must also be able to **stimulate** the emission of more light. He got the laser's working principle from pure thermodynamics, before quantum mechanics existed. The first laser flashed 43 years later.` },
  },
  "adiabatic-theorem-and-berry-phase": {
    needs: ["mechanics/time-dependent-perturbation-theory", "mechanics/charged-particles-and-spin-in-fields"],
    simple: r`Carry a full glass of water. If you walk slowly, nothing spills. If you jerk, it does. Quantum systems are the same: change things slowly and they stay in their level.

Now walk slowly around a loop and come back to where you began. Everything looks the same, but the state has picked up a small twist, called the **Berry phase**. It depends only on the shape of the loop, not on how long you took.

You can feel this with your arm: raise it in front, swing it to the side, let it down. Your hand has turned, although you never twisted your wrist.`,
    deeper: { t: "Curvature, monopoles and Chern numbers", x: r`The Berry connection $\vec{\mathcal A} = i\langle n|\nabla_Rn\rangle$ behaves like a vector potential in parameter space, and $\vec\Omega = \nabla\times\vec{\mathcal A}$ like a magnetic field. For a spin ½ in a field $\vec B$ it is a monopole of strength $\mp\tfrac12$ sitting at $\vec B=0$, where the two levels meet. So degeneracies are the sources of curvature. The total flux through any closed surface is $2\pi$ times an integer, the **Chern number**. Replace $\vec B$ by crystal momentum and the integer becomes the Hall conductance in units of $e^2/h$.` },
    worked: { q: r`A spin ½ follows a field that is slowly led round a cone with half-angle $\theta=60^\circ$. Find the Berry phase.`, s: [r`$\gamma = -\tfrac12\times$ (solid angle) for the aligned state.`, r`Solid angle of the cone: $2\pi(1-\cos\theta) = 2\pi\times\tfrac12 = \pi$.`, r`$\gamma = -\pi/2$.`], a: r`$-90^\circ$. For $\theta=90^\circ$ (field in the plane) it is $-\pi$: the state changes sign.` },
    quiz: [
      { q: r`The Berry phase depends on…`, o: ["the time taken", "the energy", "the path in parameter space", "Planck's constant"], a: 2, why: r`It is geometric. The dynamic phase $-Et/\hbar$ is the one that depends on time.` },
      { q: r`What solid angle (in sr) does a cone with half-angle $60^\circ$ enclose?`, n: 3.1416, tol: 0.01, unit: "sr", why: r`$2\pi(1-\cos60^\circ)=\pi$.`, calc: "2*pi*(1-cos(pi/3))" },
      { q: r`Landau–Zener: a fast sweep through an avoided crossing makes the system…`, o: ["jump to the other level", "stay in its level", "lose all its energy", "become a mixture for ever"], a: 0, why: r`$P_{\rm jump} = e^{-2\pi W^2/\hbar v}$ goes to 1 for large sweep rate $v$.` },
      { q: r`If $P_{\rm jump}=0.1$ at some sweep rate, what is it at half that rate?`, n: 0.01, tol: 0.02, why: r`Halving $v$ doubles the exponent: $0.1^2$.`, calc: "0.1**2" },
    ],
    story: { y: 1984, t: "Overlooked for sixty years", x: r`Textbooks said that the extra phase in slow changes could always be removed by a clever choice. Michael Berry noticed that this fails when the path closes on itself. Afterwards it turned out that Shivaramakrishnan Pancharatnam had found the same phase in polarised light in 1956, as a 22-year-old in Bangalore. And Foucault's pendulum had been showing its classical cousin since 1851.` },
  },
  "scattering-theory": {
    needs: ["mechanics/time-dependent-perturbation-theory", "mechanics/three-dimensional-problems-and-angular-momentum"],
    simple: r`How do you find out the shape of something you cannot see? Throw things at it and watch where they go. Rutherford did this with atoms and found the nucleus. Today giant machines do it with protons.

The result is given as an area, the **cross section**: how big the target seems to the incoming particle. It can be much larger or smaller than the object really is.

At certain energies the particle almost gets stuck for a while. Then the target suddenly looks enormous. Such peaks, called resonances, are how most new particles are discovered.`,
    deeper: { t: "One number at low energy", x: r`When the wavelength is much longer than the range of the force, only the s-wave matters, and everything is contained in the **scattering length** $a = -\lim_{k\to0}\tan\delta_0/k$. Then $\sigma = 4\pi a^2$ for distinguishable particles and $8\pi a^2$ for identical bosons. If the potential is just short of binding a new state, $a\to-\infty$; just past it, $a\to+\infty$. A magnetic field can tune cold atoms through this point (a Feshbach resonance), so experimenters can turn an interaction from repulsive to attractive with a knob.` },
    worked: { q: r`Find the total cross section for very slow particles that hit a hard sphere of radius $a$.`, s: [r`The wavefunction must vanish at $r=a$: $u\propto\sin k(r-a)$, so $\delta_0=-ka$.`, r`$\sigma = \tfrac{4\pi}{k^2}\sin^2\delta_0$.`, r`For $ka\ll1$: $\sin^2(ka)\approx k^2a^2$.`], a: r`$\sigma = 4\pi a^2$, four times the classical shadow $\pi a^2$: the wave feels the whole surface.` },
    quiz: [
      { q: r`What is the slow-particle cross section of a hard sphere, in units of $\pi a^2$?`, n: 4, tol: 0.002, why: r`$4\pi a^2$.`, calc: "4" },
      { q: r`At high energy the same sphere gives $2\pi a^2$ instead of $\pi a^2$. The extra half is…`, o: ["an experimental error", "the shadow: diffraction behind the sphere", "absorption", "back-scattering"], a: 1, why: r`To make a shadow, a wave must cancel the incoming one, and that counts as scattering.` },
      { q: r`The optical theorem links the total cross section to…`, o: ["the forward scattering amplitude", "the index of refraction only", "the back-scattering", "the phase of the detector"], a: 0, why: r`$\sigma = \tfrac{4\pi}k\,\mathrm{Im}f(0)$: what is scattered is missing from the forward beam.` },
      { q: r`What is the largest possible cross section of a single s-wave, in units of $4\pi/k^2$?`, n: 1, tol: 0.001, why: r`At $\delta_0 = \pi/2$, a resonance: the unitarity limit.`, calc: "1" },
      { q: r`In the Born approximation, the amplitude is…`, o: ["the square of the potential", "the derivative of the potential", "constant", "the Fourier transform of the potential"], a: 3, why: r`A Coulomb potential gives $1/q^2$, and so Rutherford's formula.` },
    ],
    story: { y: 1909, t: "A shell bouncing off tissue paper", x: r`Ernest Rutherford suggested that the student Ernest Marsden look for alpha particles bouncing **back** from a gold foil. He expected none. About one in 8000 did. "It was as if you fired a 15-inch shell at a piece of tissue paper and it came back and hit you," he said. The atom had to have a tiny, heavy heart.` },
  },
  "the-dirac-equation": {
    needs: ["mechanics/charged-particles-and-spin-in-fields", "foundations/operators-and-matrices"],
    simple: r`Schrödinger's equation ignores Einstein's relativity. In 1928 Paul Dirac looked for one that respects both, and wrote down one of the most beautiful equations in physics.

It gave more than he asked for. Spin came out by itself, without being put in. So did the strength of the electron's magnetism.

And it had solutions with negative energy that made no sense, until Dirac proposed that they describe a new kind of particle: an electron with positive charge. Four years later it was found. Antimatter was discovered with a pencil before it was seen in a cloud chamber.`,
    deeper: { t: "Klein's paradox", x: r`Send a Dirac particle with energy $E$ against a step $V_0>E+mc^2$. Inside the step $E-V_0<-mc^2$, so there are travelling waves again: the particle passes a wall that should stop it better the higher it is. In field theory the paradox goes away: the step is strong enough to create electron–positron pairs, and the positrons carry the current. For real electrons this needs about $10^{18}$ V/m. In **graphene** the electrons obey a massless Dirac equation, so an ordinary gate voltage shows the effect: at normal incidence the barrier is perfectly transparent.` },
    worked: { q: r`Show that $\alpha = \begin{pmatrix}0&\sigma\\\sigma&0\end{pmatrix}$, $\beta = \begin{pmatrix}1&0\\0&-1\end{pmatrix}$ in one dimension (use $\sigma_x$ and $\sigma_z$) give $E^2 = p^2c^2+m^2c^4$.`, s: [r`$H = c\,p\,\sigma_x+mc^2\sigma_z$.`, r`$H^2 = c^2p^2\sigma_x^2+m^2c^4\sigma_z^2+mc^3p(\sigma_x\sigma_z+\sigma_z\sigma_x)$.`, r`The squares are 1 and the anticommutator vanishes.`], a: r`$H^2 = (p^2c^2+m^2c^4)\,1$, so $E=\pm\sqrt{p^2c^2+m^2c^4}$.` },
    quiz: [
      { q: r`What $g$-factor does the Dirac equation predict for the electron?`, n: 2, tol: 0.001, why: r`The measured value is 2.00232: the difference comes from quantum fields.`, calc: "2" },
      { q: r`How many components does a Dirac spinor have in 3+1 dimensions?`, n: 4, tol: 0.001, why: r`Two spins, for particle and antiparticle.`, calc: "4" },
      { q: r`What energy (in MeV) does each photon have when an electron and a positron annihilate at rest?`, n: 0.511, tol: 0.01, unit: "MeV", why: r`$m_ec^2$. PET scanners look for this energy.`, calc: "me*c**2/e/1e6" },
      { q: r`Why does the equation $E^2=p^2c^2+m^2c^4$ (Klein–Gordon) fail as a one-particle theory?`, o: ["It ignores spin and gives negative probabilities", "It is not relativistic", "It has no solutions", "It is non-linear"], a: 0, why: r`Its density is not always positive, since it is second order in time.` },
    ],
    story: { y: 1932, t: "A track that curved the wrong way", x: r`Carl Anderson photographed cosmic rays in a cloud chamber at Caltech. One track had the mass of an electron, but it curved the wrong way in the magnetic field. A lead plate in the middle proved the direction of travel, since the particle was slower after crossing it. It was the positron. Others had seen such tracks before and had taken them for electrons moving upwards.` },
  },
} satisfies Record<string, Learn>;
