import type { Learn } from "../learn-types";
const r = String.raw;
export default {
  "maths-refresher": {
    needs: [],
    simple: r`Physics is written in a small language: letters stand for numbers, and an equation says that two things are the same amount. If you can follow a recipe, you can follow an equation.

Two ideas carry most of the weight. A **derivative** tells you how fast something is changing right now, like the speed on a car's dial. An **integral** adds up many tiny pieces to get a total, like finding the distance driven from the speed at every moment.

The rest is a handful of useful shapes: straight lines, waves that repeat, and curves that shrink by the same share every second. You will meet these again and again in this library.`,
    deeper: { t: "Approximating anything with a polynomial", x: r`Near a point $a$, a smooth function is almost a polynomial: $$f(a+\epsilon) = f(a) + f'(a)\,\epsilon + \tfrac12 f''(a)\,\epsilon^2 + \dots$$ This is Taylor's theorem, and physicists use it constantly. Two cases are worth knowing by heart: $e^{\epsilon}\approx 1+\epsilon$ and $(1+\epsilon)^n\approx 1+n\epsilon$. At the bottom of any valley $f'=0$, so the first thing that survives is $\tfrac12f''\epsilon^2$. That is why almost everything that sits still behaves like a spring when you nudge it.` },
    worked: { q: r`A radioactive sample obeys $N(t) = N_0e^{-t/\tau}$ with $\tau = 10$ minutes. How long until half of it is gone?`, s: [r`Half is gone when $N = N_0/2$, so $e^{-t/\tau} = \tfrac12$.`, r`Take the natural logarithm of both sides: $-t/\tau = \ln\tfrac12 = -\ln 2$.`, r`So $t = \tau\ln2 = 10 \times 0.693$ minutes.`], a: r`About 6.9 minutes. The half-life is always $\ln2\approx0.69$ times the lifetime $\tau$.` },
    quiz: [
      { q: r`What is the derivative of $x^3$?`, o: [r`$x^2$`, r`$3x^2$`, r`$3x$`, r`$x^4/4$`], a: 1, why: r`Bring the power down and lower it by one: $\frac{d}{dx}x^n = nx^{n-1}$.` },
      { q: r`What does the integral of a speed over time give?`, o: ["The acceleration", "The average speed", "The distance covered", "The energy"], a: 2, why: r`Speed times a short time is a short distance. The integral adds them all up.` },
      { q: r`Work out $\log_{10}(1000)$.`, n: 3, tol: 0.001, why: r`$10^3 = 1000$, and the logarithm asks for the power.`, calc: "log10(1000)" },
      { q: r`A quantity shrinks as $e^{-t/\tau}$. What fraction is left after $t = 2\tau$?`, n: 0.1353, why: r`$e^{-2}\approx0.135$.`, calc: "exp(-2)" },
      { q: r`Use $(1+\epsilon)^n\approx1+n\epsilon$ to estimate $1.002^{50}$.`, n: 1.1, tol: 0.006, why: r`$1 + 50\times0.002 = 1.1$. The exact value is 1.105.`, calc: "1+50*0.002" },
    ],
    story: { y: 1684, t: "Two inventors of calculus", x: r`Gottfried Leibniz published the calculus in 1684. Isaac Newton had worked out his own version nearly twenty years earlier, but had hardly told anyone. A bitter argument about who came first divided British and European mathematicians for a century. The notation $dy/dx$ and the sign $\int$ that you use today are Leibniz's.` },
  },
  "complex-numbers": {
    needs: ["foundations/maths-refresher"],
    simple: r`Ordinary numbers sit on a line. Complex numbers sit on a flat sheet, so each one has a **length** and a **direction**, like a small arrow.

Quantum theory gives every possible event such an arrow. When something can happen in two ways, you place the two arrows end to end. If they point the same way they build a long arrow. If they point opposite ways they cancel to nothing.

The chance of the event is the length of the final arrow, squared. That is the whole trick behind interference: two ways of doing something can add up to never doing it.`,
    deeper: { t: "Are complex numbers really needed?", x: r`You could always write a complex number as a pair of real ones, so for a single system the question sounds empty. It is not. If you insist on real amplitudes **and** keep the usual rule that independent systems combine by the tensor product, you predict different results in a network with two independent sources of entangled pairs. In 2021 Renou and colleagues turned this into a Bell-type inequality, and experiments soon after broke the real-number bound. In that precise sense, nature uses complex amplitudes.` },
    worked: { q: r`Two paths lead to a detector with amplitudes $\tfrac12$ and $\tfrac12e^{i\phi}$. Find the probability of a click for $\phi=0$, $\pi/2$ and $\pi$.`, s: [r`Add first: $A = \tfrac12(1+e^{i\phi})$.`, r`Then square the length: $|A|^2 = \tfrac14(1+e^{i\phi})(1+e^{-i\phi}) = \tfrac14(2+2\cos\phi)$.`, r`This simplifies to $P = \tfrac12(1+\cos\phi) = \cos^2(\phi/2)$.`], a: r`$P = 1$, $\tfrac12$ and $0$. Adding the probabilities instead of the amplitudes would give $\tfrac12$ every time.` },
    quiz: [
      { q: r`What is $|3+4i|$?`, n: 5, tol: 0.001, why: r`$\sqrt{3^2+4^2} = 5$: Pythagoras on the complex plane.`, calc: "sqrt(9+16)" },
      { q: r`What does multiplying by $i$ do to a complex number?`, o: ["Doubles its length", "Flips its sign", r`Turns it by $90^\circ$`, "Makes it real"], a: 2, why: r`$i = e^{i\pi/2}$ has length 1 and angle $90^\circ$, so it only rotates.` },
      { q: r`Two amplitudes $0.6$ and $-0.6$ lead to the same event. What is its probability?`, n: 0, tol: 0.001, why: r`They cancel before you square: $(0.6-0.6)^2 = 0$. This is destructive interference.`, calc: "(0.6-0.6)**2" },
      { q: r`Which change leaves every probability the same?`, o: [r`Multiplying the whole state by $e^{i\theta}$`, r`Multiplying one of two amplitudes by $e^{i\theta}$`, "Doubling the state", "Taking the real part"], a: 0, why: r`A phase shared by everything drops out of $|A|^2$. A phase on one part only changes how the parts interfere.` },
      { q: r`What is the real part of $e^{i\pi/3}$?`, n: 0.5, why: r`Euler: $e^{i\theta} = \cos\theta + i\sin\theta$, and $\cos60^\circ = \tfrac12$.`, calc: "cos(pi/3)" },
    ],
    story: { y: 1572, t: "Numbers nobody wanted", x: r`Rafael Bombelli, an Italian engineer, needed square roots of negative numbers to solve cubic equations whose answers were perfectly ordinary. He called the idea "a wild thought", but the sums came out right. Three and a half centuries later Erwin Schrödinger was just as uneasy to find $i$ in his wave equation, and wrote to Hendrik Lorentz that its use was unpleasant.` },
  },
  "vectors-and-inner-products": {
    needs: ["foundations/complex-numbers"],
    simple: r`A vector is an arrow, or the list of numbers that tells you how to draw it: so many steps east, so many steps north. If you turn your map, the numbers change but the arrow does not.

The **inner product** measures how much two arrows agree. Same direction: full agreement. At right angles: none at all.

In quantum theory the state of a thing is an arrow, and each possible result of a measurement is an arrow too. How much they agree tells you how likely that result is.`,
    deeper: { t: "Kets and bras live in different spaces", x: r`A ket $|\psi\rangle$ is a vector. A bra $\langle\phi|$ is a machine that eats a vector and returns a number, so it lives in the **dual space**. The inner product gives a one-to-one match between the two (the Riesz theorem), but the match is antilinear: $c|\psi\rangle$ goes with $c^*\langle\psi|$. This is where the complex conjugate in $\langle\phi|\psi\rangle = \sum_i\phi_i^*\psi_i$ comes from. Physicists put it on the left entry, most mathematicians on the right one, so check before you copy a formula.` },
    worked: { q: r`Write $|\psi\rangle = \tfrac{1}{5}(3,\,4i)$ in the basis $|\pm\rangle = \tfrac1{\sqrt2}(1,\pm1)$ and find the two probabilities.`, s: [r`$\langle+|\psi\rangle = \tfrac{1}{5\sqrt2}(3+4i)$ and $\langle-|\psi\rangle = \tfrac1{5\sqrt2}(3-4i)$.`, r`Square the lengths: $|3\pm4i|^2 = 25$.`, r`So each probability is $25/50$.`], a: r`Both are $\tfrac12$, although the two components $3/5$ and $4/5$ in the old basis were unequal.` },
    quiz: [
      { q: r`The real vectors $(1,2)$ and $(2,-1)$ are…`, o: ["parallel", "orthogonal", "both of length 1", "equal"], a: 1, why: r`Their dot product is $1\cdot2 + 2\cdot(-1) = 0$.` },
      { q: r`Find the length of $(1,\,i,\,1-i)$.`, n: 2, tol: 0.002, why: r`$1 + 1 + |1-i|^2 = 1+1+2 = 4$, and $\sqrt4 = 2$.`, calc: "sqrt(1+1+2)" },
      { q: r`$\langle\phi|\psi\rangle = 0.6i$. What is $\langle\psi|\phi\rangle$?`, o: [r`$0.6i$`, r`$-0.6i$`, r`$0.6$`, r`$0.36$`], a: 1, why: r`Swapping the two sides takes the complex conjugate.` },
      { q: r`With $\langle\phi|\psi\rangle = 0.6i$ and both states of length 1, what is the probability of finding $\phi$?`, n: 0.36, tol: 0.005, why: r`Born's rule: $|0.6i|^2 = 0.36$.`, calc: "0.6**2" },
    ],
    story: { y: 1939, t: "A bracket cut in two", x: r`Paul Dirac took the bracket $\langle\phi|\psi\rangle$ and simply split it: the left half became a **bra**, the right half a **ket**. The joke hides a very practical idea. Once the halves stand alone, you can insert $\sum_i|i\rangle\langle i| = 1$ anywhere you like, and most quantum calculations become a matter of choosing where.` },
  },
  "hilbert-space": {
    needs: ["foundations/vectors-and-inner-products"],
    simple: r`A Hilbert space is the room in which a quantum state lives. It is a space of arrows where you can add, stretch and measure angles.

The number of directions in the room equals the number of clearly different results the system can show. A coin-like spin needs two directions. A particle that could be anywhere on a line needs infinitely many, one for every place.

Only the direction of the arrow matters, not its length. Two arrows along the same line describe the same physical situation.`,
    deeper: { t: "Why completeness matters", x: r`"Complete" means that a sequence of states that keep getting closer to each other always closes in on a state that is still in the space. Finite-dimensional spaces are complete for free. In infinite dimensions it is a real demand: smooth functions can converge, in the sense of $\int|f_n-f|^2$, to a function with jumps. Leaving those out would make $\sum_nc_n|n\rangle$ meaningless for some perfectly good sets of coefficients with $\sum|c_n|^2=1$. All separable infinite-dimensional Hilbert spaces are the same up to a change of basis, so the oscillator and the hydrogen atom live in the same abstract room.` },
    worked: { q: r`Are $f(x) = \sin(\pi x)$ and $g(x) = \sin(2\pi x)$ orthogonal on $0\le x\le1$? What is the length of $f$?`, s: [r`$\langle f|g\rangle = \int_0^1\sin(\pi x)\sin(2\pi x)\,dx$.`, r`Use $\sin a\sin b = \tfrac12[\cos(a-b)-\cos(a+b)]$: the integral of $\cos\pi x - \cos3\pi x$ over a whole box vanishes.`, r`$\langle f|f\rangle = \int_0^1\sin^2(\pi x)\,dx = \tfrac12$.`], a: r`Yes, they are orthogonal, and $f$ has length $1/\sqrt2$. That is why the normalised box states carry a factor $\sqrt2$.` },
    quiz: [
      { q: r`What is the dimension of the state space of a spin-1 particle?`, n: 3, tol: 0.001, why: r`$2s+1 = 3$: spin up, zero and down along any axis.`, calc: "2*1+1" },
      { q: r`The Cauchy–Schwarz inequality says that $|\langle\phi|\psi\rangle|$ is at most…`, o: ["the sum of the two lengths", "1 for all vectors", "the product of the two lengths", "the longer length"], a: 2, why: r`This is what makes $|\langle\phi|\psi\rangle|^2$ at most 1 for unit vectors, so it can be a probability.` },
      { q: r`$|\psi\rangle$ and $-|\psi\rangle$ describe…`, o: ["opposite states", "the same state", "orthogonal states", "states with opposite energy"], a: 1, why: r`They differ by an overall phase $e^{i\pi}$, which no measurement can see.` },
      { q: r`What is $\sum_i|i\rangle\langle i|$ for a complete orthonormal basis?`, o: ["Zero", "The number of basis states", "A projector on one state", "The identity operator"], a: 3, why: r`This is the completeness relation. Its **trace** is the number of basis states.` },
    ],
    story: { y: 1927, t: "John von Neumann tidies up", x: r`In 1925 and 1926 physicists had two theories that gave the same numbers: Heisenberg's matrices and Schrödinger's waves. John von Neumann, aged 23, showed that both are the same theory written in two different bases of one space. He named the space after his teacher David Hilbert, who is said to have asked at a lecture, "What is a Hilbert space?"` },
  },
  "operators-and-matrices": {
    needs: ["foundations/hilbert-space"],
    simple: r`An operator is a machine: you put an arrow in and another arrow comes out. It may turn it, stretch it or flatten it.

A matrix is the machine's instruction sheet. Each column says where one basic direction ends up. Once you know that, you know what happens to every arrow, because all others are mixtures of the basic ones.

The order of machines matters. Putting on socks and then shoes is not the same as shoes and then socks. In quantum physics this simple fact is the source of the uncertainty principle.`,
    deeper: { t: "The trace does not care about the basis", x: r`Change basis with a unitary $U$ and a matrix $A$ becomes $U^\dagger AU$. Every entry may change, but $\mathrm{tr}(U^\dagger AU) = \mathrm{tr}(AUU^\dagger) = \mathrm{tr}A$, because a trace lets you move the last factor to the front. The same trick turns an average into a trace, $\langle\psi|A|\psi\rangle = \mathrm{tr}(A|\psi\rangle\langle\psi|)$, and it is what makes density matrices work. One warning: the trick can fail in infinite dimensions. If it always held, $\mathrm{tr}[x,p]$ would be zero, not $i\hbar\,\mathrm{tr}\,1$. So no finite matrices can satisfy $[x,p]=i\hbar$.` },
    worked: { q: r`Let $X = \begin{pmatrix}0&1\\1&0\end{pmatrix}$ and $Z = \begin{pmatrix}1&0\\0&-1\end{pmatrix}$. Find $XZ$, $ZX$ and their difference.`, s: [r`$XZ = \begin{pmatrix}0&-1\\1&0\end{pmatrix}$.`, r`$ZX = \begin{pmatrix}0&1\\-1&0\end{pmatrix} = -XZ$.`, r`So $[X,Z] = XZ - ZX = 2XZ$.`], a: r`$[X,Z] = \begin{pmatrix}0&-2\\2&0\end{pmatrix} = -2iY$. They do not commute; they **anti**commute.` },
    quiz: [
      { q: r`The columns of a matrix show…`, o: ["the eigenvalues", "where the basis vectors go", "the lengths of the vectors", "the inverse"], a: 1, why: r`Column $j$ is the image of basis vector $j$.` },
      { q: r`What is the trace of $\begin{pmatrix}2&7\\-3&5\end{pmatrix}$?`, n: 7, tol: 0.001, why: "Add the diagonal entries: 2 + 5.", calc: "2+5" },
      { q: r`$(AB)^\dagger$ equals…`, o: [r`$A^\dagger B^\dagger$`, r`$AB$`, r`$B^\dagger A^\dagger$`, r`$BA$`], a: 2, why: r`The dagger reverses the order: to undo the last machine you start with it.` },
      { q: r`$|0\rangle\langle1|$ acting on $|1\rangle$ gives…`, o: [r`$|0\rangle$`, r`$|1\rangle$`, "0", r`$|0\rangle+|1\rangle$`], a: 0, why: r`$|0\rangle\langle1|1\rangle = |0\rangle$, because $\langle1|1\rangle = 1$.` },
    ],
    story: { y: 1925, t: "Heisenberg's strange multiplication", x: r`Recovering from hay fever on the island of Heligoland, the 23-year-old Werner Heisenberg built a mechanics out of tables of numbers. He was worried that in his scheme $A$ times $B$ was not $B$ times $A$. His professor, Max Born, recognised the rule after a few days: it was matrix multiplication, a piece of mathematics that few physicists had ever learned.` },
  },
  "eigenvalues-and-special-operators": {
    needs: ["foundations/operators-and-matrices"],
    simple: r`Most machines change an arrow's direction. But for every good machine there are special arrows that only get stretched. These are its **eigenvectors**, and the amount of stretching is the **eigenvalue**.

In quantum physics every measurement is linked to such a machine. The eigenvalues are the numbers your instrument can show. The eigenvectors are the states for which the result is certain.

That is why atoms have sharp colours: the energy machine of an atom has a list of separate eigenvalues, and nothing in between.`,
    deeper: { t: "Commuting observables share their eigenvectors", x: r`If $[A,B]=0$ then $A(B|a\rangle) = BA|a\rangle = a\,(B|a\rangle)$: acting with $B$ keeps you inside the set of states with the same $a$. So the two can be diagonalised together, and a state can have sharp values of both. When $a$ is degenerate, $B$ helps to tell its states apart. A **complete set of commuting observables** has just enough of them to label every state once, such as $H$, $L^2$, $L_z$ and $S_z$ for hydrogen, which give $n, l, m, m_s$.` },
    worked: { q: r`Find the eigenvalues and eigenvectors of $A = \begin{pmatrix}2&1\\1&2\end{pmatrix}$.`, s: [r`$\det(A-\lambda) = (2-\lambda)^2-1 = 0$, so $2-\lambda = \pm1$.`, r`$\lambda=3$: $(A-3)v=0$ gives $v_1=v_2$. $\lambda=1$: $v_1=-v_2$.`, r`Check: the eigenvalues add to $\mathrm{tr}A = 4$ and multiply to $\det A = 3$.`], a: r`$\lambda = 3$ with $\tfrac1{\sqrt2}(1,1)$ and $\lambda=1$ with $\tfrac1{\sqrt2}(1,-1)$. They are orthogonal, as they must be for a Hermitian matrix.` },
    quiz: [
      { q: r`Which kind of operator stands for something you can measure?`, o: ["Unitary", "Hermitian", "Any invertible one", "Nilpotent"], a: 1, why: r`Hermitian operators have real eigenvalues and orthogonal eigenvectors.` },
      { q: r`$P^2 = P = P^\dagger$. What are the possible eigenvalues of $P$?`, o: ["Any real number", r`$\pm1$`, "0 and 1", r`$e^{i\theta}$`], a: 2, why: r`$\lambda^2=\lambda$ allows only 0 and 1: a projector asks a yes-or-no question.` },
      { q: r`What is the larger eigenvalue of $\begin{pmatrix}0&3\\3&0\end{pmatrix}$?`, n: 3, tol: 0.001, why: r`$\lambda^2 = 9$, so $\lambda=\pm3$.`, calc: "3" },
      { q: r`The eigenvalues of a unitary operator…`, o: ["are all real", "add up to zero", "are positive", "have length 1"], a: 3, why: r`A unitary keeps lengths, so $|\lambda|=1$: every eigenvalue is a pure phase $e^{i\theta}$.` },
      { q: r`$\mathrm{tr}A = 7$ and $\det A = 10$ for a $2\times2$ matrix. What is its smaller eigenvalue?`, n: 2, tol: 0.001, why: r`Two numbers that add to 7 and multiply to 10: 5 and 2.`, calc: "(7-sqrt(49-40))/2" },
    ],
  },
  "tensor-products": {
    needs: ["foundations/eigenvalues-and-special-operators"],
    simple: r`Two coins have four possible results together: heads-heads, heads-tails, tails-heads, tails-tails. Ten coins have over a thousand. When you put quantum systems together, their rooms multiply in just this way.

Some joint states are simple: "coin one does this, coin two does that". Others cannot be split into a part for each. Those are **entangled**, and there the pair has a definite state although neither half has one of its own.

Because the room doubles with every added particle, 300 of them already need more numbers than there are atoms in the visible universe. That is the promise of a quantum computer, and the reason ordinary computers struggle with molecules.`,
    deeper: { t: "Why a product, and not a sum?", x: r`Classically, two particles with configuration spaces $X$ and $Y$ have the joint space $X\times Y$, whose dimension is the **sum**. Quantum states are functions on configurations, and functions of two variables $\psi(x,y)$ form the space $L^2(X)\otimes L^2(Y)$, whose dimension is the **product**. The product states $\phi(x)\chi(y)$ are a thin set inside it: for two qubits they have 4 real parameters, against 6 for a general pure state. Choose a state at random and it is entangled, with certainty.` },
    worked: { q: r`Is $\tfrac12\big(|00\rangle+|01\rangle+|10\rangle-|11\rangle\big)$ a product state?`, s: [r`A product $(a|0\rangle+b|1\rangle)(c|0\rangle+d|1\rangle)$ has coefficients $ac,\,ad,\,bc,\,bd$.`, r`For every product state $(ac)(bd) = (ad)(bc)$.`, r`Here $(\tfrac12)(-\tfrac12) = -\tfrac14$, but $(\tfrac12)(\tfrac12) = +\tfrac14$.`], a: r`No. The test fails, so the state is entangled (maximally, in fact).` },
    quiz: [
      { q: r`How many complex amplitudes describe a pure state of 10 qubits?`, n: 1024, tol: 0.0005, why: r`$2^{10} = 1024$.`, calc: "2**10" },
      { q: r`$(A\otimes B)(|a\rangle\otimes|b\rangle)$ equals…`, o: [r`$AB\,|ab\rangle$`, r`$A|a\rangle\otimes B|b\rangle$`, r`$A|b\rangle\otimes B|a\rangle$`, r`$A|a\rangle + B|b\rangle$`], a: 1, why: r`Each operator acts on its own system.` },
      { q: r`Which of these is entangled?`, o: [r`$|01\rangle$`, r`$\tfrac1{\sqrt2}(|00\rangle+|01\rangle)$`, r`$\tfrac1{\sqrt2}(|01\rangle-|10\rangle)$`, r`$\tfrac12(|0\rangle+|1\rangle)(|0\rangle+|1\rangle)$`], a: 2, why: r`This is the singlet. The second one is $|0\rangle\otimes\tfrac1{\sqrt2}(|0\rangle+|1\rangle)$.` },
      { q: r`A qutrit (3 levels) and two qubits together: what is the dimension?`, n: 12, tol: 0.001, why: r`$3\times2\times2 = 12$.`, calc: "3*2*2" },
    ],
  },
  "probability-basics": {
    needs: ["foundations/maths-refresher"],
    simple: r`A probability is a number between 0 and 1 that says how often something happens if you repeat it many times. All the possibilities together add up to 1.

Two things are **independent** if knowing one tells you nothing about the other. If they are linked, there may be a common cause: umbrellas and wet streets go together because of rain, not because umbrellas make streets wet.

This chapter prepares one big question. Quantum particles show strong links across great distances. Can a hidden common cause explain them, as rain explains the umbrellas? Later chapters show that it cannot.`,
    deeper: { t: "Mixtures form a polytope", x: r`Write all conditional probabilities $p(ab|xy)$ of an experiment as one long vector. Deterministic answer sheets are single points. Anything a shared random cause can produce is a weighted average of these, so the set of all such behaviours is a **polytope**, a many-sided solid whose corners are the answer sheets. Its flat faces are inequalities. Boole studied such faces in 1862 as "conditions of possible experience". Bell's inequality is one of them, and quantum theory sits partly outside.` },
    worked: { q: r`A test finds an illness in 99% of ill people and gives a false alarm for 2% of healthy ones. 1 person in 200 is ill. You test positive. How likely is it that you are ill?`, s: [r`Take 20 000 people: 100 are ill, 19 900 are not.`, r`Positive tests: $0.99\times100 = 99$ ill and $0.02\times19900 = 398$ healthy.`, r`The share of ill people among the positives is $99/(99+398)$.`], a: r`About 20%. Most positive tests come from the many healthy people.` },
    quiz: [
      { q: r`Two fair dice: what is the probability that the sum is 7?`, n: 0.16667, why: r`6 of the 36 equally likely pairs: $1/6$.`, calc: "6/36" },
      { q: r`$P(A)=0.5$, $P(B)=0.4$, $P(A\text{ and }B)=0.2$. Then A and B are…`, o: ["mutually exclusive", "independent", "strongly linked", "impossible together"], a: 1, why: r`$0.5\times0.4 = 0.2$ is exactly the condition for independence.` },
      { q: r`A quantity is $+1$ with probability 0.75 and $-1$ otherwise. What is its average?`, n: 0.5, why: r`$0.75 - 0.25 = 0.5$.`, calc: "0.75-0.25" },
      { q: r`What is the standard deviation of that quantity?`, n: 0.866, why: r`$\langle x^2\rangle = 1$, so $\sigma = \sqrt{1-0.25} = 0.866$.`, calc: "sqrt(1-0.25)" },
      { q: r`Ice-cream sales and drownings rise together. The best explanation is…`, o: ["ice cream causes drowning", "drowning causes ice cream", "a common cause: hot weather", "pure chance"], a: 2, why: r`Once you fix the temperature, the link disappears. That is what a common cause does.` },
    ],
    story: { y: 1654, t: "A gambler's question", x: r`A French gambler, the Chevalier de Méré, asked Blaise Pascal how to divide the stakes fairly when a game of chance is broken off early. Pascal wrote to Pierre de Fermat, and in a few letters the two created the theory of probability. For nearly three centuries probability described only what we do not know. Max Born's rule of 1926 put it into the laws of nature themselves.` },
  },
  formalism: {
    needs: ["foundations/eigenvalues-and-special-operators", "foundations/tensor-products", "foundations/probability-basics"],
    simple: r`Quantum mechanics is a game with four rules. **One:** the state of a thing is an arrow. **Two:** when you measure, you get one of several results by chance, and the arrow's direction sets the odds. **Three:** when nobody measures, the arrow turns smoothly and predictably. **Four:** to describe two things, multiply their rooms.

That is all. Every success of the theory, from lasers to transistors, comes from these four rules.

Notice something odd: rules two and three describe very different kinds of change, one by chance and one smooth. The rules never say exactly when to use which. That gap is known as the measurement problem.`,
    deeper: { t: "Gleason: the Born rule is nearly forced", x: r`Suppose you only assume that every projector gets a probability $p(P)\ge0$, and that the probabilities of any set of orthogonal projectors that add to the identity sum to 1. In 1957 Andrew Gleason proved that in dimension 3 or more the only such rule is $p(P) = \mathrm{tr}(\rho P)$ for some density matrix $\rho$. So the Born rule is not a separate choice once you accept the structure of measurements. In dimension 2 the theorem needs the wider class of POVMs, as Paul Busch showed in 2003.` },
    worked: { q: r`A spin is prepared up along $z$ and measured along an axis tilted by $\theta$. Find the probability of "up", then evaluate it for $60^\circ$.`, s: [r`Up along the tilted axis is $\cos\tfrac\theta2|{\uparrow}\rangle+\sin\tfrac\theta2|{\downarrow}\rangle$.`, r`Its overlap with $|{\uparrow}\rangle$ is $\cos\tfrac\theta2$.`, r`Born's rule: $P = \cos^2\tfrac\theta2 = \tfrac12(1+\cos\theta)$.`], a: r`For $60^\circ$, $P = \cos^2 30^\circ = \tfrac34$.` },
    quiz: [
      { q: r`$|\psi\rangle = 0.6|0\rangle+0.8|1\rangle$. What is the probability of the result 1?`, n: 0.64, tol: 0.005, why: r`$0.8^2 = 0.64$.`, calc: "0.8**2" },
      { q: r`You measure, get 1, and measure the same thing again at once. The second result is…`, o: ["1 for certain", "random again", "0 for certain", "1 with probability 0.64"], a: 0, why: r`After the first measurement the state is $|1\rangle$. Repeating it gives the same answer.` },
      { q: r`Between measurements the state changes by…`, o: ["a random jump", "a Hermitian operator", "a projector", "a unitary operator"], a: 3, why: r`$|\psi(t)\rangle = e^{-iHt/\hbar}|\psi(0)\rangle$, which keeps the length equal to 1.` },
      { q: r`An atom passes a Stern–Gerlach magnet along $z$ (up kept), then one along $x$ (up kept), then $z$ again. What is the chance of "up" in the last one?`, n: 0.5, tol: 0.005, why: r`The $x$ measurement erased the earlier $z$ value.`, calc: "0.5" },
      { q: r`For $|\psi\rangle = 0.6|0\rangle+0.8|1\rangle$, what is the average of $Z$ (values $+1$ for 0 and $-1$ for 1)?`, n: -0.28, tol: 0.01, why: r`$0.36-0.64 = -0.28$.`, calc: "0.36-0.64" },
    ],
    story: { y: 1922, t: "A cheap cigar", x: r`Otto Stern and Walther Gerlach sent silver atoms through a magnet in Frankfurt and first saw nothing on the glass plate. Stern liked to tell how his breath, full of sulphur from cheap cigars, turned the thin silver film black and made it visible. There were two lines and no smear between them: direction in space comes in steps. A plaque at the building marks the spot.` },
  },
  "density-matrices-and-the-bloch-ball": {
    needs: ["foundations/formalism"],
    simple: r`Sometimes you do not know which state you have. Perhaps a machine makes one of two states by tossing a coin. A **density matrix** describes such a case, and ordinary certain states as well.

For a single qubit there is a beautiful picture: a ball. Points on the surface are states you know perfectly. Points inside are uncertain ones. The centre is complete ignorance.

One more surprise: if two particles are entangled, each one alone sits inside the ball, even though the pair as a whole is known perfectly. You can know everything about the whole and still not know its parts.`,
    deeper: { t: "Many recipes, one matrix", x: r`Mixing $|0\rangle$ and $|1\rangle$ equally gives $\rho=\tfrac12$. So does mixing $|+\rangle$ and $|-\rangle$. No measurement can tell the two preparations apart, since all probabilities are $\mathrm{tr}(\rho E)$. The general statement is the Hughston–Jozsa–Wootters theorem: $\sum_ip_i|\psi_i\rangle\langle\psi_i|$ and $\sum_jq_j|\phi_j\rangle\langle\phi_j|$ are equal exactly when $\sqrt{q_j}|\phi_j\rangle = \sum_iU_{ji}\sqrt{p_i}|\psi_i\rangle$ for a unitary $U$. By measuring one half of an entangled pair in a suitable way, you can prepare **any** of these recipes on the other half from afar.` },
    worked: { q: r`Find the Bloch vector and the purity of the mixture: $|0\rangle$ with probability $\tfrac34$ and $|+\rangle$ with probability $\tfrac14$.`, s: [r`Bloch vectors mix like the probabilities: $\vec r = \tfrac34(0,0,1)+\tfrac14(1,0,0)$.`, r`So $\vec r = (0.25,\,0,\,0.75)$ and $|\vec r|^2 = 0.0625+0.5625 = 0.625$.`, r`Purity: $\mathrm{tr}\rho^2 = \tfrac12(1+|\vec r|^2)$.`], a: r`$\vec r = (0.25,0,0.75)$ and $\mathrm{tr}\rho^2 = 0.8125$: mixed, since it is below 1.` },
    quiz: [
      { q: r`What is the trace of every density matrix?`, n: 1, tol: 0.001, why: "The probabilities add up to 1.", calc: "1" },
      { q: r`What is the purity $\mathrm{tr}\rho^2$ of a completely unknown qubit?`, n: 0.5, tol: 0.001, why: r`$\rho=\tfrac12$, so $\rho^2 = \tfrac14$ and the trace is $\tfrac12$.`, calc: "2*0.25" },
      { q: r`Each half of a singlet pair, looked at alone, sits…`, o: ["at the top of the Bloch ball", "at the bottom", "on the equator", "at the centre"], a: 3, why: r`The partial trace gives $\rho=\tfrac12$: no direction at all.` },
      { q: r`A Bloch vector has length 0.6. What is the larger eigenvalue of $\rho$?`, n: 0.8, tol: 0.005, why: r`The eigenvalues are $\tfrac12(1\pm|\vec r|)$.`, calc: "(1+0.6)/2" },
      { q: r`What separates the superposition $|+\rangle$ from an equal mixture of $|0\rangle$ and $|1\rangle$?`, o: [r`The results of a $Z$ measurement`, r`The results of an $X$ measurement`, "Nothing at all", "The trace"], a: 1, why: r`$X$ gives $+1$ every time for $|+\rangle$, but a random result for the mixture.` },
    ],
    story: { y: 1927, t: "Two men, one matrix", x: r`Lev Landau in Leningrad, aged 19, and John von Neumann in Göttingen introduced the density matrix in the same year, for different reasons. Landau needed it to describe an atom that swaps energy with light: a part of a larger whole. Von Neumann needed it for statistics: many copies in unknown states. The two uses, a part and an average, turned out to be the same mathematics.` },
  },
  "generalised-measurements": {
    needs: ["foundations/density-matrices-and-the-bloch-ball"],
    simple: r`Textbook measurements ask clean questions: up or down? Real instruments are messier. They can be noisy, they can say "I don't know", and they can have more possible answers than the system has directions.

All of these fit one simple rule. Let the system touch a second one, the probe, and then ask a clean question about the probe. Everything any instrument could do is of this kind.

Sometimes the messier question is the better one. Two similar states can never be told apart perfectly, but a clever measurement can sometimes answer with complete certainty, at the price of sometimes staying silent.`,
    deeper: { t: "Naimark's theorem", x: r`A POVM is any set of positive operators with $\sum_iE_i = 1$, and $p_i=\mathrm{tr}(\rho E_i)$. Naimark's theorem says that each POVM is an ordinary projective measurement on a larger space: there is an isometry $V$ with $E_i = V^\dagger P_iV$. In the laboratory, $V$ is "add a probe in a known state and let the two interact". So generalised measurements add no new physics. They are what the old rules look like when you only watch part of the system.` },
    worked: { q: r`Two equally likely states have overlap $|\langle\psi_1|\psi_2\rangle| = 0.6$. How often can you identify them without ever being wrong, and how often would the best guess be right?`, s: [r`Error-free discrimination works with probability $1-|\langle\psi_1|\psi_2\rangle| = 0.4$.`, r`The best guess (Helstrom) is right with probability $\tfrac12\big(1+\sqrt{1-|\langle\psi_1|\psi_2\rangle|^2}\big)$.`, r`That is $\tfrac12(1+\sqrt{0.64}) = \tfrac12(1.8)$.`], a: r`40% certain answers and 60% silence, or a guess that is right 90% of the time. You choose which kind of doubt you prefer.` },
    quiz: [
      { q: r`The elements $E_i$ of a POVM must…`, o: ["be projectors", "commute with each other", "be positive and add up to the identity", "have trace 1"], a: 2, why: r`That is all you need for $p_i=\mathrm{tr}(\rho E_i)$ to be proper probabilities.` },
      { q: r`How many results can a POVM on one qubit have?`, o: ["Exactly two", "At most four", "At most three", "As many as you like"], a: 3, why: r`Only projective measurements are limited to the dimension. Four results are enough to be informationally complete.` },
      { q: r`Two states have overlap 0.8. What is the best chance of an error-free identification?`, n: 0.2, tol: 0.01, why: r`$1-0.8 = 0.2$ (the Ivanovic–Dieks–Peres limit).`, calc: "1-0.8" },
      { q: r`The trine POVM has three elements $E_k = \tfrac23|\phi_k\rangle\langle\phi_k|$. Why the factor $\tfrac23$?`, o: ["So that the elements sum to the identity", "Because of noise", "Because three results are equally likely", "To make them projectors"], a: 0, why: r`Each has trace $\tfrac23$, and $3\times\tfrac23 = 2$, the trace of the identity on a qubit.` },
    ],
  },
  "measurement-incompatibility": {
    needs: ["foundations/generalised-measurements"],
    simple: r`Some questions cannot both have a sharp answer. If you know exactly how an electron's spin points up or down, its left-or-right answer is completely open.

This is not clumsiness of the instrument. There is simply no device that answers both questions at once with full sharpness.

But if you accept blurred answers, one device can serve both. For spin questions at right angles, each answer must be blurred to about 71% of full strength. That magic number, one over the square root of two, will come back when we meet Bell's theorem.`,
    deeper: { t: "Incompatibility and Bell are two sides of one coin", x: r`Take noisy spin measurements $E_\pm = \tfrac12(1\pm\eta\,\hat n\cdot\vec\sigma)$ along $x$ and $z$. They can be measured jointly exactly when $2\eta^2\le1$. In 2009 Wolf, Perez-Garcia and Fernandez showed that for any pair of yes-or-no measurements, being **not** jointly measurable is the same as being able to violate the CHSH inequality with some entangled partner. If one device could answer both of Alice's questions, there would be a joint probability for all answers, and Fine's theorem would give a local model.` },
    worked: { q: r`A state has $\langle x^2\rangle-\langle x\rangle^2 = (0.05\ \text{nm})^2$. What is the smallest possible spread in momentum, and what speed does it mean for an electron?`, s: [r`$\Delta p\ge\hbar/(2\Delta x)$ with $\Delta x = 5\times10^{-11}$ m.`, r`$\Delta p\ge1.055\times10^{-34}/10^{-10} = 1.05\times10^{-24}$ kg m/s.`, r`Divide by $m_e = 9.11\times10^{-31}$ kg.`], a: r`$\Delta v\ge1.2\times10^{6}$ m/s. Squeeze an electron into an atom and it must move at about a million metres a second.` },
    quiz: [
      { q: r`The general uncertainty relation is $\Delta A\,\Delta B\ge$ …`, o: [r`$\hbar$`, r`$\tfrac12|\langle[A,B]\rangle|$`, r`$|\langle AB\rangle|$`, r`$\tfrac12|\langle A\rangle\langle B\rangle|$`], a: 1, why: r`For $x$ and $p$ the commutator is $i\hbar$, which gives $\hbar/2$.` },
      { q: r`What is the largest sharpness $\eta$ at which spin along $x$ and along $z$ can be measured by one device?`, n: 0.7071, tol: 0.01, why: r`$2\eta^2\le1$ gives $\eta\le1/\sqrt2$.`, calc: "1/sqrt(2)" },
      { q: r`Two sharp (projective) measurements are compatible exactly when…`, o: ["they commute", "they have the same eigenvalues", "they are both noisy", "their results are independent"], a: 0, why: r`For projectors, one device exists only if the operators commute.` },
      { q: r`For spin up along $z$, what is $\Delta S_x$ in units of $\hbar$?`, n: 0.5, tol: 0.01, why: r`$\langle S_x\rangle=0$ and $\langle S_x^2\rangle=\hbar^2/4$.`, calc: "0.5" },
    ],
    story: { y: 1927, t: "Heisenberg's microscope", x: r`Werner Heisenberg explained his uncertainty principle with a gamma-ray microscope: the light that shows you the electron also kicks it. Niels Bohr pointed out a mistake in the argument, and Heisenberg, close to tears, added a correction to the proofs. The picture is still used, but it misleads. The limit holds even if nothing is kicked, because the two sharp values never exist together.` },
  },
  "measurement-problem": {
    needs: ["foundations/formalism", "foundations/density-matrices-and-the-bloch-ball"],
    simple: r`Quantum theory's smooth rule says: if the atom is in two states at once, then a detector looking at it ends up in two states at once, and so does the person reading the detector. But we never see that. We see one result.

Contact with air, light and dust makes the strange "both at once" effects impossible to notice. This is **decoherence**, and it happens unbelievably fast for large things. It explains why you never see a cat in two states.

It does not explain why you get this result and not the other one. On that question, physicists still disagree. It is one of the great open problems.`,
    deeper: { t: "How fast is decoherence?", x: r`Every molecule that bounces off an object carries away a record of where the object was. If the two places in a superposition are closer than the molecule's wavelength, many hits are needed and the interference decays as $e^{-\Lambda\Delta x^2t}$. Once they are further apart (for air, about $10^{-11}$ m is enough), a **single** hit does it. A dust grain 10 µm across is hit about $10^{18}$ times a second in air, so its superposition is gone in $10^{-18}$ s. Even in empty space the cosmic microwave background would do it within minutes for a separation of a micrometre. Large molecules have shown interference in Vienna because they flew in a hard vacuum and were kept from giving off heat.` },
    worked: { q: r`A qubit $\alpha|0\rangle+\beta|1\rangle$ meets an environment: $|0\rangle|E\rangle\to|0\rangle|E_0\rangle$, $|1\rangle|E\rangle\to|1\rangle|E_1\rangle$. What is left of the interference?`, s: [r`After the contact: $\alpha|0\rangle|E_0\rangle+\beta|1\rangle|E_1\rangle$.`, r`Trace out the environment: the off-diagonal element becomes $\alpha\beta^*\langle E_1|E_0\rangle$.`, r`If the environment has learned which state it was, $\langle E_1|E_0\rangle\to0$.`], a: r`The interference shrinks by the factor $|\langle E_1|E_0\rangle|$. The diagonal, with its two possible results, stays untouched. That is why decoherence does not pick a result.` },
    quiz: [
      { q: r`What does decoherence explain?`, o: ["Why one particular result occurs", "Why Born's rule holds", "Why interference between large things is not seen", "Why time has a direction"], a: 2, why: r`It removes the interference terms of the part you can see. It does not choose among the results.` },
      { q: r`Maudlin's trilemma says that you cannot keep all three of: the wavefunction is complete, it always evolves linearly, and…`, o: ["energy is conserved", "measurements have single definite results", "space is flat", "particles are identical"], a: 1, why: r`Drop the first: hidden variables. Drop the second: collapse. Drop the third: many worlds.` },
      { q: r`Three environment particles each reduce the overlap by a factor 0.5. How much interference is left?`, n: 0.125, tol: 0.01, why: r`The overlaps multiply: $0.5^3$.`, calc: "0.5**3" },
      { q: r`In Wigner's friend, the friend sees a result inside a sealed lab. For Wigner outside, quantum theory gives…`, o: ["the same definite result", "a lab in an entangled superposition", "no state at all", "a random state"], a: 1, why: r`If the lab really is isolated, the smooth rule applies to all of it, friend included.` },
    ],
    story: { y: 1935, t: "A cat as a complaint", x: r`Erwin Schrödinger invented his cat to show that something was wrong. An atom that has decayed and not decayed would leave the cat alive and dead, which he called "quite ridiculous". The example was meant as an objection. It is now taught as if it were a feature, and laboratories speak proudly of the "cat states" they make out of light.` },
  },
  "ontological-models": {
    needs: ["foundations/formalism"],
    simple: r`Suppose quantum theory is only a rule book for predicting results, like a weather table. What is really going on underneath? An **ontological model** is a serious attempt to answer: it lists what is truly there, and shows how the predictions follow.

Such models do exist. One describes a single qubit completely: a hidden arrow decides every result in advance, and chance only comes from not knowing the arrow.

So the simplest hope is not dead for one small system. The next chapters find out what goes wrong when you ask such a model to cover bigger systems and distant partners.`,
    deeper: { t: "Spekkens' toy theory", x: r`Give a system four possible hidden states and allow yourself to know the answer to only **one** of the two yes-or-no questions needed to find it. This single rule, "you know at most half", reproduces a long list of supposedly quantum effects: states that cannot be told apart, no-cloning, interference, teleportation, even a kind of entanglement. What it cannot reproduce is contextuality and Bell violation. This gives a useful sorting: the first list is what one expects from limited knowledge, and only the second list needs truly new physics.` },
    worked: { q: r`In the Kochen–Specker model of a qubit, state $\hat n$ gives hidden arrows $\hat\lambda$ with density $\tfrac1\pi\,\hat n\cdot\hat\lambda$ on the half-sphere around $\hat n$. The result along $\hat m$ is "up" if $\hat m\cdot\hat\lambda>0$. Check the case $\hat m=\hat n$.`, s: [r`All arrows lie in the half-sphere where $\hat n\cdot\hat\lambda>0$.`, r`So every one of them gives "up": the probability is the total weight.`, r`$\int\tfrac1\pi\cos\theta\,d\Omega = \tfrac{2\pi}{\pi}\int_0^{\pi/2}\cos\theta\sin\theta\,d\theta = 1$.`], a: r`Probability 1, as quantum theory demands. For other directions the overlap of the two half-spheres gives $\tfrac12(1+\hat n\cdot\hat m)$.` },
    quiz: [
      { q: r`In an ontological model, a preparation gives…`, o: ["a definite result", "a wavefunction only", "a probability distribution over real states λ", "a measurement device"], a: 2, why: r`Results then follow from λ, and averaging over λ must return the quantum prediction.` },
      { q: r`A model is called ψ-epistemic when…`, o: [r`two different ψ can share the same real state λ`, r`ψ is part of λ`, "it has no hidden variables", "it is non-local"], a: 0, why: r`Then ψ describes knowledge about λ, not λ itself.` },
      { q: r`In Spekkens' toy bit, how many hidden states are there?`, n: 4, tol: 0.001, why: r`Two yes-or-no questions are needed to pin one down. You may know the answer to only one.`, calc: "2**2" },
      { q: r`What can the toy theory not reproduce?`, o: ["No-cloning", "Interference", "Teleportation", "Violation of Bell inequalities"], a: 3, why: r`It is local by construction, so Bell's theorem limits it.` },
    ],
  },
  "quantum-contextuality": {
    needs: ["foundations/ontological-models", "foundations/tensor-products"],
    simple: r`Imagine a survey where the answer to a question depends on which other questions are on the same page. Annoying, but people are like that. Would nature be like that too?

Quantum theory says yes, in a precise sense. You cannot imagine that every property of a particle already has a value waiting to be read off. If you try to write down all the values, you run into a contradiction, like a puzzle grid with no solution.

There is a famous $3\times3$ grid of quantum questions that shows this in one line. In the lab below you can try to fill it in yourself. Nobody ever has.`,
    deeper: { t: "Magic states: contextuality as fuel", x: r`Quantum circuits made only of Clifford gates and stabiliser states can be simulated quickly on an ordinary computer. Adding one kind of extra state, a **magic state**, lifts them to full quantum power. In 2014 Howard, Wallman, Veitch and Emerson showed for systems of odd prime dimension that a state can help exactly when it breaks a noncontextuality inequality. So contextuality is more than a curiosity: in this model it is the resource that separates quantum from classical computing.` },
    worked: { q: r`In the Peres–Mermin square the rows multiply to $+1$, $+1$, $+1$ and the columns to $+1$, $+1$, $-1$. Show that no table of fixed values $\pm1$ can do this.`, s: [r`Multiply all nine entries row by row: $(+1)(+1)(+1) = +1$.`, r`Multiply the same nine entries column by column: $(+1)(+1)(-1) = -1$.`, r`The same nine numbers cannot have two different products.`], a: r`Contradiction, so the values do not exist beforehand. At most 5 of the 6 rules can hold.` },
    quiz: [
      { q: r`The Kochen–Specker theorem needs a state space of dimension at least…`, n: 3, tol: 0.001, why: r`For a qubit there is a noncontextual model with sharp measurements, as the previous chapter shows.`, calc: "3" },
      { q: r`"Noncontextual" means that the value of a property…`, o: ["is always random", "does not depend on what else is measured with it", "depends on the observer", "changes with time"], a: 1, why: r`Quantum theory rules out such values, not the consistency of its statistics.` },
      { q: r`How many of the six rules of the magic square can a fixed table satisfy?`, n: 5, tol: 0.001, why: r`All six would need $+1=-1$. Five are easy.`, calc: "5" },
      { q: r`In the KCBS test with 5 questions in a ring, classical models reach at most 2. What does quantum theory reach?`, o: ["2 as well", r`$\sqrt5\approx2.236$`, r`$2\sqrt2\approx2.828$`, "2.5"], a: 1, why: r`A single qutrit gives $\sqrt5$, with no entanglement involved.` },
    ],
    story: { y: 1967, t: "117 directions", x: r`Simon Kochen and Ernst Specker needed 117 carefully chosen directions in space to prove their theorem. The proof was correct and nearly impossible to picture. Over the years others trimmed it: Asher Peres to 33, John Conway to 31, and Adán Cabello and colleagues to just 18 vectors in four dimensions, which you can check by hand in a few minutes. Specker, for his part, first explained the problem with a story about an Assyrian prophet and three boxes.` },
  },
  "generalised-contextuality": {
    needs: ["foundations/quantum-contextuality"],
    simple: r`Here is a rule of good sense: if two things can never be told apart by any test, then assume they are the same underneath. Einstein used it when he said that gravity and acceleration feel alike because they are alike.

Now apply it to quantum states. Different recipes can produce mixtures that no experiment can distinguish. Good sense says: the reality underneath must be the same too.

Quantum theory breaks this rule. There are simple guessing games in which players who follow the good-sense rule win at most 75% of the time, and quantum players win 85%. It has been tested, and nature sides with the quantum players.`,
    deeper: { t: "The parity-oblivious bound, derived", x: r`Alice holds two bits, sends one system, and Bob wants bit $y$. She must not reveal the parity $a\oplus b$. Obliviousness means that the even mixture $\{00,11\}$ and the odd mixture $\{01,10\}$ give the same $\rho$. Preparation noncontextuality then demands the same distribution over λ for both. It follows that λ carries no parity information, so at best it reveals one of the two bits, which wins with probability $\tfrac12\cdot1+\tfrac12\cdot\tfrac12 = \tfrac34$. Quantum states at $45^\circ$ in the equator win with $\cos^2(\pi/8)\approx0.854$ and still hide the parity completely.` },
    worked: { q: r`Show that the four states with Bloch vectors $\tfrac{1}{\sqrt2}(\pm1,\pm1)$ in a plane hide the parity.`, s: [r`Even parity mixes $(+,+)$ and $(-,-)$: the Bloch vectors cancel.`, r`Odd parity mixes $(+,-)$ and $(-,+)$: they cancel as well.`, r`Both mixtures have Bloch vector zero.`], a: r`Both are $\rho=\tfrac12$, so no measurement whatsoever reveals the parity.` },
    quiz: [
      { q: r`What is the quantum winning probability in the parity-oblivious game with two bits?`, n: 0.8536, tol: 0.006, why: r`$\cos^2(\pi/8) = \tfrac12(1+\tfrac1{\sqrt2})$.`, calc: "cos(pi/8)**2" },
      { q: r`And the noncontextual limit?`, n: 0.75, tol: 0.005, why: r`Know one bit for certain and guess the other: $\tfrac12+\tfrac14$.`, calc: "0.5+0.25" },
      { q: r`Spekkens' principle says that procedures that no experiment can tell apart…`, o: ["must have the same real states behind them", "are impossible", "must be entangled", "need hidden signals"], a: 0, why: r`It is a form of Leibniz's identity of indiscernibles.` },
      { q: r`Compared with Kochen–Specker, generalised contextuality also applies to…`, o: ["only pure states", "only dimension 3 and above", "noisy measurements and single qubits", "only entangled systems"], a: 2, why: r`It speaks about operational procedures, so noise and small systems are fine.` },
    ],
  },
  "epr-and-bell-s-theorem": {
    needs: ["foundations/tensor-products", "foundations/probability-basics"],
    simple: r`Two partners sit in separate rooms and cannot talk. A referee asks each of them one of two questions, and they win if their answers fit a certain rule. They may plan anything beforehand. The best plan wins 75% of the time. This is simple arithmetic, not physics.

Now give each partner one half of an entangled pair of particles. They win 85% of the time, with no message passing between them.

So the particles did not carry a plan. That is Bell's theorem, and experiments agree with it. Either the world is not made of separate parts with their own properties, or something else we take for granted is wrong.`,
    deeper: { t: "What exactly fails?", x: r`Bell's single assumption is **local causality**: once you give a full account λ of the shared past, the result on one side does not depend on the setting or the result on the other, $p(ab|xy\lambda) = p(a|x\lambda)\,p(b|y\lambda)$. Add that the settings are free, $p(\lambda|xy)=p(\lambda)$, and CHSH follows. Many texts split local causality into "parameter independence" and "outcome independence". Quantum theory keeps the first, which is why no signal can be sent, and drops the second. "Realism" is not a separate assumption that you could give up to save locality.` },
    worked: { q: r`For the singlet, $E(a,b) = -\cos(a-b)$. Take $a=0^\circ$, $a'=90^\circ$, $b=45^\circ$, $b'=-45^\circ$ and compute $S = E(a,b)+E(a,b')+E(a',b)-E(a',b')$.`, s: [r`$E(0,45) = E(0,-45) = E(90,45) = -\cos45^\circ = -\tfrac{1}{\sqrt2}$.`, r`$E(90,-45) = -\cos135^\circ = +\tfrac1{\sqrt2}$.`, r`$S = -\tfrac3{\sqrt2}-\tfrac1{\sqrt2} = -\tfrac4{\sqrt2}$.`], a: r`$|S| = 2\sqrt2\approx2.83$, above the limit of 2 for every local plan.` },
    quiz: [
      { q: r`What is the largest $|S|$ a local model can reach in CHSH?`, n: 2, tol: 0.001, why: r`Each deterministic plan gives exactly $\pm2$, and mixtures lie in between.`, calc: "2" },
      { q: r`What is the largest quantum value of $S$?`, n: 2.828, tol: 0.005, why: r`Tsirelson's bound, $2\sqrt2$.`, calc: "2*sqrt(2)" },
      { q: r`Can the partners use the entangled pair to send a message?`, o: ["Yes, faster than light", "Yes, but slowly", "Only if they are close", "No: each side alone sees pure chance"], a: 3, why: r`The statistics on one side do not depend on the setting on the other.` },
      { q: r`EPR (1935) argued that quantum mechanics is…`, o: ["wrong", "incomplete", "non-local and complete", "deterministic"], a: 1, why: r`They took locality for granted and concluded that something is missing. Bell showed that filling the gap locally cannot work.` },
      { q: r`What is the best classical winning probability in the CHSH game?`, n: 0.75, tol: 0.005, why: r`Always answer 0: three of the four question pairs are won.`, calc: "3/4" },
    ],
    story: { y: 1964, t: "A theorem from a sabbatical", x: r`John Bell worked on accelerators at CERN and did quantum foundations in his spare time. During a year in the United States he wrote the six pages that changed the subject, and sent them to a brand-new journal that did not charge authors, so as not to trouble his hosts with the bill. The journal soon closed. For years the paper was hardly read. In 2022 the Nobel Prize went to Aspect, Clauser and Zeilinger for testing it. Bell had died in 1990.` },
  },
  "quantum-nonlocality": {
    needs: ["foundations/epr-and-bell-s-theorem"],
    simple: r`There are three levels of teamwork without talking. **Shared plans** win Bell's game 75% of the time. **Entangled particles** win 85%. And one can imagine magic boxes that win every time, still without sending any message.

Nature stops at the middle level. Why not at the top? Nobody would be able to send signals with the magic boxes either, so relativity would not complain.

Boris Tsirelson proved in 1980 exactly where the quantum limit lies. What principle of nature puts it there is still an open question.`,
    deeper: { t: "Sum of squares: a two-line proof", x: r`Let $A_x, B_y$ be observables with squares equal to 1, those of Alice commuting with those of Bob, and $S = A_0B_0+A_0B_1+A_1B_0-A_1B_1$. Then $$2\sqrt2 - S = \tfrac{1}{\sqrt2}\Big(A_0-\tfrac{B_0+B_1}{\sqrt2}\Big)^2+\tfrac1{\sqrt2}\Big(A_1-\tfrac{B_0-B_1}{\sqrt2}\Big)^2\ge0.$$ Multiply it out and check. The bound is reached only when both brackets vanish on the state, which forces $A_0,A_1$ to anticommute. That is why the maximum value identifies the state as a singlet: this is self-testing.` },
    worked: { q: r`Verify the PR box: $p(ab|xy)=\tfrac12$ if $a\oplus b = xy$ and 0 otherwise. Does it signal, and what is $S$?`, s: [r`Alice's result: $p(a|xy) = \sum_bp(ab|xy) = \tfrac12$ for every $x,y$. So it does not signal.`, r`For $xy=0$ the answers agree always: $E=+1$. For $x=y=1$ they differ always: $E=-1$.`, r`$S = 1+1+1-(-1)$.`], a: r`$S=4$, the largest value arithmetic allows, with no signalling.` },
    quiz: [
      { q: r`What value of $S$ does a PR box reach?`, n: 4, tol: 0.001, why: "Four correlations, each as large as possible.", calc: "4" },
      { q: r`Fine's theorem says that a CHSH experiment has a local model exactly when…`, o: ["the state is pure", "one joint distribution covers all four settings", "S is negative", "the results are random"], a: 1, why: r`A joint answer sheet and a local model are the same thing.` },
      { q: r`Which order is correct?`, o: ["Local ⊂ quantum ⊂ no-signalling", "Quantum ⊂ local ⊂ no-signalling", "No-signalling ⊂ quantum ⊂ local", "All three are equal"], a: 0, why: r`The bounds are $S\le2$, $2\sqrt2$ and 4.` },
      { q: r`For the maximal violation, Alice's two measurements must…`, o: ["commute", "be identical", "anticommute", "be noisy"], a: 2, why: r`For example $X$ and $Z$: directions at right angles on the Bloch sphere.` },
    ],
  },
  "hardy-s-paradox-and-nonlocal-resources": {
    needs: ["foundations/quantum-nonlocality"],
    simple: r`Bell's theorem uses averages. Lucien Hardy found a version that needs only plain logic: "if this happens, then that must happen, and that never goes together with the other". Follow the chain and a certain event is impossible. In quantum experiments it happens about 9% of the time.

You might think that entanglement and this kind of non-local behaviour are the same thing. They are not. Every perfectly known entangled state can show it. But if you add noise, some states stay entangled and yet behave as if they had a plan.

So there are grades of quantumness, and it pays to keep them apart.`,
    deeper: { t: "Hidden nonlocality", x: r`The Werner state $\rho_p = p|\Psi^-\rangle\langle\Psi^-|+(1-p)\tfrac14$ is entangled for $p>\tfrac13$, but for projective measurements it has a local model up to about $p\approx0.68$, and it breaks CHSH only above $p = 1/\sqrt2\approx0.707$. The story does not end there. Popescu showed that some states with a local model break a Bell inequality **after** each side applies a local filter and keeps the lucky cases. With many copies the gap closes further still, a phenomenon known as superactivation.` },
    worked: { q: r`A Werner state has $p=0.8$. Is it entangled, and what is its largest CHSH value?`, s: [r`Entangled if $p>1/3$: yes.`, r`The noise part gives no correlations, so all of them shrink by $p$.`, r`$S_{\max} = p\cdot2\sqrt2 = 0.8\times2.828$.`], a: r`$S\approx2.26>2$: entangled and Bell-violating. At $p=0.6$ it would still be entangled, but $S\approx1.70$.` },
    quiz: [
      { q: r`What is the largest probability of Hardy's "impossible" event (in %)?`, n: 9.02, tol: 0.02, unit: "%", why: r`$(5\sqrt5-11)/2\approx0.0902$, the golden ratio to the power $-5$.`, calc: "100*(5*sqrt(5)-11)/2" },
      { q: r`Gisin's theorem: every pure entangled state of two particles…`, o: ["is maximally entangled", "has a local model", "breaks some Bell inequality", "is a singlet"], a: 2, why: r`For pure states entanglement and nonlocality go together. For mixed states they do not.` },
      { q: r`Above which $p$ does a Werner state break the CHSH inequality?`, n: 0.7071, tol: 0.01, why: r`$2\sqrt2\,p>2$.`, calc: "1/sqrt(2)" },
      { q: r`Hardy's argument fails for the maximally entangled state because…`, o: ["it is not entangled enough", "the paradoxical event then has probability zero", "it cannot be prepared", "it signals"], a: 1, why: r`The effect needs a partly entangled state. More entanglement is not always more useful.` },
    ],
  },
  "steering-and-multipartite-nonlocality": {
    needs: ["foundations/quantum-nonlocality"],
    simple: r`With three entangled particles you no longer need statistics at all. Three players each get a question. Every plan made in advance must fail on at least one combination, yet quantum players win **every single round**. One round is enough to show the contradiction.

There is also something between plain entanglement and Bell's effect, called **steering**. Alice's choice of measurement decides which set of states Bob's particle can be in, although she cannot send him a message this way.

As more particles join, the gap between quantum and ordinary teamwork grows quickly.`,
    deeper: { t: "Mermin's exponential gap", x: r`For $n$ qubits in the state $\tfrac1{\sqrt2}(|0\dots0\rangle+i|1\dots1\rangle)$, Mermin's operator is the sum of all products of $X$ and $Y$ with an odd number of $Y$s, with alternating signs. Quantum theory gives $2^{n-1}$; local models give at most $2^{n/2}$ for even $n$ and $2^{(n-1)/2}$ for odd $n$. The ratio grows as $2^{(n-1)/2}$. Noise works against you, though: with visibility $v$ per particle the quantum value falls like $v^n$, so for many particles the gap survives only if $v>1/\sqrt2$.` },
    worked: { q: r`For the GHZ state $\tfrac1{\sqrt2}(|000\rangle-|111\rangle)$, $XYY$, $YXY$ and $YYX$ all equal $+1$. What does a local plan predict for $XXX$, and what does quantum theory say?`, s: [r`Fixed values: $x_1y_2y_3=1$, $y_1x_2y_3=1$, $y_1y_2x_3=1$.`, r`Multiply the three: $x_1x_2x_3\,(y_1y_2y_3)^2 = 1$, so $x_1x_2x_3=+1$.`, r`Quantum: $X$ flips each bit, so $XXX$ swaps $|000\rangle$ and $|111\rangle$, giving $-1$.`], a: r`The plan says $+1$ with certainty, quantum theory says $-1$ with certainty. A single run decides.` },
    quiz: [
      { q: r`What is the best classical winning probability in the GHZ game with three players?`, n: 0.75, tol: 0.005, why: r`Three of the four question sets can be satisfied.`, calc: "3/4" },
      { q: r`With a GHZ state the players win…`, o: ["85% of the time", "always", "75% of the time", "half the time"], a: 1, why: r`This is what makes it "Bell without inequalities".` },
      { q: r`Steering differs from Bell nonlocality because…`, o: ["it needs no entanglement", "one party's device is trusted and the other's is not", "it allows signalling", "it needs three particles"], a: 1, why: r`Every state that breaks a Bell inequality is steerable, and every steerable state is entangled. The converses fail.` },
      { q: r`For $n=5$ qubits, by what factor does the quantum value of Mermin's operator exceed the local one?`, n: 4, tol: 0.01, why: r`$2^{n-1}/2^{(n-1)/2} = 16/4$.`, calc: "2**4/2**2" },
    ],
    story: { y: 1989, t: "Three is better than two", x: r`Daniel Greenberger spent a sabbatical in Vienna, where he, Michael Horne and Anton Zeilinger asked what more than two entangled particles would do. The answer was so clean that David Mermin, on hearing it, rewrote it as a puzzle with coloured lights that needs no quantum theory at all. It took ten more years before three photons were entangled in a laboratory.` },
  },
  "bell-experiments-and-loopholes": {
    needs: ["foundations/epr-and-bell-s-theorem"],
    simple: r`To test Bell's theorem you must make sure that the two sides cannot cheat. If a signal at the speed of light could travel from one side to the other in time, a secret message might explain the results. And if your detectors miss most particles, the ones you do catch may be a misleading sample.

For decades every experiment closed one gap and left another open. In 2015 three groups, in Delft, Vienna and Boulder, closed the main ones at the same time.

The result was the same as always: quantum theory is right, and plans made in advance are not enough.`,
    deeper: { t: "Where 82.8% comes from", x: r`Suppose each side detects with efficiency $\eta$ and, when nothing arrives, writes down a fixed answer. With maximally entangled states the CHSH value becomes $S = \eta^2\,2\sqrt2+2(1-\eta)^2$ (both miss: a perfect fixed plan gives 2; one misses: zero on average). Demanding $S>2$ gives $\eta>2/(1+\sqrt2)\approx0.828$. Philippe Eberhard noticed that weakly entangled states do better: the limit falls to $\eta>2/3$ when there is no background noise. The photon experiments of 2015 used exactly this trick.` },
    worked: { q: r`Two stations are 1.3 km apart. How quickly must each choose its setting and record its result to rule out signals at the speed of light?`, s: [r`Light needs $t = d/c$.`, r`$t = 1300/(3.0\times10^8)$ s.`, r`Everything from the random choice to the recorded result must fit into this time.`], a: r`About 4.3 microseconds. The Delft experiment used 1.3 km and took 3.7 microseconds.` },
    quiz: [
      { q: r`The locality loophole is closed by…`, o: ["better detectors", "more particles", "settings chosen and results recorded outside each other's light cones", "colder atoms"], a: 2, why: r`Then no signal up to the speed of light can link the two sides.` },
      { q: r`What detection efficiency is needed for CHSH with maximally entangled pairs (in %)?`, n: 82.84, tol: 0.01, unit: "%", why: r`$2/(1+\sqrt2)$.`, calc: "200/(1+sqrt(2))" },
      { q: r`How long does light take for 1.3 km (in microseconds)?`, n: 4.34, tol: 0.02, unit: "µs", why: r`$1300/2.998\times10^8$ s.`, calc: "1300/c*1e6" },
      { q: r`In the Delft experiment of 2015 the entangled objects were…`, o: ["electron spins in diamond", "photons only", "trapped calcium ions", "superconducting circuits"], a: 0, why: r`Spins of nitrogen–vacancy centres, entangled by letting their photons meet halfway.` },
    ],
    story: { y: 1972, t: "Clauser's bet against quantum mechanics", x: r`John Clauser hoped to prove quantum theory wrong. With Stuart Freedman he built the first Bell test in a basement in Berkeley from borrowed parts. After 200 hours of measuring, the answer was clear: quantum theory was right. Clauser later said how sad he was that his own experiment had proved Einstein wrong. Fifty years on, it brought him the Nobel Prize.` },
  },
  "relaxing-bell-s-assumptions": {
    needs: ["foundations/bell-experiments-and-loopholes"],
    simple: r`Suppose you insist on a plan-like explanation. What would you have to give up?

You could let the partners send each other a little message. Remarkably, a **single yes-or-no bit** is enough to imitate every result of two entangled spins. Or you could imagine a hidden influence racing across space, but experiments show it would have to be at least ten thousand times faster than light.

Or you could claim that the experimenters never choose freely, because everything was arranged since the beginning of time. That cannot be disproved. But it would undermine every experiment in science, not only this one.`,
    deeper: { t: "The Toner–Bacon protocol", x: r`Alice and Bob share two random unit vectors $\hat\lambda_1,\hat\lambda_2$. Alice, measuring along $\hat a$, answers $-\mathrm{sgn}(\hat a\cdot\hat\lambda_1)$ and sends one bit $c = \mathrm{sgn}(\hat a\cdot\hat\lambda_1)\,\mathrm{sgn}(\hat a\cdot\hat\lambda_2)$. Bob answers $\mathrm{sgn}[\hat b\cdot(\hat\lambda_1+c\hat\lambda_2)]$. Averaged over the shared vectors, the correlation is exactly $-\hat a\cdot\hat b$. One bit, for infinitely many possible settings. The bit itself is random to an outsider and hidden in the shared randomness, which is why quantum theory gives no signalling.` },
    worked: { q: r`In a Bell test over 18 km the two events were simultaneous to within $5\times10^{-12}$ s in the ground's frame. How fast would a hidden influence have to be?`, s: [r`Speed = distance / time difference.`, r`$v>1.8\times10^4/(5\times10^{-12}) = 3.6\times10^{15}$ m/s.`, r`Divide by $c = 3\times10^8$ m/s.`], a: r`About $10^7\,c$ in that frame. The published bound, which covers other possible frames as well, is about $10^4\,c$.` },
    quiz: [
      { q: r`How many bits of communication imitate projective measurements on a singlet?`, n: 1, tol: 0.001, why: r`Toner and Bacon, 2003.`, calc: "1" },
      { q: r`Superdeterminism gives up…`, o: ["the speed of light", "probability", "the independence of settings and hidden state", "energy conservation"], a: 2, why: r`It denies $p(\lambda|xy) = p(\lambda)$.` },
      { q: r`Why do physicists use light from distant quasars to choose settings?`, o: ["It is brighter", "It is entangled", "It is truly random by definition", "Any conspiracy would have to date back billions of years"], a: 3, why: r`The "cosmic Bell test" of 2018 pushed a possible common cause back about 7.8 billion years.` },
      { q: r`Randomness amplification turns…`, o: ["weakly random bits into nearly perfect ones, using Bell violations", "noise into signals", "fixed bits into random ones for free", "one photon into many"], a: 0, why: r`This is impossible classically (Santha and Vazirani) and possible with quantum devices.` },
    ],
  },
  "principles-for-quantum-correlations": {
    needs: ["foundations/quantum-nonlocality"],
    simple: r`Quantum teamwork stops at 85%, although 100% would not break any rule of relativity. Is there a simple reason?

Several have been proposed. One says: if the magic boxes existed, then any problem that two people solve together could be done with a single bit of talk, and that feels too good to be true. Another says: receiving one bit of news cannot tell you more than one bit's worth of anything.

These ideas come surprisingly close to the exact quantum limit, but none is known to give all of it. Finding the missing principle would mean understanding why nature is quantum.`,
    deeper: { t: "Information causality reaches Tsirelson", x: r`Alice has $N=2^k$ random bits and may send one bit. Bob wants bit number $b$. With a PR-type box of strength $E$ (so $S = 4E$) and van Dam's nested protocol, Bob guesses right with probability $\tfrac12(1+E^k)$. The total information is about $2^k\cdot\tfrac{E^{2k}}{2\ln2} = \tfrac{(2E^2)^k}{2\ln2}$. This stays bounded as $k$ grows only if $2E^2\le1$, that is $E\le1/\sqrt2$ and $S\le2\sqrt2$. One simple sentence about information gives exactly Tsirelson's bound (Pawłowski and colleagues, 2009).` },
    worked: { q: r`Use $2E^2\le1$ to find the largest allowed winning probability in the CHSH game.`, s: [r`$E\le1/\sqrt2$.`, r`The game is won with probability $\tfrac12(1+E)$.`, r`$\tfrac12(1+0.7071) = 0.8536$.`], a: r`85.4%, exactly the quantum value $\cos^2(\pi/8)$.` },
    quiz: [
      { q: r`With PR boxes, how many bits must two people exchange to compute any yes-or-no function of their data?`, n: 1, tol: 0.001, why: r`Communication complexity would become trivial (van Dam).`, calc: "1" },
      { q: r`Information causality says: after receiving $m$ bits, Bob can know at most…`, o: ["m bits about Alice's data", "2m bits", "m/2 bits", "everything"], a: 0, why: r`For $m=0$ it reduces to no-signalling.` },
      { q: r`The "almost quantum" set shows that…`, o: ["quantum theory is wrong", "all known principles are satisfied by a set slightly larger than the quantum one", "PR boxes exist", "signalling is possible"], a: 1, why: r`So none of these principles can single out quantum theory exactly.` },
      { q: r`Popescu and Rohrlich's question was:`, o: ["Is quantum theory local?", "Can detectors be perfect?", "Why is nature not more non-local than it is?", "Do photons have mass?"], a: 2, why: r`No-signalling alone would allow $S=4$.` },
    ],
  },
  "psi-ontology": {
    needs: ["foundations/ontological-models", "foundations/tensor-products"],
    simple: r`Is the wavefunction a real thing, like a wave on water? Or is it a summary of what we know, like a weather forecast?

If it is only knowledge, then two different wavefunctions could sometimes describe the same real situation, just as two people can have different forecasts for the same day.

In 2012 Pusey, Barrett and Rudolph proved that this is not possible, if systems prepared separately really are separate. Two different wavefunctions then always mean two different realities. The forecast picture does not survive in its simple form.`,
    deeper: { t: "The PBR argument in one line", x: r`Suppose $|0\rangle$ and $|+\rangle$ share a real state λ with probability $q>0$. Prepare two systems independently: with probability $q^2$ both have such a shared λ, and this pair of λs is compatible with all four preparations $|00\rangle,|0+\rangle,|+0\rangle,|{+}{+}\rangle$. But there is an entangled measurement with four results, each of which has probability zero for one of the four preparations. Whatever result comes out, it is forbidden for one preparation that λ allowed. So $q=0$. For states closer together you need more copies: $n$ with $2^{1/n}-1\le\tan(\theta/2)$.` },
    worked: { q: r`One PBR result is $\tfrac{1}{\sqrt2}(|01\rangle+|10\rangle)$. Which of the four preparations can never give it?`, s: [r`Overlap with $|00\rangle$: $\tfrac1{\sqrt2}(\langle01|00\rangle+\langle10|00\rangle) = 0$.`, r`Overlap with $|{+}{+}\rangle = \tfrac12(|00\rangle+|01\rangle+|10\rangle+|11\rangle)$: $\tfrac1{\sqrt2}\cdot1\neq0$.`, r`The other two also give nonzero values.`], a: r`$|00\rangle$. Each of the other three results excludes one of the other preparations in the same way.` },
    quiz: [
      { q: r`PBR's extra assumption is…`, o: ["determinism", "preparation independence", "locality of measurement", "no-cloning"], a: 1, why: r`Separately prepared systems have separate, uncorrelated real states.` },
      { q: r`Two states are "antidistinguishable" as a set when…`, o: ["they are identical", "they can be told apart perfectly", "a measurement can always rule one of them out", "they are orthogonal"], a: 2, why: r`Each result says "it was **not** this one". That is weaker than telling them apart.` },
      { q: r`$|\langle0|+\rangle|^2$ equals…`, n: 0.5, tol: 0.005, why: r`$(1/\sqrt2)^2$.`, calc: "0.5" },
      { q: r`In a ψ-ontic model…`, o: ["ψ is only information", "there is no reality", "measurements never disturb", "each real state λ belongs to only one ψ"], a: 3, why: r`Then λ fixes ψ, so ψ is part of reality in that model.` },
    ],
    story: { y: 2011, t: "A preprint that shook the blogs", x: r`Matthew Pusey was still a PhD student when he, Jonathan Barrett and Terry Rudolph posted their argument. *Nature* covered the preprint within days, and one specialist said that the word "seismic" was likely to apply. The published version has a sober title: "On the reality of the quantum state". Rudolph, as it happens, is a grandson of Erwin Schrödinger.` },
  },
  interpretations: {
    needs: ["foundations/measurement-problem", "foundations/epr-and-bell-s-theorem"],
    simple: r`Everyone agrees on what quantum theory predicts. They disagree on what it says about the world.

**Many worlds:** everything that can happen does happen, each in its own branch. **Bohm:** particles always have a place, and a guiding wave steers them. **Collapse theories:** the wave really does shrink now and then, by a new law of nature. **Others:** the theory is about what we can say and expect, not about what is there.

Each view pays a price somewhere: many branches, action at a distance, a new constant of nature, or giving up on a full picture. There is no free lunch, and no agreement yet.`,
    deeper: { t: "Collapse can be tested", x: r`In the GRW model every particle collapses to a width $r_C\approx10^{-7}$ m at a random moment, on average once in $1/\lambda = 10^{16}$ s, some 300 million years. A single atom hardly ever notices. But one collapse is enough to localise an entire rigid body, so for $10^{23}$ particles it happens every $10^{-7}$ s. The jumps also shake particles and heat them a little, and charged ones should give off faint X-rays. An underground search with a germanium detector at Gran Sasso saw none, which ruled out the simplest version of a gravity-related collapse in 2020. This makes collapse models different theories, not interpretations.` },
    worked: { q: r`In GRW with $\lambda = 10^{-16}\ \mathrm{s^{-1}}$, how long does a superposition of a pointer with $10^{20}$ particles last?`, s: [r`One collapse anywhere localises the whole pointer.`, r`The total rate is $N\lambda = 10^{20}\times10^{-16} = 10^4\ \mathrm{s^{-1}}$.`, r`The mean time is the inverse.`], a: r`About $10^{-4}$ s, faster than you could notice, while a single particle keeps its superposition for ages.` },
    quiz: [
      { q: r`In Bohmian mechanics, what decides the result of a measurement?`, o: ["Pure chance", "The observer's mind", "The particle's starting position", "The branch you live in"], a: 2, why: r`The motion is deterministic. Chance comes from not knowing the starting position.` },
      { q: r`Which view adds a new constant of nature?`, o: ["Many worlds", "Objective collapse (GRW, CSL)", "Copenhagen", "QBism"], a: 1, why: r`The rate λ and the width $r_C$, which experiments can test.` },
      { q: r`A main difficulty of many worlds is explaining…`, o: ["energy levels", "interference", "why Born's probabilities make sense when everything happens", "spin"], a: 2, why: r`Answers based on decision theory exist but are disputed.` },
      { q: r`With $\lambda=10^{-16}\ \mathrm{s^{-1}}$, how many collapses per second for $10^{23}$ particles?`, n: 1e7, tol: 0.05, why: r`$N\lambda = 10^{7}$.`, calc: "1e23*1e-16" },
    ],
    story: { y: 1957, t: "Everett leaves physics", x: r`Hugh Everett III wrote his "relative state" theory as a doctoral thesis at Princeton. His adviser John Wheeler took him to see Niels Bohr's circle in Copenhagen, who were not impressed. Everett left physics for military research, where he became wealthy, and hardly spoke about quantum theory again. The name "many worlds" was given to his idea by Bryce DeWitt thirteen years later.` },
  },
} satisfies Record<string, Learn>;
