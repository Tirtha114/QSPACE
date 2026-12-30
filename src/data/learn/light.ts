import type { Learn } from "../learn-types";
const r = String.raw;
export default {
  "the-experiments-that-started-it": {
    needs: ["foundations/maths-refresher"],
    simple: r`Hold a poker in the fire and it glows red, then yellow, then white. Around 1900 nobody could explain why. By the known laws it should have blinded you with invisible light.

The way out was a wild guess: energy comes in small **portions**, like money in coins. Blue light has big coins, red light small ones. A cool fire cannot pay for a big coin, so it gives off no blue.

Once you accept this, many riddles solve themselves: why faint blue light frees electrons from a metal while strong red light does not, why gases shine in sharp colours, and why X-rays bounce off electrons like billiard balls. And then the surprise went the other way: electrons turned out to be waves.`,
    deeper: { t: "Planck's law from entropy", x: r`Planck did not start from counting. He knew that Wien's formula fitted at high frequency, and that new data at low frequency gave energy proportional to $T$. In terms of the entropy $S(U)$ of an oscillator these two mean $\partial^2S/\partial U^2 = -a/U$ and $-b/U^2$. He simply joined them: $\tfrac{\partial^2S}{\partial U^2} = -\tfrac{k_B}{U(h\nu+U)}$. Integrating twice with $\partial S/\partial U=1/T$ gives $U = h\nu/(e^{h\nu/k_BT}-1)$. Then came, as he said, the most strenuous work of his life: to find out what the formula means. The answer was to count ways of distributing whole portions among oscillators.` },
    worked: { q: r`Light of 400 nm falls on caesium ($\phi=2.1$ eV). Find the energy of the fastest electrons, the stopping voltage, and the longest wavelength that still works.`, s: [r`Photon energy: $1240/400=3.10$ eV.`, r`$E_{\max} = 3.10-2.1$ eV.`, r`Limit: $h\nu=\phi$, so $\lambda = 1240/2.1$ nm.`], a: r`1.0 eV, 1.0 V and 590 nm: yellow light still works, red does not.` },
    quiz: [
      { q: r`At which wavelength (nm) does a body at 3000 K (a halogen lamp) shine most strongly?`, n: 966, tol: 0.01, unit: "nm", why: r`Wien: $2.898\times10^{6}/3000$. Most of the light is invisible heat.`, calc: "2.897772e6/3000" },
      { q: r`You double the brightness of light on a metal without changing its colour. The fastest electrons are now…`, o: ["twice as energetic", "just as energetic, but there are more of them", "four times as energetic", "slower"], a: 1, why: r`Brightness means more photons, not bigger ones.` },
      { q: r`What is the wavelength (nm) of electrons accelerated by 100 V?`, n: 0.1226, tol: 0.01, unit: "nm", why: r`$1.226/\sqrt{V}$ nm.`, calc: "h/sqrt(2*me*e*100)*1e9" },
      { q: r`An X-ray of 71 pm is scattered straight back ($180^\circ$). What is its new wavelength, in pm?`, n: 75.85, tol: 0.01, unit: "pm", why: r`$71+2\times2.426$.`, calc: "71+2*h/(me*c)*1e12" },
      { q: r`In the Franck–Hertz experiment the current drops every 4.9 V because…`, o: ["the mercury conducts", "the electrons give that much energy to mercury atoms", "the voltage is unstable", "the gas is heated"], a: 1, why: r`It is the energy of mercury's first excited state (more precisely, one of the first).` },
    ],
    story: { y: 1905, t: "The only revolutionary paper", x: r`In 1905, while working at the patent office in Bern, Albert Einstein published four papers that changed physics. He called only one of them "very revolutionary", and it was not the one on relativity. It was the paper on portions of light. Hardly anybody believed it. Eight years later Planck himself, recommending Einstein to the Academy, asked for forgiveness that he had "sometimes missed the target in his speculations", as with light quanta. The Nobel Prize of 1921 was given for exactly that.` },
  },
  "quantum-statistical-mechanics": {
    needs: ["mechanics/identical-particles", "foundations/density-matrices-and-the-bloch-ball", "light/the-experiments-that-started-it"],
    simple: r`Throw two coins. Both heads, both tails, or one of each: the last comes up half of the time, since it can happen in two ways. Now suppose that the coins are so alike that even nature cannot tell them apart. Then "one of each" is only **one** way, and all three results are equally likely. Identical particles are like that.

So some particles, the bosons, are found together more often than you would expect. Others, the fermions, never share a place at all.

Put a huge number of them in a box, add heat, and these two rules of counting explain a great deal: why metals are hard to squeeze, why hot things glow as they do, and why a very cold gas falls into a single state.`,
    deeper: { t: "Virial coefficients: statistics as a force", x: r`For a dilute gas expand the pressure: $\dfrac{P}{nk_BT} = 1\mp\dfrac{n\lambda_T^3}{2^{5/2}g_s}+\dots$, with the minus sign for bosons and the plus sign for fermions. An ideal Bose gas pushes **less** than a classical one, an ideal Fermi gas more, although no particle acts on another. You can write this as an effective potential between pairs, $v(r) = -k_BT\ln\big(1\pm e^{-2\pi r^2/\lambda_T^2}\big)$: attractive for bosons, repulsive for fermions, with range $\lambda_T$. It depends on temperature, a sign that it is not a real force.` },
    worked: { q: r`A two-level system has a gap of 1 meV. What is the probability of the upper level at 4 K and at 300 K?`, s: [r`$p = 1/(1+e^{\Delta/k_BT})$.`, r`4 K: $k_BT=0.345$ meV, $\Delta/k_BT=2.90$, $e^{2.90}=18.2$.`, r`300 K: $\Delta/k_BT=0.0387$.`], a: r`5.2% and 49%. At room temperature the gap might as well not exist.` },
    quiz: [
      { q: r`What is the occupation of a fermion state exactly at the chemical potential?`, n: 0.5, tol: 0.005, why: r`$1/(e^0+1)$, at every temperature.`, calc: "0.5" },
      { q: r`What is the average number of photons in a mode with $h\nu=k_BT$?`, n: 0.582, why: r`$1/(e-1)$.`, calc: "1/(exp(1)-1)" },
      { q: r`Three identical bosons go into two boxes. What is the probability that all are in the same box, if all distinct states are equally likely?`, n: 0.5, tol: 0.01, why: r`(3,0), (2,1), (1,2), (0,3): two of the four. For distinguishable ones it would be $\tfrac14$.`, calc: "2/4" },
      { q: r`Quantum statistics become important when…`, o: ["the particles are charged", "the thermal wavelength reaches the distance between particles", "the gas is hot", "the box is small"], a: 1, why: r`$n\lambda_T^3\gtrsim1$: cold, dense, light.` },
      { q: r`Why is the chemical potential of photons in an oven zero?`, o: ["They have no charge", "Their number is not fixed", "They are fermions", "The oven is hot"], a: 1, why: r`They can be made and absorbed freely, so adding one costs no free energy.` },
    ],
    story: { y: 1877, t: "S = k log W", x: r`Ludwig Boltzmann explained heat as the motion of atoms, and entropy as the number of ways in which they can be arranged. Many colleagues in Vienna did not believe in atoms at all. "Have you seen one?" Ernst Mach used to ask. Boltzmann fought for decades and suffered from deep depression. He took his life in 1906, just when experiments were about to prove him right. His formula is carved on his gravestone. He never wrote it in this form himself. Planck did.` },
  },
  "quantum-thermodynamics": {
    needs: ["light/quantum-statistical-mechanics", "information/quantum-information-theory"],
    simple: r`An engine takes heat from something hot, turns part of it into work, and has to pass the rest on to something cold. This holds for steam engines, and it also holds for an engine made of **one single atom**.

For something so small, luck matters. Now and then heat flows from cold to hot all by itself. On average the law still wins.

Here is an old riddle. A tiny being watches the molecules and opens a door only for the fast ones. It could heat one room and cool another for free! The answer took a hundred years to find: the being has to remember what it saw, and sooner or later it must clear its memory. **Forgetting** costs energy.`,
    deeper: { t: "Jarzynski's equality in three lines", x: r`Start in equilibrium at $\lambda_0$: $p_n = e^{-\beta E_n^0}/Z_0$. Change λ in any way you like, with a unitary $U$. Measure the energy before and after, and call $W=E_m^1-E_n^0$ the work. Then $\langle e^{-\beta W}\rangle = \sum_{nm}\tfrac{e^{-\beta E_n^0}}{Z_0}|\langle m|U|n\rangle|^2e^{-\beta(E_m^1-E_n^0)} = \tfrac{1}{Z_0}\sum_me^{-\beta E_m^1}\sum_n|\langle m|U|n\rangle|^2$. The last sum is 1. What is left is $Z_1/Z_0 = e^{-\beta\Delta F}$. Only unitarity and the thermal start were used. Note that work is defined by **two** measurements: it is not an observable, no Hermitian operator stands for it.` },
    worked: { q: r`A spin engine has gaps $\Delta_h=2$, $\Delta_c=1$ (in units of $k_B\times1$ K) and baths at $T_h=4$ K, $T_c=1$ K. Does it run? Find its efficiency and compare it with Carnot's.`, s: [r`$p_h = 1/(1+e^{2/4}) = 0.378$ and $p_c = 1/(1+e^{1/1}) = 0.269$.`, r`$p_h>p_c$: it runs. $W = (2-1)(0.378-0.269)$.`, r`$\eta = 1-\tfrac12$; Carnot: $1-\tfrac14$.`], a: r`$W = 0.109\,k_B$ K per cycle with 50% efficiency, below Carnot's 75%.` },
    quiz: [
      { q: r`What is the least heat for erasing one bit at 300 K, in units of $10^{-21}$ J?`, n: 2.871, tol: 0.01, unit: r`$\times10^{-21}$ J`, why: r`$k_BT\ln2$.`, calc: "kB*300*ln(2)*1e21" },
      { q: r`What is the Carnot efficiency between 600 K and 300 K?`, n: 0.5, tol: 0.005, why: r`$1-T_c/T_h$.`, calc: "0.5" },
      { q: r`In the quantum version of "heat" and "work", work means…`, o: ["the levels move while their populations stay", "the populations change while the levels stay", "both change at random", "nothing changes"], a: 0, why: r`Heat is the other one.` },
      { q: r`How often does a single run gain $3\,k_BT$ from a process with $\Delta F=0$ that is its own mirror image, compared with losing as much?`, n: 0.0498, why: r`Crooks: the ratio is $e^{-3}$.`, calc: "exp(-3)" },
      { q: r`What rescues the second law from Maxwell's demon?`, o: ["The demon is too slow", "Quantum uncertainty", "Erasing its memory gives off heat", "The door has friction"], a: 2, why: r`Landauer 1961 and Bennett 1982.` },
    ],
    story: { y: 1961, t: "Information is physical", x: r`Rolf Landauer had fled Berlin as a boy and became head of a laboratory at IBM. He asked a simple question: is there a least amount of heat that a computer must give off? The usual answer was "per operation". He showed that this is wrong. Only throwing information away has a price. His sentence "information is physical" became a motto of the whole field. It took 51 years before somebody measured the tiny amount of heat.` },
  },
  "quantum-optics": {
    needs: ["mechanics/the-harmonic-oscillator", "foundations/tensor-products"],
    simple: r`Dim a lamp a million times. The light does not become a faint glow on a sensitive detector. It becomes single clicks. Light is made of **photons**, and each arrives whole.

Yet the same photons build up a pattern of stripes, as only waves can. One photon at a time, each lands in one place, and after thousands the stripes appear.

Stranger still: if there is any way to find out which path a photon took, the stripes vanish. Erase that information, and they come back. And two photons that are exactly alike, meeting at a half-silvered mirror, always leave on the same side, as if they were friends. In the lab you can try all of this.`,
    deeper: { t: "Glauber's P function and what counts as classical", x: r`Every state of a mode can be written $\rho = \int P(\alpha)|\alpha\rangle\langle\alpha|\,d^2\alpha$. If $P$ is an ordinary probability, the light can be described as a classical wave with random amplitude, and then $g^{(2)}(0)\ge1$ and $\Delta X^2\ge\tfrac12$ hold. Light is **nonclassical** when no such $P$ exists: number states and squeezed states are examples. A beam splitter turns nonclassical light into entanglement, and classical light never. So a single photon on a half mirror, $\tfrac1{\sqrt2}(|10\rangle+i|01\rangle)$, is already an entangled state of two modes.` },
    worked: { q: r`A laser pulse has on average 0.1 photons. What fraction of the non-empty pulses contains more than one, and why does this matter for quantum keys?`, s: [r`$P(0) = e^{-0.1}=0.9048$ and $P(1) = 0.1\,e^{-0.1}=0.0905$.`, r`$P(\ge2) = 1-0.9048-0.0905 = 0.0047$.`, r`Divide by $1-P(0)=0.0952$.`], a: r`4.9%. In those pulses a spy could keep one photon and let the other pass. Decoy states close this gap.` },
    quiz: [
      { q: r`A laser mode holds $10^6$ photons on average. How large is the relative spread, in %?`, n: 0.1, tol: 0.01, unit: "%", why: r`$1/\sqrt{\bar n}$.`, calc: "100/sqrt(1e6)" },
      { q: r`What is $g^{(2)}(0)$ of a state with exactly 2 photons?`, n: 0.5, tol: 0.005, why: r`$n(n-1)/n^2$.`, calc: "2/4" },
      { q: r`Two identical photons enter a 50:50 beam splitter from different sides. How often do both detectors click?`, n: 0, tol: 0.001, why: r`The two histories cancel: Hong, Ou and Mandel.`, calc: "0" },
      { q: r`And if the photons are distinguishable (for example, of different polarisation)?`, n: 0.5, tol: 0.005, why: r`Then you add probabilities: $\tfrac14+\tfrac14$.`, calc: "0.5" },
      { q: r`A delayed-choice eraser shows that…`, o: ["the future changes the past", "fringes appear only when data are sorted by the later result", "photons are faster than light", "erasing deletes the dots"], a: 1, why: r`The whole pattern on the screen never changes, whatever is done later.` },
    ],
    story: { y: 1956, t: "Two searchlights in Australia", x: r`Robert Hanbury Brown was a radio engineer with no fear of theorists. He and Richard Twiss claimed that photons from a star arrive in pairs more often than chance allows, and that this can measure the star's size. Many physicists declared it impossible: "If your theory is right, quantum mechanics is wrong." It was neither. Bosons bunch. With two old searchlight mirrors they measured Sirius, and later 32 stars from a sheep farm in Australia.` },
  },
  lasers: {
    needs: ["mechanics/time-dependent-perturbation-theory", "light/quantum-optics"],
    simple: r`An excited atom gives off its light at some random moment and in some random direction. But if another photon of just the right colour flies past, the atom joins in. It gives off a **perfect copy**: same colour, same direction, same beat.

Now you need many excited atoms. Then one photon becomes two, two become four, and so on. Two mirrors send the light back and forth so that it can grow. One of them lets a little out: that is the beam.

The hard part is to have more atoms excited than not. Nature prefers the opposite. You cannot do it by heating. You need atoms with a kind of waiting room, where they stay for a moment before they fall.`,
    deeper: { t: "The laser as a phase transition", x: r`Near threshold the field amplitude obeys $\dot E = (g-\kappa)E-\beta|E|^2E+\xi(t)$, where the noise ξ comes from spontaneous emission. This is a particle in the potential $-\tfrac{g-\kappa}2|E|^2+\tfrac\beta4|E|^4$: exactly Landau's free energy of a second-order transition, with the pump in the role of temperature. Below threshold there is one minimum at $E=0$. Above it there is a ring of minima, and the laser picks one phase at random. The noise makes the phase wander slowly around the ring, a Goldstone mode, and this gives the Schawlow–Townes linewidth. Haken and Graham, and DeGiorgio and Scully, saw this in 1970.` },
    worked: { q: r`A helium–neon laser is 30 cm long, and its mirrors lose 1% per round trip. How long does a photon stay, how wide is the empty cavity's line, and how many modes fit under a gain curve 1.5 GHz wide?`, s: [r`Round trip: $2L/c = 2.0$ ns.`, r`$\tau_c = 2.0\ \text{ns}/0.01 = 200$ ns, and $\Delta\nu = 1/2\pi\tau_c$.`, r`Mode spacing: $c/2L=500$ MHz.`], a: r`200 ns, 0.8 MHz and three modes.` },
    quiz: [
      { q: r`What is the mode spacing of a 1 m long cavity, in MHz?`, n: 149.9, tol: 0.01, unit: "MHz", why: r`$c/2L$.`, calc: "c/2/1e6" },
      { q: r`What is $N_2/N_1$ for green light (532 nm) at 300 K, as a power of ten?`, n: -39.2, tol: 0.02, why: r`$h\nu/k_BT=90$: nobody is up there on their own.`, calc: "-h*c/(532e-9*kB*300)/ln(10)" },
      { q: r`Why can two levels never lase in a steady state by optical pumping?`, o: ["Light cannot excite atoms", "Absorption and stimulated emission are equally strong, so at best $N_2=N_1$", "The atoms are too heavy", "The mirrors would melt"], a: 1, why: r`You need a third level to go round.` },
      { q: r`How short can a pulse be if its spectrum is 100 THz wide ($\Delta\nu\Delta t=0.44$), in fs?`, n: 4.4, tol: 0.01, unit: "fs", why: r`$0.44/10^{14}$ s.`, calc: "0.44/1e14*1e15" },
      { q: r`Above threshold, pumping twice as hard makes the inversion…`, o: ["twice as large", "stay the same", "four times as large", "vanish"], a: 1, why: r`It is clamped: gain equals loss. The extra energy goes into light.` },
    ],
    story: { y: 1960, t: "A solution looking for a problem", x: r`Theodore Maiman worked with a tight budget and one assistant at Hughes in California. Others said that ruby would never work. He wrapped a photographer's flash lamp around a finger-long ruby rod and, on 16 May 1960, had the first laser. The leading physics journal refused his paper. A colleague joked that the laser was "a solution looking for a problem". A patent fight about who had invented it lasted nearly thirty years.` },
  },
  "cold-atoms-and-condensates": {
    needs: ["light/quantum-statistical-mechanics", "light/lasers"],
    simple: r`How do you cool something with light? By braking it. If a photon hits an atom head-on, the atom slows down a tiny bit. Do it ten million times a second, from all sides, and choose the colour so that only those atoms that come toward the light are hit. The gas gets as cold as nothing in nature.

Then let the hottest atoms escape, just as steam carries heat away from a cup.

At a few **billionths** of a degree above absolute zero something magical happens. The waves of the atoms become so long that they overlap. All atoms fall into the same state and move as one giant wave, big enough to photograph. It flows round obstacles without any friction.`,
    deeper: { t: "Bogoliubov's sound", x: r`Weak repulsion changes the excitations of a condensate completely. Replace $a_0$ by $\sqrt{N_0}$ in $H$, keep the quadratic terms, and diagonalise with $b_k = u_ka_k+v_ka^\dagger_{-k}$: $$\varepsilon_k = \sqrt{\frac{\hbar^2k^2}{2m}\Big(\frac{\hbar^2k^2}{2m}+2gn\Big)} .$$ For small $k$ this is sound, $\varepsilon=\hbar ck$ with $c=\sqrt{gn/m}$, and for large $k$ free atoms. The crossover lies at the healing length $\xi=\hbar/\sqrt{2mgn}$. By Landau's criterion an obstacle can create excitations only above the speed $\min(\varepsilon_k/\hbar k)=c$. For $g=0$ this would be zero, so an ideal condensate is **not** a superfluid. Interactions make it one.` },
    worked: { q: r`Rubidium-87 atoms have a density of $10^{14}\ \mathrm{cm^{-3}}$. At what temperature do they condense (uniform gas)?`, s: [r`$T_c = \dfrac{2\pi\hbar^2}{mk_B}\Big(\dfrac{n}{2.612}\Big)^{2/3}$.`, r`$(10^{20}/2.612)^{2/3} = 1.136\times10^{13}\ \mathrm{m^{-2}}$.`, r`$2\pi\hbar^2/mk_B = 6.99\times10^{-68}/(1.443\times10^{-25}\times1.381\times10^{-23}) = 3.51\times10^{-20}$.`], a: r`About 400 nK. Air at that density would be a good vacuum, and it is still far too dense for a real gas to stay a gas for more than some seconds.` },
    quiz: [
      { q: r`What is the Doppler limit of rubidium ($\Gamma=2\pi\times6.07$ MHz), in µK?`, n: 145.7, tol: 0.01, unit: "µK", why: r`$\hbar\Gamma/2k_B$.`, calc: "hbar*2*pi*6.07e6/(2*kB)*1e6" },
      { q: r`How fast (mm/s) does one photon of 780 nm make a ⁸⁷Rb atom ($1.443\times10^{-25}$ kg)?`, n: 5.887, tol: 0.01, unit: "mm/s", why: r`$h/\lambda m$.`, calc: "h/(780e-9*1.443e-25)*1000" },
      { q: r`What fraction of the atoms is condensed in a harmonic trap at $T=0.5\,T_c$?`, n: 0.875, tol: 0.005, why: r`$1-(T/T_c)^3$.`, calc: "1-0.125" },
      { q: r`To cool atoms, the laser must be tuned…`, o: ["exactly to the resonance", "slightly below it", "slightly above it", "far away from it"], a: 1, why: r`The Doppler shift then brings it into resonance only for atoms that move toward the light.` },
      { q: r`What makes a condensate a superfluid?`, o: ["Its low density", "Repulsion between the atoms, which gives sound-like excitations", "The magnetic trap", "Its colour"], a: 1, why: r`Without interactions the critical speed would be zero.` },
    ],
    story: { y: 1995, t: "Seventy years after Einstein", x: r`In June 1995 Eric Cornell and Carl Wieman in Boulder had about 2000 atoms in a condensate, for a few seconds. They had saved money by using lasers from CD players. Four months later Wolfgang Ketterle at MIT had a hundred times as many, and soon showed two condensates interfering like water waves. The three shared the Nobel Prize in 2001. Since 2018 there has been a condensate laboratory on the space station, where atoms can float freely for longer.` },
  },
  "quantum-sensing": {
    needs: ["light/quantum-optics", "mechanics/time-dependent-perturbation-theory"],
    simple: r`To measure time you count something that swings. Pendulums differ from one another, but atoms do not. Every caesium atom in the universe swings at exactly the same rate. So the second is defined by an atom: 9,192,631,770 swings.

The best clocks today are so good that they would be wrong by less than a second since the Big Bang. They notice when you lift them by a centimetre, since time runs a tiny bit faster higher up, just as Einstein said.

And here is something that sounds impossible: you can find out that an object is there **without anything touching it**, not even light. The photon does not have to go there. It is enough that it could have.`,
    deeper: { t: "Quantum Fisher information", x: r`How well can a state $\rho_\phi$ reveal φ, whatever you measure? The quantum Cramér–Rao bound says $\Delta\phi\ge1/\sqrt{\nu F_Q}$ for ν repetitions. For a pure state driven by $e^{-i\phi G}$, $F_Q = 4(\langle G^2\rangle-\langle G\rangle^2)$: the more spread out the generator, the better. For $N$ separate spins with $G=\tfrac12\sum\sigma_z$ it is at most $N$. For a GHZ state it is $N^2$. The other side of the coin: $F_Q>N$ proves that particles are entangled. With noise of rate γ the gain is only a constant in the end, about $\Delta\phi\ge\sqrt{c/N}$, unless error correction can tell signal and noise apart.` },
    worked: { q: r`Two optical clocks at $4.3\times10^{14}$ Hz differ in height by 33 cm. What frequency difference do you expect?`, s: [r`$\Delta f/f = gh/c^2$.`, r`$= 9.81\times0.33/9\times10^{16} = 3.6\times10^{-17}$.`, r`Multiply by $f$.`], a: r`0.015 Hz out of $4.3\times10^{14}$. It was measured at NIST in 2010. By 2022 a height of a millimetre was enough.` },
    quiz: [
      { q: r`How wide are Ramsey fringes ($1/2T$) for $T=0.5$ s, in Hz?`, n: 1, tol: 0.005, unit: "Hz", why: r`Against 9.19 GHz this is one part in $10^{10}$, and the centre is found to a millionth of that.`, calc: "1/(2*0.5)" },
      { q: r`By what factor does the precision improve with 10 000 independent atoms compared with one?`, n: 100, tol: 0.005, why: r`$\sqrt N$. Perfect entanglement would allow 10 000.`, calc: "sqrt(1e4)" },
      { q: r`In the simple bomb test, how often do you identify a live bomb without setting it off?`, n: 0.25, tol: 0.005, why: r`$\tfrac12\times\tfrac12$.`, calc: "0.25" },
      { q: r`And with the Zeno version with $N=50$ rounds?`, n: 0.9518, tol: 0.01, why: r`$\cos^{100}(\pi/100)$.`, calc: "cos(pi/100)**100" },
      { q: r`Why does a clock on a satellite run faster than one on the ground (net effect for GPS)?`, o: ["It is colder there", "Gravity is weaker, which outweighs the slowing by its speed", "It moves faster", "There is no air"], a: 1, why: r`$+45.7-7.2=+38.5$ µs per day.` },
    ],
    story: { y: 1949, t: "Two fields are better than one", x: r`Norman Ramsey wanted sharper lines from his beams of molecules. The usual way was a longer magnet, but it had to be perfectly even along its length. While teaching a course on optics he saw the answer: use **two** short fields, far apart, like the two slits of an interferometer. What happens between them hardly matters. Every atomic clock since has worked in this way. He received the Nobel Prize forty years later, at 74.` },
  },
  "nuclear-physics": {
    needs: ["mechanics/the-wkb-approximation", "mechanics/identical-particles"],
    simple: r`If an atom were as big as a football stadium, its nucleus would be a pea on the centre spot. And the pea would hold practically all the weight.

In the nucleus protons push each other away. A stronger force glues them together, but it only reaches the next neighbour. In small nuclei the glue wins easily. In very big ones the pushing adds up, and they become unstable.

The best-bound nuclei are those near **iron**. So there are two ways to win energy: join small ones, as the Sun does, or split big ones, as a power station does. Both roll downhill toward iron. Many other nuclei change by themselves, and with their steady rhythm we can date mummies and rocks.`,
    deeper: { t: "Where the elements come from", x: r`Fusion in stars stops at iron, since beyond it there is nothing to gain. Heavier elements are made by adding neutrons, which feel no Coulomb barrier. If neutrons are rare (the **s-process**, in old giant stars), each new nucleus has time for beta decay before the next hit, and the path follows the valley of stability. It gets stuck at magic numbers, which gives peaks near Sr, Ba and Pb. If they are extremely abundant (the **r-process**), nuclei swallow dozens within a second and decay later, with peaks a little lower. In August 2017 the merger of two neutron stars was seen in gravitational waves and light, and its afterglow showed freshly made heavy elements, several Earth masses of gold among them.` },
    worked: { q: r`A piece of wood has 25% of the carbon-14 activity of living wood. How old is it? What if you measured 24%?`, s: [r`$N/N_0 = 2^{-t/5730}$.`, r`$0.25 = 2^{-2}$: two half-lives.`, r`$0.24$: $t = 5730\,\log_2(1/0.24) = 5730\times2.059$.`], a: r`11 460 years, or 11 800 with 24%: an error of one percentage point costs 340 years.` },
    quiz: [
      { q: r`What is the radius of a gold nucleus ($A=197$), in fm?`, n: 6.98, tol: 0.02, unit: "fm", why: r`$1.2\times197^{1/3}$.`, calc: "1.2*197**(1/3)" },
      { q: r`How much energy does $d+t\to{}^4\mathrm{He}+n$ release, in MeV? (Binding energies: 2.22, 8.48, 28.30 MeV.)`, n: 17.6, tol: 0.01, unit: "MeV", why: r`$28.30-2.22-8.48$.`, calc: "28.30-2.22-8.48" },
      { q: r`Which nucleus is doubly magic?`, o: ["Iron-56", "Lead-208", "Uranium-235", "Carbon-14"], a: 1, why: r`82 protons and 126 neutrons. The end point of a natural decay chain.` },
      { q: r`How old (in years) is a bone with 60% of its original carbon-14?`, n: 4223, tol: 0.02, unit: "years", why: r`$5730\,\log_2(1/0.6)$.`, calc: "5730*log2(1/0.6)" },
      { q: r`Why can slow neutrons split U-235 but not U-238?`, o: ["U-238 is stable", "Capturing a neutron gives U-235 more energy, because the neutrons then pair up", "U-238 has no neutrons", "They bounce off"], a: 1, why: r`6.5 against 4.8 MeV, with a barrier of about 6.` },
    ],
    story: { y: 1938, t: "A walk in the snow", x: r`Otto Hahn and Fritz Strassmann in Berlin found barium in uranium that had been hit by neutrons, and could not believe it. Hahn wrote to Lise Meitner, his partner of thirty years, who had fled the Nazis to Sweden. At Christmas she walked through the snow with her nephew Otto Frisch, sat down on a tree trunk and worked it out on scraps of paper: the nucleus had split, and 200 MeV had been set free. Hahn alone got the Nobel Prize. Element 109 is named meitnerium.` },
  },
  "particle-physics": {
    needs: ["qft/the-standard-model", "light/nuclear-physics"],
    simple: r`Break matter into smaller and smaller pieces, and you end with about seventeen kinds of particle. Only four of them build everything around you. The others live for a tiny moment, and we must make them ourselves.

We do it by smashing. Two beams race in opposite directions and meet. Their energy turns into new particles, as Einstein's formula allows. They fall apart at once, and what we see are the splinters.

From the splinters you can work back. If certain pairs always add up to the same weight, there was a particle. The more **smeared** that weight is, the shorter it lived. In the lab you can use this to count something invisible: how many kinds of neutrino there are.`,
    deeper: { t: "What five sigma means, and what it does not", x: r`Five sigma is the statement: if there were no new particle, the background would fluctuate at least this far up with probability $2.9\times10^{-7}$. It is **not** the probability that there is no particle. The threshold is so strict for two reasons. You look in many places: with 100 independent mass bins, a 3-sigma bump somewhere has a chance of 13% (the look-elsewhere effect). And systematic errors may be larger than one thinks. History agrees. In December 2015 both LHC experiments saw a bump at 750 GeV, 3.9 sigma locally in one of them. Within months theorists wrote some 500 papers about it. With more data it was gone.` },
    worked: { q: r`Two photons with 70 GeV and 80 GeV are seen with an angle of $113^\circ$ between them. What is their invariant mass?`, s: [r`For massless particles $M^2 = 2E_1E_2(1-\cos\theta)$.`, r`$1-\cos113^\circ = 1.391$.`, r`$M = \sqrt{2\times70\times80\times1.391}$ GeV.`], a: r`125 GeV. A candidate for a Higgs boson, or one of many chance pairs.` },
    quiz: [
      { q: r`What is the lifetime of a particle with a width of 2.495 GeV, in units of $10^{-25}$ s?`, n: 2.638, tol: 0.01, unit: r`$\times10^{-25}$ s`, why: r`$\hbar/\Gamma$: the $Z$.`, calc: "hbar/(2.495e9*e)*1e25" },
      { q: r`How large (in MeV) would the $Z$ width be with a fourth light neutrino ($+167$ MeV on 2495)?`, n: 2662, tol: 0.003, unit: "MeV", why: r`The measurement has an error of 2 MeV, so this is firmly ruled out.`, calc: "2495+167" },
      { q: r`What magnetic field (T) keeps 7 TeV protons on a circle with a radius of 2.8 km?`, n: 8.33, tol: 0.015, unit: "T", why: r`$p/0.3R$.`, calc: "7000/(0.3*2800)" },
      { q: r`Which particle leaves a track in the inner detector and a shower in the first calorimeter?`, o: ["A photon", "An electron", "A muon", "A neutrino"], a: 1, why: r`A photon leaves no track, a muon passes through everything, a neutrino leaves nothing.` },
      { q: r`Muons live 2.2 µs. With $\gamma=20$, how far do they fly on average, in km?`, n: 13.2, tol: 0.02, unit: "km", why: r`$\gamma c\tau$. Without relativity it would be 660 m, and none would reach the ground.`, calc: "20*c*2.2e-6/1000*sqrt(1-1/400)" },
    ],
    story: { y: 1983, t: "The accelerator run backwards", x: r`Carlo Rubbia had a daring plan: let CERN's newest ring run with protons one way and antiprotons the other, so that they collide. Nobody had ever stored antiprotons in such numbers. Simon van der Meer knew how to tame them, by nudging the beam whenever it strayed. In January 1983 there were the first $W$ bosons, in May the first $Z$. They received the Nobel Prize the very next year. Rubbia had a permanent seat on the early flight between Geneva and Harvard.` },
  },
} satisfies Record<string, Learn>;
