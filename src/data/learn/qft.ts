import type { Learn } from "../learn-types";
const r = String.raw;
export default {
  "why-quantum-fields": {
    needs: ["mechanics/the-dirac-equation", "mechanics/the-harmonic-oscillator"],
    simple: r`Ordinary quantum mechanics keeps a fixed number of particles. But Einstein taught us that energy can turn into matter. Hit things hard enough and new particles appear that were not there before.

So the basic things in nature are not particles but **fields**, which fill all of space like a calm sea. A particle is a ripple in its field. Every electron in the universe is a ripple in one and the same electron field, and that is why they are all perfectly alike.

Create a ripple and you have made a particle. Let it die down and the particle is gone.`,
    deeper: { t: "Position fails below the Compton wavelength", x: r`Confine a particle to $\Delta x$ and its momentum spread is $\hbar/\Delta x$. When this reaches $mc$, the energy is enough to make pairs, so "where is **the** particle?" stops being a good question. The limit is $\hbar/mc$, which is $3.9\times10^{-13}$ m for an electron: 137 times smaller than the hydrogen atom. This ratio is $\alpha$, and it is why atoms can be described without fields to good accuracy. One-particle relativistic theories also break causality: $\langle x|e^{-iHt}|x_0\rangle$ is not zero outside the light cone. Fields repair this, because antiparticles cancel the leak.` },
    worked: { q: r`Use natural units to turn the pion mass, 140 MeV, into a length. What does it mean?`, s: [r`With $\hbar=c=1$, a length is one over a mass.`, r`$\hbar c = 197.3$ MeV fm.`, r`$197.3/140$ fm.`], a: r`1.4 fm: the range of the nuclear force carried by pions, about the size of a nucleon.` },
    quiz: [
      { q: r`What is $\hbar c$ in MeV fm?`, n: 197.3, tol: 0.01, unit: "MeV fm", why: r`The most useful number in particle physics.`, calc: "hbar*c/e/1e6*1e15" },
      { q: r`Why are all electrons identical?`, o: ["They were made at the same time", "They are ripples of one field", "They have no size", "They repel each other"], a: 1, why: r`One field, one kind of quantum.` },
      { q: r`What is the reduced Compton wavelength of the electron, in pm?`, n: 0.3862, unit: "pm", why: r`$\hbar/m_ec$.`, calc: "hbar/(me*c)*1e12" },
      { q: r`In natural units a cross section has the dimension…`, o: [r`energy$^{-2}$`, "energy", r`energy$^{2}$`, "none"], a: 0, why: r`An area is a length squared, and length is $1/$energy.` },
    ],
    story: { y: 1927, t: "Dirac makes a photon", x: r`Atoms give off light, but in Schrödinger's theory nothing makes them do it: an excited state should last for ever. In 1927 Paul Dirac treated the electromagnetic field itself as a set of quantum oscillators. The spontaneous glow of atoms came out, with the right rate. It was the first quantum field theory, written by a 24-year-old.` },
  },
  "classical-fields": {
    needs: ["mechanics/classical-mechanics-toolkit"],
    simple: r`Imagine a long row of balls joined by springs. Push one, and a wave runs along the row. Now make the balls smaller and closer until you cannot see them. What is left is a **field**: something that has a value at every point and can carry waves.

The electric and magnetic fields are like this. So are the fields that make up matter.

And here is the key to the next step: any free field, however complicated it looks, is just a crowd of independent swings, one for each wavelength. We already know what quantum physics does to a swing.`,
    deeper: { t: "The stress tensor", x: r`Noether's theorem for translations in space and time gives four conserved currents, packed into $T^{\mu\nu} = \dfrac{\partial\mathcal L}{\partial(\partial_\mu\phi)}\partial^\nu\phi-g^{\mu\nu}\mathcal L$. $T^{00}$ is the energy density, $T^{0i}$ the momentum density. This "canonical" form need not be symmetric, for example for the Maxwell field. Adding a term that is automatically conserved (Belinfante) makes it symmetric. General relativity produces that version directly: $T^{\mu\nu} = \tfrac{2}{\sqrt{-g}}\,\tfrac{\delta S}{\delta g_{\mu\nu}}$, up to a sign convention.` },
    worked: { q: r`Find the frequency of waves in a chain of masses $m$ joined by springs $K$ at distance $a$, and the speed of long waves.`, s: [r`$m\ddot u_n = K(u_{n+1}+u_{n-1}-2u_n)$.`, r`Try $u_n = e^{i(kna-\omega t)}$: $m\omega^2 = 2K(1-\cos ka)$.`, r`$\omega = 2\sqrt{K/m}\,|\sin\tfrac{ka}2|$, and for small $k$, $\omega\approx a\sqrt{K/m}\,k$.`], a: r`Long waves travel at $c = a\sqrt{K/m}$. Short ones are slower, and there is a highest frequency. The field theory keeps only the long ones.` },
    quiz: [
      { q: r`The Klein–Gordon equation gives $\omega^2 = $ …`, o: [r`$k^2$`, r`$k^2+m^2$`, r`$k^2/2m$`, r`$m^2-k^2$`], a: 1, why: r`Einstein's $E^2=p^2+m^2$ in natural units.` },
      { q: r`Noether's theorem for a phase symmetry $\phi\to e^{i\alpha}\phi$ gives conservation of…`, o: ["energy", "momentum", "charge", "parity"], a: 2, why: r`The current is $j^\mu = i(\phi^*\partial^\mu\phi-\phi\,\partial^\mu\phi^*)$.` },
      { q: r`At what fraction of the maximum frequency does the chain vibrate for $ka=\pi/2$?`, n: 0.7071, why: r`$\sin(\pi/4)$.`, calc: "sin(pi/4)" },
      { q: r`How many independent oscillators does a free field in a box contain?`, o: ["one", "one for each allowed wave vector", "three", "as many as there are particles"], a: 1, why: r`Infinitely many, which is the source of both its richness and its infinities.` },
    ],
  },
  "field-quantization": {
    needs: ["qft/why-quantum-fields", "qft/classical-fields"],
    simple: r`A field is a crowd of swings. A quantum swing can only take whole steps of energy. So each kind of wave in the field can hold 0, 1, 2, 3… steps. We call each step a **particle**.

That is all a particle is: one step of excitation of a wave.

Even with no steps at all, each swing trembles a little. So empty space is never quite still. Two metal plates close together in a vacuum are pushed toward each other by this trembling, very weakly but measurably.`,
    deeper: { t: "Causality needs antiparticles", x: r`For a complex field, the commutator $[\phi(x),\phi^\dagger(y)]$ is a difference of two pieces: the amplitude for a particle to go from $y$ to $x$, minus that for an antiparticle to go from $x$ to $y$. Each alone leaks outside the light cone, falling like $e^{-m|x-y|}$. For spacelike separation the two are equal and cancel **exactly**, but only if the masses are the same. So a consistent relativistic quantum theory needs an antiparticle for each particle, with precisely the same mass. For neutral fields the particle is its own antiparticle.` },
    worked: { q: r`Compute the Casimir pressure between plates 100 nm apart: $P = \dfrac{\pi^2\hbar c}{240\,a^4}$.`, s: [r`$\hbar c = 3.16\times10^{-26}$ J m.`, r`$a^4 = 10^{-28}\ \mathrm{m^4}$.`, r`$P = 9.87\times3.16\times10^{-26}/(240\times10^{-28})$.`], a: r`13 Pa, about a ten-thousandth of air pressure. At 10 nm it would be 10 000 times larger.` },
    quiz: [
      { q: r`What is the Casimir pressure at 100 nm, in Pa?`, n: 13.0, unit: "Pa", why: r`$\pi^2\hbar c/240a^4$.`, calc: "pi**2*hbar*c/(240*1e-28)" },
      { q: r`Halve the distance between the plates. By what factor does the pressure grow?`, n: 16, tol: 0.005, why: r`It goes as $1/a^4$.`, calc: "2**4" },
      { q: r`$a^\dagger_ka^\dagger_k|0\rangle$ describes…`, o: ["one particle with twice the momentum", "two particles in the same state", "a particle and an antiparticle", "nothing"], a: 1, why: r`With bosons you may add as many as you like.` },
      { q: r`The Feynman propagator is…`, o: ["a classical wave", "the speed of a particle", "the amplitude for a disturbance to travel from one point to another", "a probability"], a: 2, why: r`Time-ordered: the later field stands to the left.` },
    ],
    story: { y: 1948, t: "A walk with Bohr", x: r`Hendrik Casimir was working on a problem about paint at Philips: why do tiny particles in a liquid attract each other less at large distances? He mentioned his result to Niels Bohr on a walk, and Bohr mumbled something about zero-point energy. "That was all, but it put me on a new track," Casimir remembered. The force was measured precisely in 1997, by Steve Lamoreaux.` },
  },
  "the-dirac-field": {
    needs: ["qft/field-quantization", "mechanics/the-dirac-equation"],
    simple: r`Matter particles such as electrons come from a special kind of field. Turn it once around, a full circle, and it is **not** back where it started: it has changed sign. You must turn it twice.

This odd behaviour has a deep consequence. If you try to put two such particles in the same state, the theory gives zero. That is Pauli's rule, and here it is not an extra law. Without it, the energy would have no bottom and the world would fall apart.

The field also comes in a left-handed and a right-handed version. Nature treats the two differently, a fact that shocked everyone when it was found.`,
    deeper: { t: "Chirality is not helicity", x: r`**Helicity** is the spin along the direction of motion. For a massive particle you can overtake it, and it flips. **Chirality** is the eigenvalue of $\gamma^5$: the same for all observers, but not conserved, since the mass term $m(\bar\psi_L\psi_R+\bar\psi_R\psi_L)$ joins left and right. For $m\to0$ the two agree. The weak force acts on left chirality only. That is why $\pi^-\to e^-\bar\nu$ is rarer than $\pi^-\to\mu^-\bar\nu$ by a factor of 8000: the light electron would have to have the "wrong" helicity, which costs a factor $(m_e/m_\mu)^2$.` },
    worked: { q: r`Check the Dirac mass-shell condition: if $(\not p-m)u=0$, show $p^2=m^2$.`, s: [r`Multiply from the left by $(\not p+m)$: $(\not p\not p-m^2)u=0$.`, r`$\not p\not p = p_\mu p_\nu\gamma^\mu\gamma^\nu = \tfrac12p_\mu p_\nu\{\gamma^\mu,\gamma^\nu\}$.`, r`With $\{\gamma^\mu,\gamma^\nu\}=2g^{\mu\nu}$ this is $p^2$.`], a: r`$(p^2-m^2)u=0$, so $p^2=m^2$ for any nonzero $u$.` },
    quiz: [
      { q: r`Through what angle (in degrees) must you turn a spinor to get it back?`, n: 720, tol: 0.001, unit: "°", why: r`After $360^\circ$ it is $-\psi$. Neutron interferometers have shown the sign.`, calc: "720" },
      { q: r`What goes wrong if you quantise the Dirac field with commutators?`, o: ["The mass vanishes", "The energy has no lower limit", "Light speed changes", "Nothing"], a: 1, why: r`Antiparticles would then have negative energy. Anticommutators cure it.` },
      { q: r`Which combination is always a good symmetry in local relativistic field theory?`, o: ["P", "C", "CP", "CPT"], a: 3, why: r`P and C are broken strongly by the weak force, and CP slightly.` },
      { q: r`Chirality is conserved when…`, o: ["the mass is zero", "the charge is zero", "the spin is zero", "always"], a: 0, why: r`Only the mass term mixes left and right.` },
    ],
    story: { y: 1956, t: "Madame Wu's cobalt", x: r`Tsung-Dao Lee and Chen Ning Yang noticed that nobody had ever tested whether the weak force respects the mirror. Chien-Shiung Wu cancelled a trip to China to find out. She cooled cobalt-60 to a hundredth of a degree above absolute zero, lined up its nuclei, and saw the electrons come out mostly on one side. Wolfgang Pauli had bet a large sum that nature would not be left-handed. The Nobel Prize went to Lee and Yang, and Wu was left out.` },
  },
  "scattering-amplitudes-and-cross-sections": {
    needs: ["qft/field-quantization", "mechanics/scattering-theory"],
    simple: r`Particle physics is mostly collisions: two things go in, several come out. The theory gives one number for each possible outcome, the **amplitude**. Square it and you know how often it happens.

There is a lovely economy in this. The same amplitude describes different processes. Turn an outgoing particle around in time and it becomes an incoming antiparticle. So one calculation gives you the answer for three or four experiments.

A force is part of the same story. Two particles push or pull on each other because a third one passes between them. The heavier the messenger, the shorter its reach.`,
    deeper: { t: "Why a massive messenger gives a short range", x: r`At low energy the exchange of a scalar with mass $\mu$ gives the amplitude $\mathcal M\propto-g^2/(|\vec q|^2+\mu^2)$. Compare it with the Born approximation: the potential is the Fourier transform, $V(r) = -\dfrac{g^2}{4\pi}\dfrac{e^{-\mu r}}{r}$. The range is $1/\mu$. For $\mu=0$ it is Coulomb's $1/r$. The sign follows from the spin of the messenger: spin 0 always attracts, spin 1 repels like charges, and spin 2 attracts all positive energies. Hence gravity pulls and never pushes.` },
    worked: { q: r`Two beams of 6.5 TeV protons collide head on. What is $\sqrt s$? How much energy would a single beam on a fixed target need for the same?`, s: [r`Head on: $s = (p_1+p_2)^2 = (2E)^2$, so $\sqrt s=13$ TeV.`, r`Fixed target: $s\approx2E m_p$.`, r`$E = s/2m_p = (1.3\times10^4)^2/(2\times0.938)$ GeV.`], a: r`13 TeV, against $9\times10^{7}$ GeV $=90\,000$ TeV on a fixed target. That is why colliders exist.` },
    quiz: [
      { q: r`For $2\to2$ scattering, $s+t+u=$ …`, o: ["0", "the sum of the four masses squared", "1", "the beam energy"], a: 1, why: r`So only two of the three variables are independent.` },
      { q: r`What is the range (in fm) of a force carried by a particle of mass 80.4 GeV?`, n: 0.00245, unit: "fm", why: r`$\hbar c/M_W$: the weak force has a very short reach.`, calc: "0.1973/80.4" },
      { q: r`What fixed-target beam energy (in TeV) gives $\sqrt s=13$ TeV on protons?`, n: 90083, tol: 0.03, unit: "TeV", why: r`$s/2m_p$.`, calc: "13**2/(2*0.000938)" },
      { q: r`"Crossing" means that…`, o: ["beams cross at an angle", "two diagrams cancel", "an incoming particle can be traded for an outgoing antiparticle", "parity is broken"], a: 2, why: r`$e^+e^-\to\mu^+\mu^-$ and $e^-\mu^-\to e^-\mu^-$ share one amplitude.` },
    ],
    story: { y: 1935, t: "A particle predicted from a distance", x: r`Hideki Yukawa, 27 years old and not yet a doctor, asked why the nuclear force stops so suddenly outside the nucleus. If a messenger carries it, he reasoned, then the messenger must weigh about 200 times as much as an electron. In 1937 a particle of that weight was found, but it was the wrong one: the muon, which hardly notices nuclei. ("Who ordered that?" asked Isidor Rabi.) The true one, the pion, turned up in 1947.` },
  },
  "feynman-diagrams": {
    needs: ["qft/scattering-amplitudes-and-cross-sections"],
    simple: r`Richard Feynman found a way to do hard sums by drawing little pictures. A straight line is a matter particle. A wavy line is light. Where they meet, one is absorbed or given off.

Each picture is a recipe: every line and every corner stands for a factor, and you multiply them. Then you add up all pictures with the same particles going in and coming out.

Simple pictures matter most. Each extra pair of corners makes the contribution about a hundred times smaller, at least for electricity. So a few drawings often give an answer that is right to many digits.`,
    deeper: { t: "Loops count powers of ħ", x: r`Put $\hbar$ back: each vertex carries $1/\hbar$ and each propagator $\hbar$. A diagram with $V$ vertices and $I$ internal lines goes as $\hbar^{I-V}$, and the number of loops is $L = I-V+1$. So each loop costs one factor of $\hbar$: tree diagrams are the classical theory, loops are quantum corrections. The sum of connected diagrams is the logarithm of the sum of all of them, which is why vacuum bubbles cancel out of every measurable amplitude.` },
    worked: { q: r`In $\phi^4$ theory ($\tfrac{\lambda}{4!}\phi^4$), find the symmetry factor of the one-loop correction to the propagator.`, s: [r`One vertex, four legs. Join two of them to the outer lines: $4\times3=12$ ways.`, r`The other two legs join to each other: 1 way.`, r`$\tfrac{1}{4!}\times12 = \tfrac12$.`], a: r`The symmetry factor is 2: the loop looks the same when you flip it over.` },
    quiz: [
      { q: r`How many ways are there to pair up six fields in Wick's theorem?`, n: 15, tol: 0.001, why: r`$5\times3\times1$.`, calc: "5*3*1" },
      { q: r`How many loops does a connected diagram with 4 vertices and 5 internal lines have?`, n: 2, tol: 0.001, why: r`$L = I-V+1$.`, calc: "5-4+1" },
      { q: r`An internal line in a diagram stands for…`, o: ["a particle's real path", "a propagator", "a measured particle", "an energy level"], a: 1, why: r`The drawings are bookkeeping for terms in a series, not photographs.` },
      { q: r`Vacuum bubbles (pieces with no outer lines)…`, o: ["dominate the result", "must be added by hand", "violate energy conservation", "cancel in every measurable amplitude"], a: 3, why: r`They only change the overall normalisation of the vacuum.` },
    ],
    story: { y: 1948, t: "The Pocono meeting", x: r`At a mountain inn in Pennsylvania, Julian Schwinger filled a whole day with a brilliant, heavy calculation. Then Feynman showed his little drawings. Nobody understood them. Niels Bohr thought he had forgotten the uncertainty principle. It was Freeman Dyson, thinking on a night bus across Nebraska, who saw that Feynman's pictures and Schwinger's formulas were one and the same theory. Feynman later painted the diagrams on his van.` },
  },
  "photons-and-gauge-invariance": {
    needs: ["qft/field-quantization", "mechanics/charged-particles-and-spin-in-fields"],
    simple: r`To describe light, physicists use four numbers at every point of space. But light only has two independent ways to vibrate. So half of the description is padding: you can change it freely and nothing real changes. This freedom is called **gauge invariance**.

It sounds like a nuisance. It is really the deepest guide we have. Demand that the freedom exists, and it follows that there **must** be a photon, that it has no mass, and exactly how it pushes on charges.

All known forces have since been found by asking for a freedom of this kind.`,
    deeper: { t: "The Higgs loophole", x: r`Gauge invariance forbids a mass term $\tfrac12m^2A_\mu A^\mu$ for the photon. Julian Schwinger noticed that this does not forbid a **mass**. If the vacuum polarisation $\Pi(q^2)$ has a pole at $q^2=0$, the propagator $\tfrac{-i}{q^2(1-\Pi)}$ moves its own pole away from zero and the photon becomes massive, without losing gauge invariance. In two dimensions fermion loops do this on their own. In a superconductor the pole comes from the condensate, and the photon's mass is seen as the penetration depth. In the Standard Model, the Higgs field does the job.` },
    worked: { q: r`Show that $D_\mu\psi = (\partial_\mu+ieA_\mu)\psi$ transforms like $\psi$ under $\psi\to e^{i\alpha(x)}\psi$, $A_\mu\to A_\mu-\tfrac1e\partial_\mu\alpha$.`, s: [r`$\partial_\mu(e^{i\alpha}\psi) = e^{i\alpha}(\partial_\mu\psi+i\,\partial_\mu\alpha\,\psi)$.`, r`$ieA_\mu'\,e^{i\alpha}\psi = e^{i\alpha}(ieA_\mu-i\,\partial_\mu\alpha)\psi$.`, r`Add them: the $\partial_\mu\alpha$ terms cancel.`], a: r`$D_\mu\psi\to e^{i\alpha}D_\mu\psi$, so $\bar\psi\gamma^\mu D_\mu\psi$ is invariant.` },
    quiz: [
      { q: r`How many physical polarisations does a photon have?`, n: 2, tol: 0.001, why: r`Four components, minus one for the gauge condition, minus one for the leftover freedom.`, calc: "4-1-1" },
      { q: r`A massive spin-1 particle has how many?`, n: 3, tol: 0.001, why: r`$2s+1$: it can be at rest, so all directions are equal.`, calc: "3" },
      { q: r`The Ward identity says that replacing $\epsilon_\mu$ by the photon's momentum $k_\mu$ in an amplitude gives…`, o: ["infinity", "twice the amplitude", "zero", "the mass"], a: 2, why: r`This is current conservation, and it removes the unphysical polarisations.` },
      { q: r`Making a phase symmetry **local** requires…`, o: ["a new field that couples to the current", "a second electron", "a preferred frame", "a heavier photon"], a: 0, why: r`The gauge field $A_\mu$ compensates for the changing phase.` },
    ],
  },
  "tree-level-qed": {
    needs: ["qft/feynman-diagrams", "qft/photons-and-gauge-invariance", "qft/the-dirac-field"],
    simple: r`Now we use the machinery. Let an electron meet its antiparticle. They vanish into a flash of light, and out of it come two new particles, for example muons. The theory says how often this happens and in which directions they fly.

The same picture with quarks teaches us something wonderful. Compare how often quarks appear with how often muons do, and you can **count** the kinds of quarks. The answer only fits if each quark comes in three versions, called colours.

So by measuring a simple ratio you can look into a hidden property of matter.`,
    deeper: { t: "Reading the angular distribution", x: r`$1+\cos^2\theta$ is the sum of $(1+\cos\theta)^2$ and $(1-\cos\theta)^2$: the rotation functions $|d^1_{1,\pm1}|^2$ for a spin-1 state made along one axis and decaying along another. Spin-0 quarks would give $\sin^2\theta$ instead. At SLAC in 1975 the axis of two-jet events followed $1+\cos^2\theta$, which showed that quarks have spin ½. Near the $Z$ peak an extra term linear in $\cos\theta$ appears, because the $Z$ couples differently to left and right. From this forward–backward asymmetry one measures the weak mixing angle.` },
    worked: { q: r`Compute $R$ for energies where u, d, s, c and b quarks can be made.`, s: [r`Charges squared: u, c: $\tfrac49$ each; d, s, b: $\tfrac19$ each.`, r`Sum: $2\times\tfrac49+3\times\tfrac19 = \tfrac{11}9$.`, r`Multiply by 3 colours.`], a: r`$R = \tfrac{11}3\approx3.67$. Data near 30 GeV show about 3.9; the gluon correction $1+\alpha_s/\pi$ explains most of the rest.` },
    quiz: [
      { q: r`What is $R$ with only u, d and s quarks (three colours)?`, n: 2, tol: 0.001, why: r`$3(\tfrac49+\tfrac19+\tfrac19)$.`, calc: "3*(4/9+1/9+1/9)" },
      { q: r`What is $\sigma(e^+e^-\to\mu^+\mu^-)$ at $\sqrt s=10$ GeV, in nb?`, n: 0.868, unit: "nb", why: r`$86.8\ \text{nb}/s$ with $s$ in GeV².`, calc: "4*pi*alpha**2/(3*100)*0.3893794e6" },
      { q: r`The distribution $1+\cos^2\theta$ tells you that the final particles have spin…`, o: ["0", "½", "1", "2"], a: 1, why: r`Spin 0 would give $\sin^2\theta$.` },
      { q: r`Light scatters off a free electron at $90^\circ$. By how much does its wavelength grow, in pm?`, n: 2.426, unit: "pm", why: r`$\Delta\lambda = \tfrac{h}{m_ec}(1-\cos\theta)$.`, calc: "h/(me*c)*1e12" },
    ],
    story: { y: 1974, t: "The November revolution", x: r`On the same weekend two teams found a sharp peak at 3.1 GeV. Sam Ting's group on the East Coast called it J, Burton Richter's in California called it ψ. When they compared notes on the Monday, they realised that they had the same particle. It was made of a fourth quark, charm, that few had taken seriously. The particle still carries both names, J/ψ.` },
  },
  "functional-methods": {
    needs: ["mechanics/path-integrals", "qft/feynman-diagrams"],
    simple: r`Feynman's idea that a particle tries all paths also works for fields. Now you add up all possible **histories of the whole field**: every way it could wave and wiggle over all of space and time.

It sounds hopeless, but computers do it. They chop space and time into a grid and pick histories at random, giving preference to the likely ones. In this way the mass of the proton has been calculated from first principles, to within a few percent.

There is a bonus. With a mathematical twist, the same sum describes hot water, magnets and boiling: the physics of heat and the physics of particles share one language.`,
    deeper: { t: "The effective action", x: r`$W[J] = -i\ln Z[J]$ generates connected diagrams. Its Legendre transform $\Gamma[\phi] = W[J]-\int J\phi$ generates one-particle-irreducible ones, and $\delta\Gamma/\delta\phi=0$ is the exact quantum equation of motion. At one loop $\Gamma = S+\tfrac i2\mathrm{Tr}\ln S''$. For constant fields this is the **effective potential**. Coleman and Weinberg used it to show that quantum corrections alone can break a symmetry. Applied to the Higgs field with its measured mass, it says that our vacuum may be only metastable, with a lifetime vastly longer than the age of the universe.` },
    worked: { q: r`Use $Z(J) = \int dx\,e^{-\frac12ax^2+Jx}$ to find $\langle x^2\rangle$ and $\langle x^4\rangle$.`, s: [r`Complete the square: $Z(J) = Z(0)\,e^{J^2/2a}$.`, r`$\langle x^2\rangle = \partial_J^2e^{J^2/2a}\big|_0 = 1/a$.`, r`$\langle x^4\rangle = \partial_J^4e^{J^2/2a}\big|_0 = 3/a^2$.`], a: r`$1/a$ and $3/a^2$: three pairings, each worth $(1/a)^2$. This is Wick's theorem in one line.` },
    quiz: [
      { q: r`For a Gaussian with $\langle x^2\rangle=1$, what is $\langle x^6\rangle$?`, n: 15, tol: 0.001, why: r`$5\times3\times1$ pairings.`, calc: "15" },
      { q: r`The square of a Grassmann number θ is…`, n: 0, tol: 0.001, why: r`$\theta\theta=-\theta\theta$. It is Pauli's principle as algebra.`, calc: "0" },
      { q: r`Faddeev–Popov ghosts are…`, o: ["dark matter", "real particles with negative mass", "a bookkeeping device that removes gauge copies", "antiparticles"], a: 2, why: r`They appear only inside loops, never in a detector.` },
      { q: r`Which quantity in statistical mechanics plays the role of $\hbar$ after the turn to imaginary time?`, o: ["Volume", "Temperature", "Pressure", "Particle number"], a: 1, why: r`$e^{-S_E/\hbar}\leftrightarrow e^{-H/k_BT}$: both measure the size of fluctuations.` },
    ],
  },
  "radiative-corrections": {
    needs: ["qft/tree-level-qed"],
    simple: r`An electron is never alone. It keeps sending out light and catching it again, and the light keeps turning into pairs for a moment. This restless cloud changes its properties a little.

Its magnetism, for example, is about 0.1% stronger than Dirac's equation says. Theory and experiment agree on this number to about twelve digits. Nothing else in all of science has been checked so precisely.

The cloud also hides part of the electron's charge. If you look closer, through the cloud, the charge appears bigger.`,
    deeper: { t: "Why the infrared problem is not a problem", x: r`Loop corrections to electron scattering diverge as the photon energy goes to zero. So does the probability of giving off a very soft photon. Bloch and Nordsieck saw in 1937 that the two cancel in the only thing you can measure: the rate for scattering **plus any number of photons too soft for your detector**. The answer depends on the detector's threshold $\Delta E$ as $(\Delta E/E)^{\frac{2\alpha}\pi(\ln\frac{-q^2}{m^2}-1)}$. The probability of scattering with exactly **no** photon at all is zero.` },
    worked: { q: r`Schwinger's correction is $a_e = \alpha/2\pi$. Compute it and compare with the measured 0.00115965.`, s: [r`$\alpha = 1/137.036$.`, r`$a_e = 0.00729735/6.28319$.`], a: r`0.0011614, already right to 0.15%. The next term, $-0.328\,(\alpha/\pi)^2$, removes most of the difference.` },
    quiz: [
      { q: r`What is $\alpha/2\pi$?`, n: 0.0011614, tol: 0.005, why: r`Schwinger's number, engraved on his tombstone.`, calc: "alpha/(2*pi)" },
      { q: r`Moving closer to an electron, its effective charge…`, o: ["falls", "grows", "stays the same", "changes sign"], a: 1, why: r`You get inside the cloud of virtual pairs that screens it.` },
      { q: r`Infrared divergences cancel when you…`, o: ["use a finer lattice", "add the emission of soft photons", "give the electron spin 0", "remove loops"], a: 1, why: r`No detector can see photons of arbitrarily low energy.` },
      { q: r`What is α near the $Z$ mass, roughly?`, o: ["1/137", "1/100", "1/42", "1/128"], a: 3, why: r`Vacuum polarisation makes it run from 1/137 to about 1/128.` },
    ],
    story: { y: 1947, t: "Lamb and the train ride", x: r`Dirac's theory said that two states of hydrogen, 2s and 2p, have exactly the same energy. Using wartime radar know-how, Willis Lamb and Robert Retherford found a gap of about 1000 MHz. It was announced at a small meeting on Shelter Island. On the train back, Hans Bethe did the sum in rough form and got 1040. It was the moment when quantum field theory came back to life.` },
  },
  renormalization: {
    needs: ["qft/radiative-corrections"],
    simple: r`Early on, the theory of electrons and light gave a scandalous answer: infinity. The fix looked like cheating at first. The mass and charge in the formulas are not the ones you measure. Express everything through measured values, and the infinities drop out.

Today we see it in a kinder light. No theory is right down to the smallest distances. **Renormalisation** says that you can still make sharp predictions at large distances, because all the unknown small-scale physics hides in just a few numbers.

That is why you can describe water without knowing about quarks.`,
    deeper: { t: "Fermi's theory predicts its own end", x: r`Fermi's constant has dimension $G_F = 1.17\times10^{-5}\ \mathrm{GeV}^{-2}$, so by power counting his theory is not renormalisable. It works well at low energy, with corrections in powers of $G_FE^2$. The s-wave amplitude for $\nu e$ scattering grows as $G_Fs$ and breaks unitarity at $\sqrt s\sim600$ GeV. Something new had to happen before that, and it did: the $W$ boson at 80 GeV, with $G_F/\sqrt2 = g^2/8M_W^2$. General relativity stands in the same place today, with its limit at the Planck energy, $10^{19}$ GeV.` },
    worked: { q: r`Find the superficial degree of divergence of a QED diagram with $E_e$ outer electron and $E_\gamma$ outer photon lines, and list the divergent ones.`, s: [r`Count powers of momentum: $D = 4L-I_e-2I_\gamma$.`, r`Eliminate loops and inner lines: $D = 4-\tfrac32E_e-E_\gamma$.`, r`$D\ge0$ for: photon self-energy (2), electron self-energy (1), vertex (0), light-by-light (0), plus vacuum and odd-photon diagrams.`], a: r`Only a few types. Gauge symmetry softens the photon self-energy to a logarithm and makes light-by-light finite, and Furry's theorem removes odd photon numbers. What remains fits into the redefinition of mass, charge and fields.` },
    quiz: [
      { q: r`A coupling with mass dimension $-2$ makes a theory…`, o: ["finite", "renormalisable", "non-renormalisable", "free"], a: 2, why: r`Fermi's constant and Newton's constant are examples.` },
      { q: r`What mass dimension does the $\phi^4$ coupling have in four dimensions?`, n: 0, tol: 0.001, why: r`$[\mathcal L]=4$ and $[\phi]=1$, so $[\lambda]=0$: marginal.`, calc: "4-4*1" },
      { q: r`And the $\phi^6$ coupling in four dimensions?`, n: -2, tol: 0.001, why: r`$4-6=-2$: irrelevant at low energies.`, calc: "4-6" },
      { q: r`Why do the electron and the proton have exactly opposite charges after corrections?`, o: ["They have the same mass", "By fine-tuning", "The Ward identity: charge corrections come only from the photon", "Because of confinement"], a: 2, why: r`$Z_1=Z_2$, so the particle's own corrections cancel.` },
    ],
  },
  "the-renormalization-group": {
    needs: ["qft/renormalization"],
    simple: r`Look at a coastline from space, then from a plane, then from a hill. Details come and go, but some features look the same at every zoom. Physics can be studied in the same way: blur the picture a little, zoom out, and see how the rules change.

Most details fade away as you zoom out. Only a few things matter. This explains a puzzle: water at its critical point and a magnet at its Curie temperature behave according to **exactly** the same numbers, although they have nothing else in common.

It also tells us that the strength of a force depends on how closely you look.`,
    deeper: { t: "Fixed points and exponents", x: r`Near a fixed point $g^*$ the flow is linear: $\tfrac{dg_i}{d\ln b} = y_ig_i$. Couplings with $y_i>0$ are relevant and must be tuned to reach the critical point (temperature, field). Those with $y_i<0$ die out, and this is universality. The exponents follow, for example $\nu=1/y_t$. In $4-\epsilon$ dimensions Wilson and Fisher found a fixed point $\lambda^*\propto\epsilon$ and $\nu = \tfrac12+\tfrac\epsilon{12}+\dots$ for the Ising class: 0.583 at first order with $\epsilon=1$. Higher orders, properly resummed, reach the precise value 0.62997.` },
    worked: { q: r`With $\beta(\alpha) = \tfrac{2\alpha^2}{3\pi}$ for one charged lepton, find $\alpha(\mu)$ and the energy where it blows up.`, s: [r`$\dfrac{d\alpha}{d\ln\mu} = \dfrac{2\alpha^2}{3\pi}$ gives $\dfrac1{\alpha(\mu)} = \dfrac1{\alpha_0}-\dfrac{2}{3\pi}\ln\dfrac\mu{m}$.`, r`It vanishes when $\ln\tfrac{\mu}{m} = \tfrac{3\pi}{2\alpha_0} = 646$.`, r`$\mu = m\,e^{646}$.`], a: r`About $10^{280}$ times the electron mass, the "Landau pole": far beyond any scale where QED could still be trusted.` },
    quiz: [
      { q: r`$\beta(g)<0$ means that at high energy the coupling…`, o: ["grows", "vanishes slowly", "stays constant", "becomes imaginary"], a: 1, why: r`This is asymptotic freedom, as in QCD.` },
      { q: r`Universality means that…`, o: ["all materials are the same", "constants never change", "critical exponents depend only on dimension and symmetry", "all forces are equal"], a: 2, why: r`Irrelevant details flow away.` },
      { q: r`What does first order in ε give for ν of the 3D Ising model ($\epsilon=1$)?`, n: 0.5833, tol: 0.01, why: r`$\tfrac12+\tfrac1{12}$. The precise value is 0.630.`, calc: "0.5+1/12" },
      { q: r`$1/\alpha_s$ grows by $\tfrac{7}{2\pi}\ln(\mu_2/\mu_1)$ for six flavours. By how much when μ grows tenfold?`, n: 2.565, why: r`$\tfrac7{2\pi}\times2.303$.`, calc: "7/(2*pi)*ln(10)" },
    ],
    story: { y: 1971, t: "Slow and deep", x: r`Kenneth Wilson published so little that his department at Cornell worried about giving him a permanent post. Hans Bethe told them to trust him. Wilson was thinking about how physics at different scales hangs together, and in 1971 he explained phase transitions, a problem that had resisted for decades. He received the Nobel Prize alone, in 1982. He was also among the first to say that computers would become a third way of doing science.` },
  },
  "non-abelian-gauge-theory": {
    needs: ["qft/photons-and-gauge-invariance", "qft/functional-methods"],
    simple: r`Light carries no charge, so two beams of light pass straight through each other. Now imagine a kind of light that **does** carry charge. Its rays would pull on each other. The strong force, which holds quarks together, is like that.

This changes everything. When quarks are very close they hardly feel each other. When you pull them apart, the force does not fade. It stays as strong as the weight of several lorries. Before you can free a quark, the stretched field snaps and makes new ones.

So no one has ever seen a quark alone. And most of your weight is not the quarks themselves but the energy of this field.`,
    deeper: { t: "Why the vacuum of QCD anti-screens", x: r`$\beta_0 = 11-\tfrac23n_f$. The two parts have a simple physical meaning (Nielsen and Hughes). A colour field shifts the zero-point energies of the quanta in two ways: through their orbital motion, which screens, with weight $-\tfrac13$, and through their magnetic moments, which anti-screen, with weight $(2s)^2$. For a spin-1 gluon this gives $4-\tfrac13=\tfrac{11}3$ per polarisation pair, with the sign of a paramagnet. For spin-½ quarks, $1-\tfrac13=\tfrac23$ with the opposite sign, because fermion zero-point energies are negative. Spin wins as long as $n_f\le16$.` },
    worked: { q: r`The strong force between two quarks at large distance is about 1 GeV per fm. How strong is that in newtons, and in tonnes of weight?`, s: [r`1 GeV $=1.6\times10^{-10}$ J.`, r`Divide by $10^{-15}$ m: $1.6\times10^5$ N.`, r`Divide by $g = 9.8\ \mathrm{m/s^2}$: $1.6\times10^4$ kg.`], a: r`160 000 N, the weight of 16 tonnes, between two single particles.` },
    quiz: [
      { q: r`How many gluons are there?`, n: 8, tol: 0.001, why: r`$N^2-1$ for SU(3).`, calc: "3**2-1" },
      { q: r`What is $\beta_0 = 11-\tfrac23n_f$ for six flavours?`, n: 7, tol: 0.001, why: r`Positive, so QCD is asymptotically free.`, calc: "11-2/3*6" },
      { q: r`What makes gluons different from photons?`, o: ["They are massive", "They carry the charge they respond to", "They have spin 0", "They travel slower"], a: 1, why: r`Hence three- and four-gluon vertices.` },
      { q: r`Where does most of the proton's mass come from?`, o: ["The masses of its three quarks", "The Higgs field", "The energy of quarks and gluons", "Gravity"], a: 2, why: r`The light quark masses add up to only about 1%.` },
    ],
    story: { y: 1973, t: "A sign checked many times", x: r`David Gross at Princeton wanted to prove that no field theory can become free at short distances. With his student Frank Wilczek he checked the last remaining case, Yang–Mills theory. At Harvard, the student David Politzer did the same sum. After several sign errors were found and mended, all agreed: the sign was negative. The theory that was meant to be ruled out explained the strong force. The Nobel Prize followed in 2004.` },
  },
  "symmetry-breaking-and-the-higgs-mechanism": {
    needs: ["qft/photons-and-gauge-invariance", "qft/renormalization"],
    simple: r`Balance a pencil on its tip. The situation is perfectly symmetric: no direction is special. But the pencil must fall somewhere, and then one direction **is** special. The laws keep their symmetry, but the world does not.

The Higgs field did this in the first moment of the universe. It fell into a value that fills all of space evenly. Particles that feel it behave as if they had weight. Those that do not, like light, race on at full speed.

If you shake this field hard enough, it rings. That ringing is the **Higgs boson**, found at CERN in 2012 after a search of nearly fifty years.`,
    deeper: { t: "The no-lose theorem", x: r`Without a Higgs, the amplitude for scattering longitudinal $W$ bosons grows as $\mathcal M\sim s/v^2$. Unitarity limits the s-wave to $|a_0|\le\tfrac12$ or so, with $a_0 = s/16\pi v^2$ up to factors of order one. This fails around $\sqrt s\approx1.2$ TeV for $v=246$ GeV. The exchange of a Higgs cancels the growth if its mass is not above that scale. So the LHC, built to reach a few TeV between quarks, had to find either a Higgs or something stranger. That was the guarantee.` },
    worked: { q: r`From $v = (\sqrt2G_F)^{-1/2}$ and the measured $m_h=125$ GeV, find the Higgs self-coupling λ in $V=\lambda(|\phi|^2-v^2/2)^2$.`, s: [r`$v = (1.414\times1.166\times10^{-5})^{-1/2}$ GeV $=246$ GeV.`, r`$m_h^2 = 2\lambda v^2$.`, r`$\lambda = 125^2/(2\times246^2)$.`], a: r`$\lambda\approx0.13$, a weak coupling. Measuring it directly through pairs of Higgs bosons is a main goal of the coming years.` },
    quiz: [
      { q: r`What is the Higgs field's value $v$, in GeV?`, n: 246.2, tol: 0.01, unit: "GeV", why: r`$(\sqrt2G_F)^{-1/2}$.`, calc: "1/sqrt(sqrt(2)*1.1664e-5)" },
      { q: r`Breaking a continuous **global** symmetry always gives…`, o: ["a heavy particle", "a massless particle", "a new force", "a charged vacuum"], a: 1, why: r`Goldstone's theorem: rolling around the valley costs no energy.` },
      { q: r`When the broken symmetry is a **gauge** symmetry, the would-be Goldstone boson…`, o: ["becomes the gauge boson's third polarisation", "escapes to infinity", "becomes dark matter", "turns into a photon"], a: 0, why: r`The gauge boson "eats" it and becomes massive.` },
      { q: r`What value of λ follows from $m_h=125$ GeV and $v=246$ GeV?`, n: 0.129, tol: 0.03, why: r`$m_h^2/2v^2$.`, calc: "125**2/(2*246**2)" },
    ],
    story: { y: 1964, t: "Three papers in one summer", x: r`François Englert and Robert Brout in Brussels, Peter Higgs in Edinburgh, and Gerald Guralnik, Carl Hagen and Tom Kibble in London had the same idea within weeks. Higgs's second paper was first sent back. In the improved version he added a remark that the theory implies a new massive particle, and so it got his name. On 4 July 2012 he was in the hall at CERN when it was announced, and he wiped away a tear.` },
  },
  "the-standard-model": {
    needs: ["qft/symmetry-breaking-and-the-higgs-mechanism", "qft/non-abelian-gauge-theory"],
    simple: r`Everything you can touch is made of just three kinds of particle: two quarks and the electron. Add their heavier cousins, the ghostly neutrinos, the messengers of three forces and the Higgs, and you have the whole cast. This is the **Standard Model**, and it has passed every test on Earth for half a century.

Neutrinos have a trick. They change their type as they fly. A neutrino that left the Sun as one kind often arrives as another. That is only possible if they have mass, which nobody had expected.

The model is not the end. It says nothing about gravity, dark matter, or why there is more matter than antimatter.`,
    deeper: { t: "Three families and CP violation", x: r`A unitary $n\times n$ mixing matrix has $n^2$ real parameters. Of these, $2n-1$ phases can be absorbed into the quark fields. That leaves $\tfrac12n(n-1)$ angles and $\tfrac12(n-1)(n-2)$ phases. For two families there is one angle (Cabibbo's) and **no** phase, so no CP violation. For three there are three angles and one phase. Kobayashi and Maskawa saw this in 1973, when only three quarks were known, and concluded that there must be six. The size of the effect is the Jarlskog invariant $J\approx3\times10^{-5}$, far too small to explain the matter in the universe.` },
    worked: { q: r`Find the oscillation length of 1 GeV atmospheric neutrinos with $\Delta m^2=2.5\times10^{-3}\ \mathrm{eV^2}$.`, s: [r`$P = \sin^22\theta\,\sin^2(1.267\,\Delta m^2L/E)$ with $L$ in km and $E$ in GeV.`, r`A full period: $1.267\,\Delta m^2L/E=\pi$.`, r`$L = \pi/(1.267\times2.5\times10^{-3})$.`], a: r`About 990 km. Neutrinos made overhead (20 km) have no time to change. Those from the other side of the Earth (13 000 km) have changed many times.` },
    quiz: [
      { q: r`What is the oscillation length for 1 GeV and $2.5\times10^{-3}\ \mathrm{eV^2}$, in km?`, n: 992, tol: 0.02, unit: "km", why: r`$\pi E/(1.267\,\Delta m^2)$.`, calc: "pi/(1.267*2.5e-3)" },
      { q: r`$M_W/M_Z=\cos\theta_W$. With $80.4$ and $91.19$ GeV, what is $\sin^2\theta_W$?`, n: 0.2227, tol: 0.02, why: r`$1-(80.4/91.19)^2$.`, calc: "1-(80.4/91.1876)**2" },
      { q: r`How many CP-violating phases do three quark families allow?`, n: 1, tol: 0.001, why: r`$\tfrac12(n-1)(n-2)$.`, calc: "(3-1)*(3-2)/2" },
      { q: r`What does the Standard Model **not** explain?`, o: ["Radioactive beta decay", "The mass of the W", "Dark matter", "The binding of quarks"], a: 2, why: r`Nor gravity, nor the size of the matter–antimatter imbalance.` },
    ],
    story: { y: 1998, t: "A tank under a mountain", x: r`Fifty thousand tonnes of pure water, eleven thousand glass eyes, one kilometre under a Japanese mountain: that is Super-Kamiokande. In 1998 it showed that muon neutrinos from below were missing, compared with those from above. They had changed on the way through the Earth. Three years later a Canadian detector solved the forty-year-old puzzle of the Sun's missing neutrinos in the same way. Ray Davis, who had first counted too few, got his Nobel Prize at 88.` },
  },
  anomalies: {
    needs: ["qft/functional-methods", "qft/the-dirac-field"],
    simple: r`Sometimes a symmetry is perfect on paper and still fails in the quantum world. Nobody breaks it by hand. It gets lost when you try to handle infinitely many fluctuations at once. This is called an **anomaly**.

One consequence can be watched in the lab. A certain particle, the neutral pion, lives for only a tenth of a millionth of a billionth of a second, and falls apart into two flashes of light. Without the anomaly it would live much longer.

Anomalies are also a safety check. If they do not cancel, a theory is nonsense. In our world the electron and the quarks cancel each other perfectly.`,
    deeper: { t: "Spectral flow", x: r`Put massless fermions on a ring and slowly thread one flux quantum through it. The momenta $k_n = (2\pi/L)(n-\Phi/\Phi_0)$ all shift by one step. The spectrum at the end is the same as at the start, but each right-moving level has gone up by one and each left-moving one down. With a filled sea, one right-mover has come out of the vacuum and one left-mover has sunk into it: $\Delta N_R=+1$, $\Delta N_L=-1$. The total charge is conserved, the difference is not: $\partial_\mu j^{\mu5} = \tfrac{e}{\pi}E$. In 3+1 dimensions a magnetic field supplies such channels, which gives $\tfrac{e^2}{2\pi^2}\vec E\cdot\vec B$.` },
    worked: { q: r`Check that $\sum Q$ vanishes in one family of the Standard Model.`, s: [r`Up quark: $3\times\tfrac23=2$ (three colours).`, r`Down quark: $3\times(-\tfrac13)=-1$.`, r`Electron: $-1$; neutrino: 0.`], a: r`$2-1-1+0=0$. With two or four colours the sum would fail, and so would the theory (for these charges).` },
    quiz: [
      { q: r`The rate of $\pi^0\to\gamma\gamma$ is proportional to $N_c^2$. How much slower would it be with one colour instead of three?`, n: 9, tol: 0.002, why: r`$3^2$ (with the quark charges kept fixed).`, calc: "9" },
      { q: r`In Fujikawa's view the anomaly comes from…`, o: ["the classical action", "a heavy particle", "the measure of the path integral", "gravity"], a: 2, why: r`The action is symmetric; the sum over all fields is not.` },
      { q: r`An anomaly in a **gauge** symmetry is…`, o: ["useful", "fatal: the theory becomes inconsistent", "harmless", "always present"], a: 1, why: r`An anomaly of a **global** symmetry is allowed and has measurable effects.` },
      { q: r`What is $\sum Q$ over one family with three colours?`, n: 0, tol: 0.001, why: r`$3(\tfrac23-\tfrac13)-1$.`, calc: "3*(2/3-1/3)-1" },
    ],
  },
  "qft-foundations": {
    needs: ["qft/why-quantum-fields", "foundations/quantum-nonlocality"],
    simple: r`Is empty space really empty? According to field theory, no. Neighbouring regions of the vacuum are entangled with one another, everywhere and all the time.

This has a strange effect. If you float freely, the vacuum looks cold and dark. If you **accelerate**, it feels slightly warm. And at the edge of a black hole the same effect makes the hole glow, faintly, until after an unimaginable time it is gone.

Mathematicians are still working on a rigorous version of these theories. For one of the hardest questions there is a prize of a million dollars, not yet claimed.`,
    deeper: { t: "Why acceleration is warm", x: r`An observer with constant acceleration $a$ sees only a wedge of space-time. Let $K$ generate boosts, which are their time translations. The Bisognano–Wichmann theorem says that the vacuum, restricted to the wedge, is $\rho\propto e^{-2\pi K}$, a thermal state for every quantum field theory, interacting ones included. In the observer's own time this is $k_BT = \hbar a/2\pi c$. For 1 K you need $a = 2.5\times10^{20}\ \mathrm{m/s^2}$. Close to a black hole's horizon, staying in place **is** acceleration, and the temperature seen from far away is $T = \hbar c^3/8\pi GMk_B$.` },
    worked: { q: r`Find the Hawking temperature of a black hole with the mass of the Sun.`, s: [r`$T = \dfrac{\hbar c^3}{8\pi GMk_B}$ with $M = 1.99\times10^{30}$ kg.`, r`Numerator: $1.055\times10^{-34}\times2.69\times10^{25} = 2.84\times10^{-9}$.`, r`Denominator: $25.13\times6.67\times10^{-11}\times1.99\times10^{30}\times1.38\times10^{-23} = 4.61\times10^{-2}$.`], a: r`$6.2\times10^{-8}$ K, far colder than the 2.7 K of space, so such a hole takes in more than it gives off.` },
    quiz: [
      { q: r`What is the Hawking temperature of a one-solar-mass hole, in nK?`, n: 61.7, tol: 0.03, unit: "nK", why: r`$\hbar c^3/8\pi GMk_B$.`, calc: "hbar*c**3/(8*pi*G*1.989e30*kB)*1e9" },
      { q: r`What acceleration (in units of $10^{20}\ \mathrm{m/s^2}$) gives an Unruh temperature of 1 K?`, n: 2.466, unit: r`$\times10^{20}\ \mathrm{m/s^2}$`, why: r`$a = 2\pi ck_BT/\hbar$.`, calc: "2*pi*c*kB/hbar/1e20" },
      { q: r`Haag's theorem warns that…`, o: ["fields do not exist", "the interaction picture is not strictly defined in field theory", "particles are bosons", "causality fails"], a: 1, why: r`Free and interacting fields live in inequivalent representations. Regulators make the practical calculations safe.` },
      { q: r`A black hole that loses mass becomes…`, o: ["colder", "hotter", "larger", "electrically charged"], a: 1, why: r`$T\propto1/M$, so the end is a burst.` },
    ],
    story: { y: 1974, t: "Hawking did not believe it at first", x: r`Stephen Hawking set out to show that Jacob Bekenstein was wrong to give black holes an entropy. To his annoyance, his own calculation said that they radiate, at just the right temperature. When he presented it near Oxford, the chairman of the session called it nonsense. Within a few years everyone agreed with Hawking. Hawking wished for the formula of that temperature on his gravestone. It is there today, in Westminster Abbey.` },
  },
} satisfies Record<string, Learn>;
