---
title: "Renormalization"
key: "Renormalization"
part: "qft"
order: 11
summary: "Which infinities appear and how they are absorbed: power counting, renormalisable versus non-renormalisable theories, counterterms, the universality of charge, and the effective-field-theory view."
plain: "Loop calculations produce infinities, but only in a few specific combinations. In a renormalisable theory all of them can be absorbed into a handful of measured numbers, like the electron's mass and charge, and every other prediction comes out finite. Theories where that fails are not wrong: they are approximations valid below some energy, and simply counting dimensions tells you which is which."
refs: ["M. E. Peskin and D. V. Schroeder, *An Introduction to Quantum Field Theory* (Westview, 1995), ch. 10 and §11.1", "M. D. Schwartz, *Quantum Field Theory and the Standard Model* (Cambridge, 2014), ch. 18–22", "S. Weinberg, Physica A 96, 327 (1979)"]
labs: ["counterterm_lab"]
minutes: 5
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=renormalization"
---
## Counting divergences

**The superficial degree of divergence** $D$ of a diagram is the power of loop momentum in the numerator minus the power in the denominator (counting $d^4\ell$ as four powers). $D\ge0$ means the integral diverges (logarithmically if $D = 0$); $D < 0$ means it converges.

For QED in four dimensions, a little bookkeeping (each loop gives 4 powers, each electron propagator $-1$, each photon propagator $-2$, and the numbers of lines and vertices are related) gives a formula depending only on the **external** lines:

$$
D = 4 - N_\gamma - \tfrac32N_e,
$$

where $N_\gamma$ and $N_e$ count external photons and electrons. Only a few amplitudes have $D\ge0$: the electron self-energy ($D = 1$), the photon self-energy ($D = 2$), the vertex ($D = 0$), and a couple of others that vanish by symmetry. **However complicated the diagram, its divergences sit in these few functions.**

## The rule: look at the coupling's dimension

In $d$ spacetime dimensions a scalar field has mass dimension $\frac{d-2}{2}$ and a fermion field $\frac{d-1}{2}$; the action must be dimensionless. That fixes the dimension of each coupling constant, and the dimension decides everything:

- **positive** dimension → **super-renormalisable**: only finitely many divergent diagrams (e.g. $\phi^3$ in 4D);
- **zero** dimension → **renormalisable**: finitely many divergent amplitudes (QED, $\phi^4$, Yang–Mills, all in 4D);
- **negative** dimension → **non-renormalisable**: divergences in ever more amplitudes as you go to higher orders (Fermi's theory of beta decay, $[G_F] = -2$; gravity, $[G] = -2$).

The reason: a coupling with negative dimension $-n$ must be multiplied by $E^n$ to make a dimensionless amplitude, so its effects **grow** with energy, and each order brings more powers of the loop momentum.

## Counterterms

**Rewrite the Lagrangian** in terms of the physical (renormalised) field, mass and coupling, plus correction terms called **counterterms**. For $\phi^4$ theory:

$$
\mathcal L = \tfrac12(\partial\phi_r)^2 - \tfrac12m^2\phi_r^2 - \tfrac{\lambda}{4!}\phi_r^4 + \tfrac12\delta_Z(\partial\phi_r)^2 - \tfrac12\delta_m\phi_r^2 - \tfrac{\delta_\lambda}{4!}\phi_r^4 .
$$

**Renormalisation conditions** define $m$ and $\lambda$ as physical, measured numbers: for example, "the propagator has its pole at $m$ with residue 1" and "the four-point amplitude equals $-i\lambda$ at a chosen kinematic point $s_0,t_0,u_0$". The counterterms are then fixed, order by order, to enforce these conditions, and **they cancel the divergences**.

**The result at one loop.** The four-point amplitude becomes

$$
i\mathcal M = -i\lambda - \frac{i\lambda^2}{32\pi^2}\int_0^1dx\Big[\ln\frac{m^2 - x(1 - x)s}{m^2 - x(1 - x)s_0} + (s\to t) + (s\to u)\Big] + \cdots
$$

**finite**, and depending on the energy only through slow logarithms. The physical prediction: the effective strength of the interaction changes slowly with energy. The [*Cutoffs and counterterms*](/qft/renormalization/#lab-counterterm_lab) lab shows the raw loop growing with the cutoff, and the renormalised amplitude not caring.

## Why charge is universal

QED needs three counterterm factors besides the mass: $Z_1$ (the vertex), $Z_2$ (the electron field) and $Z_3$ (the photon field). The **Ward identity** forces

$$
Z_1 = Z_2,
$$

so the physical charge is $e = \sqrt{Z_3}\,e_0$: **charge renormalisation comes entirely from the photon's vacuum polarisation**, which is the same for every charged particle. That is why the renormalised electron and proton charges stay exactly opposite, even though the proton is a complicated bound state of quarks and gluons whose own "dressing" is utterly different from the electron's.

## Non-renormalisable theories are effective theories

**Fermi's theory** of beta decay, $\mathcal L\supset\frac{G_F}{\sqrt2}\big(\bar\psi\gamma^\mu(1 - \gamma^5)\psi\big)^2$ with $G_F = 1.166\times10^{-5}$ GeV⁻², is non-renormalisable. Its amplitudes grow like $G_FE^2$ and would violate unitarity (probabilities above 1) around $E\sim G_F^{-1/2}\approx300$ GeV. Long before that, the theory gives way to the exchange of **W bosons**, with

$$
\frac{G_F}{\sqrt2} = \frac{g^2}{8m_W^2} .
$$

The four-fermion contact interaction was really a W propagator $\frac{1}{q^2 - m_W^2}\approx-\frac{1}{m_W^2}$ seen at low energy.

**The modern view.** A non-renormalisable coupling of size $1/\Lambda^n$ signals **new physics at the scale $\Lambda$**. Below it, the theory is a perfectly predictive **effective field theory**: corrections come as powers of $E/\Lambda$, and only finitely many terms are needed for any given accuracy. General relativity is a fine effective quantum theory below $\Lambda = M_{\rm Pl}$; the chiral Lagrangian of pions, with $\Lambda\sim4\pi f_\pi\approx1$ GeV, is another.

**Naturalness and the hierarchy problem.** In an effective theory, terms of dimension less than 4 are sensitive to the cutoff. A scalar mass gets corrections $\delta m^2\sim\frac{g^2}{16\pi^2}\Lambda^2$, so a light Higgs boson (125 GeV) with a very high cutoff requires a delicate cancellation. Fermion masses are protected by chiral symmetry and gauge boson masses by gauge symmetry; scalars have no such protection. This "hierarchy problem" motivates much of the search for physics beyond the Standard Model.

<div class="takeaways">
<h6>Key takeaways</h6>

1. QED: $D=4-N_\gamma-\frac32N_e$, so only a few amplitudes ever diverge.
2. The mass dimension of the coupling decides renormalisability: ≥ 0 good, < 0 effects grow with energy.
3. Counterterms fixed by renormalisation conditions cancel the divergences; predictions depend on energy only through logarithms.
4. The Ward identity gives Z₁ = Z₂, so charge renormalisation is universal.
5. Non-renormalisable theories are effective theories below a scale (Fermi → W boson); scalar masses raise the hierarchy problem.

</div>
