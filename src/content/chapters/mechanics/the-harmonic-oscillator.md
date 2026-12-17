---
title: "The Harmonic Oscillator"
key: "The Harmonic Oscillator"
part: "mechanics"
order: 4
summary: "Why oscillators are everywhere, the ladder-operator solution derived step by step, Hermite functions, matrix elements by counting, and coherent states."
plain: "Pull anything slightly away from a stable resting point and it oscillates. That makes the harmonic oscillator the first approximation to molecules, crystals, light and, later, every quantum field. Its quantum version has evenly spaced energy levels, a lowest state that can never sit still, and an elegant pair of 'raising' and 'lowering' operators that step up and down the ladder of levels."
refs: ["D. J. Griffiths and D. F. Schroeter, *Introduction to Quantum Mechanics*, 3rd ed. (Cambridge, 2018), §2.3", "R. Shankar, *Principles of Quantum Mechanics*, 2nd ed. (Springer, 1994), ch. 7", "C. Cohen-Tannoudji, B. Diu and F. Laloë, *Quantum Mechanics*, vol. 1, ch. V"]
labs: ["oscillator_phase_space_lab", "stationary_states_lab"]
minutes: 6
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=the-harmonic-oscillator"
---
## Why oscillators are everywhere

Expand any smooth potential around a minimum at $x_0$ as a Taylor series:

$$
V(x) = V(x_0) + V'(x_0)(x - x_0) + \tfrac12V''(x_0)(x - x_0)^2 + \cdots
$$

At a minimum $V'(x_0) = 0$. Dropping the constant and measuring $x$ from $x_0$, small motions see

$$
V(x)\approx\tfrac12m\omega^2x^2,\qquad \omega = \sqrt{V''(x_0)/m} .
$$

So molecular vibrations, phonons in crystals, the modes of the electromagnetic field and the free quantum fields of particle physics are all collections of oscillators. Solve it once, use it forever. The Hamiltonian is

$$
\hat H = \frac{\hat p^2}{2m} + \tfrac12m\omega^2\hat x^2 .
$$


## Ladder operators, step by step

**The idea.** Classically, $H = \frac{1}{2m}(p^2 + m^2\omega^2x^2)$ factorises like $u^2 + v^2 = (u + iv)(u - iv)$. Quantum mechanically $\hat x$ and $\hat p$ don't commute, so the factorisation leaves a remainder, and that remainder is the whole story.

**Define**

$$
\hat a = \sqrt{\frac{m\omega}{2\hbar}}\Big(\hat x + \frac{i\hat p}{m\omega}\Big),\qquad \hat a^\dagger = \sqrt{\frac{m\omega}{2\hbar}}\Big(\hat x - \frac{i\hat p}{m\omega}\Big) .
$$

($\hat a^\dagger$ is the dagger of $\hat a$, since $\hat x$ and $\hat p$ are Hermitian.)

**Multiply them.**

$$
\hat a\hat a^\dagger = \frac{m\omega}{2\hbar}\Big(\hat x^2 + \frac{\hat p^2}{m^2\omega^2} - \frac{i}{m\omega}[\hat x,\hat p]\Big) = \frac{1}{\hbar\omega}\Big(\frac{\hat p^2}{2m} + \tfrac12m\omega^2\hat x^2\Big) + \frac12 .
$$

(The last step uses $[\hat x,\hat p] = i\hbar$: $-\frac{i}{m\omega}\cdot i\hbar = \frac{\hbar}{m\omega}$, times $\frac{m\omega}{2\hbar}$ gives $\frac12$.) So $\hat a\hat a^\dagger = \frac{\hat H}{\hbar\omega} + \frac12$, and in the same way $\hat a^\dagger\hat a = \frac{\hat H}{\hbar\omega} - \frac12$. Subtracting and rearranging:

$$
[\hat a,\hat a^\dagger] = 1,\qquad \hat H = \hbar\omega\Big(\hat a^\dagger\hat a + \tfrac12\Big) = \hbar\omega\Big(\hat N + \tfrac12\Big),
$$

where $\hat N = \hat a^\dagger\hat a$ is the **number operator**.

**Climbing the ladder.** Using $[\hat a,\hat a^\dagger] = 1$, one checks $[\hat N,\hat a^\dagger] = \hat a^\dagger$ and $[\hat N,\hat a] = -\hat a$. So if $\hat N|n\rangle = n|n\rangle$, then $\hat N(\hat a^\dagger|n\rangle) = (n + 1)\hat a^\dagger|n\rangle$: $\hat a^\dagger$ **raises** $n$ by one and $\hat a$ **lowers** it by one.

**There must be a bottom rung.** $n = \langle n|\hat N|n\rangle = \|\hat a|n\rangle\|^2\ge0$, so lowering can't go on forever. There is a state with $\hat a|0\rangle = 0$, and the eigenvalues of $\hat N$ are $0, 1, 2, \dots$

**The result.**

$$
E_n = \hbar\omega\Big(n + \tfrac12\Big),\qquad \hat a^\dagger|n\rangle = \sqrt{n+1}\,|n+1\rangle,\qquad \hat a|n\rangle = \sqrt n\,|n-1\rangle .
$$

Evenly spaced levels, a spacing of $\hbar\omega$, and a **zero-point energy** $\frac12\hbar\omega$. The zero-point energy is the price of the uncertainty principle: sitting exactly at the bottom would mean $\Delta x = 0$ and $\Delta p = 0$ together.

## The wavefunctions

**Ground state.** Write $\hat a|0\rangle = 0$ in position space, with $\hat p = -i\hbar\,d/dx$:

$$
\Big(x + \frac{\hbar}{m\omega}\frac{d}{dx}\Big)\psi_0 = 0 .
$$

This is a first-order equation, $\psi_0' = -\frac{m\omega}\hbar x\,\psi_0$, solved by a Gaussian:

$$
\psi_0(x) = \Big(\frac{m\omega}{\pi\hbar}\Big)^{1/4}e^{-m\omega x^2/2\hbar} .
$$

**Excited states** follow by applying $\hat a^\dagger$ repeatedly. With the dimensionless variable $\xi = \sqrt{m\omega/\hbar}\,x$:

$$
\psi_n(x) = \Big(\frac{m\omega}{\pi\hbar}\Big)^{1/4}\frac{1}{\sqrt{2^nn!}}\,H_n(\xi)\,e^{-\xi^2/2},
$$

where $H_n$ are the **Hermite polynomials**: $H_0 = 1$, $H_1 = 2\xi$, $H_2 = 4\xi^2 - 2$, $H_3 = 8\xi^3 - 12\xi$, …

**The analytic route** reaches the same answer by writing $\psi = h(\xi)e^{-\xi^2/2}$ and solving for $h$ as a power series. The series grows like $e^{\xi^2}$, ruining normalisability, **unless it stops**, and it stops only when $E = \hbar\omega(n + \frac12)$. So here quantisation is literally the demand that the wavefunction be normalisable.

The $n$-th state has $n$ nodes and parity $(-1)^n$. For large $n$ its probability density approaches the classical one, piling up near the turning points where a classical particle moves slowly.

## Matrix elements by counting

Invert the definitions:

$$
\hat x = \sqrt{\frac{\hbar}{2m\omega}}\big(\hat a + \hat a^\dagger\big),\qquad \hat p = i\sqrt{\frac{\hbar m\omega}{2}}\big(\hat a^\dagger - \hat a\big) .
$$

Now averages are counting exercises, no integrals needed.

- $\langle m|\hat x|n\rangle$ is non-zero only for $m = n\pm1$: an oscillating charge absorbs or emits **one quantum at a time** (the selection rule $\Delta n = \pm1$).
- $\hat x^2 = \frac{\hbar}{2m\omega}(\hat a^2 + \hat a\hat a^\dagger + \hat a^\dagger\hat a + \hat a^{\dagger2})$. In $|n\rangle$ only the middle two survive: $\langle n|\hat a\hat a^\dagger|n\rangle = n + 1$ and $\langle n|\hat a^\dagger\hat a|n\rangle = n$. So

$$
\langle n|\hat x^2|n\rangle = \frac{\hbar}{2m\omega}(2n + 1),\qquad \langle n|\hat p^2|n\rangle = \frac{\hbar m\omega}{2}(2n + 1) .
$$

Consequences: kinetic and potential energy are equal on average, $\langle T\rangle = \langle V\rangle = \frac12E_n$ (the virial theorem), and $\sigma_x\sigma_p = \hbar(n + \frac12)$, which reaches the uncertainty limit $\hbar/2$ only in the ground state.

## Coherent states: the most classical quantum states

In the Heisenberg picture (operators move, states stay put) the ladder operators simply rotate: $\hat a(t) = \hat a\,e^{-i\omega t}$.

**Coherent states** are eigenvectors of the lowering operator:

$$
\hat a|\alpha\rangle = \alpha|\alpha\rangle,\qquad |\alpha\rangle = e^{-|\alpha|^2/2}\sum_{n=0}^\infty\frac{\alpha^n}{\sqrt{n!}}|n\rangle,
$$

where $\alpha$ is any complex number. (Check: applying $\hat a$ to each term turns $\frac{\alpha^n}{\sqrt{n!}}|n\rangle$ into $\frac{\alpha^n\sqrt n}{\sqrt{n!}}|n-1\rangle = \alpha\cdot\frac{\alpha^{n-1}}{\sqrt{(n-1)!}}|n-1\rangle$.)

Under time evolution a coherent state stays coherent, with $\alpha\to\alpha e^{-i\omega t}$. Its wavefunction is the ground-state Gaussian **displaced** to $\langle x\rangle = \sqrt{2\hbar/m\omega}\,\mathrm{Re}\,\alpha$, and it swings back and forth exactly like a classical particle **without spreading**, keeping $\sigma_x\sigma_p = \hbar/2$.

The number of quanta in $|\alpha\rangle$ follows a **Poisson distribution** with mean $|\alpha|^2$: $P(n) = e^{-|\alpha|^2}|\alpha|^{2n}/n!$. Laser light is very nearly a coherent state of the field's oscillators.

<div class="takeaways">
<h6>Key takeaways</h6>

1. Near any minimum $V\approx\frac12m\omega^2x^2$: oscillators model vibrations, phonons, light and free fields.
2. $[\hat a,\hat a^\dagger]=1$ and $\hat H=\hbar\omega(\hat N+\frac12)$ give $E_n=\hbar\omega(n+\frac12)$ without solving a differential equation.
3. Eigenfunctions are Hermite polynomials times a Gaussian; normalisability forces the quantisation.
4. $\hat x\propto\hat a+\hat a^\dagger$, so transitions obey $\Delta n=\pm1$; $\langle T\rangle=\langle V\rangle$.
5. Coherent states swing like classical particles without spreading; their quanta are Poisson distributed.

</div>
