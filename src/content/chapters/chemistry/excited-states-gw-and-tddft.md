---
title: "Excited States: GW and TDDFT"
key: "Excited States: GW and TDDFT"
part: "chemistry"
order: 9
summary: "Quasiparticles and the one-particle Green's function, the Dyson equation and Hedin's equations, the GW approximation and band gaps, Bethe–Salpeter excitons and optical spectra, and time-dependent DFT from Runge–Gross to Casida and real-time propagation."
plain: "Ground-state methods tell you where atoms sit and how much energy holds them. Spectroscopy asks something else: what does it cost to add or remove an electron, or to lift one into an excited state while it stays bound to its hole? Green's-function methods answer the first question accurately, fixing the band-gap problem of ordinary density functional theory. Excitons and optical spectra need a further step, and time-dependent DFT offers a cheaper route that works well for molecules."
refs: ["R. M. Martin, *Electronic Structure: Basic Theory and Practical Methods*, 2nd ed. (Cambridge, 2020), ch. 7 and 21, Appendices D–E", "G. Onida, L. Reining and A. Rubio, 'Electronic excitations: density-functional versus many-body Green's-function approaches', Rev. Mod. Phys. 74, 601 (2002)"]
labs: ["quasiparticle_lab"]
minutes: 4
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=excited-states-gw-and-tddft"
---
## Quasiparticles and Green's functions

**What spectroscopy measures.** Photoemission knocks an electron out; inverse photoemission adds one. The energies they measure are **electron removal and addition energies**, not Kohn–Sham eigenvalues.

**The Green's function** $G(\mathbf r,\mathbf r';\omega)$ is the amplitude for an added electron (or hole) to travel from $\mathbf r'$ to $\mathbf r$ at energy $\omega$. Its **poles** (energies where it blows up) are exactly the addition and removal energies. Its **spectral function** $A(\mathbf k,\omega) = -\frac1\pi\mathrm{Im}\,G(\mathbf k,\omega)$ is what ARPES sees: **quasiparticle** peaks, with weight $Z < 1$ and a width set by their lifetime, plus "satellites" (plasmon replicas). Quasiparticles are electrons dressed by their screening cloud ([*Electron Interactions and Screening*](/solid/electron-interactions-and-screening/)).

**The Dyson equation.** Interactions enter through the **self-energy** $\Sigma$:

$$
G^{-1}(\omega) = G_0^{-1}(\omega) - \Sigma(\omega),\qquad \Big[-\frac12\nabla^2 + v + v_H\Big]\psi_{n\mathbf k} + \int\Sigma(\mathbf r,\mathbf r';E_{n\mathbf k})\,\psi_{n\mathbf k}(\mathbf r')\,d^3r' = E_{n\mathbf k}\psi_{n\mathbf k} .
$$

The second form is a Schrödinger equation in which $v_{xc}$ is replaced by a non-local, energy-dependent potential $\Sigma$.

## The GW approximation

**Hedin's equations** (1965) close the problem in terms of $G$, the screened interaction $W$, the polarisability $P$ and a "vertex" $\Gamma$. Dropping vertex corrections gives

$$
\Sigma = iGW,\qquad W = \epsilon^{-1}v,\qquad \epsilon = 1 - vP,\qquad P = -iGG .
$$

**In words.** Exchange as in Hartree–Fock, but with the bare Coulomb interaction $v$ replaced by the **dynamically screened** interaction $W$ (the Coulomb repulsion reduced by the dielectric response of all the other electrons). Screening is exactly what's missing from Hartree–Fock (gaps too large) and only crudely present in DFT (gaps too small).

**The landmark.** Hybertsen and Louie (1986) computed GW from first principles on top of LDA ("G$_0$W$_0$"): silicon's gap rises from 0.5 to about 1.2 eV (experiment 1.17), and gaps across semiconductors and insulators land within 0.1–0.3 eV. Self-consistent versions remove the dependence on the starting point. Cost scales as $N^4$. GW is routine for band offsets, defect levels and 2D materials, where weak screening shifts gaps by electron-volts ([*Graphene and Two-Dimensional Materials*](/materials/graphene-and-two-dimensional-materials/)).

## Excitons and optical spectra: Bethe–Salpeter

**Light makes pairs.** Absorbing a photon creates an electron **and** a hole, which attract. Independent quasiparticles miss this attraction, which pulls absorption below the gap into **excitons** and reshapes the spectrum.

**The Bethe–Salpeter equation** handles the pair. In its usual form it's an eigenvalue problem for amplitudes $A_{vc}$ (hole in valence state $v$, electron in conduction state $c$):

$$
(E_c - E_v)A^S_{vc} + \sum_{v'c'}K_{vc,v'c'}A^S_{v'c'} = \Omega_SA^S_{vc} .
$$

Without the kernel $K$, the excitation energies $\Omega_S$ would just be band-to-band differences. $K$ contains a **screened attraction** ($W$) between electron and hole, and a bare exchange repulsion ($v$). It's the two-body analogue of the hydrogen problem ([*Semiconductors*](/solid/semiconductors/)), solved for real bands. GW+BSE reproduces absorption spectra of semiconductors, the strong excitons of insulators, and the 0.5 eV excitons of monolayer TMDs.

## Time-dependent DFT

**Runge–Gross theorem** (1984): from a given initial state, the time-dependent density fixes the time-dependent potential. So a time-dependent Kohn–Sham system exists:

$$
i\frac{\partial}{\partial t}\psi_i = \Big[-\frac12\nabla^2 + v(t) + v_H[n](t) + v_{xc}[n](t)\Big]\psi_i .
$$

**Linear response.** For weak light, the density responds as $\chi = \chi_s + \chi_s(v + f_{xc})\chi$: the response $\chi_s$ of the non-interacting Kohn–Sham electrons, corrected by the Coulomb interaction $v$ and an exchange–correlation kernel $f_{xc} = \delta v_{xc}/\delta n$. Excitation energies come from **Casida's** matrix equation.

**Track record.** With adiabatic LDA or hybrid kernels, TDDFT predicts molecular valence excitations to about 0.3 eV at modest cost: the standard method for UV–visible spectra and photochemistry.

**Known failures:**
- charge-transfer excitations (electron moves far from its hole): fixed by range-separated hybrids;
- double excitations;
- excitons in solids: local kernels lack the long-range $1/q^2$ tail that binds them (BSE does better).

**Real-time** propagation follows electrons directly in strong fields: high-harmonic generation and attosecond dynamics.

<div class="takeaways">
<h6>Key takeaways</h6>

1. Green's-function poles are addition and removal energies; Dyson $G^{-1}=G_0^{-1}-\Sigma$; quasiparticles have weight Z.
2. GW: $\Sigma=iGW$ with screened $W=\epsilon^{-1}v$; fixes DFT gaps (Si 0.5 → 1.2 eV).
3. Bethe–Salpeter adds the electron–hole attraction: excitons and accurate optical spectra.
4. TDDFT: Runge–Gross; linear response with kernel $f_{xc}$; Casida equations for molecules.
5. TDDFT struggles with charge transfer and solid-state excitons; range separation and BSE help.

</div>
