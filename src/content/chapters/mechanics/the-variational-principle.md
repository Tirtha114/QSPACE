---
title: "The Variational Principle"
key: "The Variational Principle"
part: "mechanics"
order: 13
summary: "Guess a wavefunction and get an upper bound on the ground-state energy: the theorem proved, hydrogen with a Gaussian, helium with a screened charge, the chemical bond, and the matrix method."
plain: "Guess a wavefunction, compute its average energy, and you have an upper bound on the true lowest energy: the real answer can only be lower. Build the guess with adjustable knobs, turn them to lower the energy, and the bound gets tight. This simple idea is behind most of computational chemistry, and it explains why two hydrogen atoms bind into a molecule."
refs: ["D. J. Griffiths and D. F. Schroeter, *Introduction to Quantum Mechanics*, 3rd ed. (Cambridge, 2018), ch. 8", "R. Shankar, *Principles of Quantum Mechanics*, 2nd ed. (Springer, 1994), §16.1", "A. Szabo and N. S. Ostlund, *Modern Quantum Chemistry*, ch. 1–3"]
labs: ["trial_function_lab", "lcao_lab"]
minutes: 5
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=the-variational-principle"
---
## The theorem and its proof

**The statement.** For any normalised state $|\psi\rangle$ whatsoever,

$$
E_{\rm gs}\ \le\ \langle\psi|\hat H|\psi\rangle .
$$

**Proof in two lines.** Expand the guess in the (unknown) energy eigenstates: $|\psi\rangle = \sum_nc_n|n\rangle$ with $\sum_n|c_n|^2 = 1$. Then

$$
\langle\hat H\rangle = \sum_n|c_n|^2E_n\ \ge\ E_{\rm gs}\sum_n|c_n|^2 = E_{\rm gs},
$$

because every $E_n$ is at least the lowest one. An average can never be below its smallest ingredient.

**Two facts make it powerful.**

- **Errors are squared.** If the guess is wrong by a small amount $\epsilon$ (say $|\psi\rangle = |{\rm gs}\rangle + \epsilon|\chi\rangle$), the energy is wrong only by an amount of order $\epsilon^2$, because the first-order term vanishes at a minimum. Mediocre wavefunctions give good energies.
- **Excited states too.** If the guess is forced to be orthogonal to the ground state (for example by having the opposite parity), the same argument bounds the **first excited** state.

**The method.** Choose a family of guesses $\psi(\alpha)$ with an adjustable knob $\alpha$, compute $E(\alpha) = \langle\psi(\alpha)|\hat H|\psi(\alpha)\rangle$, and minimise over $\alpha$. The [*Trial-function tuner*](/mechanics/the-variational-principle/#lab-trial_function_lab) lab does exactly this.

## A worked example: hydrogen with the wrong shape

Pretend we don't know hydrogen's exact ground state, and guess a Gaussian $\psi = Ae^{-br^2}$ instead of the true exponential.

**Step 1: the energy.** Doing the kinetic and Coulomb integrals for this guess gives (in atomic units, where energies are in hartrees, 1 $E_h$ = 27.2 eV, and lengths in $a_0$)

$$
E(b) = \frac{3b}{2} - 2\sqrt{\frac{2b}{\pi}} .
$$

**Step 2: minimise.** $dE/db = \frac32 - \sqrt{\frac{2}{\pi b}} = 0$ gives $b = \frac{8}{9\pi}$.

**Step 3: the bound.** Substituting, $E_{\min} = -\frac{4}{3\pi}\,E_h = -\frac{8}{3\pi}\times13.6\ \text{eV}\approx-11.5$ eV.

The exact answer is $-13.6$ eV, and indeed $-11.5 > -13.6$: an upper bound, 15% off, from a wavefunction with the wrong shape entirely.

## Helium with a screened charge

**The guess.** Put both electrons in hydrogen-like $1s$ orbitals, but with an **adjustable** nuclear charge $Z$ instead of the true $Z = 2$:

$$
\psi(\mathbf r_1,\mathbf r_2) = \frac{Z^3}{\pi a_0^3}\,e^{-Z(r_1 + r_2)/a_0} .
$$

The physical idea: each electron partly hides the nucleus from the other, so each should "see" less than the full charge of 2.

**The energy** (in hartrees). Add up three pieces: kinetic energy $Z^2$ (that is $Z^2/2$ per electron), attraction to the real nucleus $-4Z$ (that is $-2Z$ per electron), and the electrons' mutual repulsion $\frac58Z$:

$$
\langle\hat H\rangle(Z) = Z^2 - 4Z + \tfrac58Z = Z^2 - \tfrac{27}{8}Z .
$$

**Minimise.** $2Z - \frac{27}{8} = 0$ gives $Z = \frac{27}{16}\approx1.69$, and

$$
E = -\Big(\frac{27}{16}\Big)^2E_h = -2.848\,E_h = -77.5\ \text{eV},
$$

against the measured $-79.0$ eV. One knob removed most of the error. Hylleraas, using guesses that depend on the distance between the electrons, matched experiment to many digits by 1929: one of the first convincing tests of quantum mechanics with more than one electron.

## The chemical bond

**H₂⁺: one electron, two protons** a distance $R$ apart. Guess a **linear combination of atomic orbitals** (LCAO), the electron sitting on proton 1 or proton 2:

$$
\psi_\pm = \frac{\psi_{1s}(r_1)\pm\psi_{1s}(r_2)}{\sqrt{2(1\pm S)}},\qquad S(R) = \Big(1 + \frac{R}{a_0} + \frac{R^2}{3a_0^2}\Big)e^{-R/a_0},
$$

where $S$ is the **overlap** of the two atomic orbitals, needed to normalise.

**The result.** Computing $\langle\hat H\rangle$ (including the proton–proton repulsion) for each $R$ gives an energy curve.

- The symmetric combination $\psi_+$ piles electron charge **between** the protons, where it attracts both. Its curve has a **minimum**: a chemical bond, at $R\approx2.4a_0$ with binding energy about 1.8 eV. (The exact values are $2.0a_0$ and 2.8 eV: the variational answer is a bound, so it errs on the side of weaker binding.)
- The antisymmetric combination $\psi_-$ has a node between the protons and no minimum: **antibonding**.

The [*H₂⁺ bonding*](/chemistry/molecular-orbitals/#lab-lcao_lab) lab scans $R$.

**H₂: two electrons.** The Heitler–London guess $\psi_{1s}(r_{1A})\psi_{1s}(r_{2B}) + \psi_{1s}(r_{1B})\psi_{1s}(r_{2A})$, with the electrons in a spin singlet, gives a bound molecule too. The covalent bond is an **exchange effect** (chapter [*Identical Particles*](/mechanics/identical-particles/)).

## The matrix method (Rayleigh–Ritz)

Make the guess a combination of $N$ fixed basis functions: $|\psi\rangle = \sum_ic_i|\chi_i\rangle$, with the coefficients $c_i$ as the knobs. Minimising $\langle\hat H\rangle$ over all the $c_i$ turns into a matrix eigenvalue problem:

$$
\mathbf H\,\mathbf c = E\,\mathbf S\,\mathbf c,\qquad H_{ij} = \langle\chi_i|\hat H|\chi_j\rangle,\qquad S_{ij} = \langle\chi_i|\chi_j\rangle .
$$

($\mathbf S$ is the overlap matrix; for an orthonormal basis it is the identity and this is an ordinary eigenvalue problem.)

**The bonus.** The $k$-th eigenvalue is an upper bound to the $k$-th exact level (the Hylleraas–Undheim–MacDonald theorem), and every bound improves as the basis grows. Hartree–Fock, configuration interaction and coupled-cluster methods in quantum chemistry (Part IX), and the matrix diagonalisations in many experiments on this site, are all variational calculations of this kind.

<div class="takeaways">
<h6>Key takeaways</h6>

1. $\langle\psi|\hat H|\psi\rangle\ge E_{\rm gs}$ for every normalised guess; energy errors are second order in wavefunction errors.
2. A Gaussian guess for hydrogen gives −11.5 eV against the exact −13.6 eV.
3. Screened helium: Z_eff = 27/16 gives −77.5 eV against −79.0 eV measured.
4. LCAO for H₂⁺ gives a bonding curve with a minimum (charge between the protons) and an antibonding curve without one.
5. With a basis the method becomes $\mathbf{Hc}=E\mathbf{Sc}$, whose eigenvalues bound every level.

</div>
