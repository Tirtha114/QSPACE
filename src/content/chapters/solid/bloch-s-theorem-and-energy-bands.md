---
title: "Bloch’s Theorem and Energy Bands"
key: "Bloch's Theorem and Energy Bands"
part: "solid"
order: 4
summary: "Bloch's theorem with two proofs, crystal momentum, counting states, bands and Fermi surfaces, the density of states and van Hove singularities, the Kronig–Penney model, and metals versus insulators."
plain: "An electron in a perfect crystal is not scattered by the ions at all: its wave just picks up a repeating pattern from the lattice. The allowed energies group into bands separated by gaps. Whether a solid is a metal or an insulator comes down to simple counting: if the electrons exactly fill some bands and the next band is far above, nothing can move; if a band is partly full, current flows."
refs: ["N. W. Ashcroft and N. D. Mermin, *Solid State Physics* (Harcourt, 1976), ch. 8", "C. Kittel, *Introduction to Solid State Physics*, 8th ed. (Wiley, 2005), ch. 7", "R. M. Martin, *Electronic Structure: Basic Theory and Practical Methods*, 2nd ed. (Cambridge, 2020), ch. 4"]
labs: ["band_lab"]
minutes: 7
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=bloch-s-theorem-and-energy-bands"
---
## Bloch's theorem

An electron moves in the potential $U(\mathbf r)$ of the ions, which repeats with the lattice: $U(\mathbf r + \mathbf R) = U(\mathbf r)$ for every lattice vector $\mathbf R$.

**Bloch's theorem.** The energy eigenstates can be chosen as a plane wave times a function with the lattice's periodicity:

$$
\psi_{n\mathbf k}(\mathbf r) = e^{i\mathbf k\cdot\mathbf r}u_{n\mathbf k}(\mathbf r),\qquad u_{n\mathbf k}(\mathbf r + \mathbf R) = u_{n\mathbf k}(\mathbf r) .
$$

Equivalently, shifting by a lattice vector only changes the phase: $\psi(\mathbf r + \mathbf R) = e^{i\mathbf k\cdot\mathbf R}\psi(\mathbf r)$. So $|\psi|^2$ is the same in every cell: the electron is spread evenly through the whole crystal.

**Proof 1: symmetry.** Let $T_{\mathbf R}$ shift a function by $\mathbf R$. Because the potential is periodic, every $T_{\mathbf R}$ commutes with the Hamiltonian $H$, and the $T$'s commute with each other. Commuting operators share eigenstates ([*Eigenvalues and Special Operators*](/foundations/eigenvalues-and-special-operators/)). Since doing two shifts is one combined shift, $T_{\mathbf R}T_{\mathbf R'} = T_{\mathbf R+\mathbf R'}$, the eigenvalues must multiply the same way, $c(\mathbf R)c(\mathbf R') = c(\mathbf R + \mathbf R')$; and since $T$ preserves lengths, $|c| = 1$. The only such functions are $c(\mathbf R) = e^{i\mathbf k\cdot\mathbf R}$. ∎

**Proof 2: Fourier series.** Write $\psi = \sum_{\mathbf q}c_{\mathbf q}e^{i\mathbf q\cdot\mathbf r}$ and $U = \sum_{\mathbf K}U_{\mathbf K}e^{i\mathbf K\cdot\mathbf r}$ (only reciprocal-lattice vectors, because $U$ is periodic). Substituting into the Schrödinger equation, $U$ can only shift wavevectors by reciprocal vectors, so $c_{\mathbf q}$ couples only to $c_{\mathbf q - \mathbf K}$:

$$
\Big(\frac{\hbar^2(\mathbf k - \mathbf K)^2}{2m} - E\Big)c_{\mathbf k-\mathbf K} + \sum_{\mathbf K'}U_{\mathbf K'-\mathbf K}\,c_{\mathbf k-\mathbf K'} = 0 .
$$

This is the **central equation**. Each eigenstate mixes only $\mathbf k$ and its shifts by reciprocal vectors: exactly a Bloch function.

## Crystal momentum and bands

**Crystal momentum.** $\hbar\mathbf k$ is called the **crystal momentum**. It isn't the electron's true momentum (a Bloch wave isn't an eigenstate of $\mathbf p$), but it is **conserved in collisions up to a reciprocal vector** $\hbar\mathbf K$ and plays the role of momentum in the dynamics ([*Semiclassical Electron Dynamics*](/solid/semiclassical-electron-dynamics/)).

**Bands.** Because $\mathbf k$ and $\mathbf k + \mathbf K$ describe the same states, $\mathbf k$ can be restricted to the first Brillouin zone. For each $\mathbf k$ there is a ladder of energies $E_n(\mathbf k)$, labelled by the **band index** $n$. Each $E_n(\mathbf k)$ varies smoothly with $\mathbf k$ and repeats with the reciprocal lattice: a **band**. Time-reversal symmetry gives $E_n(\mathbf k) = E_n(-\mathbf k)$.

**Counting states.** Make the crystal $N$ cells big, with the wave required to repeat across it (Born–von Karman boundary conditions). Then the allowed $\mathbf k$ in the zone number exactly $N$. **Each band holds $2N$ electrons: two per primitive cell** (spin up and down).

**Velocity.** A Bloch electron moves with the **group velocity**

$$
\mathbf v_n(\mathbf k) = \frac1\hbar\nabla_{\mathbf k}E_n(\mathbf k) .
$$

(It can be derived by perturbing $\mathbf k$ slightly in the equation for $u_{n\mathbf k}$.) This velocity **never decays**: a perfect lattice has zero resistance. Resistance comes from deviations from perfect periodicity: impurities, defects and vibrations ([*Transport and the Boltzmann Equation*](/solid/transport-and-the-boltzmann-equation/)).

## Fermi surface and density of states

**Fermi surface.** In the ground state the lowest states are filled up to the Fermi energy $E_F$. The **Fermi surface** is the set of $\mathbf k$ where a partly filled band crosses $E_F$: $E_n(\mathbf k) = E_F$. Its shape governs a metal's transport, magnetism and low-temperature behaviour.

**Density of states.** How many states per unit energy (and volume) are there near energy $E$?

$$
g(E) = \sum_n\int_{\rm BZ}\frac{2\,d^3k}{(2\pi)^3}\,\delta\big(E - E_n(\mathbf k)\big) = \sum_n\int_{E_n = E}\frac{2\,dS}{(2\pi)^3\,|\nabla_{\mathbf k}E_n|} .
$$

The second form, an integral over the surface of constant energy, shows that $g(E)$ is large where the band is flat ($\nabla E$ small). Because $E_n(\mathbf k)$ is periodic, it must have flat points (maxima, minima, saddles), which produce **van Hove singularities**:
- in 3D, kinks like $\sqrt{E - E_c}$;
- in 2D, saddle points give logarithmic peaks;
- in 1D, band edges give $1/\sqrt{E - E_c}$ spikes, seen directly in carbon nanotubes.

## The Kronig–Penney model

**An exactly solvable crystal.** In one dimension, put a thin spike of potential (a delta function) at every lattice site (spacing $a$), with a strength set by a number $P$:

$$
U(x) = \frac{\hbar^2P}{ma}\sum_n\delta(x - na) .
$$

Between spikes the electron is free, with wavenumber $q = \sqrt{2mE}/\hbar$. Matching the wavefunction across a spike and imposing Bloch's condition gives

$$
\cos ka = \cos qa + P\,\frac{\sin qa}{qa} .
$$

**Reading it.** The left side can only be between $-1$ and $1$. At energies where the right side is bigger than 1 in size, **no** real $k$ works: those energies are forbidden, **band gaps**. They open at $ka = n\pi$, the zone boundaries, and widen as $P$ grows. As $P\to\infty$ the bands shrink to the sharp levels of separate wells: the tight-binding limit.

The [*Energy bands*](/solid/bloch-s-theorem-and-energy-bands/#lab-band_lab) lab plots the right side and shades the allowed bands.

## Metals, insulators, semiconductors, semimetals

Pour the electrons into the bands, two per cell per band:

- **An odd number of electrons per cell** must leave some band half full: a **metal**. Examples: alkali metals and noble metals (one each), aluminium (three).
- **An even number** can fill bands exactly. If the gap to the next band is large, an **insulator** (diamond, 5.5 eV). If it is small enough for heat to excite a few electrons across, a **semiconductor** (silicon 1.12 eV, germanium 0.66 eV, gallium arsenide 1.42 eV).
- **Overlapping bands** let even-count solids be metals anyway: magnesium and calcium are metals because their bands overlap. If the overlap is tiny, few carriers result: a **semimetal** (bismuth, antimony, graphite).

**Why can't current flow in a full band?** Every electron moving one way has a partner moving the other way (the velocities $\nabla E$ sum to zero over the zone), and there are no empty states to shift into.

This simple counting is band theory's great triumph. Its great failure: **Mott insulators** like NiO and undoped cuprates, which have an odd count and should be metals, but insulate because electrons repel each other too strongly to hop ([*Strongly Correlated Systems*](/materials/strongly-correlated-systems/)).

<div class="takeaways">
<h6>Key takeaways</h6>

1. Bloch: $\psi_{n\mathbf k}=e^{i\mathbf k\cdot\mathbf r}u_{n\mathbf k}$ with $u$ periodic; proved by symmetry or by Fourier series.
2. Crystal momentum $\hbar\mathbf k$ is conserved up to $\hbar\mathbf K$; $N$ cells give $N$ k-points, 2N electrons per band.
3. $\mathbf v=\nabla_{\mathbf k}E/\hbar$ never decays: a perfect lattice doesn't scatter.
4. Van Hove singularities where bands are flat; Kronig–Penney opens gaps at the zone edges.
5. Odd electron count per cell ⇒ metal; even ⇒ insulator or semiconductor unless bands overlap; Mott insulators break the rule.

</div>
