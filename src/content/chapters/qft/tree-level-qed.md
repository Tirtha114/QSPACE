---
title: "Tree-Level QED"
key: "Tree-Level QED"
part: "qft"
order: 8
summary: "Quantum electrodynamics at lowest order: its Lagrangian and Feynman rules, trace technology, e⁺e⁻ → μ⁺μ⁻ worked through, counting quark colours with R, crossing, and Compton scattering."
plain: "Quantum electrodynamics (QED) is the theory of electrons and light. At lowest order its predictions come from drawing the simplest diagrams and doing some matrix algebra. The results describe how electrons and positrons annihilate into muons, how light bounces off electrons, and, through one simple ratio, how many colours quarks come in."
refs: ["M. E. Peskin and D. V. Schroeder, *An Introduction to Quantum Field Theory* (Westview, 1995), ch. 5", "M. D. Schwartz, *Quantum Field Theory and the Standard Model* (Cambridge, 2014), ch. 13", "O. Klein and Y. Nishina, Z. Phys. 52, 853 (1929)"]
labs: ["qed_processes_lab"]
minutes: 5
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=tree-level-qed"
---
## The QED Lagrangian and its rules

QED is the Dirac field with its derivative made covariant (previous chapter), plus Maxwell:

$$
\mathcal L_{\rm QED} = \bar\psi\big(i\gamma^\mu D_\mu - m\big)\psi - \tfrac14F_{\mu\nu}F^{\mu\nu},\qquad D_\mu = \partial_\mu + ieA_\mu .
$$

Expanding $D_\mu$, the interaction is $-e\bar\psi\gamma^\mu\psi A_\mu$: an electron line emits or absorbs a photon. The Feynman rules (Feynman gauge):

- **vertex**: $-ie\gamma^\mu$;
- **photon propagator**: $\dfrac{-ig_{\mu\nu}}{q^2 + i\epsilon}$; **electron propagator**: $\dfrac{i(\not p + m)}{p^2 - m^2 + i\epsilon}$;
- **external lines**: incoming electron $u(p)$, outgoing $\bar u(p)$; incoming positron $\bar v(p)$, outgoing $v(p)$; incoming photon $\epsilon_\mu$, outgoing $\epsilon_\mu^*$;
- conserve momentum at each vertex, integrate over loop momenta, $-1$ per closed fermion loop, relative minus signs between diagrams that differ by swapping identical fermions.

Spinor indices are multiplied along each fermion line, written **against** the direction of the arrow.

## Trace technology

Unpolarised cross sections need $\sum_{\rm spins}|\mathcal M|^2$. The spin sums of [*The Dirac Field*](/qft/the-dirac-field/) ($\sum u\bar u = \not p + m$, $\sum v\bar v = \not p - m$) turn products of spinors into **traces** of gamma matrices, which obey simple rules:

$$
\mathrm{tr}(\mathbb 1) = 4,\qquad \mathrm{tr}(\gamma^\mu\gamma^\nu) = 4g^{\mu\nu},\qquad \mathrm{tr}(\gamma^\mu\gamma^\nu\gamma^\rho\gamma^\sigma) = 4\big(g^{\mu\nu}g^{\rho\sigma} - g^{\mu\rho}g^{\nu\sigma} + g^{\mu\sigma}g^{\nu\rho}\big) .
$$

Traces of an **odd** number of gammas vanish, and $\mathrm{tr}(\gamma^\mu\gamma^\nu\gamma^\rho\gamma^\sigma\gamma^5) = -4i\epsilon^{\mu\nu\rho\sigma}$. Contraction identities like $\gamma^\mu\gamma_\mu = 4$ and $\gamma^\mu\not a\gamma_\mu = -2\not a$ finish the job.

All of these follow from $\{\gamma^\mu,\gamma^\nu\} = 2g^{\mu\nu}$ and the cyclic property of the trace ([*Operators and Matrices*](/foundations/operators-and-matrices/)). A computer can do them, but doing one by hand is how you learn what the answers mean.

## e⁺e⁻ → μ⁺μ⁻, worked through

**One diagram.** An electron $e^-(p)$ and positron $e^+(p')$ annihilate into a virtual photon with momentum $q = p + p'$, which turns into $\mu^-(k)$ and $\mu^+(k')$:

$$
i\mathcal M = \bar v(p')\,(-ie\gamma^\mu)\,u(p)\ \frac{-ig_{\mu\nu}}{q^2}\ \bar u(k)\,(-ie\gamma^\nu)\,v(k') .
$$

**Square, sum, trace.** Average over the 4 initial spin states, sum over final ones, and neglect masses. The traces give

$$
\frac14\sum_{\rm spins}|\mathcal M|^2 = \frac{8e^4}{s^2}\Big[(p\cdot k)(p'\cdot k') + (p\cdot k')(p'\cdot k)\Big] .
$$

**In the centre-of-mass frame**, each particle has energy $E = \sqrt s/2$, and with $\theta$ the angle between the electron and the muon: $p\cdot k = p'\cdot k' = E^2(1 - \cos\theta)$ and $p\cdot k' = p'\cdot k = E^2(1 + \cos\theta)$. Since $s = 4E^2$:

$$
\frac14\sum|\mathcal M|^2 = \frac{8e^4}{16E^4}E^4\Big[(1 - \cos\theta)^2 + (1 + \cos\theta)^2\Big] = e^4\big(1 + \cos^2\theta\big) .
$$

**The cross section** (using $d\sigma/d\Omega = |\mathcal M|^2/64\pi^2s$ for massless particles, and $e^2 = 4\pi\alpha$):

$$
\frac{d\sigma}{d\Omega} = \frac{\alpha^2}{4s}\big(1 + \cos^2\theta\big),\qquad \sigma = \frac{4\pi\alpha^2}{3s}\approx\frac{86.8\ \text{nb}}{s\ [\text{GeV}^2]} .
$$

**Why $1 + \cos^2\theta$?** For massless particles the photon's vector coupling only connects an electron and positron of **opposite helicity**, which together carry spin $\pm1$ along the beam. Angular momentum conservation then gives the two terms $(1\pm\cos\theta)^2$. The [*e⁺e⁻ → μ⁺μ⁻ and Compton*](/qft/tree-level-qed/#lab-qed_processes_lab) lab plots it.

## Counting the colours of quarks

Replace the muons by a quark–antiquark pair. The same diagram applies, with the quark's charge $Q_q$ (in units of $e$) at the second vertex, so the rate is multiplied by $Q_q^2$. And each quark comes in $N_c$ **colours**, each produced separately. Far from resonances, the ratio

$$
R = \frac{\sigma(e^+e^-\to\text{hadrons})}{\sigma(e^+e^-\to\mu^+\mu^-)} = N_c\sum_qQ_q^2
$$

counts colours. With $N_c = 3$:

- below charm ($u$, $d$, $s$: charges $\frac23$, $-\frac13$, $-\frac13$): $R = 3\big(\frac49 + \frac19 + \frac19\big) = 2$;
- above charm (add $c$, $\frac23$): $R = \frac{10}{3}$;
- above bottom (add $b$, $-\frac13$): $R = \frac{11}{3}$.

The data match these steps (with small QCD corrections). With $N_c = 1$ they would be three times too small. **Colour is measured, not just postulated.**

## Crossing and Compton scattering

**Crossing.** Move the positron to the final state as an electron, and the $\mu^+$ to the initial state as a $\mu^-$ ([*Scattering Amplitudes and Cross Sections*](/qft/scattering-amplitudes-and-cross-sections/)). The same function, with $s$ and $t$ swapped, gives **electron–muon scattering**:

$$
\frac14\sum|\mathcal M|^2 = \frac{2e^4}{t^2}\big(s^2 + u^2\big)\quad\text{(massless)} .
$$

The $1/t^2$ makes small momentum transfers dominate: the relativistic **Rutherford formula**.

**Compton scattering** $\gamma e^-\to\gamma e^-$ has two diagrams: the electron absorbs the photon then emits one, or emits then absorbs. In the electron's rest frame, with incoming photon energy $\omega$, outgoing $\omega'$ and scattering angle $\theta$:

$$
\frac{d\sigma}{d\cos\theta} = \frac{\pi\alpha^2}{m^2}\Big(\frac{\omega'}{\omega}\Big)^2\Big[\frac{\omega'}{\omega} + \frac{\omega}{\omega'} - \sin^2\theta\Big],\qquad \frac{1}{\omega'} - \frac1\omega = \frac{1 - \cos\theta}{m},
$$

the **Klein–Nishina formula** (1929). The second equation is Compton's wavelength shift.

- **Low energy** ($\omega\ll m$): $\omega'\approx\omega$ and it reduces to the classical **Thomson** cross section $\sigma_T = \frac{8\pi\alpha^2}{3m^2} = 0.665$ barn.
- **High energy**: the cross section falls like $\frac{2\pi\alpha^2}{s}\ln\frac{s}{m^2}$, and scattering becomes strongly forward.

Crossing Compton scattering gives pair annihilation $e^+e^-\to\gamma\gamma$.

<div class="takeaways">
<h6>Key takeaways</h6>

1. QED: vertex $-ie\gamma^\mu$; propagators $i(\not p+m)/(p^2-m^2)$ and $-ig_{\mu\nu}/q^2$.
2. Spin sums turn |M|² into traces of gamma matrices with simple rules.
3. $\sigma(e^+e^-\to\mu^+\mu^-)=4\pi\alpha^2/3s$ with angular shape $1+\cos^2\theta$ from helicity conservation.
4. $R=N_c\sum Q_q^2$ steps from 2 to 10/3 to 11/3: quarks come in three colours.
5. Crossing relates annihilation to scattering; Klein–Nishina gives Compton scattering, reducing to Thomson's 0.665 b at low energy.

</div>
