---
title: "Symmetries and Conservation Laws"
key: "Symmetries and Conservation Laws"
part: "mechanics"
order: 7
summary: "Symmetries as operators that commute with the Hamiltonian: translations and momentum, parity and selection rules, rotations, forced degeneracy, and time reversal with Kramers' theorem."
plain: "A symmetry is a change you can make to a system that leaves its physics the same: shift it, rotate it, reflect it, run the film backwards. In quantum mechanics each symmetry is an operator that commutes with the Hamiltonian, and three gifts follow automatically: a conserved quantity, energy levels that must come in families, and transitions that are simply forbidden."
refs: ["D. J. Griffiths and D. F. Schroeter, *Introduction to Quantum Mechanics*, 3rd ed. (Cambridge, 2018), ch. 6", "R. Shankar, *Principles of Quantum Mechanics*, 2nd ed. (Springer, 1994), ch. 11 and §15.3–15.4", "J. J. Sakurai and J. Napolitano, *Modern Quantum Mechanics*, 3rd ed. (Cambridge, 2020), ch. 4"]
labs: ["symmetry_lab"]
minutes: 7
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=symmetries-and-conservation-laws"
---
## Symmetries as operators

A symmetry maps states to states and must not change any probability $|\langle\phi|\psi\rangle|^2$. **Wigner's theorem** says such a map is either a unitary operator (most symmetries) or an *antiunitary* one (time reversal, below).

It is a symmetry **of the dynamics** when it doesn't matter whether you apply it before or after letting time run, i.e. when it commutes with the Hamiltonian:

$$
\hat Q^\dagger\hat H\hat Q = \hat H\quad\Longleftrightarrow\quad [\hat H,\hat Q] = 0 .
$$

**Continuous symmetries and conservation.** A continuous family of symmetries can be written $\hat Q(\theta) = e^{-i\theta\hat G/\hbar}$, where the Hermitian operator $\hat G$ is its **generator** (compare [*Eigenvalues and Special Operators*](/foundations/eigenvalues-and-special-operators/): exponentials of Hermitian operators are unitary). If $\hat Q(\theta)$ commutes with $\hat H$ for every $\theta$, so does $\hat G$, and then

$$
\frac{d\langle G\rangle}{dt} = \frac i\hbar\big\langle[\hat H,\hat G]\big\rangle = 0 .
$$

The generator is conserved. This is **Noether's theorem** in quantum form.

## Translations and momentum

The translation operator slides a wavefunction along by $a$: $\hat T(a)\psi(x) = \psi(x - a)$. Expand in a Taylor series:

$$
\psi(x - a) = \psi - a\psi' + \frac{a^2}{2}\psi'' - \cdots = \sum_n\frac{(-a)^n}{n!}\frac{d^n\psi}{dx^n} = e^{-a\,d/dx}\psi = e^{-ia\hat p/\hbar}\psi,
$$

using $d/dx = i\hat p/\hbar$. So **momentum generates translations**: $\hat T(a) = e^{-ia\hat p/\hbar}$. If the potential doesn't change when shifted ($V(x + a) = V(x)$ for every $a$, i.e. no potential at all), momentum is conserved.

**Discrete translations: crystals.** In a crystal the potential repeats only for one particular shift, $V(x + a) = V(x)$ with $a$ the lattice spacing. Then $\hat T(a)$ commutes with $\hat H$ and the energy eigenstates can be chosen as eigenstates of $\hat T(a)$ too. $\hat T(a)$ is unitary, so its eigenvalues are pure phases, $e^{-iqa}$. That means

$$
\psi(x + a) = e^{iqa}\,\psi(x),
$$

**Bloch's theorem**: in a crystal, moving one cell over only multiplies the wavefunction by a phase. It is the foundation of band theory (chapter [*Atoms and Solids*](/mechanics/atoms-and-solids/)).

## Parity and selection rules

**Parity** reflects through the origin: $\hat\Pi\psi(\mathbf r) = \psi(-\mathbf r)$. It flips position and momentum ($\hat{\mathbf r}\to-\hat{\mathbf r}$, $\hat{\mathbf p}\to-\hat{\mathbf p}$) but not angular momentum ($\hat{\mathbf L} = \hat{\mathbf r}\times\hat{\mathbf p}$ has two sign flips). Doing it twice changes nothing, $\hat\Pi^2 = \mathbb 1$, so its eigenvalues are $\pm1$ ("even" and "odd").

If $V(-\mathbf r) = V(\mathbf r)$, the energy eigenstates can be chosen even or odd. Spherical harmonics have parity $(-1)^l$.

**Selection rules for free.** Take an odd operator like $\hat{\mathbf r}$ (it flips sign under parity) and two states of definite parity $\pi_a$, $\pi_b$. Slip $\hat\Pi^\dagger\hat\Pi = \mathbb 1$ in on both sides:

$$
\langle\psi_a|\hat{\mathbf r}|\psi_b\rangle = \langle\psi_a|\hat\Pi^\dagger\,(\hat\Pi\hat{\mathbf r}\hat\Pi^\dagger)\,\hat\Pi|\psi_b\rangle = \pi_a\pi_b\,\langle\psi_a|(-\hat{\mathbf r})|\psi_b\rangle .
$$

So the matrix element equals $-\pi_a\pi_b$ times itself, and it **vanishes unless the two states have opposite parity**. Since light emission by an atom is driven by $\hat{\mathbf r}$ (the electric dipole), every such transition must change parity (**Laporte's rule**), and an atom in a state of definite parity has no permanent electric dipole moment.

## Rotations and vector operators

A rotation by angle $\theta$ about the axis $\hat n$ is $\hat R = e^{-i\theta\,\hat n\cdot\hat{\mathbf J}/\hbar}$: **angular momentum generates rotations**.

Operators are classified by how they behave under rotation, which shows up in their commutators with $\hat{\mathbf J}$:

$$
\text{scalar: }\ [\hat J_i,\hat S] = 0,\qquad \text{vector: }\ [\hat J_i,\hat V_j] = i\hbar\,\epsilon_{ijk}\hat V_k .
$$

From these commutators alone one can prove the **rotational selection rules**: a scalar operator only connects states with the same $l$ and $m$; a vector operator like $\hat{\mathbf r}$ connects $l\to l\pm1$ (the $l\to l$ option is killed by parity for $\hat{\mathbf r}$) with $\Delta m = 0,\pm1$. These are the rules that decide which spectral lines an atom emits.

The **Wigner–Eckart theorem** goes further: all the matrix elements of such an operator between two angular-momentum families are one single "reduced" number times a Clebsch–Gordan coefficient (defined in the next chapter). Geometry fixes the dependence on $m$; the physics supplies only one constant.

## Symmetry forces degeneracy

If $\hat Q$ commutes with $\hat H$ and $\hat H|\psi\rangle = E|\psi\rangle$, then

$$
\hat H(\hat Q|\psi\rangle) = \hat Q\hat H|\psi\rangle = E\,(\hat Q|\psi\rangle):
$$

$\hat Q|\psi\rangle$ has the **same energy**. If several symmetry operators don't commute with each other (like $\hat L_x$, $\hat L_y$, $\hat L_z$), they can't all be diagonal at once, so they must shuffle states around inside an energy level, and that level **must** contain several states. This is why every central potential has $2l+1$ degenerate states for each $l$. You can see degeneracy split when a symmetry is broken in the [*Symmetry and degeneracy*](/mechanics/symmetries-and-conservation-laws/#lab-symmetry_lab) lab: stretch a square box and its degenerate pairs separate.

**Hidden symmetries.** Hydrogen has more degeneracy than rotations explain: states with different $l$ but the same $n$ coincide ($n^2$ in all). The reason is a hidden symmetry: the quantum **Runge–Lenz vector** $\hat{\mathbf A}$ also commutes with $\hat H$, and together with $\hat{\mathbf L}$ it generates rotations in **four** dimensions, the group $SO(4)$. The isotropic 3D oscillator has a hidden $SU(3)$ for a similar reason.

## Time reversal and Kramers' theorem

Running the film backwards flips momenta and spins but leaves positions alone: $\hat\Theta\hat{\mathbf x}\hat\Theta^{-1} = \hat{\mathbf x}$, $\hat\Theta\hat{\mathbf p}\hat\Theta^{-1} = -\hat{\mathbf p}$.

But then $[\hat x,\hat p] = i\hbar$ would turn into $[\hat x,-\hat p] = i\hbar$, i.e. $[\hat x,\hat p] = -i\hbar$: a contradiction, **unless** $\hat\Theta$ also turns $i$ into $-i$. So time reversal is **antiunitary**: it complex-conjugates numbers. For a spinless particle it is simply complex conjugation of the wavefunction, which is why real potentials allow real eigenfunctions.

For spin-½ particles one finds $\hat\Theta^2 = -1$, which has a striking consequence, **Kramers' theorem**: in any system that is time-reversal symmetric and has an odd number of electrons, every energy level is at least doubly degenerate. (*Why:* if $|\psi\rangle$ and $\hat\Theta|\psi\rangle$ were the same state, applying $\hat\Theta$ again would give back $|\psi\rangle$ up to a phase, but $\hat\Theta^2 = -1$ forbids it, so they are two different states with the same energy.) Only a magnetic field, which breaks time-reversal symmetry, can split such a pair. The same fact protects the edge states of topological insulators.

<div class="takeaways">
<h6>Key takeaways</h6>

1. A symmetry is a unitary (or antiunitary) $\hat Q$ with $[\hat H,\hat Q]=0$; the generator of a continuous symmetry is conserved.
2. Momentum generates translations, $\hat T(a)=e^{-ia\hat p/\hbar}$; a repeating crystal gives Bloch's theorem $\psi(x+a)=e^{iqa}\psi(x)$.
3. Parity kills dipole transitions between states of the same parity (Laporte's rule).
4. Vector operators obey $\Delta l=\pm1$, $\Delta m=0,\pm1$; Wigner–Eckart reduces each family of matrix elements to one number.
5. Non-commuting symmetries force degeneracy; hydrogen's extra degeneracy is a hidden SO(4).
6. Time reversal is antiunitary; with half-integer spin every level is a protected Kramers pair.

</div>
