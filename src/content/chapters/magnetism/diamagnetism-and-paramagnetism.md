---
title: "Diamagnetism and Paramagnetism"
key: "Diamagnetism and Paramagnetism"
part: "magnetism"
order: 2
summary: "Atoms in a field: Larmor diamagnetism, Curie paramagnetism and the Brillouin function, Hund's rules and the Landé g-factor, rare-earth and 3d ions, crystal fields and quenching, Van Vleck and Pauli paramagnetism, and magnetic cooling."
plain: "All atoms are weakly repelled by a magnet, because the field slightly speeds up or slows down their orbiting electrons. Atoms with unpaired electrons also carry a permanent moment, which a field tries to line up against the jiggling of heat; the alignment weakens as temperature rises. Inside a crystal, neighbouring atoms twist and lock the electron orbits, so often only the electron spins remain to be aligned. These effects, small as they are, map out the electronic structure of every ion."
refs: ["J. M. D. Coey, *Magnetism and Magnetic Materials* (Cambridge, 2010), ch. 3–4", "N. W. Ashcroft and N. D. Mermin, *Solid State Physics* (Harcourt, 1976), ch. 31", "C. Kittel, *Introduction to Solid State Physics*, 8th ed. (Wiley, 2005), ch. 11"]
labs: ["meanfield_lab"]
minutes: 6
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=diamagnetism-and-paramagnetism"
---
## An atom in a field

For electrons in a uniform field $\mathbf B$ (described by the vector potential $\mathbf A = \frac12\mathbf B\times\mathbf r$, [*Charged Particles and Spin in Fields*](/mechanics/charged-particles-and-spin-in-fields/)), expanding $(\mathbf p + e\mathbf A)^2/2m$ gives

$$
H = H_0 + \mu_B(\mathbf L + g_s\mathbf S)\cdot\mathbf B + \frac{e^2}{8m_e}\sum_i(\mathbf B\times\mathbf r_i)^2 .
$$

($\mathbf L$ and $\mathbf S$ are the total orbital and spin angular momenta in units of $\hbar$, $g_s\approx2$.)
- The **linear** term is paramagnetic: it lowers the energy of moments aligned with the field.
- The **quadratic** term is diamagnetic: it always **raises** the energy, so the atom is pushed out of strong fields.

## Diamagnetism

For a closed-shell atom (all angular momenta paired, $J = L = S = 0$) only the quadratic term survives. With the field along $z$, $(\mathbf B\times\mathbf r)^2 = B^2(x^2 + y^2)$, and for a spherical atom $\langle x^2 + y^2\rangle = \frac23\langle r^2\rangle$. The energy rises like $B^2$, which means a negative susceptibility:

$$
\chi_{\rm Larmor} = -\frac{n\mu_0e^2}{6m_e}\sum_i\langle r_i^2\rangle .
$$

($n$ atoms per volume; the sum runs over electrons.) It is about $-10^{-5}$ for noble gases and ion cores, and **independent of temperature**.

**Examples.** Water ($\chi\approx-9\times10^{-6}$) is diamagnetic enough that a living frog floats in a strong (16 T) field gradient. Superconductors are perfect diamagnets, $\chi = -1$.

**Conduction electrons** add an orbital **Landau diamagnetism**, $\chi_L = -\frac13\chi_P$ for free electrons (one-third of their spin paramagnetism, below). It is much larger in bismuth and graphite, where light effective masses enhance it.

## Curie paramagnetism and the Brillouin function

**An ion with a permanent moment.** An ion with total angular momentum $J$ has $2J + 1$ states, $m_J = -J, \dots, J$, with energies $E = g_J\mu_BBm_J$ in a field. Heat populates them according to Boltzmann factors; the average magnetisation is

$$
M = ng_J\mu_BJ\,B_J(x),\qquad x = \frac{g_J\mu_BJB}{k_BT},
$$

where the **Brillouin function**

$$
B_J(x) = \frac{2J + 1}{2J}\coth\frac{(2J + 1)x}{2J} - \frac1{2J}\coth\frac{x}{2J}
$$

goes from 0 (no alignment) to 1 (saturation).

**Special cases.**
- $J = \frac12$ (two levels): $M = n\mu_B\tanh(\mu_BB/k_BT)$.
- $J\to\infty$ (classical arrows): the Langevin function $\coth x - 1/x$.

**Curie's law.** In weak fields, $B_J(x)\approx\frac{J + 1}{3J}x$, which gives

$$
\chi = \frac CT,\qquad C = \frac{n\mu_0\mu_{\rm eff}^2}{3k_B},\qquad \mu_{\rm eff} = g_J\sqrt{J(J+1)}\,\mu_B .
$$

Susceptibility falls as $1/T$: heat scrambles the alignment. Plotting $1/\chi$ against $T$ gives a straight line whose slope yields $\mu_{\rm eff}$: the standard way to identify an ion's magnetic state. The [*Mean-field magnet*](/magnetism/ferromagnetism/#lab-meanfield_lab) lab plots Brillouin curves.

## Hund's rules and the Landé g-factor

For a partly filled shell, the ground state follows **Hund's rules** ([*Atoms and Solids*](/mechanics/atoms-and-solids/)):
1. maximise the total spin $S$;
2. then maximise the total orbital angular momentum $L$;
3. $J = |L - S|$ if the shell is less than half full, $J = L + S$ if more.

The moment along $\mathbf J$ involves the **Landé g-factor**:

$$
g_J = \frac32 + \frac{S(S+1) - L(L+1)}{2J(J+1)} .
$$

*Check:* pure spin ($L = 0$, $J = S$) gives $g_J = \frac32 + \frac12 = 2$ ✓; pure orbit ($S = 0$, $J = L$) gives $\frac32 - \frac12 = 1$ ✓.

**Rare earths.** The 4f shell lies deep inside the ion, shielded by the 5s and 5p electrons, so neighbouring atoms barely affect it. The free-ion formula $\mu_{\rm eff} = g_J\sqrt{J(J+1)}\mu_B$ works across the series: Gd³⁺ ($S = \frac72$, $L = 0$) gives $7.94\mu_B$; Dy³⁺ ($J = \frac{15}2$) gives $10.6\mu_B$. The exceptions, Sm³⁺ and Eu³⁺, have excited $J$ levels close enough to mix in.

## 3d ions: crystal fields and quenching

**The 3d shell is on the outside**, so the electric field of neighbouring ions (the **crystal field**, 1–2 eV) is much stronger than spin–orbit coupling (~50 meV). In an octahedron of neighbours, the five d orbitals split into a lower triplet ($t_{2g}$) and an upper doublet ($e_g$), separated by $\Delta = 10Dq$.

**Quenching.** If the crystal field leaves a non-degenerate orbital ground state, the average orbital angular momentum vanishes, $\langle\mathbf L\rangle = 0$, and only the spin contributes:

$$
\mu_{\rm eff}\approx2\sqrt{S(S+1)}\,\mu_B\quad(\text{"spin only"}),
$$

which matches iron-group salts well.

**Consequences.**
- Depending on whether $\Delta$ or Hund's coupling wins, ions take **high-spin** or **low-spin** states (Fe²⁺: $S = 2$ or $S = 0$); molecules that switch between them are "spin-crossover" materials.
- Leftover orbital degeneracy drives **Jahn–Teller** distortions (Cu²⁺, Mn³⁺): the surroundings stretch to lower the energy.
- Weak residual spin–orbit coupling gives small orbital moments, shifts of $g$ from 2, and magnetic anisotropy.
- **Kramers' theorem:** an ion with an odd number of electrons keeps at least a two-fold degeneracy in any electric field; only a magnetic field can split it.

## Van Vleck and Pauli paramagnetism

**Van Vleck paramagnetism.** Even an ion with a non-magnetic ground state becomes slightly magnetic: a field mixes excited states into the ground state (second-order perturbation theory, [*Time-Independent Perturbation Theory*](/mechanics/time-independent-perturbation-theory/)), lowering its energy by an amount $\propto B^2$:

$$
\chi_{\rm VV} = 2n\mu_0\mu_B^2\sum_{n\neq0}\frac{|\langle n|L_z + 2S_z|0\rangle|^2}{E_n - E_0},
$$

positive and independent of temperature (Eu³⁺, Sm³⁺, Co³⁺ complexes).

**Pauli paramagnetism of metals.** Conduction electrons are spins, so why don't they follow Curie's law? Because of the exclusion principle: only electrons within about $k_BT$ of the Fermi level can flip ([*Free Electrons in Metals*](/solid/free-electrons-in-metals/)). The result:

$$
\chi_P = \mu_0\mu_B^2\,g(E_F),
$$

about $10^{-5}$ and temperature-independent, far smaller than Curie's law would give for free spins. Electron–electron exchange enhances it by the Stoner factor $1/(1 - Ig(E_F))$, nearly divergent in palladium ([*Ferromagnetism*](/magnetism/ferromagnetism/)).

## Cooling by demagnetisation

**The idea.** The entropy of a set of paramagnetic spins depends only on $B/T$. So:
1. at low temperature, apply a strong field to align the spins (removing their entropy into a cold bath);
2. isolate the sample;
3. slowly lower the field. With $B/T$ (and so the entropy) held fixed, **the temperature falls in proportion to the field**.

It stops at the small internal fields between spins. Electronic paramagnets reach millikelvin (Giauque, 1933); demagnetising **nuclear** spins in copper reaches microkelvin for the nuclei and below 100 μK for the electrons. Near room temperature, the related **magnetocaloric effect** in gadolinium and La(Fe,Si)$_{13}$ is being developed for refrigerators without gas.

<div class="takeaways">
<h6>Key takeaways</h6>

1. Larmor diamagnetism $\chi\approx-10^{-5}$, independent of $T$; Landau diamagnetism $=-\frac13\chi_P$.
2. Curie law $\chi=C/T$ with $\mu_{\rm eff}=g_J\sqrt{J(J+1)}\mu_B$; the Brillouin function for any $J$.
3. Hund's rules fix $S, L, J$; Landé $g_J=\frac32+\frac{S(S+1)-L(L+1)}{2J(J+1)}$; works for 4f ions.
4. Crystal fields quench orbital moments in 3d ions: spin-only moments, high/low spin, Jahn–Teller.
5. Pauli $\chi_P=\mu_0\mu_B^2g(E_F)$ and Van Vleck are temperature-independent; demagnetisation cools to μK.

</div>
