---
title: "The Standard Model"
key: "The Standard Model"
part: "qft"
order: 15
summary: "The theory of everything we have seen except gravity: the gauge group and its particles, electroweak symmetry breaking and the W and Z masses, fermion masses and flavour mixing, neutrino oscillations, QCD and partons, and precision tests."
plain: "Every particle and force observed in laboratories, apart from gravity, fits into one theory with a short list of ingredients: three gauge forces, three generations of quarks and leptons, and one Higgs field. It predicted the W, Z, gluon, charm, bottom and top quarks and the Higgs boson before they were found, and it has passed every precision test for fifty years. It also leaves clear questions open."
refs: ["M. E. Peskin and D. V. Schroeder, *An Introduction to Quantum Field Theory* (Westview, 1995), §17.1–17.5, §20.2", "M. D. Schwartz, *Quantum Field Theory and the Standard Model* (Cambridge, 2014), ch. 29, 31–32", "Particle Data Group, *Review of Particle Physics* (latest edition)"]
labs: ["neutrino_lab"]
minutes: 6
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=the-standard-model"
---
## The ingredients

**The gauge group** is $SU(3)_c\times SU(2)_L\times U(1)_Y$: colour (the strong force), weak isospin, and hypercharge, with couplings $g_s$, $g$ and $g'$.

**The matter**, repeated in three generations, as left-handed and right-handed Weyl fields with their charges:

| Field | $SU(3)$ | $SU(2)$ | hypercharge $Y$ |
|---|---|---|---|
| $Q_L = (u_L,d_L)$ | 3 | 2 | $+\frac16$ |
| $u_R$ | 3 | 1 | $+\frac23$ |
| $d_R$ | 3 | 1 | $-\frac13$ |
| $L_L = (\nu_L,e_L)$ | 1 | 2 | $-\frac12$ |
| $e_R$ | 1 | 1 | $-1$ |
| Higgs $H$ | 1 | 2 | $+\frac12$ |

**Electric charge** is $Q = T_3 + Y$, where $T_3 = \pm\frac12$ for the upper and lower members of an $SU(2)$ doublet. Check: $u_L$ has $\frac12 + \frac16 = \frac23$, $e_L$ has $-\frac12 - \frac12 = -1$. ✓

**The theory is chiral.** Only left-handed fields feel $SU(2)$. As explained in [*The Dirac Field*](/qft/the-dirac-field/), that means no fermion mass term is allowed before the symmetry is broken.

## Electroweak symmetry breaking

**The Higgs potential** $V = -\mu^2H^\dagger H + \lambda(H^\dagger H)^2$ is a Mexican hat (previous chapter). Its minimum,

$$
\langle H\rangle = \begin{pmatrix}0\\ v/\sqrt2\end{pmatrix},\qquad v = 246\ \text{GeV},
$$

breaks $SU(2)\times U(1)_Y$ down to the $U(1)$ of electromagnetism. Of the Higgs doublet's four real components, three are eaten (Higgs mechanism), giving

$$
m_W = \frac{gv}{2},\qquad m_Z = \frac{\sqrt{g^2 + g'^2}\,v}{2},\qquad m_\gamma = 0 .
$$

**The weak mixing angle.** The Z and the photon are rotations of the original neutral fields $W^3$ and $B$ by an angle $\theta_W$:

$$
Z = \cos\theta_W\,W^3 - \sin\theta_W\,B,\qquad A = \sin\theta_W\,W^3 + \cos\theta_W\,B,\qquad \tan\theta_W = \frac{g'}{g} .
$$

This gives $e = g\sin\theta_W$ and the tree-level prediction $m_W = m_Z\cos\theta_W$. With $\sin^2\theta_W\approx0.231$, it matches the measured $m_W = 80.4$ GeV and $m_Z = 91.19$ GeV.

**Fermi's constant explained.** The low-energy weak interaction strength comes out as $\frac{G_F}{\sqrt2} = \frac{g^2}{8m_W^2} = \frac{1}{2v^2}$, which is how $v = 246$ GeV was known long before the Higgs was found.

**The leftover** fourth component is the **Higgs boson**, discovered at CERN in 2012 with mass 125 GeV.

## Fermion masses and flavour mixing

**Masses from the Higgs.** Gauge-invariant **Yukawa couplings** such as $-y_e\,\bar L_LHe_R$ connect left- and right-handed fields through the Higgs. When $H$ takes its value $v/\sqrt2$, they become mass terms:

$$
m_f = \frac{y_f\,v}{\sqrt2} .
$$

So the Higgs couples to each fermion **in proportion to its mass**, which the LHC has confirmed for the top, bottom, tau and muon. The Yukawa numbers range from $y_e\approx3\times10^{-6}$ to $y_t\approx1$; the theory accommodates this pattern but doesn't explain it.

**The CKM matrix.** The up-type and down-type Yukawa matrices needn't be diagonal in the same basis. So when a W boson turns a down-type quark into an up-type one, it can change generation, through a unitary matrix $V$:

$$
\frac{g}{\sqrt2}\,\bar u_L\gamma^\mu V\,d_L\,W_\mu^+ .
$$

With three generations, $V$ (the Cabibbo–Kobayashi–Maskawa matrix) contains one complex phase that can't be removed by redefining fields: the only source of **CP violation** among quarks (Kobayashi and Maskawa, 1973; Nobel 2008). The unitarity of $V$ is often drawn as a triangle in the complex plane. Neutral currents (Z exchange) don't change flavour at tree level (the GIM mechanism).

## Neutrino oscillations

In the original Standard Model neutrinos are massless. Experiments say otherwise: neutrinos **change flavour** as they travel, which is only possible if they have (tiny, different) masses.

**Two flavours, worked through.** Suppose the flavour states $\nu_e$, $\nu_\mu$ are mixtures of two mass states $\nu_1$, $\nu_2$ with a mixing angle $\theta$: $\nu_e = \cos\theta\,\nu_1 + \sin\theta\,\nu_2$. A neutrino born as $\nu_e$ with energy $E$ travels a distance $L$. Each mass state picks up its own phase $e^{-im_i^2L/2E}$ (relativistic, $E\gg m$). The two phases drift apart, and the probability of finding a $\nu_\mu$ is

$$
P(\nu_e\to\nu_\mu) = \sin^22\theta\,\sin^2\Big(\frac{\Delta m^2L}{4E}\Big) = \sin^22\theta\,\sin^2\Big(1.27\,\frac{\Delta m^2[\text{eV}^2]\,L[\text{km}]}{E[\text{GeV}]}\Big),
$$

with $\Delta m^2 = m_2^2 - m_1^2$. It is a two-level beat, just like the sloshing superposition of [*Quantum States and the Schrödinger Equation*](/mechanics/quantum-states-and-schrodinger-equation/).

**What's measured.** Two mass splittings, $\Delta m^2_{21}\approx7.5\times10^{-5}$ eV² (solar and reactor neutrinos) and $|\Delta m^2_{31}|\approx2.5\times10^{-3}$ eV² (atmospheric and accelerator neutrinos), and three mixing angles, all large compared with the quarks'. The [*Neutrino oscillations*](/qft/the-standard-model/#lab-neutrino_lab) lab plots these probabilities at real baselines. Neutrino masses need new fields (right-handed neutrinos) or a dimension-5 operator ([*QFT Foundations*](/qft/qft-foundations/)): the first firm evidence of physics beyond the Standard Model.

## QCD and the parton model

**Factorisation.** A collision involving protons splits into two parts: a short-distance collision of **partons** (quarks and gluons), computable because $\alpha_s$ is small at high energy, and **parton distribution functions** $f_i(x,Q^2)$, the probability of finding parton $i$ carrying a fraction $x$ of the proton's momentum:

$$
\sigma(pp\to X) = \sum_{i,j}\int dx_1\,dx_2\ f_i(x_1,\mu^2)\,f_j(x_2,\mu^2)\ \hat\sigma_{ij\to X}(x_1x_2s,\mu) .
$$

The PDFs are measured, not calculated, but **how they change with scale** is predicted (the DGLAP equations): as you probe harder, quarks radiate gluons and momentum shifts to small $x$.

**Jets.** Outgoing quarks and gluons appear as collimated sprays of hadrons. Three-jet events at the PETRA collider in 1979 were the first direct sight of the gluon.

## Precision tests and open questions

**Tested to the hilt.** At LEP (1989–2000), millions of Z bosons fixed its mass to 2 MeV and its width to 2.3 MeV. The "invisible" part of the width counts the light neutrino species: $N_\nu = 2.984\pm0.008$, i.e. three generations. Quantum corrections, sensitive to heavy virtual particles, predicted the top quark's mass (about 170 GeV) before its discovery in 1995, and the Higgs mass range before 2012.

**What it leaves out.**
- **Neutrino masses** (previous section).
- **Dark matter**: about five times more matter than the Standard Model accounts for.
- **The matter–antimatter asymmetry**: the CKM phase is far too weak to explain it.
- **Gravity.**
- **The hierarchy problem**: why the weak scale (246 GeV) is so far below the Planck scale ($10^{19}$ GeV) ([*Renormalization*](/qft/renormalization/)).

The Standard Model is best regarded as an extraordinarily successful **effective field theory**.

<div class="takeaways">
<h6>Key takeaways</h6>

1. SU(3) × SU(2)_L × U(1)_Y, three generations, one Higgs doublet; Q = T₃ + Y; only left-handed fields feel SU(2).
2. $v=246$ GeV gives $m_W=gv/2$, $m_Z=\sqrt{g^2+g'^2}\,v/2$, $m_W=m_Z\cos\theta_W$ and $G_F/\sqrt2=1/2v^2$.
3. Fermion masses $m_f=y_fv/\sqrt2$; the CKM matrix mixes quark generations, and its phase is the quark source of CP violation.
4. Neutrino oscillations: $P=\sin^22\theta\,\sin^2(1.27\,\Delta m^2L/E)$, proof of neutrino mass.
5. Hadron collisions factorise into parton cross sections and measured PDFs; Z data count three light neutrinos.

</div>
