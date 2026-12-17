---
title: "Time-Independent Perturbation Theory"
key: "Time-Independent Perturbation Theory"
part: "mechanics"
order: 12
summary: "How a small extra term shifts energies and tilts states: first and second order derived, degenerate levels, the Stark effect, fine structure, the Zeeman effect and the 21 cm line."
plain: "Almost no realistic problem can be solved exactly. But many are a solvable problem plus a small nudge. Perturbation theory computes the effect of the nudge order by order: first the average of the nudge in the old state, then the way the state tilts towards its neighbours. With it we can explain the finest details of the hydrogen spectrum, down to the 21 cm line of radio astronomy."
refs: ["D. J. Griffiths and D. F. Schroeter, *Introduction to Quantum Mechanics*, 3rd ed. (Cambridge, 2018), ch. 7", "R. Shankar, *Principles of Quantum Mechanics*, 2nd ed. (Springer, 1994), ch. 17", "H. A. Bethe and E. E. Salpeter, *Quantum Mechanics of One- and Two-Electron Atoms*"]
labs: ["perturbation_lab"]
minutes: 6
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=time-independent-perturbation-theory"
---
## Setting up the expansion

Write the Hamiltonian as a solved part plus a small extra:

$$
\hat H = \hat H^0 + \lambda\hat H',
$$

where we know the eigenstates $|n^0\rangle$ and energies $E_n^0$ of $\hat H^0$, and $\lambda$ is a bookkeeping parameter (set to 1 at the end) that counts powers of the small term. Expand the unknowns in powers of $\lambda$:

$$
E_n = E_n^0 + \lambda E_n^1 + \lambda^2E_n^2 + \cdots,\qquad |n\rangle = |n^0\rangle + \lambda|n^1\rangle + \cdots
$$

Substitute into $\hat H|n\rangle = E_n|n\rangle$ and collect terms with the same power of $\lambda$. The $\lambda^1$ terms give

$$
\hat H^0|n^1\rangle + \hat H'|n^0\rangle = E_n^0|n^1\rangle + E_n^1|n^0\rangle .
$$


## First order

**The energy.** Take the bracket of the $\lambda^1$ equation with $\langle n^0|$. Because $\hat H^0$ is Hermitian, $\langle n^0|\hat H^0|n^1\rangle = E_n^0\langle n^0|n^1\rangle$, which cancels the same term on the right. What's left:

$$
E_n^1 = \langle n^0|\hat H'|n^0\rangle .
$$

**The first-order energy shift is the average of the perturbation in the unperturbed state.** Often this is all you need.

**The state.** Take the bracket with $\langle m^0|$ for $m\neq n$ instead: $(E_m^0 - E_n^0)\langle m^0|n^1\rangle + \langle m^0|\hat H'|n^0\rangle = 0$. So the state tilts towards each neighbour:

$$
|n^1\rangle = \sum_{m\neq n}\frac{\langle m^0|\hat H'|n^0\rangle}{E_n^0 - E_m^0}\,|m^0\rangle .
$$

Neighbours that are strongly connected by $\hat H'$ and close in energy get mixed in the most.

## Second order: levels repel

Doing the same with the $\lambda^2$ terms and the bracket $\langle n^0|$ gives

$$
E_n^2 = \sum_{m\neq n}\frac{|\langle m^0|\hat H'|n^0\rangle|^2}{E_n^0 - E_m^0} .
$$

Look at the signs. The numerator is always positive. A level **above** $n$ ($E_m^0 > E_n^0$) gives a negative term and pushes $E_n$ **down**; a level **below** pushes it **up**. **Levels repel.** For the ground state every denominator is negative, so **the second-order correction always lowers the ground state.**

**When does it work?** When $|\langle m^0|\hat H'|n^0\rangle|\ll|E_n^0 - E_m^0|$: the coupling is small compared with the spacing. It fails when levels are close. And for some perturbations (like adding $\lambda x^4$ to an oscillator) the series is only **asymptotic**: the first few orders are excellent, then the terms start to grow. The [*Perturbation vs exact*](/mechanics/time-independent-perturbation-theory/#lab-perturbation_lab) lab shows this happening.

## Degenerate levels

If several states share the energy $E_n^0$, the denominators above are zero and the method breaks. The cure is to choose the starting states wisely: **inside the degenerate subspace, first diagonalise $\hat H'$.** Its eigenvectors are the "good" starting states, and its eigenvalues are the first-order shifts:

$$
\det\Big(\langle n_i^0|\hat H'|n_j^0\rangle - E^1\delta_{ij}\Big) = 0 .
$$

**A shortcut.** If some operator $\hat A$ commutes with both $\hat H^0$ and $\hat H'$, its eigenstates (with distinct eigenvalues) are already the good states.

**Example: the linear Stark effect.** Put hydrogen's $n = 2$ level (four states: $2s$ and three $2p$) in an electric field $\mathcal E\hat z$, so $\hat H' = e\mathcal Ez$. By parity and the $\Delta m = 0$ rule, $z$ connects only $2s$ and $2p_{m=0}$, with $\langle2s|z|2p_0\rangle = -3a_0$. In that two-state block the matrix is $\begin{pmatrix}0 & -3ea_0\mathcal E\\ -3ea_0\mathcal E & 0\end{pmatrix}$, with eigenvalues $\pm3ea_0\mathcal E$ and eigenvectors $\frac{1}{\sqrt2}(|2s\rangle\mp|2p_0\rangle)$. The energy shift is **linear** in the field, something only possible because of the degeneracy (a non-degenerate ground state shifts only quadratically).

## Fine structure of hydrogen

The Bohr energies $-13.6\ \text{eV}/n^2$ get corrections of relative size $\alpha^2\approx5\times10^{-5}$, where

$$
\alpha = \frac{e^2}{4\pi\epsilon_0\hbar c}\approx\frac{1}{137}
$$

is the **fine-structure constant**. Two effects contribute at this order:

- **Relativistic kinetic energy.** $T = \sqrt{p^2c^2 + m^2c^4} - mc^2\approx\frac{p^2}{2m} - \frac{p^4}{8m^3c^2}$. Treating the second term as $\hat H'$ gives $E_r^1 = -\frac{(E_n^0)^2}{2mc^2}\Big[\frac{4n}{l + 1/2} - 3\Big]$.
- **Spin–orbit coupling.** In the electron's own frame the proton circles it and creates a magnetic field, which couples to the electron's spin: $\hat H'_{so} = \frac{e^2}{8\pi\epsilon_0m^2c^2r^3}\hat{\mathbf S}\cdot\hat{\mathbf L}$ (including Thomas's factor of ½). The good states have definite total $j$.

The two add up to a remarkably simple result that depends only on $n$ and $j$:

$$
E_{nj} = -\frac{13.6\ \text{eV}}{n^2}\Big[1 + \frac{\alpha^2}{n^2}\Big(\frac{n}{j + 1/2} - \frac34\Big)\Big] .
$$

Levels with the same $n$ and $j$ (like $2s_{1/2}$ and $2p_{1/2}$) stay degenerate. The Dirac equation gives exactly this formula. The tiny measured split between those two, the **Lamb shift** (about 1 GHz), comes from quantum electrodynamics (Part III).

## Zeeman splitting and the 21 cm line

**The Zeeman effect.** In an external field, $\hat H'_Z = \frac{e}{2m}\big(\hat{\mathbf L} + 2\hat{\mathbf S}\big)\cdot\mathbf B$. Which states are "good" depends on the field strength compared with fine structure:

- **Weak field**: $j$, $m_j$ are good, and $E_Z^1 = \mu_Bg_JBm_j$ with the Landé factor $g_J = 1 + \frac{j(j+1) - l(l+1) + 3/4}{2j(j+1)}$.
- **Strong field** (Paschen–Back): $m_l$, $m_s$ are good, and $E_Z^1 = \mu_BB(m_l + 2m_s)$.

**Hyperfine structure.** The proton has its own magnetic moment, which couples to the electron's spin: $\hat H'_{hf}\propto\hat{\mathbf S}_p\cdot\hat{\mathbf S}_e$. In the ground state the total spin is 1 or 0, and by the $\mathbf S_1\cdot\mathbf S_2$ identity of the angular-momentum chapter the two are split by

$$
\Delta E = \frac{4g_p\hbar^4}{3m_pm_e^2c^2a_0^4}\approx5.88\times10^{-6}\ \text{eV}\quad\Rightarrow\quad \nu = 1420\ \text{MHz},\qquad \lambda = 21\ \text{cm} .
$$

Hydrogen atoms flipping between these levels emit the **21 cm line**, by which radio astronomers map neutral hydrogen across the galaxy and beyond.

<div class="takeaways">
<h6>Key takeaways</h6>

1. First order: $E^1_n=\langle n^0|\hat H'|n^0\rangle$, the average of the perturbation.
2. Second order: $E^2_n=\sum_{m\ne n}|H'_{mn}|^2/(E^0_n-E^0_m)$: levels repel, and the ground state always goes down.
3. Degenerate levels: diagonalise the perturbation inside the degenerate subspace first (linear Stark effect ±3ea₀ℰ).
4. Fine structure is of order α² and depends only on n and j.
5. Zeeman splitting differs in weak and strong fields; hyperfine splitting gives the 21 cm line at 1420 MHz.

</div>
