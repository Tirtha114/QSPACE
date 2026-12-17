---
title: "Classical Mechanics Toolkit"
key: "Classical Mechanics Toolkit"
part: "mechanics"
order: 1
summary: "Action and the Euler–Lagrange equations, Hamilton's equations and phase space, Poisson brackets, charged particles, and symmetries: the classical language quantum mechanics is translated from."
plain: "Newton describes motion with forces. A more powerful description gives every possible path a single number, the action, and says nature picks the path where that number stops changing. A second description uses the energy written in terms of position and momentum, and moves a point around a map called phase space. Quantum mechanics keeps this whole structure and changes one rule: position and momentum no longer commute. Learning the classical version first makes the quantum rules look inevitable rather than arbitrary."
refs: ["R. Shankar, *Principles of Quantum Mechanics*, 2nd ed. (Springer, 1994), ch. 2", "H. Goldstein, C. Poole and J. Safko, *Classical Mechanics*, 3rd ed., ch. 1–2, 8–9", "L. D. Landau and E. M. Lifshitz, *Mechanics*, ch. 1–2"]
labs: ["phase_space_lab"]
minutes: 10
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=classical-mechanics-toolkit"
---
## Why another way of doing mechanics?

Newton's law $F = ma$ works beautifully for a ball on a table. It becomes painful for a pendulum on a moving cart, a spinning top, or a planet described in polar coordinates, because forces are vectors and every change of coordinates mixes their components.

In the 1700s and 1800s Lagrange and Hamilton found two reformulations that use **scalars** (single numbers) instead of vectors: the *Lagrangian* and the *Hamiltonian*. They give exactly the same predictions as Newton, but:

- changing coordinates is effortless,
- conserved quantities (energy, momentum, angular momentum) fall out of symmetries automatically,
- and, most importantly for us, **quantum mechanics is built directly on them**. The Schrödinger equation uses the Hamiltonian, and Feynman's path integral uses the action.

This chapter builds the toolkit step by step.

## The principle of least action

**Setting up.** Describe the system by a coordinate $q(t)$ (a position, an angle, anything). A **path** is a whole history $q(t)$ from a start time $t_1$ to an end time $t_2$, with the endpoints fixed. Define the **Lagrangian** as kinetic minus potential energy,

$$
L(q,\dot q) = T - V,
$$

where $\dot q = dq/dt$ is the velocity. For a particle on a line, $L = \frac12m\dot x^2 - V(x)$.

**The action** of a path is the total of $L$ along it:

$$
S[q] = \int_{t_1}^{t_2} L(q,\dot q)\,dt .
$$

(The square bracket in $S[q]$ means $S$ depends on the *whole path*, not on a single number.)

**The principle.** The path nature actually takes is the one for which the action is **stationary**: wiggling the path slightly, $q(t)\to q(t) + \delta q(t)$ with $\delta q = 0$ at both ends, changes $S$ only at second order in the wiggle. (Usually it is a minimum, hence "least action", but stationary is what matters.)

**Deriving the equation of motion.** Change the path by $\delta q$. The Lagrangian changes by

$$
\delta L = \frac{\partial L}{\partial q}\delta q + \frac{\partial L}{\partial\dot q}\delta\dot q .
$$

The second term has $\delta\dot q = \frac{d}{dt}\delta q$. Integrate it by parts (move the time derivative off $\delta q$):

$$
\int\frac{\partial L}{\partial\dot q}\frac{d}{dt}\delta q\,dt = \Big[\frac{\partial L}{\partial\dot q}\delta q\Big]_{t_1}^{t_2} - \int\frac{d}{dt}\Big(\frac{\partial L}{\partial\dot q}\Big)\delta q\,dt .
$$

The bracket vanishes because $\delta q = 0$ at the ends. So

$$
\delta S = \int_{t_1}^{t_2}\Big(\frac{\partial L}{\partial q} - \frac{d}{dt}\frac{\partial L}{\partial\dot q}\Big)\delta q\,dt .
$$

For this to vanish for **every** wiggle $\delta q(t)$, the bracket itself must be zero at every moment:

$$
\frac{d}{dt}\frac{\partial L}{\partial\dot q} = \frac{\partial L}{\partial q} .
$$

These are the **Euler–Lagrange equations**.

**Check: we get Newton back.** For $L = \frac12m\dot x^2 - V(x)$: $\frac{\partial L}{\partial\dot x} = m\dot x$ and $\frac{\partial L}{\partial x} = -V'(x)$. The equation says $\frac{d}{dt}(m\dot x) = -V'(x)$, i.e. $m\ddot x = F$. ✓

**Why bother?** Because $L$ is a single number, changing coordinates costs nothing: write $T$ and $V$ in the new variables and the same equation holds. For a pendulum of length $\ell$ at angle $\theta$, $L = \frac12m\ell^2\dot\theta^2 + mg\ell\cos\theta$, and Euler–Lagrange gives $\ddot\theta = -\frac g\ell\sin\theta$ in one line. And in quantum mechanics, the action reappears as a phase $e^{iS/\hbar}$ carried by every path (chapter [*Path Integrals*](/mechanics/path-integrals/)).

## Hamilton's equations and phase space

**Momentum and energy.** Define the **canonical momentum** $p = \partial L/\partial\dot q$ (for a particle, $p = m\dot x$, the usual momentum) and the **Hamiltonian**

$$
H(q,p) = p\,\dot q - L,
$$

written as a function of $q$ and $p$ (this switch of variables is called a *Legendre transform*). For a particle: $H = p\cdot\frac pm - \big(\frac{p^2}{2m} - V\big) = \frac{p^2}{2m} + V(x)$, the **total energy**.

**Hamilton's equations.** The single second-order Euler–Lagrange equation becomes two first-order ones:

$$
\dot q = \frac{\partial H}{\partial p},\qquad \dot p = -\frac{\partial H}{\partial q} .
$$

Check for a particle: $\dot x = p/m$ (the definition of momentum) and $\dot p = -V'(x)$ (Newton). ✓

**Phase space.** The state of the system at one moment is now a **point** $(q,p)$ on a map with position across and momentum up, called **phase space**. Hamilton's equations say how that point moves: $H$ acts like a set of instructions for a flow. For a harmonic oscillator, $H = \frac{p^2}{2m} + \frac12m\omega^2q^2$; the curves of constant $H$ are **ellipses**, and the point goes round its ellipse at angular frequency $\omega$.

**Energy is conserved.** Along the motion, $\frac{dH}{dt} = \frac{\partial H}{\partial q}\dot q + \frac{\partial H}{\partial p}\dot p = \frac{\partial H}{\partial q}\frac{\partial H}{\partial p} - \frac{\partial H}{\partial p}\frac{\partial H}{\partial q} = 0$ (when $H$ has no explicit time dependence).

**Liouville's theorem.** Take a small blob of starting points in phase space and let them all move. The blob's shape distorts, but its **area never changes**. This is the classical shadow of a quantum fact: one quantum state occupies about $2\pi\hbar$ of phase-space area, and that area is conserved too.

Quantum mechanics is built on the Hamiltonian: the Schrödinger equation is $i\hbar\,\partial_t\psi = \hat H\psi$, where $\hat H$ is $H$ with $q$ and $p$ turned into operators.

## Poisson brackets: the bridge to commutators

For any two quantities $f(q,p)$ and $g(q,p)$ define the **Poisson bracket**

$$
\{f,g\} = \sum_i\Big(\frac{\partial f}{\partial q_i}\frac{\partial g}{\partial p_i} - \frac{\partial f}{\partial p_i}\frac{\partial g}{\partial q_i}\Big) .
$$

**The basic brackets.** With $f = q$, $g = p$: $\frac{\partial q}{\partial q}\frac{\partial p}{\partial p} - 0 = 1$. So

$$
\{q_i,p_j\} = \delta_{ij},\qquad \{q_i,q_j\} = \{p_i,p_j\} = 0 .
$$

**Time evolution in one line.** Using Hamilton's equations, any quantity changes as

$$
\frac{df}{dt} = \frac{\partial f}{\partial q}\dot q + \frac{\partial f}{\partial p}\dot p = \{f,H\} + \frac{\partial f}{\partial t} .
$$

So a quantity is **conserved exactly when its bracket with $H$ vanishes**.

**Dirac's discovery.** Quantum mechanics follows from replacing the bracket by a commutator divided by $i\hbar$:

$$
\{f,g\}\ \longrightarrow\ \frac{1}{i\hbar}\big[\hat f,\hat g\big],\qquad\text{so}\qquad \{x,p\} = 1\ \longrightarrow\ [\hat x,\hat p] = i\hbar .
$$

Every structural fact above survives. The time-evolution rule becomes **Heisenberg's equation**, $\frac{d\hat A}{dt} = \frac i\hbar[\hat H,\hat A]$, and "commutes with $\hat H$" still means "conserved". The factor $i$ is needed because the commutator of two Hermitian operators is anti-Hermitian; $\hbar$ sets the scale where classical and quantum part ways.

## A charged particle in electric and magnetic fields

The magnetic force $q\mathbf v\times\mathbf B$ depends on velocity, so it cannot come from an ordinary potential energy. It does come from this Lagrangian:

$$
L = \tfrac12m\mathbf v^2 - q\phi + q\,\mathbf v\cdot\mathbf A,
$$

where $\phi$ is the electric potential and $\mathbf A$ the **vector potential**, with $\mathbf E = -\nabla\phi - \partial_t\mathbf A$ and $\mathbf B = \nabla\times\mathbf A$. Its Euler–Lagrange equation is exactly the Lorentz force law, $m\dot{\mathbf v} = q(\mathbf E + \mathbf v\times\mathbf B)$.

**The canonical momentum changes.** Now $\mathbf p = \partial L/\partial\mathbf v = m\mathbf v + q\mathbf A$: it is no longer mass times velocity. The Hamiltonian is

$$
H = \frac{(\mathbf p - q\mathbf A)^2}{2m} + q\phi .
$$

This **minimal coupling** rule, "replace $\mathbf p$ by $\mathbf p - q\mathbf A$", is exactly how electromagnetism enters the Schrödinger equation, the Dirac equation and quantum electrodynamics.

**Gauge freedom.** The potentials are not unique: changing $\mathbf A\to\mathbf A + \nabla\lambda$ and $\phi\to\phi - \partial_t\lambda$, for any function $\lambda(\mathbf r,t)$, leaves $\mathbf E$ and $\mathbf B$ unchanged. This harmless-looking freedom is the seed of every gauge theory in particle physics.

## Symmetries and conservation laws

**Cyclic coordinates.** If $L$ does not depend on some coordinate $q_k$ (it is "cyclic"), the Euler–Lagrange equation says $\frac{d}{dt}p_k = \frac{\partial L}{\partial q_k} = 0$: its momentum is conserved.

**Noether's theorem** generalises this: every continuous symmetry of $L$ gives a conserved quantity.

| Symmetry of $L$ | Conserved quantity |
|---|---|
| shifting all positions (space translation) | linear momentum $\mathbf p$ |
| rotating the system | angular momentum $\mathbf L = \mathbf r\times\mathbf p$ |
| shifting the clock (time translation) | energy $H$ |

**Conserved quantities generate their symmetries.** In Hamiltonian language, an infinitesimal symmetry with "generator" $G$ changes any $f$ by $\delta f = \epsilon\{f,G\}$. Momentum generates translations ($\{x,p\} = 1$ shifts $x$ by $\epsilon$), angular momentum generates rotations, the Hamiltonian generates time evolution.

In quantum mechanics the same statement becomes a family of unitary operators:

$$
\hat T(a) = e^{-i\hat pa/\hbar},\qquad \hat R(\theta) = e^{-i\theta\hat L_z/\hbar},\qquad \hat U(t) = e^{-i\hat Ht/\hbar},
$$

for translation by $a$, rotation by $\theta$ about $z$, and evolution for time $t$. The chapter [*Symmetries and Conservation Laws*](/mechanics/symmetries-and-conservation-laws/) develops this.

## Worked problems

**1. A falling particle.** $L = \frac12m\dot z^2 - mgz$. Euler–Lagrange: $m\ddot z = -mg$. Hamiltonian: $p = m\dot z$, $H = \frac{p^2}{2m} + mgz$.

**2. Phase-space ellipse.** For $H = \frac{p^2}{2m} + \frac12m\omega^2x^2$ at energy $E$, the orbit $\frac{p^2}{2mE} + \frac{x^2}{2E/m\omega^2} = 1$ is an ellipse with semi-axes $\sqrt{2mE}$ and $\sqrt{2E/m\omega^2}$. Its area is $\pi\cdot\sqrt{2mE}\cdot\sqrt{2E/m\omega^2} = 2\pi E/\omega$. Setting this equal to $2\pi\hbar(n+\frac12)$ (one quantum state per $2\pi\hbar$ of area) gives $E = \hbar\omega(n+\frac12)$: the exact quantum oscillator levels.

**3. A Poisson bracket.** Compute $\{x,L_z\}$ with $L_z = xp_y - yp_x$. Since $x$ depends on no momentum, only the term $\frac{\partial x}{\partial x}\frac{\partial L_z}{\partial p_x}$ survives: $\{x,L_z\} = 1\cdot(-y) = -y$. So the change generated by $L_z$ is $\delta x = \epsilon\{x,L_z\} = -\epsilon y$ (and similarly $\delta y = +\epsilon x$): exactly a small rotation by angle $\epsilon$ about the $z$-axis.

**4. Pendulum.** $L = \frac12m\ell^2\dot\theta^2 + mg\ell\cos\theta$ gives $\ddot\theta = -\frac g\ell\sin\theta$; for small angles $\sin\theta\approx\theta$ and the motion is harmonic with $\omega = \sqrt{g/\ell}$.

<div class="takeaways">
<h6>Key takeaways</h6>

1. The physical path makes the action S = ∫(T − V)dt stationary; integrating by parts gives the Euler–Lagrange equations.
2. Hamilton's equations $\dot q=\partial H/\partial p$, $\dot p=-\partial H/\partial q$ move a point through phase space; $H$ is the energy and generates time evolution.
3. Quantisation replaces Poisson brackets by commutators: $\{x,p\}=1\to[\hat x,\hat p]=i\hbar$.
4. Electromagnetism enters through minimal coupling $\mathbf p\to\mathbf p-q\mathbf A$; the potentials have gauge freedom.
5. Each continuous symmetry gives a conserved quantity (Noether), and that quantity generates the symmetry.

</div>
