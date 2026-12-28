---
title: "Density Functional Theory"
key: "Density Functional Theory"
part: "chemistry"
order: 7
summary: "From Thomas–Fermi to the Hohenberg–Kohn theorems and Levy's constrained search; the Kohn–Sham system and self-consistency; what the eigenvalues mean and the band-gap problem; LDA, GGA, meta-GGA, hybrids, DFT+U and van der Waals functionals; successes and failures."
plain: "Instead of the impossibly complicated many-electron wavefunction, density functional theory works with the electron density, a function of just three coordinates. A theorem guarantees that the density alone fixes everything about the ground state. Kohn and Sham turned this into a practical recipe: solve for imaginary non-interacting electrons that have the same density, and put all the hard many-body physics into one term that must be approximated. It is the most used method in physics and chemistry, accurate enough for structures and energies, with known blind spots."
refs: ["R. M. Martin, *Electronic Structure: Basic Theory and Practical Methods*, 2nd ed. (Cambridge, 2020), ch. 6–9 and Appendices A–B", "W. Kohn, 'Nobel lecture: Electronic structure of matter', Rev. Mod. Phys. 71, 1253 (1999)"]
labs: ["kohn_sham_lab"]
minutes: 7
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=density-functional-theory"
---
## What a functional is

A **function** takes a number and returns a number: $f(x) = x^2$. A **functional** takes a whole **function** and returns a number. For example, the number of electrons is a functional of the density:

$$
N[n] = \int n(\mathbf r)\,d^3r .
$$

Square brackets signal "depends on the whole function". The **functional derivative** $\delta F/\delta n(\mathbf r)$ says how much $F$ changes when you nudge $n$ at the point $\mathbf r$, just as a partial derivative does for one of many variables. For $F[n] = \int n^{5/3}d^3r$, $\delta F/\delta n = \frac53n^{2/3}$.

## The Hohenberg–Kohn theorems

Electrons feel an **external potential** $v(\mathbf r)$ from the nuclei: $H = T + V_{ee} + \sum_iv(\mathbf r_i)$. The kinetic energy $T$ and repulsion $V_{ee}$ are the same for every molecule and solid; **only $v$ distinguishes them**.

**Theorem 1 (1964).** The ground-state density $n(\mathbf r)$ fixes $v(\mathbf r)$ (up to a constant), hence the Hamiltonian, hence everything.

*Proof by contradiction.* Suppose two different potentials $v$ and $v'$ had ground states $\Psi$ and $\Psi'$ with the **same** density $n$. Use $\Psi'$ as a trial state for $H$. By the variational principle, it does worse than the true ground state:

$$
E < \langle\Psi'|H|\Psi'\rangle = \langle\Psi'|H'|\Psi'\rangle + \langle\Psi'|H - H'|\Psi'\rangle = E' + \int(v - v')\,n\,d^3r .
$$

(The difference $H - H'$ is just $\sum_i[v(\mathbf r_i) - v'(\mathbf r_i)]$, whose expectation depends only on the density.) Swapping roles: $E' < E + \int(v' - v)\,n\,d^3r$. Add the two inequalities: the integrals cancel and we get $E + E' < E + E'$. Impossible. ∎

**Theorem 2.** There's a **universal** functional $F[n]$, the same for every system, such that

$$
E_v[n] = F[n] + \int v(\mathbf r)\,n(\mathbf r)\,d^3r
$$

is lowest for the true ground-state density, where it equals the ground-state energy. **Levy's constrained search** defines it cleanly: $F[n] = \min_{\Psi\to n}\langle\Psi|T + V_{ee}|\Psi\rangle$, the lowest kinetic-plus-repulsion energy among all wavefunctions with density $n$.

**The catch:** nobody knows $F[n]$. The Thomas–Fermi–Dirac guess, $F\approx C_F\int n^{5/3} + E_H - C_x\int n^{4/3}$ ([*Atomic Structure*](/chemistry/atomic-structure/)), misses shells and bonding, because the **kinetic energy** is poorly described by the density alone.

## The Kohn–Sham construction

**The trick (1965).** Kinetic energy is hard as a functional of $n$ but easy from orbitals. So invent a system of **non-interacting** electrons, moving in some effective potential chosen so that their density **equals** the real one. Split the energy:

$$
E[n] = T_s[n] + \int v\,n + E_H[n] + E_{xc}[n],\qquad E_H = \frac12\iint\frac{n(\mathbf r)\,n(\mathbf r')}{|\mathbf r - \mathbf r'|} .
$$

- $T_s$: the kinetic energy of the non-interacting electrons, computed **exactly** from their orbitals.
- $\int v\,n$: attraction to the nuclei.
- $E_H$: the classical (Hartree) repulsion of the charge cloud with itself.
- $E_{xc}$: **everything else** (exchange, correlation, and the kinetic-energy difference $T - T_s$). It's the only piece to approximate, and it's relatively small.

**The Kohn–Sham equations.** Minimising gives Schrödinger equations for single electrons:

$$
\Big[-\frac12\nabla^2 + v(\mathbf r) + v_H(\mathbf r) + v_{xc}(\mathbf r)\Big]\psi_i = \varepsilon_i\psi_i,\qquad n = \sum_i^{\rm occ}|\psi_i|^2,\qquad v_{xc} = \frac{\delta E_{xc}}{\delta n} .
$$

The potential depends on $n$, which depends on the orbitals, so solve **self-consistently** (as in Hartree–Fock), mixing old and new densities to converge (Pulay, Broyden).

**Total energy.** Summing the $\varepsilon_i$ counts the electron–electron repulsion twice, so correct for it: $E = \sum\varepsilon_i - E_H + E_{xc} - \int v_{xc}n$. Kohn shared the 1998 Nobel Prize in Chemistry with Pople.

## What the eigenvalues mean, and the band-gap problem

**Auxiliary orbitals.** Only the density and total energy are guaranteed correct; the Kohn–Sham orbitals belong to the fictitious system. Two exceptions: with the exact functional, the highest occupied $\varepsilon$ equals minus the ionisation energy, and **Janak's theorem** says $\varepsilon_i = \partial E/\partial n_i$. In practice, Kohn–Sham band structures are remarkably good for band shapes and Fermi surfaces ([*Bloch's Theorem and Energy Bands*](/solid/bloch-s-theorem-and-energy-bands/)).

**The gap problem.** The true fundamental gap (ionisation energy minus electron affinity) is

$$
E_g = I - A = \varepsilon_{\rm LUMO} - \varepsilon_{\rm HOMO} + \Delta_{xc},
$$

where $\Delta_{xc}$ is a sudden jump of $v_{xc}$ as the electron number passes an integer (the **derivative discontinuity**). Local and semilocal functionals have no such jump, $\Delta_{xc} = 0$, so they **underestimate gaps** by 30–100%. Silicon: LDA 0.5 eV, experiment 1.17 eV; germanium comes out metallic. Remedies: hybrid functionals, the modified Becke–Johnson potential, or many-body GW ([*Excited States: GW and TDDFT*](/chemistry/excited-states-gw-and-tddft/)).

## Approximate functionals: Jacob's ladder

Perdew's "ladder" climbs towards chemical accuracy by giving $E_{xc}$ more ingredients:

1. **LDA** (local density approximation): at each point, use the exchange–correlation energy of a **uniform** electron gas of the same density: $E_{xc}^{\rm LDA} = \int n\,\varepsilon_{xc}^{\rm hom}(n)$. Exchange is known exactly for the uniform gas, $\varepsilon_x = -\frac34(3n/\pi)^{1/3}$; correlation comes from Ceperley and Alder's quantum Monte Carlo. (With spin: LSDA.)
2. **GGA**: add the density gradient, $E_{xc} = \int f(n, \nabla n)$. PBE (1996, built from exact constraints), BLYP, PW91.
3. **meta-GGA**: add the kinetic-energy density $\tau = \frac12\sum|\nabla\psi_i|^2$. SCAN (2015) satisfies all 17 known exact constraints a semilocal functional can.
4. **Hybrids**: mix in a fraction of exact Hartree–Fock exchange. B3LYP (20%, chemists' favourite), PBE0 (25%), HSE (screened at long range, for solids).
5. **Fifth rung**: correlation from the orbitals themselves (double hybrids, RPA).

**Why does LDA work at all?** It is the exchange–correlation hole of a **real** system (the uniform gas), so it obeys the hole's sum rule (exactly one electron missing, [*The Many-Electron Problem*](/chemistry/the-many-electron-problem/)). And the energy depends only on the hole's **spherical average**, which LDA gets roughly right even when the shape is wrong.

**Typical accuracy.** Lattice constants: LDA 1–2% too small (overbinding), PBE about 1% too large. Atomisation energies: LDA errors about 1 eV, PBE about 0.3 eV, hybrids 0.1–0.15 eV per molecule. Bulk moduli within about 10%.

## Known failures and fixes

- **Self-interaction error.** In Hartree–Fock an electron's self-repulsion cancels exactly ($J_{ii} = K_{ii}$, [*Hartree–Fock Theory*](/chemistry/hartree-fock-theory/)). Approximate functionals cancel it only partly, so an electron partly repels itself: localised states rise and spread out. Results: too much delocalisation, too-low reaction barriers, wrong charge-transfer states. Self-interaction corrections and hybrids reduce it.
- **Strongly correlated d and f systems.** LDA makes Mott insulators like NiO metallic or nearly so. **DFT+U** adds a Hubbard-like penalty for fractional occupation of localised orbitals; DFT+DMFT adds the dynamics ([*Strongly Correlated Systems*](/materials/strongly-correlated-systems/)).
- **Dispersion.** Semilocal functionals lack the $-C_6/R^6$ tail ([*Chemical Bonding*](/chemistry/chemical-bonding/)). Remedies: empirical corrections (Grimme's DFT-D3/D4), Tkatchenko–Scheffler and many-body dispersion, nonlocal functionals (vdW-DF, rVV10).
- **Static correlation** (stretched bonds, diradicals): spin-symmetry breaking or multiconfigurational DFT.

**Extensions:** spin DFT, current DFT, finite-temperature DFT for warm dense matter, density-functional perturbation theory ([*Forces, Dynamics and Response*](/chemistry/forces-dynamics-and-response/)), and time-dependent DFT for excitations. Kohn's **nearsightedness** (local properties depend only on the local environment) enables linear-scaling methods.

<div class="takeaways">
<h6>Key takeaways</h6>

1. Hohenberg–Kohn: the density determines the potential; a universal F[n] exists (Levy's constrained search).
2. Kohn–Sham: non-interacting electrons in $v+v_H+v_{xc}$ reproduce the density; only $E_{xc}$ is approximated.
3. KS eigenvalues are auxiliary; local functionals underestimate gaps (no derivative discontinuity).
4. Jacob's ladder: LDA → GGA (PBE) → meta-GGA (SCAN) → hybrids (B3LYP, PBE0, HSE) → RPA.
5. Failures: self-interaction, Mott insulators (DFT+U), dispersion (DFT-D), static correlation.

</div>
