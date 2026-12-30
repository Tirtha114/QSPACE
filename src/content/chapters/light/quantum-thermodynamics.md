---
title: "Quantum Thermodynamics"
key: "Quantum Thermodynamics"
part: "light"
order: 3
summary: "Heat, work and information for small quantum systems: engines made of one atom, the Carnot limit, fluctuation theorems, Maxwell's demon and Landauer's price for forgetting."
plain: "Steam engines gave us the laws of heat. Do the same laws hold for an engine made of a single atom? Yes, on average, but now chance matters: once in a while heat flows the wrong way. Information enters too. A being that knows where each molecule is could run an engine for free, except that it must forget what it has learnt, and forgetting costs heat. So a thought and a flame obey the same law."
refs: ["R. Landauer, IBM J. Res. Dev. 5, 183 (1961)", "C. Jarzynski, Phys. Rev. Lett. 78, 2690 (1997)", "S. Vinjanampathy and J. Anders, Contemp. Phys. 57, 545 (2016)", "A. Bérut et al., Nature 483, 187 (2012)"]
labs: ["heat_engine_lab"]
minutes: 7
---
## Heat and work in a quantum system

The average energy of a system in state $\rho$ with Hamiltonian $H$ is $U=\mathrm{tr}(\rho H)$. It can change in two ways:

$$
dU = \underbrace{\mathrm{tr}(\rho\,dH)}_{\text{work}}+\underbrace{\mathrm{tr}(H\,d\rho)}_{\text{heat}} .
$$

**Work** moves the energy levels while the occupations stay the same: you squeeze a box or turn up a magnetic field. **Heat** changes the occupations while the levels stay put: the system trades energy with a bath. In pictures: work shifts the shelves, heat moves the books.

The entropy is von Neumann's $S = -k_B\,\mathrm{tr}(\rho\ln\rho)$. A closed system evolves unitarily, and its entropy does not change at all. Entropy grows for a **part**, because it becomes entangled with its surroundings. Seen this way, the second law is a statement about information that has spread out of reach.

## An engine made of one atom

Take a two-level atom, or a spin in a magnetic field, with a gap $\Delta$ that you can tune. Run it round four strokes, the **quantum Otto cycle**:

1. **Expansion.** Isolate the atom and lower the gap from $\Delta_h$ to $\Delta_c$. The populations stay the same. The atom does work.
2. **Cooling.** Touch the cold bath at $T_c$. Heat leaves.
3. **Compression.** Isolate it and raise the gap back to $\Delta_h$. You do work.
4. **Heating.** Touch the hot bath at $T_h$. Heat enters.

Let $p_h$ and $p_c$ be the probabilities of the upper level after contact with each bath, $p = 1/(1+e^{\Delta/k_BT})$. The heat taken in is $Q_h = \Delta_h(p_h-p_c)$, and the net work is

$$
W = (\Delta_h-\Delta_c)(p_h-p_c),\qquad \eta = \frac{W}{Q_h} = 1-\frac{\Delta_c}{\Delta_h} .
$$

It runs as an engine only if $p_h>p_c$, which means $\Delta_c/\Delta_h>T_c/T_h$. So $\eta<1-T_c/T_h$, the **Carnot limit**. A single atom cannot beat it. At the limit the populations are equal, and the work per cycle is zero: maximum efficiency means no power. Turn the cycle around and you have a refrigerator.

In 2016 a group in Mainz ran an engine with one calcium ion in a trap. Its power was $3\times10^{-22}$ W.

## Fluctuation theorems

For a big engine the second law says that the work you spend is at least the gain in free energy, $W\ge\Delta F$. For a small one, $W$ is different each time. Some runs even beat the law. In 1997 Christopher Jarzynski found an equality that holds for **any** process that starts in equilibrium, however violent:

$$
\left\langle e^{-W/k_BT}\right\rangle = e^{-\Delta F/k_BT} .
$$

Because the exponential of an average is at most the average of the exponential, $\langle W\rangle\ge\Delta F$ follows. The second law is what is left of the equality when you look only at averages.

Crooks's theorem says more. Compare a process with its film run backwards. The chance of spending $W$ in one direction and of getting it back in the other are related by

$$
\frac{P_F(W)}{P_R(-W)} = e^{(W-\Delta F)/k_BT} .
$$

So events that break the second law are not forbidden, only exponentially rare. With energies of a few $k_BT$ they happen all the time. Pull a single RNA molecule open with laser tweezers and you see them, and from the two histograms you can read off $\Delta F$ where they cross.

## Maxwell's demon

In 1867 James Clerk Maxwell imagined a tiny being that guards a door between two boxes of gas. It lets fast molecules go one way and slow ones the other. One box gets hot and the other cold, with no work done. Is the second law broken?

Leo Szilard reduced the puzzle to its core in 1929. Put **one** molecule in a box. Slide in a wall. Find out on which side the molecule is. Now let it push the wall outward while it takes heat from a bath. The work gained is

$$
W = k_BT\ln2 .
$$

So one bit of knowledge is worth $k_BT\ln2$ of work: $3\times10^{-21}$ J at room temperature. Demons of this kind have been built, with colloidal beads, single electrons and superconducting qubits.

## Landauer's price

Where is the catch? Measuring can be done for free, in principle. But the demon must write down what it saw, and its memory fills up. To go on, it must **erase**. In 1961 Rolf Landauer showed what this costs. Before erasing, a bit can be 0 or 1. Afterwards it is 0 for certain. Its entropy has gone down by $k_B\ln2$, so at least

$$
Q\ge k_BT\ln2
$$

must be given off as heat. This is exactly what the demon gained. The books balance.

Today's transistors use some thousand times more than this limit for each switch. In 2012 the limit itself was reached with a glass bead in a double trap made of light. Computation that never erases, **reversible** computation, has no such lower limit. Quantum gates are of this type: they are unitary. Only the final reset and the correction of errors must pay.

With entanglement even stranger accounts are possible. If your memory is entangled with the system, the conditional entropy can be negative, and erasing the system can **give** you work. The pay is the entanglement itself, which is used up ([*Quantum Information Theory*](/information/quantum-information-theory/)).

## Does the third law forbid zero?

As $T\to0$ the entropy of a system goes to a constant, usually zero. It follows that no finite number of steps reaches absolute zero. For quantum computers this is a practical matter: a perfectly fresh qubit in the state $|0\rangle$ is a system at $T=0$. The colder you want it, the more time, the more energy, or the larger a bath you need. **Algorithmic cooling** pumps entropy out of a few qubits into many others with logic gates, and works as a refrigerator made of code.

<div class="takeaways">
<h6>Key takeaways</h6>

1. Work moves the levels, heat moves the populations.
2. A one-atom Otto engine has $\eta=1-\Delta_c/\Delta_h$, never above Carnot's $1-T_c/T_h$.
3. Jarzynski's equality $\langle e^{-W/k_BT}\rangle=e^{-\Delta F/k_BT}$ contains the second law.
4. One bit of knowledge is worth $k_BT\ln2$, and erasing one bit costs at least as much.
5. Absolute zero cannot be reached in a finite number of steps.

</div>
