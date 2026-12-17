---
title: "Radiative Corrections"
key: "Radiative Corrections"
part: "qft"
order: 10
summary: "One-loop QED: the tools for loop integrals, Schwinger's anomalous magnetic moment, vacuum polarisation and the running of α, the electron's self-energy, and infrared divergences."
plain: "Beyond the simplest diagrams, virtual particles can appear and disappear in loops. Their effects are small but measurable: the electron's magnet is 0.1% stronger than Dirac predicted, and electric charge looks stronger at short distances. The calculations meet infinities, and learning how they cancel or get absorbed into measured numbers is the heart of the subject."
refs: ["M. E. Peskin and D. V. Schroeder, *An Introduction to Quantum Field Theory* (Westview, 1995), ch. 6–7", "M. D. Schwartz, *Quantum Field Theory and the Standard Model* (Cambridge, 2014), ch. 16–18, 20", "J. Schwinger, Phys. Rev. 73, 416 (1948)"]
labs: ["g2_lab", "running_coupling_lab"]
minutes: 5
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=radiative-corrections"
---
## Tools for loop integrals

A loop diagram contains an integral over a momentum $\ell$ that momentum conservation doesn't fix. Three tricks turn any such integral into a standard form.

**1. Feynman parameters** combine denominators into one:

$$
\frac{1}{AB} = \int_0^1\frac{dx}{\big[xA + (1 - x)B\big]^2} .
$$

(Check: do the $x$ integral; you get $\frac{1}{B - A}\big[\frac1A - \frac1B\big] = \frac{1}{AB}$.) After shifting $\ell$ to complete the square, the denominator becomes $(\ell^2 - \Delta)^n$ with $\Delta$ depending on the external momenta and masses.

**2. Wick rotation**: $\ell^0 = i\ell_E^0$ turns the Minkowski integral into a Euclidean one, where $\ell^2\to-\ell_E^2$ is negative-definite and the integral behaves.

**3. Dimensional regularisation**: do the integral in $d$ dimensions, where it converges, then let $d\to4$:

$$
\int\frac{d^d\ell}{(2\pi)^d}\,\frac{1}{(\ell^2 - \Delta)^n} = \frac{(-1)^n\,i}{(4\pi)^{d/2}}\,\frac{\Gamma(n - \frac d2)}{\Gamma(n)}\Big(\frac1\Delta\Big)^{n - d/2} .
$$

With $d = 4 - 2\epsilon$, divergences show up as poles $\Gamma(\epsilon)\approx\frac1\epsilon - \gamma_E$. Dimensional regularisation keeps gauge invariance intact, which is why it is the standard choice.

## The electron's magnetic moment

**Form factors.** The full electron–photon vertex between two real electrons can only have two possible structures, by Lorentz invariance and the Ward identity:

$$
\Gamma^\mu(p',p) = \gamma^\mu F_1(q^2) + \frac{i\sigma^{\mu\nu}q_\nu}{2m}F_2(q^2),\qquad F_1(0) = 1 .
$$

$F_1$ describes the charge; $F_2$ is an extra magnetic coupling. The magnetic moment's g-factor is $g = 2\big[F_1(0) + F_2(0)\big] = 2 + 2F_2(0)$. Dirac's equation alone gives $F_2 = 0$, i.e. $g = 2$.

**The one-loop correction.** A virtual photon exchanged across the vertex (one loop) gives a **finite** $F_2$. Schwinger's famous result (1948):

$$
F_2(0) = \frac{\alpha}{2\pi}\quad\Rightarrow\quad a_e = \frac{g - 2}{2}\approx\frac{1}{2\pi\times137.036} = 0.001161 .
$$

**The most precise test in physics.** Carried to five loops (thousands of diagrams) and compared with measurements of a single electron held in a Penning trap, theory and experiment agree to about **one part in $10^{12}$**. The [*g − 2, order by order*](/qft/radiative-corrections/#lab-g2_lab) lab adds the terms one at a time.

## Vacuum polarisation: charge grows at short distance

**Screening.** A photon can briefly turn into a virtual electron–positron pair and back. Around a charge, these virtual pairs line up like the molecules of a dielectric, partly **screening** it. The corrected photon propagator is $\frac{-ig_{\mu\nu}}{q^2(1 - \Pi(q^2))}$, and for momentum transfers much larger than the electron mass:

$$
\alpha_{\rm eff}(q^2) = \frac{\alpha}{1 - \dfrac{\alpha}{3\pi}\ln\dfrac{-q^2}{A\,m^2}},\qquad A = e^{5/3} .
$$

**Reading it.** A larger momentum transfer means probing a shorter distance, getting inside the screening cloud and seeing more of the bare charge: $\alpha$ **grows**. Including all charged particles, it rises from $1/137$ at atomic scales to about $1/128$ at the Z mass (91 GeV). The [*Running couplings*](/qft/the-renormalization-group/#lab-running_coupling_lab) lab plots it.

**In atoms.** The same effect at atomic distances (the Uehling potential) lowers hydrogen's $2s$ level and contributes $-27$ MHz to the 1058 MHz **Lamb shift** between $2s_{1/2}$ and $2p_{1/2}$. Most of the shift comes from the electron's self-energy (next section).

## The self-energy and the electron's mass

An electron can emit and reabsorb a virtual photon. This **self-energy** $\Sigma(p)$ shifts where the propagator has its pole:

$$
\frac{i}{\not p - m_0 - \Sigma(\not p)},\qquad m = m_0 + \delta m,\qquad \delta m\approx\frac{3\alpha}{4\pi}\,m\,\ln\frac{\Lambda^2}{m^2},
$$

with $\Lambda$ a momentum cutoff and $m_0$ the "bare" mass in the Lagrangian.

**Two things to notice.**
- The divergence is only **logarithmic** in $\Lambda$, and **proportional to $m$**. That's because of chiral symmetry: if $m_0$ were zero, nothing could generate a mass. (Classically, the self-energy of a point charge diverges much worse, linearly.)
- What we measure is $m$, not $m_0$. Once every prediction is written in terms of the measured $m$, **the cutoff disappears**. This is renormalisation in miniature.

The residue of the pole, $Z_2$, is the field-strength factor used in the LSZ formula.

## Infrared divergences and soft photons

The vertex correction also diverges at **small** loop momentum, because the photon is massless. The cure is physical: no detector can see photons softer than its resolution $E_{\min}$. So the measured cross section must include scattering **plus** emission of undetectable soft photons (**bremsstrahlung**). That emission probability diverges at low photon energy with the **opposite** sign, and the sum is finite (Bloch and Nordsieck):

$$
\frac{d\sigma}{d\Omega}\Big|_{\rm measured}\approx\frac{d\sigma}{d\Omega}\Big|_0\Big[1 - \frac\alpha\pi\ln\frac{-q^2}{m^2}\ln\frac{-q^2}{E_{\min}^2} + \cdots\Big] .
$$

The double logarithm (a **Sudakov logarithm**) means the probability of scattering **without** radiating falls at high energy; summing all orders makes it an exponential.

**The general lesson** (Kinoshita, Lee and Nauenberg): infrared divergences cancel in quantities that are "inclusive" enough, i.e. that don't try to distinguish things no detector could. In the strong force this leads to the concept of **jets**: you measure sprays of particles, not individual quarks.

<div class="takeaways">
<h6>Key takeaways</h6>

1. Feynman parameters, Wick rotation and dimensional regularisation reduce any loop to a standard integral.
2. Schwinger: $a_e=\alpha/2\pi\approx0.001161$; QED matches experiment to about $10^{-12}$.
3. Vacuum polarisation screens charge, so α grows at short distance: 1/137 → 1/128 at the Z mass.
4. The electron's mass shift is logarithmic and absorbed into the measured mass; the cutoff then disappears.
5. Infrared divergences cancel between virtual corrections and unobservable soft radiation (leading to jets in QCD).

</div>
