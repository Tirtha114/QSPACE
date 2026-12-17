---
title: "Field Quantization"
key: "Field Quantization"
part: "qft"
order: 3
summary: "Quantising the Klein–Gordon field mode by mode: Fock space and particles, normal ordering, the Casimir effect, causality restored, the Feynman propagator, and antiparticles from complex fields."
plain: "Quantising a field means treating each of its vibration modes as a quantum harmonic oscillator. Each oscillator's energy steps then become particles: one step up in a given mode is one particle with that momentum. Particles appear and disappear naturally, antiparticles come for free, and measurements at points too far apart for light to connect them never interfere with each other."
refs: ["M. E. Peskin and D. V. Schroeder, *An Introduction to Quantum Field Theory* (Westview, 1995), ch. 2 (§2.3–2.4)", "M. D. Schwartz, *Quantum Field Theory and the Standard Model* (Cambridge, 2014), ch. 2 and 6", "T. Lancaster and S. J. Blundell, *Quantum Field Theory for the Gifted Amateur* (Oxford, 2014), ch. 11–12"]
labs: ["fock_casimir_lab"]
minutes: 6
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=field-quantization"
---
## Canonical quantisation

**Promote fields to operators.** Just as $[\hat x,\hat p] = i\hbar$ for a particle, impose at equal times

$$
[\phi(\mathbf x),\pi(\mathbf y)] = i\,\delta^3(\mathbf x - \mathbf y),\qquad [\phi(\mathbf x),\phi(\mathbf y)] = [\pi(\mathbf x),\pi(\mathbf y)] = 0 .
$$

Each point $\mathbf x$ is a separate "coordinate", and coordinates at different points commute.

**Expand in modes.** Each momentum mode is an oscillator of frequency $E_{\mathbf p} = \sqrt{\mathbf p^2 + m^2}$, with its own ladder operators:

$$
\phi(\mathbf x) = \int\frac{d^3p}{(2\pi)^3}\frac{1}{\sqrt{2E_{\mathbf p}}}\Big(a_{\mathbf p}\,e^{i\mathbf p\cdot\mathbf x} + a_{\mathbf p}^\dagger\,e^{-i\mathbf p\cdot\mathbf x}\Big),\qquad [a_{\mathbf p},a_{\mathbf q}^\dagger] = (2\pi)^3\delta^3(\mathbf p - \mathbf q) .
$$

(Compare $\hat x = \sqrt{\hbar/2m\omega}(\hat a + \hat a^\dagger)$ for one oscillator: the $1/\sqrt{2E_{\mathbf p}}$ plays the same role. The delta function is the continuum version of $[\hat a,\hat a^\dagger] = 1$.)

**The energy and momentum** become sums over oscillators:

$$
H = \int\frac{d^3p}{(2\pi)^3}\,E_{\mathbf p}\Big(a_{\mathbf p}^\dagger a_{\mathbf p} + \tfrac12[a_{\mathbf p},a_{\mathbf p}^\dagger]\Big),\qquad \mathbf P = \int\frac{d^3p}{(2\pi)^3}\,\mathbf p\,a_{\mathbf p}^\dagger a_{\mathbf p} .
$$


## Particles and Fock space

**The vacuum** $|0\rangle$ is the state with every oscillator in its ground state: $a_{\mathbf p}|0\rangle = 0$ for all $\mathbf p$.

**One particle.** The state $a_{\mathbf p}^\dagger|0\rangle$ has momentum $\mathbf p$ and energy $E_{\mathbf p} = \sqrt{\mathbf p^2 + m^2}$ above the vacuum. That is exactly a relativistic **particle of mass $m$**: the first rung of the oscillator ladder in mode $\mathbf p$.

**Many particles.** $a_{\mathbf p_1}^\dagger a_{\mathbf p_2}^\dagger\cdots|0\rangle$ has particles with momenta $\mathbf p_1,\mathbf p_2,\dots$ Since the $a^\dagger$ commute with each other, swapping two of them changes nothing: the state is automatically **symmetric**. Scalar quanta are **bosons**, with no separate symmetrisation postulate needed. The space of all such states is called **Fock space**. The [*Fock space and Casimir*](/qft/field-quantization/#lab-fock_casimir_lab) lab lets you add and remove quanta mode by mode.

**Normalisation.** A Lorentz-invariant choice is $|\mathbf p\rangle = \sqrt{2E_{\mathbf p}}\,a_{\mathbf p}^\dagger|0\rangle$, with $\langle\mathbf p|\mathbf q\rangle = 2E_{\mathbf p}(2\pi)^3\delta^3(\mathbf p - \mathbf q)$ and the invariant integration measure $\int\frac{d^3p}{(2\pi)^3\,2E_{\mathbf p}}$.

## Zero-point energy, normal ordering and the Casimir effect

**An infinite vacuum energy.** The commutator term in $H$ gives the vacuum an energy $\frac12\sum E_{\mathbf p}$ over all modes: every oscillator's zero-point energy $\frac12\hbar\omega$, added up over infinitely many modes. It is infinite.

**Throwing it away.** Absent gravity only energy **differences** are measured, so we drop it by **normal ordering**: write all $a^\dagger$ to the left of all $a$, $:\!H\!: = \int E_{\mathbf p}\,a_{\mathbf p}^\dagger a_{\mathbf p}$. Now the vacuum has energy exactly zero.

**But differences are physical: the Casimir effect.** Put two neutral conducting plates a distance $d$ apart. Between them only modes that fit (whole numbers of half-wavelengths) are allowed, so the sum of zero-point energies changes with $d$. The difference, carefully regulated, gives an **attractive pressure**:

$$
\frac FA = -\frac{\pi^2\hbar c}{240\,d^4} .
$$

At $d = 1$ μm that is about $1.3\times10^{-3}$ Pa, measured precisely by Lamoreaux in 1997. The empty space between the plates pulls them together. The [*Fock space and Casimir*](/qft/field-quantization/#lab-fock_casimir_lab) lab plots the force against distance.

Whether the absolute vacuum energy gravitates, and why the cosmological constant is so tiny compared with naive estimates, is the biggest unsolved fine-tuning problem in physics.

## Causality restored

In the Heisenberg picture the field depends on time too, and each mode just rotates its phase:

$$
\phi(x) = \int\frac{d^3p}{(2\pi)^3}\frac{1}{\sqrt{2E_{\mathbf p}}}\Big(a_{\mathbf p}\,e^{-ip\cdot x} + a_{\mathbf p}^\dagger\,e^{ip\cdot x}\Big)\Big|_{p^0 = E_{\mathbf p}} .
$$

**The leaky amplitude is still there.** The amplitude for a particle created at $y$ to be found at $x$ is

$$
D(x - y) = \langle0|\phi(x)\phi(y)|0\rangle = \int\frac{d^3p}{(2\pi)^3\,2E_{\mathbf p}}\,e^{-ip\cdot(x - y)},
$$

and it is **not** zero outside the light cone (it decays like $e^{-mr}$), just as in [*Why Quantum Fields*](/qft/why-quantum-fields/).

**But causality is about measurements.** Whether a measurement at $y$ can affect one at $x$ is decided by the **commutator**:

$$
[\phi(x),\phi(y)] = D(x - y) - D(y - x) .
$$

For spacelike separation, a Lorentz transformation can turn $x - y$ into $-(x - y)$, and $D$ is Lorentz invariant, so $D(x - y) = D(y - x)$ and **the commutator vanishes**. The particle's leak from $y$ to $x$ is exactly cancelled by the (anti)particle's leak from $x$ to $y$. Quantum fields cure the causality problem of one-particle relativistic quantum mechanics.

## The Feynman propagator

The **time-ordered** product puts the later field to the left: $\langle0|T\phi(x)\phi(y)|0\rangle$ equals $D(x - y)$ if $x^0 > y^0$ and $D(y - x)$ otherwise. Writing it as a four-dimensional integral (and doing the energy integral by contour integration) gives

$$
D_F(x - y) = \int\frac{d^4p}{(2\pi)^4}\,\frac{i\,e^{-ip\cdot(x - y)}}{p^2 - m^2 + i\epsilon} .
$$

It is a Green's function of the Klein–Gordon operator: $(\partial^2 + m^2)D_F = -i\delta^4(x - y)$.

**The $i\epsilon$** (a tiny positive number, taken to zero at the end) tells you how to step around the poles at $p^0 = \pm E_{\mathbf p}$. It makes positive energies travel forward in time and negative-energy solutions travel backward, which is the same as antiparticles travelling forward. $D_F$, in momentum space $\frac{i}{p^2 - m^2 + i\epsilon}$, is the **internal line of every Feynman diagram**.

## Complex fields and antiparticles

A complex scalar field needs **two** independent sets of ladder operators:

$$
\phi(x) = \int\frac{d^3p}{(2\pi)^3}\frac{1}{\sqrt{2E_{\mathbf p}}}\Big(a_{\mathbf p}\,e^{-ip\cdot x} + b_{\mathbf p}^\dagger\,e^{ip\cdot x}\Big),
$$

where $a^\dagger$ creates **particles** and $b^\dagger$ creates **antiparticles**, both of mass $m$.

**Charge.** The Noether charge of the phase symmetry becomes

$$
Q = \int\frac{d^3p}{(2\pi)^3}\Big(a_{\mathbf p}^\dagger a_{\mathbf p} - b_{\mathbf p}^\dagger b_{\mathbf p}\Big):
$$

particles carry charge $+1$, antiparticles $-1$. The field $\phi$ **lowers** the charge by one (destroying a particle **or** creating an antiparticle), and $\phi^\dagger$ raises it.

So antiparticles aren't an extra assumption: they are forced by combining relativity, causality and charge conservation.

**For spin-½ fields** the same steps must use **anticommutators** instead: commutators would give a Hamiltonian with no lowest energy. That is the field-theory root of the spin–statistics connection (next chapter).

<div class="takeaways">
<h6>Key takeaways</h6>

1. Each mode is an oscillator: $[a_{\mathbf p},a_{\mathbf q}^\dagger]=(2\pi)^3\delta^3(\mathbf p-\mathbf q)$, and $a^\dagger_{\mathbf p}|0\rangle$ is a particle of energy $\sqrt{\mathbf p^2+m^2}$.
2. Commuting creation operators make scalar quanta bosons automatically; multi-particle states live in Fock space.
3. Normal ordering removes the infinite vacuum energy; differences give the Casimir pressure $-\pi^2\hbar c/240d^4$.
4. Field commutators vanish outside the light cone: causality restored.
5. $D_F=\int\frac{i}{p^2-m^2+i\epsilon}$ is every internal line; complex fields bring antiparticles of opposite charge.

</div>
