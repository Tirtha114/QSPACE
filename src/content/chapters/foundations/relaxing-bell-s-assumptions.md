---
title: "Relaxing Bell’s Assumptions"
key: "Relaxing Bell's Assumptions"
part: "foundations"
order: 21
summary: "The history behind Bell (von Neumann's flawed proof, Bell's 1964 inequality), how much hidden communication would fake quantum correlations, how fast a hidden influence would have to be, secretly correlated settings and superdeterminism, and turning weak randomness into perfect randomness."
plain: "Bell's theorem holds only under its assumptions. One can ask how much each must be relaxed to explain the data classically: how many bits would have to flow secretly between the two sides, how fast a hidden influence would have to travel, or how much the measurement choices would have to be secretly linked to the particles. The answers are: one bit, more than ten thousand times the speed of light, and a surprisingly small amount. Turned around, the same ideas let you purify weakly random numbers into perfectly random ones."
refs: ["V. Scarani, *Bell Nonlocality* (Oxford University Press, 2019), ch. 11 and Appendix A", "B. F. Toner and D. Bacon, 'Communication cost of simulating Bell correlations', Phys. Rev. Lett. 91, 187904 (2003)", "J.-D. Bancal et al., 'Quantum non-locality based on finite-speed causal influences leads to superluminal signalling', Nat. Phys. 8, 867 (2012)", "R. Colbeck and R. Renner, 'Free randomness can be amplified', Nat. Phys. 8, 450 (2012)", "Lecture notes, *Quantum Foundations* (course notes used for this site)"]
labs: ["one_bit_lab"]
minutes: 6
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=relaxing-bell-s-assumptions"
---
## A short history

- **Heisenberg (1927)** read the uncertainty relations as evidence that nature is fundamentally random. Bohr's complementarity made this the orthodox view.
- **von Neumann (1932)** "proved" that hidden variables are impossible. His proof assumed that averages add up, $\langle A + B\rangle = \langle A\rangle + \langle B\rangle$, for every hidden state, even when $A$ and $B$ don't commute and so can't be measured together. Grete Hermann (1935) and later Bell (1966) pointed out that this assumption is unjustified for hidden states with definite values, and Bohm's 1952 theory was an explicit counterexample.
- **EPR (1935)** argued that quantum mechanics is incomplete (chapter [*EPR and Bell's Theorem*](/foundations/epr-and-bell-s-theorem/)).
- **Bell (1964)**, assuming perfect anticorrelation when both sides measure the same direction (as in the singlet state), derived an inequality for three measurement directions $\mathbf a,\mathbf b,\mathbf c$:

$$
\big|P(\mathbf a,\mathbf b) - P(\mathbf a,\mathbf c)\big|\ \le\ 1 + P(\mathbf b,\mathbf c),
$$

where $P$ is the average product of the $\pm1$ results. Quantum mechanics predicts $P(\mathbf a,\mathbf b) = -\mathbf a\cdot\mathbf b$ for the singlet, which violates it for suitable directions (for example, $\mathbf a$ and $\mathbf c$ at $120^\circ$ with $\mathbf b$ halfway between: then the left side is $|-\frac12 - \frac12| = 1$ while the right side is $1 - \frac12 = \frac12$).
- **CHSH (1969)** removed the need for perfect correlations, which made the test possible in real, imperfect experiments.

## How much communication would fake it?

Suppose we allow the two sides to exchange some classical bits after receiving their settings. How many would a local model need to reproduce quantum correlations?

- For the CHSH game, **one bit** is trivially enough: Alice just sends $x$ to Bob, who then knows everything needed to win every time.
- Remarkably, one bit is enough for much more. Toner and Bacon (2003) showed that **one bit per run**, plus shared randomness, reproduces the statistics of **all** projective measurements on the singlet state, for every choice of directions.
- For partly entangled qubit pairs, two bits suffice; for general measurements and higher dimensions the cost grows.

So quantum nonlocality is "worth" about one bit of communication for a pair of qubits, without that bit ever actually being sent. Bohmian mechanics works exactly like a hidden signalling model: settings influence distant particles instantly, but the statistics hide it so that no message can be sent.

## How fast would a hidden influence have to be?

Imagine the correlations are caused by a hidden influence that travels faster than light but at a **finite** speed $v$, in some special reference frame. If the two measurements happen at nearly the same time in that frame, closer than the influence's travel time $d/v$ for distance $d$, the influence can't arrive in time, and the correlations should drop to local levels.

Experiments over long distances with precise timing looked for such a drop. Since the special frame is unknown, they used the Earth's rotation to scan over many possible frames during a day. No drop was seen, which means any such influence would have to be faster than **ten thousand times the speed of light**, $v > 10^4c$ (Salart and colleagues, Geneva, 2008), with even larger bounds later (Yin and colleagues, 2013).

A theoretical result is even more decisive. Bancal, Pironio, Acín, Liang, Scarani and Gisin (2012) proved that **any** finite-speed influence that reproduces quantum predictions for certain setups with several parties would allow faster-than-light **signalling** that we could see and use. So either the hidden influences are infinitely fast, or they are not hidden. A finite-speed hidden influence is not a consistent option.

## Secretly correlated settings and superdeterminism

Bell's derivation assumes that the hidden variable $\lambda$ is independent of the settings: $p(\lambda|x,y) = p(\lambda)$. How much would this have to fail for a local model to work?

Surprisingly little. Hall (2010) showed that a local deterministic model can reproduce the singlet correlations if $\lambda$ shares only about $\frac1{15}$ of a bit of information with the pair of settings. Barrett and Gisin (2011) showed that allowing any non-zero dependence lets local models violate CHSH substantially.

**Superdeterminism** takes this to the limit: the settings and the particles are correlated by common causes in the distant past, so the "random" choices were never independent. Such models can't be refuted by any Bell test, because every experiment is part of the conspiracy. What experiments can do is make the required conspiracy ever more elaborate: choosing settings with photons emitted by quasars billions of years ago, or with choices made by people, means that the correlation would have to have been arranged before the Earth existed.

**Retrocausal** models, in which influences can travel backwards in time from the measurement to the source, are another reading of the same loophole.

## Randomness amplification

Device-independent randomness generation (chapter [*Device-Independent Quantum Information*](/information/device-independent-quantum-information/)) needs a small seed of perfectly random bits to choose the settings. What if the seed is only **partly** random?

A **Santha–Vazirani source** produces bits each of which has probability between $\frac12 - \epsilon$ and $\frac12 + \epsilon$ of being 0, even given everything that came before; $\epsilon$ is the **bias**. A classical theorem says that no deterministic procedure can extract even a single perfectly random bit from such a source.

**Quantum randomness amplification** beats this. Colbeck and Renner (2012) showed that Bell tests using chained inequalities turn a Santha–Vazirani source with small $\epsilon$ into arbitrarily good random bits. Gallego and colleagues (2013) extended this to **any** $\epsilon < \frac12$, using five-party Mermin inequalities. In a slogan: if no-signalling holds, a little bit of free choice can be amplified into a lot.

<div class="takeaways">
<h6>Key takeaways</h6>

1. Von Neumann's 1932 no-go wrongly assumed averages add for non-commuting observables; Bell's 1964 inequality assumed perfect anticorrelation; CHSH removed that.
2. One bit of communication per run reproduces all projective measurements on a singlet (Toner–Bacon).
3. A hidden influence would need v > 10⁴c, and any finite-speed version leads to observable signalling (Bancal et al.).
4. About 1/15 of a bit of setting–λ correlation suffices for a local model; superdeterminism is irrefutable but increasingly contrived.
5. Bell tests can amplify weak (Santha–Vazirani) randomness into perfect randomness.

</div>
