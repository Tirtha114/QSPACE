---
title: "Scattering Theory"
key: "Scattering Theory"
part: "mechanics"
order: 17
summary: "Learning about forces by throwing things: cross sections, the scattering amplitude, partial waves and phase shifts, resonances, the optical theorem and the Born approximation."
plain: "Most of what we know about atoms, nuclei and particles comes from throwing things at them and watching where they go. Quantum scattering theory turns the pattern of what comes out into facts about the force. Two tools do most of the work: partial waves for slow particles, where only a few angular-momentum components matter, and the Born approximation for weak forces, where the answer is a Fourier transform of the potential."
refs: ["D. J. Griffiths and D. F. Schroeter, *Introduction to Quantum Mechanics*, 3rd ed. (Cambridge, 2018), ch. 10", "R. Shankar, *Principles of Quantum Mechanics*, 2nd ed. (Springer, 1994), ch. 19", "J. R. Taylor, *Scattering Theory*"]
labs: ["scattering_lab"]
minutes: 5
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=scattering-theory"
---
## Cross sections

Send a beam with **flux** $\mathcal L$ (particles per unit area per unit time) at a target. The number scattered per unit time into a small cone of solid angle $d\Omega$ is $dN = \mathcal L\,d\sigma$. This defines the **differential cross section** $d\sigma/d\Omega$; integrating over all directions gives the **total cross section** $\sigma$, which has units of area: the target's effective size for this beam.

**Classically**, a particle aimed with **impact parameter** $b$ (its miss distance) leaves at angle $\theta(b)$, and $\frac{d\sigma}{d\Omega} = \frac{b}{\sin\theta}\Big|\frac{db}{d\theta}\Big|$.

- Hard spheres of radius $R$: $\sigma = \pi R^2$, the geometric area.
- The Coulomb potential gives the **Rutherford formula**:

$$
\frac{d\sigma}{d\Omega} = \Big(\frac{q_1q_2}{16\pi\epsilon_0E}\Big)^2\frac{1}{\sin^4(\theta/2)} .
$$

Its fit to alpha-particle data in 1911 revealed that atoms have tiny, heavy nuclei: far more alphas bounced back at large angles than a spread-out atom could produce.

## The quantum set-up: the scattering amplitude

For a potential that dies off fast enough, look for energy eigenstates that, far away, are an **incoming plane wave plus an outgoing spherical wave**:

$$
\psi(\mathbf r)\ \xrightarrow{\ r\to\infty\ }\ A\Big[e^{ikz} + f(\theta,\phi)\,\frac{e^{ikr}}{r}\Big],\qquad E = \frac{\hbar^2k^2}{2m} .
$$

The $1/r$ makes the outgoing wave's intensity fall as $1/r^2$, so the number of particles through a sphere stays constant. All the physics is in the **scattering amplitude** $f$. Comparing the outgoing probability current through $d\Omega$ with the incoming flux:

$$
\frac{d\sigma}{d\Omega} = |f(\theta,\phi)|^2 .
$$


## Partial waves and phase shifts

For a central potential, break the incoming wave into pieces of definite angular momentum $l$ (Legendre polynomials $P_l(\cos\theta)$). Outside the potential, each piece is a free spherical wave, and the **only** thing the potential can do to it is shift its phase, by an amount $\delta_l$ called the **phase shift**. (It can't change its size, because probability must be conserved.)

Putting the pieces back together:

$$
f(\theta) = \frac1k\sum_{l=0}^\infty(2l + 1)\,e^{i\delta_l}\sin\delta_l\,P_l(\cos\theta),\qquad \sigma = \frac{4\pi}{k^2}\sum_{l=0}^\infty(2l + 1)\sin^2\delta_l .
$$

**The unitarity bound.** Since $\sin^2\delta_l\le1$, each partial wave contributes at most $4\pi(2l + 1)/k^2$.

**Low energy means few waves.** A particle with angular momentum $l\hbar$ passes the centre at distance about $l/k$. For a potential of range $a$, only $l\lesssim ka$ feel it. At low energy ($ka\ll1$) only the **s-wave** ($l = 0$) scatters, and the scattering is the same in all directions.

**Hard sphere at low energy.** The wave can't enter the sphere, which gives $\delta_0 = -ka$, so $\sigma\approx4\pi a^2$: **four times** the classical area. Long waves "feel" the whole sphere, edges and all.

**Resonances.** If a phase shift rises quickly through $\pi/2$ near some energy $E_r$, $\sin^2\delta_l$ hits its maximum and the cross section peaks with the **Breit–Wigner** shape,

$$
\sigma_l\propto\frac{\Gamma^2/4}{(E - E_r)^2 + \Gamma^2/4} .
$$

The particle is briefly caught in a nearly bound state that lives for about $\hbar/\Gamma$. The opposite effect, a phase shift passing through $\pi$ so that $\sigma$ nearly vanishes, makes slow electrons pass almost freely through argon atoms (the **Ramsauer–Townsend effect**). The [*Phase shifts and resonances*](/mechanics/scattering-theory/#lab-scattering_lab) lab shows both.

## The optical theorem

Set $\theta = 0$ in the partial-wave sum. Since $P_l(1) = 1$ and $\mathrm{Im}(e^{i\delta}\sin\delta) = \sin^2\delta$:

$$
\mathrm{Im}\,f(0) = \frac1k\sum_l(2l + 1)\sin^2\delta_l = \frac{k}{4\pi}\sigma_{\rm tot}\qquad\Longrightarrow\qquad \sigma_{\rm tot} = \frac{4\pi}{k}\,\mathrm{Im}\,f(0) .
$$

**The physical reason** is conservation of probability: whatever is scattered out of the beam must be missing from straight ahead, and that "shadow" is produced by interference between the incident wave and the forward-scattered wave. The theorem holds in general (with absorption too) and reappears in quantum field theory as a consequence of the unitarity of the S-matrix.

## The Born approximation

**An exact rewriting.** The Schrödinger equation can be turned into an integral equation (the **Lippmann–Schwinger equation**) using the Green's function of $\nabla^2 + k^2$:

$$
\psi(\mathbf r) = e^{i\mathbf k\cdot\mathbf r} - \frac{m}{2\pi\hbar^2}\int\frac{e^{ik|\mathbf r - \mathbf r'|}}{|\mathbf r - \mathbf r'|}\,V(\mathbf r')\,\psi(\mathbf r')\,d^3r' .
$$

**The approximation.** If $V$ is weak, the wave inside the integral is barely different from the incoming plane wave, so replace $\psi$ there by $e^{i\mathbf k\cdot\mathbf r'}$. Far away, this gives the **first Born approximation**:

$$
f(\mathbf k',\mathbf k)\approx-\frac{m}{2\pi\hbar^2}\int e^{-i\mathbf q\cdot\mathbf r'}\,V(\mathbf r')\,d^3r',\qquad \mathbf q = \mathbf k' - \mathbf k,\qquad |\mathbf q| = 2k\sin\frac\theta2 .
$$

**The amplitude is the Fourier transform of the potential at the momentum transfer** $\hbar\mathbf q$.

**Example: the Yukawa potential** $V = \beta e^{-\mu r}/r$ (the force carried by a massive particle). Its Fourier transform gives

$$
f = -\frac{2m\beta}{\hbar^2(\mu^2 + q^2)} .
$$

Set $\mu\to0$ and $\beta = q_1q_2/4\pi\epsilon_0$: this reproduces the **Rutherford formula exactly**. Iterating the integral equation gives the Born series, the non-relativistic ancestor of Feynman diagrams, and the factor $1/(\mu^2 + q^2)$ is the **propagator** of the exchanged particle of mass $\mu\hbar/c$ (Part III).

<div class="takeaways">
<h6>Key takeaways</h6>

1. $d\sigma/d\Omega=|f|^2$, where $f$ multiplies the outgoing spherical wave $e^{ikr}/r$.
2. Partial waves: $\sigma=\frac{4\pi}{k^2}\sum(2l+1)\sin^2\delta_l$; at low energy only l = 0 matters (hard sphere: 4πa²).
3. Resonances: a phase shift rising through π/2 gives a Breit–Wigner peak and a state living ħ/Γ.
4. Optical theorem: $\sigma_{\rm tot}=\frac{4\pi}{k}{\rm Im}\,f(0)$, from conservation of probability.
5. Born approximation: the amplitude is the Fourier transform of the potential at the momentum transfer; Yukawa gives the exchange propagator.

</div>
