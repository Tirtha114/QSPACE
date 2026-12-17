---
title: "The Dirac Equation"
key: "The Dirac Equation"
part: "mechanics"
order: 18
summary: "Relativistic quantum mechanics of the electron: why the Klein–Gordon equation fails, how gamma matrices arise, spin and g = 2 for free, exact hydrogen fine structure, and antiparticles."
plain: "Dirac wanted a quantum wave equation that respects relativity and keeps probabilities positive. Taking the 'square root' of Einstein's energy formula forced him to use four-component wavefunctions. Out came, without being put in, the electron's spin, its magnetic moment, the fine structure of hydrogen, and a prediction of antimatter, found four years later."
refs: ["R. Shankar, *Principles of Quantum Mechanics*, 2nd ed. (Springer, 1994), ch. 20", "J. D. Bjorken and S. D. Drell, *Relativistic Quantum Mechanics*, ch. 1–5", "P. A. M. Dirac, Proc. R. Soc. Lond. A 117, 610 (1928)"]
labs: ["dirac_lab"]
minutes: 5
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=the-dirac-equation"
---
## Why the obvious relativistic equation fails

Einstein's energy–momentum relation is $E^2 = p^2c^2 + m^2c^4$. Turning $E$ and $\mathbf p$ into operators ($E\to i\hbar\partial_t$, $\mathbf p\to-i\hbar\nabla$) gives the **Klein–Gordon equation**:

$$
\Big(\frac{1}{c^2}\frac{\partial^2}{\partial t^2} - \nabla^2 + \frac{m^2c^2}{\hbar^2}\Big)\psi = 0 .
$$

**Two problems.**
1. It is **second order in time**, so its conserved density turns out to be $\rho\propto\mathrm{Im}(\psi^*\partial_t\psi)$, which **can be negative**. That can't be a probability.
2. It has solutions with **negative energy**, $E = -\sqrt{p^2c^2 + m^2c^4}$.

So it can't be a one-particle wave equation with a probability interpretation. (In quantum field theory it becomes a perfectly good equation for a field; see [*Classical Fields*](/qft/classical-fields/).) Dirac wanted an equation **first order in time**, like Schrödinger's, and therefore, to treat space and time alike as relativity demands, also first order in space.

## Taking the square root: gamma matrices

**The guess.** Look for an equation of the form

$$
i\hbar\frac{\partial\psi}{\partial t} = \big(c\,\boldsymbol\alpha\cdot\hat{\mathbf p} + \beta mc^2\big)\psi,
$$

with some unknown coefficients $\alpha_1,\alpha_2,\alpha_3,\beta$.

**The requirement.** Applying the operator twice must give Einstein's relation, $E^2 = c^2p^2 + m^2c^4$. Squaring $(c\,\boldsymbol\alpha\cdot\mathbf p + \beta mc^2)$ and comparing term by term, the cross terms must cancel and the squares must be 1:

$$
\alpha_i\alpha_j + \alpha_j\alpha_i = 2\delta_{ij},\qquad \alpha_i\beta + \beta\alpha_i = 0,\qquad \beta^2 = 1 .
$$

**No ordinary numbers do this** (numbers commute, so $\alpha_i\beta + \beta\alpha_i = 2\alpha_i\beta$ can't vanish). They must be matrices that **anticommute**, like the Pauli matrices. But there are four of them, and the smallest matrices that work are $4\times4$. So $\psi$ must have **four components**.

**Covariant form.** Define $\gamma^0 = \beta$ and $\gamma^i = \beta\alpha_i$, and use units with $\hbar = c = 1$. The equation becomes

$$
\big(i\gamma^\mu\partial_\mu - m\big)\psi = 0,\qquad \{\gamma^\mu,\gamma^\nu\} = 2\eta^{\mu\nu},
$$

where repeated indices are summed over $\mu = 0,1,2,3$ and $\eta^{\mu\nu} = \mathrm{diag}(1,-1,-1,-1)$ is the spacetime metric. Now the density $\rho = \psi^\dagger\psi$ is **positive**, and $j^\mu = \bar\psi\gamma^\mu\psi$ (with $\bar\psi = \psi^\dagger\gamma^0$) is a conserved four-current. Problem 1 is solved.

## Spin comes for free

**At rest** the equation splits: two components with $E = +mc^2$ and two with $E = -mc^2$. The **doubling inside each pair** is spin.

**The proof that spin must be there.** Orbital angular momentum alone is **not** conserved by the Dirac Hamiltonian:

$$
[\hat H,\hat{\mathbf L}] = -i\hbar c\,\boldsymbol\alpha\times\hat{\mathbf p}\neq0 .
$$

But adding a spin-½ term fixes it exactly:

$$
\hat{\mathbf J} = \hat{\mathbf L} + \frac\hbar2\boldsymbol\Sigma,\qquad \boldsymbol\Sigma = \begin{pmatrix}\boldsymbol\sigma & 0\\ 0 & \boldsymbol\sigma\end{pmatrix},\qquad [\hat H,\hat{\mathbf J}] = 0 .
$$

The electron **must** carry an intrinsic angular momentum $\hbar/2$ for rotational symmetry to hold. Spin is a consequence of combining quantum mechanics with relativity, not an extra assumption.

## Magnetism, g = 2 and hydrogen

**Couple to fields** by minimal coupling, $\hat{\mathbf p}\to\hat{\mathbf p} - q\mathbf A$, and take the slow-electron limit by eliminating the two small components. To leading order this gives the **Pauli equation**:

$$
i\hbar\frac{\partial\phi}{\partial t} = \Big[\frac{(\hat{\mathbf p} - q\mathbf A)^2}{2m} + q\phi_{\rm el} - \frac{q\hbar}{2m}\boldsymbol\sigma\cdot\mathbf B\Big]\phi .
$$

The last term is a magnetic moment with **g = 2 exactly**, a number that had to be put in by hand before Dirac. (Quantum electrodynamics adds the small correction $g - 2 = \alpha/\pi + \cdots$, Part III.) The next order of the expansion produces the relativistic kinetic correction, spin–orbit coupling with the correct Thomas factor, and the Darwin term: all of hydrogen's fine structure.

**The exact hydrogen spectrum.** The Dirac equation with the Coulomb potential can be solved exactly:

$$
E_{nj} = mc^2\Bigg[1 + \Bigg(\frac{\alpha}{n - j - \frac12 + \sqrt{(j + \frac12)^2 - \alpha^2}}\Bigg)^2\Bigg]^{-1/2} .
$$

Expanded in the small number $\alpha\approx1/137$, it gives the rest energy $mc^2$, then the Bohr levels $-13.6\ \text{eV}/n^2$, then exactly the fine-structure formula of perturbation theory.

## Negative energies and antimatter

Problem 2 remains: the equation has states with $E = -\sqrt{p^2c^2 + m^2c^4}$, and an electron should be able to fall into them forever, emitting endless radiation.

**Dirac's sea (1930).** Suppose all the negative-energy states are already **filled**. The Pauli principle then forbids electrons from falling in. A missing electron in the sea, a **hole**, behaves like a particle with **positive energy and positive charge**. Dirac predicted it; Anderson found it in cosmic rays in 1932: the **positron**, the first antiparticle.

**Puzzles that point beyond.** The one-particle theory has more strange features:
- the **Klein paradox**: a potential step higher than $2mc^2$ seems to reflect more than it receives (more comes back than goes in);
- **Zitterbewegung**: the position of a free electron trembles at frequency $2mc^2/\hbar$, from interference between positive- and negative-energy parts;
- you can't localise a particle to less than its Compton wavelength $\hbar/mc$ without creating particle–antiparticle pairs.

They all say the same thing: **at relativistic energies, the number of particles is not fixed.** The consistent framework is a quantum **field** theory, in which $\psi$ becomes an operator that creates electrons and destroys positrons. The [*Klein paradox and Zitterbewegung*](/mechanics/the-dirac-equation/#lab-dirac_lab) lab shows both effects, and Part III starts from here (chapter [*The Dirac Field*](/qft/the-dirac-field/)).

<div class="takeaways">
<h6>Key takeaways</h6>

1. The Klein–Gordon equation has no positive probability density and has negative energies; Dirac's first-order equation fixes the first.
2. Squaring must give $E^2=p^2c^2+m^2c^4$, forcing anticommuting 4×4 matrices: $\{\gamma^\mu,\gamma^\nu\}=2\eta^{\mu\nu}$ and four-component spinors.
3. Rotational symmetry requires intrinsic spin ½; the slow limit gives g = 2 exactly.
4. The exact Dirac–Coulomb spectrum reproduces hydrogen's fine structure.
5. Negative-energy states predict antiparticles (the positron, 1932) and point to quantum field theory.

</div>
