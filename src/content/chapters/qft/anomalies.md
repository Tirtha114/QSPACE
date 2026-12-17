---
title: "Anomalies"
key: "Anomalies"
part: "qft"
order: 16
summary: "Symmetries that quantisation breaks: the axial anomaly from the triangle diagram, π⁰ → γγ counting colours, Fujikawa's derivation from the path-integral measure, and why gauge anomalies must cancel."
plain: "Some symmetries of a classical theory don't survive quantum mechanics. The broken symmetry leaves fingerprints: the neutral pion decays into two photons at exactly the rate the anomaly predicts, but only if quarks come in three colours. For gauge symmetries an anomaly would be fatal, and the requirement that they cancel ties together the charges of quarks and leptons."
refs: ["M. E. Peskin and D. V. Schroeder, *An Introduction to Quantum Field Theory* (Westview, 1995), ch. 19", "M. D. Schwartz, *Quantum Field Theory and the Standard Model* (Cambridge, 2014), ch. 30", "S. L. Adler, Phys. Rev. 177, 2426 (1969); J. S. Bell and R. Jackiw, Nuovo Cim. A 60, 47 (1969)", "K. Fujikawa, Phys. Rev. Lett. 42, 1195 (1979)"]
labs: ["spectral_flow_lab"]
minutes: 5
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=anomalies"
---
## A puzzle about the pion

**A classical symmetry.** For massless quarks, QCD has an **axial** symmetry: rotating left- and right-handed quarks by opposite phases. Its current is $j^{\mu5} = \bar\psi\gamma^\mu\gamma^5\psi$, and classically $\partial_\mu j^{\mu5} = 0$.

**The puzzle.** If that conservation held in the quantum theory too, a theorem (Sutherland and Veltman) says the decay $\pi^0\to\gamma\gamma$ would be **forbidden** for massless quarks. But it is the neutral pion's main decay mode.

**The culprit: the triangle diagram.** Adler, Bell and Jackiw (1969) found it: a fermion loop with one axial-current vertex and two photon vertices. The loop integral diverges linearly, and **no** way of taming it can keep both the vector current conserved (needed for gauge invariance, i.e. for photons to make sense) and the axial current conserved. Keeping gauge invariance:

$$
\partial_\mu j^{\mu5} = -\frac{e^2}{16\pi^2}\,\epsilon^{\mu\nu\rho\sigma}F_{\mu\nu}F_{\rho\sigma} .
$$

The right-hand side is proportional to $\mathbf E\cdot\mathbf B$. The axial symmetry is broken by quantum effects: an **anomaly**.

## π⁰ → γγ counts colours

Apply the anomaly to the axial current of the up and down quarks (the one the pion couples to). Each colour of each quark runs around the triangle with its charge squared, and up and down enter with opposite signs. The amplitude is proportional to

$$
N_c\big(Q_u^2 - Q_d^2\big) = N_c\Big(\frac49 - \frac19\Big) = \frac{N_c}{3} .
$$

With $N_c = 3$ this is exactly 1, and the decay rate is

$$
\Gamma(\pi^0\to\gamma\gamma) = \frac{\alpha^2m_\pi^3}{64\pi^3f_\pi^2}\approx7.8\ \text{eV},
$$

with $m_\pi = 135$ MeV and the pion decay constant $f_\pi\approx92$ MeV. Experiment: $7.8\pm0.1$ eV. With $N_c = 1$ the rate would be **nine times** smaller. Together with the ratio $R$ ([*Tree-Level QED*](/qft/tree-level-qed/)), this was early decisive evidence for three colours.

## Fujikawa: the anomaly hides in the measure

**In the path integral**, an axial rotation $\psi\to e^{i\alpha(x)\gamma^5}\psi$ leaves the **action** of massless fermions unchanged. But the integration **measure** $\mathcal D\psi\,\mathcal D\bar\psi$ is not unchanged: like any change of variables, it has a Jacobian. Computed carefully (regulated with the gauge-covariant operator $\not D^2$):

$$
\mathcal D\psi\,\mathcal D\bar\psi\ \to\ \exp\Big[-i\int d^4x\ \alpha(x)\,\frac{e^2}{16\pi^2}\,\epsilon^{\mu\nu\rho\sigma}F_{\mu\nu}F_{\rho\sigma}\Big]\ \mathcal D\psi\,\mathcal D\bar\psi .
$$

**The argument.** A change of integration variables can't change the value of the integral. So the Jacobian must cancel the change in the action, which is $\int\alpha\,\partial_\mu j^{\mu5}$. Matching the two gives the anomaly equation exactly.

**Consequences.** The anomaly isn't a quirk of one diagram: it is exact at one loop with no higher corrections (the Adler–Bardeen theorem), and it is **topological**. In QCD the analogous term with gluon fields explains why the $\eta'$ meson is much heavier than the pions. In Weyl semimetals (Part VIII) the same physics causes a measurable negative magnetoresistance, and the [*Spectral flow*](/qft/anomalies/#lab-spectral_flow_lab) lab shows the mechanism: in an electric field, states flow from one chirality to the other.

## Gauge anomalies must cancel

**Global versus gauge.** An anomaly in a **global** symmetry is a physical prediction (like $\pi^0\to\gamma\gamma$). An anomaly in a **gauge** symmetry is a disaster: it destroys the Ward identities that remove the unphysical polarisations, and the theory stops making sense.

**The condition.** In a chiral gauge theory the triangle diagrams of all the fermions must add up to zero. For the Standard Model's hypercharge, summing $Y^3$ over one generation (counting each colour and each doublet member, with right-handed fields entering with the opposite sign):

$$
\sum Y^3 = 6\Big(\frac16\Big)^3 - 3\Big(\frac23\Big)^3 - 3\Big(-\frac13\Big)^3 + 2\Big(-\frac12\Big)^3 - (-1)^3 = \frac{1}{36} - \frac89 + \frac19 - \frac14 + 1 = 0 .
$$

(Check the arithmetic over 36: $1 - 32 + 4 - 9 + 36 = 0$. ✓) Similarly $\sum Y = 0$ (the mixed gauge–gravity condition), and the $SU(3)^2U(1)$ and $SU(2)^2U(1)$ conditions all hold.

**What it means.** Neither quarks nor leptons alone are consistent; **they cancel each other's anomalies**, so a generation must be complete. The cancellation also forces the electric charges in a generation to add up to zero, linking the electron's charge to the quarks'. An extra condition (Witten's $SU(2)$ anomaly) requires an even number of doublets: there are four per generation (three colours of quark doublet plus one lepton doublet).

**'t Hooft anomaly matching.** Anomalies of global symmetries must come out the same in any description of a theory, such as quarks at high energy and hadrons at low energy: a powerful, exact constraint on how confinement can work.

<div class="takeaways">
<h6>Key takeaways</h6>

1. Quantisation can break a classical symmetry; the axial anomaly comes from the triangle diagram: ∂j⁵ ∝ E·B.
2. $\Gamma(\pi^0\to\gamma\gamma)=\alpha^2m_\pi^3/64\pi^3f_\pi^2\approx7.8$ eV matches experiment only for three colours.
3. Fujikawa: the anomaly is the Jacobian of the fermion integration measure; it is one-loop exact and topological.
4. Gauge anomalies must cancel; in the Standard Model quarks and leptons cancel them within each complete generation.

</div>
