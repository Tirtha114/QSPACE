---
title: "Functional Methods"
key: "Functional Methods"
part: "qft"
order: 9
summary: "The path integral for fields: correlation functions, generating functionals and Wick's theorem in one line, Grassmann numbers for fermions, Faddeev–Popov gauge fixing, and field theory as statistical mechanics."
plain: "The path integral of quantum mechanics sums over particle trajectories. For fields, sum over every possible field configuration in spacetime instead. This formulation makes symmetries obvious, handles gauge fields cleanly, treats fermions with a special kind of number that squares to zero, and shows that a quantum field theory is a statistical system in disguise, which is how computers calculate the mass of the proton."
refs: ["M. E. Peskin and D. V. Schroeder, *An Introduction to Quantum Field Theory* (Westview, 1995), ch. 9", "M. D. Schwartz, *Quantum Field Theory and the Standard Model* (Cambridge, 2014), ch. 14", "A. Zee, *Quantum Field Theory in a Nutshell*, 2nd ed. (Princeton, 2010), ch. I.2–I.3"]
labs: ["lattice_pi_lab"]
minutes: 5
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=functional-methods"
---
## Correlation functions as path integrals

In [*Path Integrals*](/mechanics/path-integrals/) a particle's amplitude was a sum over all paths $x(t)$, each weighted by $e^{iS/\hbar}$. For a field, replace "all paths" by "**all field configurations** $\phi(x)$ throughout spacetime". The vacuum correlation functions become

$$
\langle\Omega|T\phi(x_1)\cdots\phi(x_n)|\Omega\rangle = \frac{\int\mathcal D\phi\ \phi(x_1)\cdots\phi(x_n)\,e^{iS[\phi]}}{\int\mathcal D\phi\ e^{iS[\phi]}} .
$$

**Time ordering comes for free**: the path integral automatically orders the fields by their time arguments. The $i\epsilon$ prescription corresponds to tilting time slightly towards the imaginary axis, which makes the integral converge and projects onto the vacuum.

## Generating functionals: everything in one object

**Add a source.** Couple the field to an arbitrary external function $J(x)$:

$$
Z[J] = \int\mathcal D\phi\ \exp\Big[iS[\phi] + i\int d^4x\,J(x)\phi(x)\Big] .
$$

Differentiating with respect to $J$ brings down factors of $\phi$, so all correlation functions are derivatives of this single object:

$$
\langle T\phi(x_1)\cdots\phi(x_n)\rangle = \frac{1}{Z[0]}\Big(-i\frac{\delta}{\delta J(x_1)}\Big)\cdots\Big(-i\frac{\delta}{\delta J(x_n)}\Big)Z[J]\Big|_{J = 0} .
$$

**Free fields: a Gaussian.** For a free field, $S$ is quadratic, so the integral is a (huge) Gaussian. Completing the square, as for an ordinary Gaussian integral, gives

$$
Z_0[J] = Z_0[0]\,\exp\Big[-\frac12\int d^4x\,d^4y\ J(x)\,D_F(x - y)\,J(y)\Big] .
$$

**Wick's theorem in one line.** Differentiating this exponential $n$ times with respect to $J$ and setting $J = 0$ produces exactly the sum over all ways of pairing the points with propagators: Wick's theorem ([*Feynman Diagrams*](/qft/feynman-diagrams/)), with no operator algebra at all.

**Interactions.** Write the interaction as $e^{i\int\mathcal L_{\rm int}(-i\delta/\delta J)}$ acting on $Z_0[J]$ and expand: the Feynman rules follow. Also, $\ln Z[J]$ generates only **connected** diagrams, and its Legendre transform, the **effective action** $\Gamma[\phi_{\rm cl}]$, generates the "one-particle-irreducible" ones, which are the building blocks of renormalisation.

## Fermions and Grassmann numbers

Fermion fields anticommute, so their path integral needs numbers that anticommute too: **Grassmann numbers**, with

$$
\theta\eta = -\eta\theta,\qquad\text{so}\qquad \theta^2 = 0 .
$$

Because $\theta^2 = 0$, every function of one Grassmann variable is linear: $f(\theta) = a + b\theta$. Integration is **defined** by

$$
\int d\theta\ 1 = 0,\qquad \int d\theta\ \theta = 1,
$$

(the only definition that is unchanged by shifting $\theta\to\theta + \eta$, as integrals should be).

**The key result.** The Gaussian integral comes out "upside down" compared with ordinary numbers:

$$
\int\prod_id\bar\theta_i\,d\theta_i\ e^{-\bar\theta_iA_{ij}\theta_j} = \det A\qquad\text{(ordinary numbers: }\propto(\det A)^{-1/2}\text{)} .
$$

For the Dirac field this gives $Z_0[\bar\eta,\eta] = \exp\big[-\int\bar\eta(x)S_F(x - y)\eta(y)\big]$, and the **minus sign for every closed fermion loop** comes out of the Grassmann algebra automatically.

## Gauge fields: the Faddeev–Popov trick

**The problem.** For the photon field, the naive integral $\int\mathcal DA$ counts every physical configuration infinitely many times: once for every gauge transformation $A\to A + \partial\alpha$ of it. The integral is infinite for a silly reason.

**The trick.** Insert the number 1, written cleverly:

$$
1 = \int\mathcal D\alpha\ \delta\big(G(A^\alpha)\big)\,\det\Big(\frac{\delta G(A^\alpha)}{\delta\alpha}\Big),
$$

where $G(A) = 0$ is a gauge condition (for example $G = \partial^\mu A_\mu - \omega(x)$). This is the infinite-dimensional version of $1 = \int dx\,\delta(g(x))\,|g'(x)|$. The integral over $\alpha$ then factors out as an infinite constant (it cancels in ratios), and averaging over $\omega$ with a Gaussian weight leaves

$$
\int\mathcal DA\ \exp\Big[i\int d^4x\Big(-\tfrac14F^2 - \tfrac{1}{2\xi}(\partial^\mu A_\mu)^2\Big)\Big]\times\det\Big(\frac{\delta G}{\delta\alpha}\Big) .
$$

That's exactly the gauge-fixing term of [*Photons and Gauge Invariance*](/qft/photons-and-gauge-invariance/). In QED the determinant doesn't depend on $A$ and drops out. In non-abelian theories it does depend on $A$, and it is represented by new fictitious fields called **ghosts** ([*Non-Abelian Gauge Theory*](/qft/non-abelian-gauge-theory/)).

## Field theory is statistical mechanics

**Rotate to imaginary time**, $t = -i\tau$. The weight $e^{iS}$ becomes real and positive, $e^{-S_E[\phi]}$, with the **Euclidean action**

$$
S_E = \int d^4x_E\Big[\tfrac12(\partial\phi)^2 + \tfrac12m^2\phi^2 + \tfrac{\lambda}{4!}\phi^4\Big] .
$$

Now $Z = \int\mathcal D\phi\,e^{-S_E}$ is the **partition function** of a statistical system in four dimensions, with $S_E$ playing the role of energy divided by temperature. The dictionary:

| Quantum field theory | Statistical mechanics |
|---|---|
| mass $m$ | inverse correlation length $1/\xi$ |
| propagator | correlation function |
| $m\to0$ | critical point |
| ultraviolet cutoff | lattice spacing |

This is why **renormalisation and critical phenomena are the same subject** ([*The Renormalization Group*](/qft/the-renormalization-group/)), and why **lattice QCD** can compute the masses of protons and pions by Monte Carlo sampling of field configurations with probability $e^{-S_E}$. The [*Lattice path integral*](/qft/functional-methods/#lab-lattice_pi_lab) lab does exactly this for a single particle in a well, recovering its ground-state energy and wavefunction from random paths.

**Symmetries become identities.** Changing integration variables in the path integral changes nothing, which gives exact relations between correlation functions: the **Schwinger–Dyson equations** (equations of motion inside correlators) and, for a symmetry, the **Ward–Takahashi identities**, e.g. in QED $q_\mu\Gamma^\mu(p + q,p) = S^{-1}(p + q) - S^{-1}(p)$.

<div class="takeaways">
<h6>Key takeaways</h6>

1. Correlation functions are ratios of path integrals over field configurations weighted by $e^{iS}$.
2. $Z[J]$ generates all correlators; for free fields $Z_0=e^{-\frac12JD_FJ}$ and Wick's theorem follows by differentiating.
3. Grassmann numbers ($\theta^2=0$) make fermion Gaussians give $\det A$; fermion loops get their minus sign automatically.
4. Faddeev–Popov removes the gauge redundancy; in QED the determinant is trivial, in non-abelian theories it becomes ghosts.
5. In imaginary time a quantum field theory is a statistical system; lattice QCD computes hadron masses this way.

</div>
