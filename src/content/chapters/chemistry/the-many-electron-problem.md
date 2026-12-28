---
title: "The Many-Electron Problem"
key: "The Many-Electron Problem"
part: "chemistry"
order: 2
summary: "The full Hamiltonian of electrons and nuclei, the Born–Oppenheimer approximation and its breakdown, exact theorems (variational, Hellmann–Feynman, virial, cusp), density matrices and the exchange–correlation hole, the exponential wall, and the map of approximation methods."
plain: "Chemistry and materials science are, in principle, solved: the equation is known. In practice the wavefunction of N electrons lives in 3N dimensions, and storing it for even a modest molecule would need more numbers than there are atoms in the universe. Everything in this part of the site is a way around that wall: separating slow nuclei from fast electrons, using exact theorems, and replacing the wavefunction by simpler objects such as orbitals or the electron density."
refs: ["R. M. Martin, *Electronic Structure: Basic Theory and Practical Methods*, 2nd ed. (Cambridge, 2020), ch. 1 and 3 and Appendix C", "A. Szabo and N. S. Ostlund, *Modern Quantum Chemistry* (Dover, 1996), ch. 1–2", "T. Helgaker, P. Jørgensen and J. Olsen, *Molecular Electronic-Structure Theory* (Wiley, 2000), ch. 1"]
labs: ["two_electron_lab"]
minutes: 5
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=the-many-electron-problem"
---
## The Hamiltonian of everything chemical

For electrons $i$ and nuclei $I$ (charges $Z_I$, masses $M_I$), in atomic units:

$$
H = -\sum_i\frac12\nabla_i^2 - \sum_I\frac{\nabla_I^2}{2M_I} - \sum_{i,I}\frac{Z_I}{|\mathbf r_i - \mathbf R_I|} + \sum_{i<j}\frac{1}{|\mathbf r_i - \mathbf r_j|} + \sum_{I<J}\frac{Z_IZ_J}{|\mathbf R_I - \mathbf R_J|} .
$$

Term by term: electron kinetic energy, nuclear kinetic energy, electron–nucleus attraction, electron–electron repulsion, nucleus–nucleus repulsion.

That's all: no fitted parameters. Laughlin and Pines called it the "theory of almost everything" for chemistry and condensed matter. Relativity, nuclear structure and radiative corrections add small, well-understood terms. In crystals the long-range Coulomb sums must be grouped so each group is neutral (Ewald summation); otherwise each sum separately diverges.

## Born–Oppenheimer

**Slow nuclei, fast electrons.** Nuclei are thousands of times heavier than electrons, so the electrons rearrange almost instantly whenever the nuclei move. So:
1. Freeze the nuclei at positions $\mathbf R$ and solve for the electrons:

$$
H_e(\mathbf R)\,\psi_{n\mathbf R} = E_n(\mathbf R)\,\psi_{n\mathbf R} .
$$

2. The electronic energy $E_n(\mathbf R)$ then acts as the potential for the nuclei:

$$
\Big[-\sum_I\frac{\nabla_I^2}{2M_I} + E_n(\mathbf R)\Big]\chi = E\,\chi .
$$

$E_n(\mathbf R)$ is the **potential energy surface**: the landscape on which molecules vibrate, rotate and react.

**How good is it?** The small parameter is the mass ratio $m/M$. Vibrational energies are smaller than electronic ones by about $(m/M)^{1/2}\sim1/40$ to $1/300$, rotational ones by $m/M$.

**When it fails.** Where two surfaces come close: **conical intersections** (which carry Berry phases, [*Berry Phase and Band Topology*](/materials/berry-phase-and-band-topology/)), photochemistry and electron transfer; and in metals, which have electronic excitations of arbitrarily low energy, where the breakdown is electron–phonon coupling in another guise.

## Exact theorems

- **Variational principle**: for any trial state, $E_0\le\langle\Psi|H|\Psi\rangle/\langle\Psi|\Psi\rangle$ ([*The Variational Principle*](/mechanics/the-variational-principle/)). The basis of Hartree–Fock, configuration interaction and variational Monte Carlo.
- **Hellmann–Feynman theorem**: for an exact eigenstate, $\partial E/\partial\lambda = \langle\psi|\partial H/\partial\lambda|\psi\rangle$. Take $\lambda$ to be a nuclear position: the **force on a nucleus** is just the classical electrostatic force from the electron density and the other nuclei. This makes computing forces, and hence molecular dynamics, practical. (Nielsen and Martin extended it to stress.)
- **Virial theorem**: for Coulomb systems in equilibrium, $2\langle T\rangle = -\langle V\rangle$, so $E = -\langle T\rangle$. *Check with hydrogen*: $\langle T\rangle = \frac12$, $\langle V\rangle = -1$, $E = -\frac12$ hartree. ✓
- **Kato's cusp condition**: where an electron meets a nucleus, the wavefunction has a kink, $\partial\bar\psi/\partial r|_0 = -Z\psi(0)$; where two electrons meet, a kink of slope ½. Smooth basis functions struggle to reproduce kinks, which is why correlation energies converge slowly ([*Electron Correlation Methods*](/chemistry/electron-correlation-methods/)).

## Density matrices and the exchange–correlation hole

**Fewer variables are enough.** Most observables need only reduced quantities:
- the electron density $n(\mathbf r)$;
- the one-body density matrix $\rho(\mathbf r,\mathbf r')$, for the kinetic energy;
- the pair density $n_2(\mathbf r,\mathbf r')$, the probability of finding electrons at both points, for the Coulomb energy.

**The hole.** Write

$$
n_2(\mathbf r,\mathbf r') = n(\mathbf r)\big[n(\mathbf r') + n_{xc}(\mathbf r,\mathbf r')\big],\qquad \int n_{xc}(\mathbf r,\mathbf r')\,d^3r' = -1 .
$$

If the electrons were independent, $n_2$ would be just $n(\mathbf r)n(\mathbf r')$. The **exchange–correlation hole** $n_{xc}$ describes how an electron at $\mathbf r$ pushes the others away: Pauli exclusion keeps same-spin electrons apart (the exchange hole), repulsion keeps all apart (correlation). It contains **exactly one missing electron**: the electron itself, which can't be elsewhere.

The interaction energy beyond the classical (Hartree) part is the attraction between each electron and its own hole. Approximate density functionals work because they get the hole's spherical average roughly right ([*Density Functional Theory*](/chemistry/density-functional-theory/)).

## The exponential wall and the menu of methods

**Kohn's argument.** A wavefunction of $N$ electrons depends on $3N$ coordinates. With just $p = 10$ grid points per coordinate, storing it takes $10^{3N}$ numbers: for $N = 10$, already $10^{30}$. Worse, the overlap of a good approximation with the exact state falls like $(1 - \epsilon)^N$. For $N\sim1000$, wavefunctions stop being useful computational objects.

**Hence a hierarchy of methods**, trading accuracy for cost ($N$ is the system size):
- **Mean field**: Hartree–Fock, cost $N^3$–$N^4$, no correlation ([*Hartree–Fock Theory*](/chemistry/hartree-fock-theory/)).
- **Correlated wavefunctions**: MP2 ($N^5$), CCSD(T) ($N^7$), full CI (exponential); chemical accuracy for small molecules ([*Electron Correlation Methods*](/chemistry/electron-correlation-methods/)).
- **Density functional theory**: exact in principle, $N^3$, approximate in practice; the workhorse for materials ([*Density Functional Theory*](/chemistry/density-functional-theory/)).
- **Many-body Green's functions**: GW, Bethe–Salpeter, DMFT for excitations and strong correlation ([*Excited States: GW and TDDFT*](/chemistry/excited-states-gw-and-tddft/)).
- **Quantum Monte Carlo**: stochastic, near-exact energies, limited by the fermion sign problem.
- **Quantum computers**: phase estimation could reach exact energies at polynomial cost for problems like the nitrogenase cofactor FeMoco ([*Quantum Simulation*](/information/quantum-simulation/)).

<div class="takeaways">
<h6>Key takeaways</h6>

1. The molecular Hamiltonian is known exactly; the difficulty is solving it.
2. Born–Oppenheimer: electrons give potential energy surfaces $E_n(\mathbf R)$; it fails at conical intersections.
3. Variational, Hellmann–Feynman, virial and cusp theorems constrain and simplify calculations.
4. The exchange–correlation hole holds exactly one missing electron; the interaction energy is electron–hole attraction.
5. Exponential wall ⇒ hierarchy: HF, correlated wavefunctions, DFT, Green's functions, QMC, quantum computing.

</div>
