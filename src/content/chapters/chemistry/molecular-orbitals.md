---
title: "Molecular Orbitals"
key: "Molecular Orbitals"
part: "chemistry"
order: 4
summary: "LCAO molecular orbitals: H₂⁺ and the secular equations, bonding and antibonding with overlap, diatomic MO diagrams and bond order, paramagnetic O₂, heteronuclear molecules, Hückel theory and aromaticity, Walsh diagrams, frontier orbitals and the Woodward–Hoffmann rules."
plain: "In a molecule electrons are not owned by single atoms but spread over the whole molecule in molecular orbitals, built by adding and subtracting atomic orbitals. Adding piles electrons between the nuclei and glues them; subtracting pushes electrons out and weakens the bond. Filling these orbitals explains why oxygen is magnetic, why benzene is unusually stable, and which chemical reactions are allowed when a molecule is heated or lit."
refs: ["P. Atkins and R. Friedman, *Molecular Quantum Mechanics*, 5th ed. (Oxford, 2011), ch. 8", "A. Szabo and N. S. Ostlund, *Modern Quantum Chemistry* (Dover, 1996), ch. 3", "R. Hoffmann, 'Building bridges between inorganic and organic chemistry', Nobel lecture (1981)"]
labs: ["lcao_lab", "huckel_lab"]
minutes: 6
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=molecular-orbitals"
---
## H₂⁺ and the LCAO method

**The simplest molecule**: one electron, two protons A and B. Guess that the electron's orbital is a **linear combination of atomic orbitals** (LCAO), the 1s orbitals $\phi_A$ and $\phi_B$ on each proton:

$$
\psi = c_A\phi_A + c_B\phi_B .
$$

**Three numbers describe it:**
- $\alpha = \langle\phi_A|H|\phi_A\rangle$, the **Coulomb integral**: the energy of the electron sitting on one atom;
- $\beta = \langle\phi_A|H|\phi_B\rangle < 0$, the **resonance integral**: the energy gained by hopping between atoms;
- $S = \langle\phi_A|\phi_B\rangle$, the **overlap**.

Minimising the energy ([*The Variational Principle*](/mechanics/the-variational-principle/)) gives the **secular equation**

$$
\begin{vmatrix}\alpha - E & \beta - ES\\ \beta - ES & \alpha - E\end{vmatrix} = 0 .
$$

**Solving.** The determinant is $(\alpha - E)^2 - (\beta - ES)^2 = 0$, so $\alpha - E = \pm(\beta - ES)$, i.e.

$$
E_\pm = \frac{\alpha\pm\beta}{1\pm S} .
$$

- $E_+$, with $c_A = c_B$: the **bonding** orbital $\sigma_g$, charge piled up between the nuclei, energy below $\alpha$.
- $E_-$, with $c_A = -c_B$: the **antibonding** orbital $\sigma_u$, with a node between the nuclei, energy above $\alpha$.

Because of the $1\pm S$, the antibonding level rises **more** than the bonding level falls. (That's why He$_2$, with both filled, isn't bound.)

**How good?** With fixed 1s orbitals, LCAO gives a bond length of 2.5 bohr and binding of 1.8 eV, against the exact 2.0 bohr and 2.8 eV. Letting the orbitals shrink (a variable exponent) improves both. The [*H₂⁺ bonding*](/chemistry/molecular-orbitals/#lab-lcao_lab) lab computes these integrals.

## Diatomic molecules and bond order

Second-row homonuclear diatomics combine the 2s and 2p orbitals into $\sigma_g(2s)$, $\sigma_u^*(2s)$, $\sigma_g(2p_z)$, $\pi_u(2p_{x,y})$, $\pi_g^*$, $\sigma_u^*(2p_z)$ (asterisks mark antibonding orbitals). Fill them in order of energy, two per orbital.

**Bond order** $= \frac12$(bonding electrons − antibonding electrons) tracks strength and length:
- B$_2$ (order 1) and C$_2$ (2): mixing of 2s and 2p pushes $\sigma_g(2p)$ above $\pi_u$, so B$_2$ has two unpaired π electrons and is paramagnetic.
- N$_2$ (3): the triple bond, the strongest of all at 9.8 eV.
- **O$_2$** (2): 12 valence electrons. Bonding: 2 + 2 + 4 = 8; antibonding: 2 in $\sigma_u^*(2s)$ and 2 in $\pi_g^*$ = 4. Order $(8 - 4)/2 = 2$. The last two electrons go into the **two-fold degenerate** $\pi_g^*$ with **parallel** spins (Hund's rule). So O$_2$ is a **triplet**, paramagnetic: liquid oxygen sticks to a magnet. Lewis structures with all electrons paired can't explain this: a historic triumph of MO theory. Its low-lying singlet states drive much of oxygen's photochemistry.
- F$_2$ (1) and Ne$_2$ (0, unbound).

**Heteronuclear** diatomics (CO, HF, NO) have bonding orbitals weighted towards the more electronegative atom. CO's highest occupied orbital is a carbon-centred lone pair, which is why CO binds to metals (and haemoglobin) through carbon.

## Hückel theory and aromaticity

**The tight-binding model of chemistry.** For flat conjugated hydrocarbons, keep only the $p_\pi$ orbital on each carbon. Set $H_{ii} = \alpha$, $H_{ij} = \beta$ for bonded neighbours and zero otherwise, and ignore overlap ([*Nearly Free Electrons and Tight Binding*](/solid/nearly-free-electrons-and-tight-binding/)).

**Examples.**
- **Ethylene** (2 carbons): $E = \alpha\pm\beta$.
- **A chain of $N$ carbons**: $E_k = \alpha + 2\beta\cos\frac{k\pi}{N + 1}$, $k = 1, \dots, N$. The gap between the highest filled and lowest empty level shrinks as the chain grows: long polyenes absorb visible light (the colours of carrots and tomatoes), and the infinite chain is polyacetylene, gapped only by the Peierls distortion ([*Electron–Phonon Coupling, Polarons and Charge Density Waves*](/materials/electron-phonon-coupling-polarons-and-charge-density-waves/)).
- **A ring of $N$ carbons**: $E_k = \alpha + 2\beta\cos\frac{2\pi k}{N}$.

**Benzene** ($N = 6$): $k = 0$ gives $\alpha + 2\beta$; $k = \pm1$ give $\alpha + \beta$ (twice); $k = \pm2$ give $\alpha - \beta$ (twice); $k = 3$ gives $\alpha - 2\beta$. (Remember $\beta < 0$, so $\alpha + 2\beta$ is lowest.) Six π electrons fill the three bonding levels:

$$
E_\pi = 2(\alpha + 2\beta) + 4(\alpha + \beta) = 6\alpha + 8\beta .
$$

Three separate double bonds would give $3\times2(\alpha + \beta) = 6\alpha + 6\beta$. Benzene is lower by $2\beta\approx-1.5$ eV: the **delocalisation energy**.

**Hückel's rule.** A ring's levels come as one lowest level then degenerate pairs. With $4n + 2$ π electrons every level is filled: a closed shell, **aromatic** (benzene, the cyclopentadienyl anion, the tropylium cation). With $4n$, a degenerate pair is half-filled: **antiaromatic** (cyclobutadiene, which distorts into a rectangle to escape).

## Shapes and reactions

**Walsh diagrams** follow orbital energies as a molecule bends. For AH$_2$ molecules, whether an orbital stabilised by bending is occupied decides the shape: BeH$_2$ (4 valence electrons) is linear, H$_2$O (8) is bent at 104.5°.

**Frontier orbitals** (Fukui, 1952): reactions are governed by the interaction between the highest occupied orbital (HOMO) of one molecule and the lowest unoccupied orbital (LUMO) of the other, the stronger the closer their energies and the better their overlap.

**Woodward–Hoffmann rules** (1965): concerted ring-forming reactions conserve orbital symmetry. Heating allows [4+2] cycloadditions (the Diels–Alder reaction) but forbids [2+2]; light reverses the pattern. Ring closures twist both ends the same way or opposite ways depending on the electron count. Fukui and Hoffmann shared the 1981 Nobel Prize.

**Symmetry.** Point groups and character tables ([*Symmetries and Conservation Laws*](/mechanics/symmetries-and-conservation-laws/)) label orbitals (σ, π, δ; $a_{1g}$, $e_g$, …), decide which atomic orbitals may combine, and give spectroscopic selection rules. **Ligand-field theory** applies MOs to transition-metal complexes, explaining the $t_{2g}$–$e_g$ splitting, the colours of complexes and π back-bonding.

<div class="takeaways">
<h6>Key takeaways</h6>

1. LCAO: $E_\pm=(\alpha\pm\beta)/(1\pm S)$; antibonding is raised more than bonding is lowered.
2. Bond order = ½(bonding − antibonding); N₂ triple bond; O₂ order 2, triplet and paramagnetic.
3. Hückel rings $E_k=\alpha+2\beta\cos(2\pi k/N)$; benzene $6\alpha+8\beta$, delocalisation $2\beta$; 4n+2 π electrons are aromatic.
4. Walsh diagrams explain shapes; frontier orbitals and Woodward–Hoffmann rules explain which reactions are allowed.
5. Point-group symmetry labels MOs; ligand-field theory explains transition-metal complexes.

</div>
