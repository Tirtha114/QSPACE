---
title: "Scattering Amplitudes and Cross Sections"
key: "Scattering Amplitudes and Cross Sections"
part: "qft"
order: 5
summary: "The dictionary between theory and experiment: the S-matrix, the LSZ formula, decay rates and cross sections from the amplitude, Mandelstam variables and crossing, Yukawa's force, and unitarity."
plain: "Experiments in particle physics count particles: how many come out, in which directions, with what energies. Theory produces a single complex number for each process, the amplitude. This chapter is the dictionary between the two: square the amplitude, multiply by how much room there is in momentum space for the outgoing particles, and divide by the flux of the incoming ones."
refs: ["M. E. Peskin and D. V. Schroeder, *An Introduction to Quantum Field Theory* (Westview, 1995), §4.5–4.6, §7.2–7.3", "M. D. Schwartz, *Quantum Field Theory and the Standard Model* (Cambridge, 2014), ch. 5–6 and 24", "S. Coleman, *Lectures of Sidney Coleman on Quantum Field Theory*, ch. 14–17"]
labs: ["mandelstam_lab"]
minutes: 5
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=scattering-amplitudes-and-cross-sections"
---
## The S-matrix

Prepare well-separated incoming particles in the far past, let them collide, and ask for the amplitude to find certain particles in the far future. These amplitudes form the **S-matrix** ("scattering matrix"), $\langle f|S|i\rangle$.

Most of the time nothing happens, so split off the identity: $S = \mathbb 1 + iT$. Momentum is always conserved, so the rest contains a delta function:

$$
\langle p_1p_2\cdots|\,iT\,|k_Ak_B\rangle = (2\pi)^4\,\delta^4\Big(k_A + k_B - \sum p_f\Big)\cdot i\mathcal M .
$$

$\mathcal M$, the **invariant matrix element** or **amplitude**, is what Feynman diagrams compute. It is Lorentz invariant, and its mass dimension is $4 - n$ for $n$ external particles, so for a $2\to2$ process it is a pure number.

## From correlation functions: the LSZ formula

Field theory naturally computes **time-ordered correlation functions** $\langle\Omega|T\phi(x_1)\cdots\phi(x_n)|\Omega\rangle$, where $|\Omega\rangle$ is the true vacuum. The **LSZ reduction formula** (Lehmann, Symanzik and Zimmermann) extracts scattering amplitudes from them: Fourier transform each point, and look at the **poles** that appear when an external momentum goes on shell,

$$
\prod_i\int d^4x_i\,e^{\pm ip_i\cdot x_i}\,\langle\Omega|T\phi(x_1)\cdots|\Omega\rangle\ \xrightarrow{\ p_i^2\to m^2\ }\ \prod_i\frac{i\sqrt Z}{p_i^2 - m^2 + i\epsilon}\ \langle p\cdots|S|k\cdots\rangle .
$$

**In words:** remove ("amputate") the propagator on each external leg, multiply by $\sqrt Z$ for each leg (the probability that the field creates exactly one particle), and put the momenta on shell. In diagram language: **the amplitude is the sum of amputated, connected diagrams.**

## Decay rates and cross sections

**Phase space.** The "room" for final particles is the Lorentz-invariant phase space,

$$
d\Pi_n = \prod_f\frac{d^3p_f}{(2\pi)^3\,2E_f}\ (2\pi)^4\,\delta^4\Big(P - \sum p_f\Big),
$$

all final momenta, each with the invariant measure, subject to energy-momentum conservation.

**The two master formulas.** A particle of mass $m_A$ decays, or two particles collide, with

$$
d\Gamma = \frac{1}{2m_A}\,|\mathcal M|^2\,d\Pi_n,\qquad d\sigma = \frac{1}{2E_A\,2E_B\,|v_A - v_B|}\,|\mathcal M|^2\,d\Pi_n .
$$

Rate = (amplitude squared) × (room to go), divided by the normalisation of the initial state; for a cross section, also divided by the flux $|v_A - v_B|$. This is Fermi's golden rule made relativistic.

**Two final particles, centre-of-mass frame.** The phase space integral simplifies to $\int d\Pi_2 = \int d\Omega\,\frac{|\mathbf p_f|}{16\pi^2E_{\rm cm}}$, giving

$$
\Big(\frac{d\sigma}{d\Omega}\Big)_{\rm cm} = \frac{1}{64\pi^2E_{\rm cm}^2}\,\frac{|\mathbf p_f|}{|\mathbf p_i|}\,|\mathcal M|^2,\qquad \Gamma(A\to1 + 2) = \frac{|\mathbf p|}{8\pi m_A^2}\,|\mathcal M|^2 .
$$

For unpolarised measurements, **average** $|\mathcal M|^2$ over initial spins and **sum** over final ones.

## Mandelstam variables and crossing

For a $2\to2$ process $1 + 2\to3 + 4$, define three Lorentz-invariant combinations:

$$
s = (p_1 + p_2)^2,\qquad t = (p_1 - p_3)^2,\qquad u = (p_1 - p_4)^2,\qquad s + t + u = \sum_im_i^2 .
$$

- $\sqrt s$ is the total **centre-of-mass energy**.
- $-t$ is the squared **momentum transfer** (small $|t|$ means a glancing collision).
- Only two of them are independent.

Amplitudes are functions of $s$ and $t$. A diagram where the exchanged particle carries momentum $p_1 + p_2$ is an "$s$-channel" diagram, one carrying $p_1 - p_3$ a "$t$-channel" diagram, and so on. The [*Mandelstam triangle*](/qft/scattering-amplitudes-and-cross-sections/#lab-mandelstam_lab) lab draws the physical regions of each channel.

**Crossing symmetry.** Move a particle from the initial state to the final state as its antiparticle, and the **same** function describes the new process with the variables relabelled. For example $e^+e^-\to\mu^+\mu^-$ and $e^-\mu^-\to e^-\mu^-$ are one function with $s$ and $t$ swapped.

## Example: Yukawa's nuclear force

Two nucleons exchange a scalar particle of mass $m_\phi$ (Feynman rules in the next chapter). For slow nucleons the amplitude is

$$
\mathcal M\approx\frac{g^2}{|\mathbf q|^2 + m_\phi^2},
$$

where $\mathbf q$ is the momentum transferred. Compare with the **Born approximation** of quantum mechanics ([*Scattering Theory*](/mechanics/scattering-theory/)), in which the amplitude is the Fourier transform of the potential. The potential whose Fourier transform is $1/(|\mathbf q|^2 + m^2)$ is $e^{-mr}/4\pi r$, so

$$
V(r) = -\frac{g^2}{4\pi}\,\frac{e^{-m_\phi r}}{r}:
$$

an **attractive force with range $1/m_\phi$**. That is Yukawa's 1935 explanation of the nuclear force: it is carried by a massive particle (the pion, with $1/m_\pi\approx1.4$ fm), which is why it is short-ranged. A massless exchanged particle (the photon) gives an infinite-range $1/r$ force: Coulomb's law.

## Unitarity and the optical theorem

Probabilities must add up to 1, so $S$ is unitary: $S^\dagger S = \mathbb 1$. With $S = \mathbb 1 + iT$ this means $-i(T - T^\dagger) = T^\dagger T$. Taking the forward matrix element ($i = f$):

$$
2\,\mathrm{Im}\,\mathcal M(k_1k_2\to k_1k_2) = \sum_f\int d\Pi_f\,|\mathcal M(k_1k_2\to f)|^2\quad\Longrightarrow\quad \mathrm{Im}\,\mathcal M(\text{forward}) = 2E_{\rm cm}|\mathbf p_{\rm cm}|\,\sigma_{\rm tot},
$$

the relativistic **optical theorem** (compare [*Scattering Theory*](/mechanics/scattering-theory/)). In diagram language, the imaginary part of a loop is the sum over the ways of **cutting** it into real, on-shell final states (the Cutkosky rules).

**Unstable particles.** Near its mass, an unstable particle's propagator becomes $\frac{i}{p^2 - m^2 + im\Gamma}$, where $\Gamma$ is its decay width. Squared, this gives the **Breit–Wigner resonance** peak, seen for instance as the Z boson at 91.19 GeV with width 2.50 GeV.

<div class="takeaways">
<h6>Key takeaways</h6>

1. $S=\mathbb 1+iT$ with $\langle f|iT|i\rangle=(2\pi)^4\delta^4(\cdot)\,i\mathcal M$; Feynman diagrams compute $\mathcal M$.
2. LSZ: amplitudes are amputated, connected diagrams with on-shell external legs.
3. $d\Gamma=|\mathcal M|^2d\Pi/2m_A$ and $d\sigma=|\mathcal M|^2d\Pi/(4E_AE_B|v_A-v_B|)$: amplitude squared × room ÷ flux.
4. Mandelstam s, t, u describe 2 → 2 kinematics; crossing relates processes with particles swapped for antiparticles.
5. Massive exchange gives the Yukawa potential of range 1/m; unitarity gives the optical theorem and Breit–Wigner peaks.

</div>
