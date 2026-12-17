---
title: "Quantum States and the Schrödinger Equation"
key: "Quantum States and Schrodinger Equation"
part: "mechanics"
order: 2
summary: "The wavefunction and Born's rule, why probability is conserved, momentum as a derivative, Ehrenfest's theorem, stationary states and how every motion is built from them."
plain: "In quantum mechanics a particle is described by a wave spread through space. Where the wave is large you are likely to find the particle; where it is small, unlikely. The Schrödinger equation tells the wave how to move. Its simplest solutions just spin their phase in place without changing shape: these are the states of definite energy. Every other motion is a mixture of them, which is why finding the energy levels is always the first job."
refs: ["D. J. Griffiths and D. F. Schroeter, *Introduction to Quantum Mechanics*, 3rd ed. (Cambridge, 2018), ch. 1–3", "R. Shankar, *Principles of Quantum Mechanics*, 2nd ed. (Springer, 1994), ch. 1 and 4"]
labs: ["wavepacket_sandbox_lab", "wavepacket_lab"]
minutes: 8
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=quantum-states-and-schrodinger-equation"
---
## The wavefunction and Born's rule

A particle moving along a line is described by a complex-valued function $\Psi(x,t)$, its **wavefunction**. It changes in time according to the **Schrödinger equation**:

$$
i\hbar\frac{\partial\Psi}{\partial t} = -\frac{\hbar^2}{2m}\frac{\partial^2\Psi}{\partial x^2} + V(x)\Psi .
$$

Reading it term by term: the left side is how fast $\Psi$ changes in time; the first term on the right is the kinetic energy (curvature of the wave); the second is the potential energy $V(x)$ times $\Psi$. $m$ is the mass and $\hbar = h/2\pi\approx1.055\times10^{-34}$ J·s.

**Born's rule.** $|\Psi(x,t)|^2dx$ is the probability of finding the particle between $x$ and $x+dx$ if you measure its position at time $t$. Since the particle must be somewhere,

$$
\int_{-\infty}^{\infty}|\Psi(x,t)|^2\,dx = 1 .
$$

This is the Hilbert-space chapter's "unit vector" condition, for a vector with infinitely many components.

**What was the particle doing before you looked?** Three attitudes: the *realist* says it was somewhere and quantum mechanics is incomplete; the *orthodox* view says it was nowhere in particular and the measurement made it take a position; the *agnostic* refuses the question. Bell's theorem (chapter [*EPR and Bell's Theorem*](/foundations/epr-and-bell-s-theorem/)) showed these are not just words. In any case, a position measurement repeated immediately gives the same answer: the wavefunction has **collapsed** to a spike at the observed position.

## Probability is conserved

If $\Psi$ is normalised at $t = 0$, is it still normalised later? It must be, or Born's rule would make no sense. Let's check.

*Step 1.* The density is $\rho = |\Psi|^2 = \Psi^*\Psi$, so $\frac{\partial\rho}{\partial t} = \Psi^*\frac{\partial\Psi}{\partial t} + \frac{\partial\Psi^*}{\partial t}\Psi$.

*Step 2.* From the Schrödinger equation, $\frac{\partial\Psi}{\partial t} = \frac{i\hbar}{2m}\Psi'' - \frac i\hbar V\Psi$, and its complex conjugate (with $V$ real) is $\frac{\partial\Psi^*}{\partial t} = -\frac{i\hbar}{2m}\Psi^{*\prime\prime} + \frac i\hbar V\Psi^*$.

*Step 3.* Substitute. The $V$ terms cancel, leaving

$$
\frac{\partial\rho}{\partial t} = \frac{i\hbar}{2m}\big(\Psi^*\Psi'' - \Psi^{*\prime\prime}\Psi\big) = \frac{\partial}{\partial x}\Big[\frac{i\hbar}{2m}\big(\Psi^*\Psi' - \Psi^{*\prime}\Psi\big)\Big] .
$$

(Check the last step by differentiating: the $\Psi^{*\prime}\Psi'$ cross terms cancel.)

*Step 4.* Define the **probability current** $J = \frac\hbar m\,\mathrm{Im}\big(\Psi^*\Psi'\big)$. Then

$$
\frac{\partial\rho}{\partial t} + \frac{\partial J}{\partial x} = 0 .
$$

This is a **continuity equation**, the same form as for electric charge: probability is neither created nor destroyed, only moved around. Integrating over all $x$, with $\Psi\to0$ at infinity, gives $\frac{d}{dt}\int|\Psi|^2dx = 0$. ✓

Notice that $V$ had to be real. An imaginary part of $V$ acts as a source or a sink of probability, which physicists use on purpose to model particles being absorbed or decaying.

## Operators and expectation values

**Averages.** The average position over many identically prepared particles is

$$
\langle x\rangle = \int x\,|\Psi|^2\,dx .
$$

**Momentum is a derivative.** Differentiate $\langle x\rangle$ in time, use the Schrödinger equation and integrate by parts twice; the result is $\frac{d\langle x\rangle}{dt} = \frac1m\langle p\rangle$ with

$$
\langle p\rangle = \int\Psi^*\Big(-i\hbar\frac{\partial}{\partial x}\Big)\Psi\,dx .
$$

So position is represented by "multiply by $x$" and momentum by the **operator** $\hat p = -i\hbar\,\partial/\partial x$ (the Formalism chapter showed it is Hermitian). Any classical quantity $Q(x,p)$ becomes $\hat Q = Q(x, -i\hbar\partial_x)$, with average $\langle Q\rangle = \int\Psi^*\hat Q\Psi\,dx$. Energy, for instance, is $\hat H = \frac{\hat p^2}{2m} + V(x)$, and the Schrödinger equation is simply $i\hbar\,\partial_t\Psi = \hat H\Psi$.

**The canonical commutator.** Apply $\hat x\hat p - \hat p\hat x$ to a test function $f$:

$$
x(-i\hbar f') - (-i\hbar)(xf)' = -i\hbar xf' + i\hbar(f + xf') = i\hbar f,
$$

so $[\hat x,\hat p] = i\hbar$. This single equation is the source of every uncertainty relation involving position and momentum.

**Ehrenfest's theorem.** The average momentum obeys

$$
\frac{d\langle p\rangle}{dt} = \Big\langle-\frac{\partial V}{\partial x}\Big\rangle .
$$

This looks like Newton's law, but the force is **averaged over the wave packet**, $\langle F(x)\rangle$, which is not the same as the force at the average position, $F(\langle x\rangle)$, unless the packet is narrow or the potential is at most quadratic. More generally, for any observable,

$$
\frac{d\langle Q\rangle}{dt} = \frac i\hbar\big\langle[\hat H,\hat Q]\big\rangle + \Big\langle\frac{\partial\hat Q}{\partial t}\Big\rangle .
$$

**de Broglie.** A wave $e^{i(kx - \omega t)}$ has momentum $p = \hbar k$, i.e. wavelength $\lambda = h/p$. An electron accelerated through 100 V has $\lambda\approx0.12$ nm, about the spacing of atoms in a crystal, which is why electrons diffract from crystals.

## States, bases and Dirac notation

The wavefunction is the list of coordinates of an abstract state vector $|\Psi\rangle$ in the position basis: $\Psi(x) = \langle x|\Psi\rangle$ (see [*Hilbert Space*](/foundations/hilbert-space/)). In the momentum basis the same state has coordinates $\tilde\Psi(p) = \langle p|\Psi\rangle$, and the two are related by a Fourier transform because

$$
\langle x|p\rangle = \frac{1}{\sqrt{2\pi\hbar}}e^{ipx/\hbar} .
$$

Observables are Hermitian operators. Their eigenvectors form a basis, either discrete ($\langle n|m\rangle = \delta_{nm}$) or continuous ($\langle p|p'\rangle = \delta(p - p')$).

**The general Born rule.** Measuring an observable $\hat Q$ with eigenstates $|q_n\rangle$ gives $q_n$ with probability $|\langle q_n|\Psi\rangle|^2$ (or density $|\langle q|\Psi\rangle|^2$ for a continuous spectrum), and afterwards the state is $|q_n\rangle$. This is exactly rule 2 of the formalism. Two observables that commute share eigenstates and can be sharp together; two that do not, cannot.

## Stationary states and the general solution

**Separating variables.** When $V$ does not depend on time, try a product $\Psi(x,t) = \psi(x)\,\varphi(t)$. Substituting and dividing by $\psi\varphi$:

$$
i\hbar\frac{\varphi'}{\varphi} = \frac{1}{\psi}\Big(-\frac{\hbar^2}{2m}\psi'' + V\psi\Big) .
$$

The left side depends only on $t$, the right only on $x$, so both equal the same constant, which we call $E$. The time part gives $\varphi(t) = e^{-iEt/\hbar}$ and the space part is the **time-independent Schrödinger equation**:

$$
\hat H\psi = -\frac{\hbar^2}{2m}\psi'' + V\psi = E\psi .
$$

This is an eigenvalue equation (see [*Eigenvalues and Special Operators*](/foundations/eigenvalues-and-special-operators/)): $\psi$ is an eigenvector of $\hat H$ and $E$ its eigenvalue, the energy.

**Why "stationary".** $|\Psi|^2 = |\psi|^2|e^{-iEt/\hbar}|^2 = |\psi|^2$: the probability density never changes, and neither does any average. Only the phase rotates. These states also have **definite energy**: measuring $H$ gives $E$ every time.

**Every motion is a superposition of them.** Because the equation is linear, the general solution is

$$
\Psi(x,t) = \sum_nc_n\,\psi_n(x)\,e^{-iE_nt/\hbar},\qquad c_n = \int\psi_n^*(x)\,\Psi(x,0)\,dx .
$$

The coefficient $c_n$ is the coordinate of the starting state along the $n$-th energy eigenvector, $|c_n|^2$ is the probability that an energy measurement gives $E_n$, $\sum_n|c_n|^2 = 1$, and $\langle H\rangle = \sum_n|c_n|^2E_n$.

**The recipe** for any time-independent problem: (1) find the energy levels and eigenfunctions; (2) expand the starting state in them; (3) attach the phases $e^{-iE_nt/\hbar}$. In operator form, $|\Psi(t)\rangle = e^{-i\hat Ht/\hbar}|\Psi(0)\rangle$.

**Useful facts.** $E$ must exceed the minimum of $V$ for a normalisable solution; for real $V$, $\psi$ can always be chosen real; for a symmetric potential, $V(-x) = V(x)$, $\psi$ can be chosen even or odd.

## Worked example: a sloshing superposition in a box

In a box of width $a$ (next chapter) the energy eigenstates are $\psi_n = \sqrt{2/a}\,\sin(n\pi x/a)$ with $E_n = n^2\pi^2\hbar^2/2ma^2$. Start in an equal mix of the two lowest:

$$
\Psi(x,0) = \tfrac1{\sqrt2}\big(\psi_1 + \psi_2\big) .
$$

**Step 1: attach phases.** $\Psi(x,t) = \frac1{\sqrt2}\big(\psi_1e^{-iE_1t/\hbar} + \psi_2e^{-iE_2t/\hbar}\big)$.

**Step 2: square.** The cross terms give a cosine of the phase difference:

$$
|\Psi(x,t)|^2 = \tfrac12\Big[\psi_1^2 + \psi_2^2 + 2\psi_1\psi_2\cos\omega t\Big],\qquad \omega = \frac{E_2 - E_1}{\hbar} = \frac{3\pi^2\hbar}{2ma^2} .
$$

**Step 3: average position.** The squared terms each give $a/2$, and the cross term needs $\int_0^a x\,\psi_1\psi_2\,dx = -\frac{16a}{9\pi^2}$:

$$
\langle x\rangle(t) = \frac a2 - \frac{16a}{9\pi^2}\cos\omega t .
$$

The particle sloshes back and forth with amplitude $\frac{16}{9\pi^2}a\approx0.18a$ at the **Bohr frequency** $(E_2 - E_1)/\hbar$, which is exactly the frequency of the light an atom emits when it jumps between two levels. The average momentum $\langle p\rangle = m\,d\langle x\rangle/dt$ oscillates a quarter period behind, and $\langle H\rangle = \frac12(E_1 + E_2)$ stays constant. The [*Moving wave packet*](/mechanics/quantum-states-and-schrodinger-equation/#lab-wavepacket_lab) lab shows this motion.

<div class="takeaways">
<h6>Key takeaways</h6>

1. $i\hbar\,\partial_t\Psi=\hat H\Psi$; $|\Psi|^2$ is a probability density and stays normalised.
2. Probability flows like charge: $\partial_t\rho+\partial_xJ=0$ with $J=\frac\hbar m\mathrm{Im}(\Psi^*\Psi')$.
3. Momentum is $\hat p=-i\hbar\,\partial_x$, and $[\hat x,\hat p]=i\hbar$; averages obey Newton with an averaged force (Ehrenfest).
4. Stationary states $\psi_ne^{-iE_nt/\hbar}$ solve $\hat H\psi=E\psi$; every motion is a superposition with $|c_n|^2$ the energy probabilities.
5. Superpositions slosh at Bohr frequencies (E₂ − E₁)/ħ, the frequencies of emitted light.

</div>
