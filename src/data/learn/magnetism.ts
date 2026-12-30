import type { Learn } from "../learn-types";
const r = String.raw;
export default {
  "magnetostatics-and-magnetic-units": {
    needs: ["mechanics/charged-particles-and-spin-in-fields"],
    simple: r`Cut a magnet in half and you do not get a north and a south. You get two complete magnets. Go on cutting down to a single electron, and it is still a little magnet with two poles.

A lump of iron holds a huge number of these tiny magnets. If they all point the same way, their sum is strong enough to lift a car.

A magnet also fights itself. The poles at its ends create a field inside that pushes the wrong way. A long needle suffers little from this, a flat disc a lot. So the **shape** of a magnet matters, not only the material.`,
    deeper: { t: "Bohr–van Leeuwen: no classical magnetism", x: r`Classically the partition function is $Z\propto\int d^3p\,d^3r\,e^{-\beta H(\vec p+e\vec A,\vec r)}$. The momentum integral runs over all of space, so you can shift $\vec p\to\vec p-e\vec A$ and the field disappears from $Z$ altogether. Hence $M = k_BT\,\partial\ln Z/\partial B=0$ at any temperature. In pictures: the electrons circling inside give a diamagnetic moment, and those skipping along the wall give an equal and opposite one. Magnetism in equilibrium needs quantum mechanics: discrete orbits, spin and exchange.` },
    worked: { q: r`A uniformly magnetised iron sphere has $M = 1.71\times10^6$ A/m. Find $H$ and $B$ inside.`, s: [r`Demagnetising factor of a sphere: $N=\tfrac13$.`, r`$H = -NM = -5.7\times10^5$ A/m.`, r`$B = \mu_0(H+M) = \mu_0\cdot\tfrac23M$.`], a: r`$\mu_0H=-0.72$ T and $B=1.43$ T: inside a magnet $H$ points against $M$.` },
    quiz: [
      { q: r`What is $\mu_0M$ for iron with $M=1.71\times10^6$ A/m, in T?`, n: 2.15, tol: 0.01, unit: "T", why: r`$\mu_0M$.`, calc: "mu0*1.71e6" },
      { q: r`How strong is $B$ inside a uniformly magnetised sphere, as a fraction of $\mu_0M$?`, n: 0.6667, why: r`$1-N$ with $N=\tfrac13$.`, calc: "2/3" },
      { q: r`A thin film magnetised perpendicular to its plane has a demagnetising factor of…`, o: ["0", "1/3", "1/2", "1"], a: 3, why: r`So $B=0$ inside: shape strongly prefers the magnetisation to lie in the plane.` },
      { q: r`The area of a hysteresis loop gives…`, o: ["the magnetisation", "the heat lost in one cycle", "the Curie temperature", "the density"], a: 1, why: r`Transformers want it small, permanent magnets want it large.` },
    ],
    story: { y: 1600, t: "The Earth is a great magnet", x: r`William Gilbert, physician to Queen Elizabeth I, carved a globe out of lodestone and moved a small compass over it. The needle behaved just as it does on the real Earth. So the Earth itself must be a magnet. He also tested old wives' tales, one by one: no, garlic does not destroy magnetism. His book of 1600 is one of the first works of experimental science.` },
  },
  "diamagnetism-and-paramagnetism": {
    needs: ["magnetism/magnetostatics-and-magnetic-units", "mechanics/three-dimensional-problems-and-angular-momentum"],
    simple: r`Everything is magnetic, a little. Water, wood and you are very weakly **pushed away** by a magnet. With a strong enough one you can make a living frog float.

Other materials, such as oxygen and aluminium, are weakly **pulled in**. Their atoms carry small magnets that point every which way. A field lines them up slightly, while heat keeps shaking them loose. Cool them, and they line up better.

This tug of war can be used to make cold. Line up the magnets, let the heat flow away, then switch the field off. The magnets take the heat they need from their surroundings.`,
    deeper: { t: "Hund's rules and where they fail", x: r`Maximise $S$, then $L$, then take $J=|L-S|$ for a shell less than half full, and $L+S$ for more. For Dy³⁺ (4f⁹): $S=\tfrac52$, $L=5$, $J=\tfrac{15}2$, $g_J=\tfrac43$ and $p = g_J\sqrt{J(J+1)}=10.6$, as measured. For the 3d ions the rule for $J$ fails: the crystal field is stronger than spin–orbit coupling and freezes the orbital motion, so $p\approx2\sqrt{S(S+1)}$. Eu³⁺ also fails, for another reason. Its ground state has $J=0$, but $J=1$ lies only about 500 K above and is mixed in.` },
    worked: { q: r`What fraction of the full magnetisation does a spin-½ salt reach at 1 T and 1 K? And at 300 K?`, s: [r`$M/M_s = \tanh(\mu_BB/k_BT)$.`, r`$\mu_B/k_B = 0.672$ K/T.`, r`$\tanh(0.672)$ and $\tanh(0.00224)$.`], a: r`59% at 1 K and only 0.22% at room temperature.` },
    quiz: [
      { q: r`What is $\mu_B/k_B$, in K/T?`, n: 0.6717, tol: 0.01, unit: "K/T", why: r`Heat beats magnetism easily: 1 T is worth less than 1 K.`, calc: "muB/kB" },
      { q: r`What is the Landé factor of Dy³⁺ ($S=\tfrac52$, $L=5$, $J=\tfrac{15}2$)?`, n: 1.3333, why: r`$1+\tfrac{J(J+1)+S(S+1)-L(L+1)}{2J(J+1)}$.`, calc: "1+(7.5*8.5+2.5*3.5-5*6)/(2*7.5*8.5)" },
      { q: r`Curie's law says that the susceptibility goes as…`, o: [r`$T$`, r`$1/T$`, r`$e^{-T}$`, "constant"], a: 1, why: r`Plot $1/\chi$ against $T$: a straight line through zero.` },
      { q: r`Pauli paramagnetism of a metal hardly depends on temperature because…`, o: ["electrons have no spin", "only electrons near the Fermi surface can flip", "metals are cold", "the field is screened"], a: 1, why: r`The fraction $T/T_F$ cancels the $1/T$ of Curie's law.` },
      { q: r`What effective moment (in $\mu_B$) does Mn²⁺ with $S=\tfrac52$ have?`, n: 5.916, tol: 0.01, why: r`$2\sqrt{S(S+1)}=\sqrt{35}$.`, calc: "2*sqrt(2.5*3.5)" },
    ],
  },
  "exchange-interactions": {
    needs: ["mechanics/identical-particles", "chemistry/chemical-bonding"],
    simple: r`What makes the tiny magnets in iron line up? The natural guess is wrong. Their magnetic pull on each other is a thousand times too weak. Heat would shake it apart at a fraction of a degree above absolute zero.

The true reason is a mix of Pauli's rule and electric repulsion. Electrons with **equal** spin must keep apart, so they repel each other less. This can make parallel spins cheaper. The effect is called **exchange**, and it is not magnetic at all.

Depending on the material, exchange can also favour opposite spins. It can work through an oxygen atom in between, or be carried by the wandering electrons of a metal.`,
    deeper: { t: "The Goodenough–Kanamori rules", x: r`Superexchange $J\approx4t^2/U$ depends on angles. If two magnetic ions sit on either side of an oxygen in a straight line ($180^\circ$), their half-filled orbitals overlap with the **same** p orbital, and virtual hopping favours antiparallel spins: strong antiferromagnetism, as in NiO. At $90^\circ$ they use two different p orbitals, direct hopping vanishes, and Hund's rule on the oxygen favours weak ferromagnetism. In cuprates the angle is close to $180^\circ$ and $J\approx130$ meV. In CrI₃ it is near $90^\circ$, so a single layer is a ferromagnet.` },
    worked: { q: r`Compare the dipole energy of two $\mu_B$ moments 0.25 nm apart with an exchange energy of 0.1 eV.`, s: [r`$E = \tfrac{\mu_0}{4\pi}\tfrac{\mu_B^2}{r^3}$ (up to a factor of 2).`, r`$= 10^{-7}\times8.60\times10^{-47}/1.56\times10^{-29}$ J.`, r`$= 5.5\times10^{-25}$ J.`], a: r`3.4 µeV, or 0.04 K. Exchange is about 30 000 times stronger, which is why iron can be magnetic at 1000 K.` },
    quiz: [
      { q: r`What is the dipole energy scale for $\mu_B$ moments 0.25 nm apart, as a temperature in mK?`, n: 39.9, unit: "mK", why: r`$\mu_0\mu_B^2/4\pi r^3k_B$.`, calc: "1e-7*muB**2/(0.25e-9)**3/kB*1000" },
      { q: r`What is the superexchange constant $4t^2/U$ for $t=0.4$ eV and $U=8$ eV, in meV?`, n: 80, tol: 0.01, unit: "meV", why: r`Virtual hops to the neighbour and back.`, calc: "4*0.16/8*1000" },
      { q: r`The RKKY interaction…`, o: ["is always ferromagnetic", "oscillates in sign with distance", "needs an oxygen atom", "acts only on nuclei"], a: 1, why: r`It follows the ripples ($\cos2k_Fr/r^3$) in the electron sea.` },
      { q: r`The Dzyaloshinskii–Moriya interaction needs…`, o: ["a centre of inversion", "no inversion centre between the spins", "a superconductor", "zero spin–orbit coupling"], a: 1, why: r`It prefers spins at right angles and so makes spirals and skyrmions.` },
    ],
  },
  ferromagnetism: {
    needs: ["magnetism/exchange-interactions"],
    simple: r`In iron, each little magnet wants to do what its neighbours do. When it is cool, this peer pressure wins, and they all point the same way. When it gets hot enough, heat wins, and the order is gone. The change happens at a sharp temperature: 770 °C for iron.

Pierre Curie found this temperature, and Pierre Weiss found the simplest explanation: each magnet feels the **average** of all the others. If the average is strong, they line up, which makes the average strong. The order holds itself up.

Close to the critical temperature, whole regions flip together, and the simple picture needs repair.`,
    deeper: { t: "The Stoner criterion", x: r`In a metal, moving electrons from spin down to spin up costs kinetic energy, because they must go to higher levels, and gains exchange energy. Both grow as the square of the number moved. The gain wins if $I\,D(E_F)>1$, where $I$ measures the exchange and $D(E_F)$ is the density of states per spin. Iron, cobalt and nickel fulfil this because narrow d bands give a large $D$. Palladium, with $ID\approx0.8$ to $0.9$, just misses, and its susceptibility is enhanced about tenfold by $1/(1-ID)$. A few iron atoms in palladium drag a whole neighbourhood of electrons along: giant moments of $10\,\mu_B$.` },
    worked: { q: r`Iron has $T_C=1043$ K and about $2.2\,\mu_B$ per atom. How strong would a real magnetic field have to be to do the job of exchange?`, s: [r`Weiss field: $\mu B_W\approx k_BT_C$, taking spin 1 with $g=2$ as a rough model, up to a factor of order one.`, r`$k_BT_C = 1.44\times10^{-20}$ J.`, r`Divide by $2.2\,\mu_B = 2.04\times10^{-23}$ J/T.`], a: r`About 700 T (over 1000 T with the exact mean-field factor), hundreds of times the field that iron itself produces.` },
    quiz: [
      { q: r`In mean-field theory the magnetisation near $T_C$ goes as $(T_C-T)^\beta$ with β =`, n: 0.5, tol: 0.005, why: r`Real three-dimensional magnets have β near 0.33 to 0.37.`, calc: "0.5" },
      { q: r`What β does the exact two-dimensional Ising model have?`, n: 0.125, tol: 0.005, why: r`$1/8$, found by Onsager and Yang.`, calc: "1/8" },
      { q: r`What is $k_BT_C$ for iron (1043 K), in meV?`, n: 89.9, tol: 0.01, unit: "meV", why: r`The scale of exchange.`, calc: "kB*1043/e*1000" },
      { q: r`Why is a nail not a magnet when you buy it?`, o: ["It is too warm", "Its regions of aligned spins point in different directions", "It contains no spins", "It is not iron"], a: 1, why: r`Domains. A strong field can sort them out.` },
    ],
    story: { y: 1895, t: "Pierre Curie's thesis", x: r`Pierre Curie had been a respected physicist for years without ever writing a thesis. In 1895 he finally handed one in, on how magnetism changes with temperature, and shortly afterwards married Maria Skłodowska. His own father, a doctor, was present at the defence. Someone present said that he spoke so simply that it seemed the easiest thing in the world. The "Curie temperature" comes from that work.` },
  },
  "antiferromagnetism-and-frustration": {
    needs: ["magnetism/ferromagnetism"],
    simple: r`In some crystals each little magnet wants to point **against** its neighbours: up, down, up, down. There is perfect order, but from outside you notice nothing. A compass does not move.

Now put three of them on a triangle. One up, one down, and the third? It cannot be opposite to both. It is **frustrated**, like the last guest at a table where nobody gets along.

Frustration keeps a system from settling down. There are so many equally good arrangements that it wanders among them even at the lowest temperatures. In some crystals the result behaves like loose magnetic poles, moving about on their own.`,
    deeper: { t: "Spin ice", x: r`In Dy₂Ti₂O₇ the moments sit on corner-sharing tetrahedra and point either into or out of each. The lowest energy is "two in, two out", for which there are 6 of 16 choices. This is the same rule as for protons in ice. Pauling's estimate gives $\Omega\approx2^{N}(6/16)^{N/2} = (3/2)^{N/2}$, so an entropy of $\tfrac12R\ln\tfrac32$ is left at $T\to0$, and it was measured in 1999. Flip one moment and you get "three in, one out" next to "one in, three out". The two defects can wander apart, with a Coulomb force between them: magnetic monopoles, emergent ones.` },
    worked: { q: r`Three classical spins (unit vectors) on a triangle with antiferromagnetic coupling $J$. What is the lowest energy, and how much would three satisfied bonds have?`, s: [r`$E = J(\vec S_1\cdot\vec S_2+\vec S_2\cdot\vec S_3+\vec S_3\cdot\vec S_1) = \tfrac J2\big[(\vec S_1+\vec S_2+\vec S_3)^2-3\big]$.`, r`The lowest value has $\sum\vec S=0$: arrows at $120^\circ$.`], a: r`$E=-\tfrac32J$, each bond only half satisfied, against $-3J$ without frustration.` },
    quiz: [
      { q: r`What is the angle between neighbours in the best state of a triangle, in degrees?`, n: 120, tol: 0.002, unit: "°", why: r`The three arrows add to zero.`, calc: "120" },
      { q: r`What entropy does spin ice keep at zero temperature, in J/(mol K)?`, n: 1.686, unit: "J/(mol K)", why: r`$\tfrac R2\ln\tfrac32$ per mole of spins.`, calc: "R/2*ln(1.5)" },
      { q: r`How was antiferromagnetic order first seen directly?`, o: ["With a compass", "With neutrons", "With X-rays of 1912", "With a microscope"], a: 1, why: r`Neutrons feel spins, and new spots appeared for a doubled cell in MnO (Shull and Smart, 1949).` },
      { q: r`An antiferromagnet has a net magnetisation of…`, n: 0, tol: 0.001, why: r`The two sublattices cancel. In a ferrimagnet such as magnetite they do not.`, calc: "0" },
    ],
    story: { y: 1970, t: "Interesting but useless", x: r`Louis Néel explained antiferromagnets in the 1930s, and ferrimagnets, such as the lodestone of the ancients, in 1948. In his Nobel lecture in 1970 he said that antiferromagnets are "extremely interesting from the theoretical viewpoint, but do not seem to have any applications". Today there is one in every hard disk's reading head, and researchers want to store data in them.` },
  },
  "spin-waves-and-magnetic-resonance": {
    needs: ["magnetism/ferromagnetism", "mechanics/time-dependent-perturbation-theory"],
    simple: r`Tilt one of the tiny magnets in iron, and the tilt runs along the crystal like a wave through a field of wheat. One step of such a wave is called a **magnon**. It lets the magnetism fade slowly as the metal warms up.

A single magnet in a field wobbles like a top, always at the same rate. Send in a radio wave of exactly that rate, and the wobble grows. Stop, and it rings for a while and gives a radio signal back.

This is how an **MRI scanner** works. The nuclei of the hydrogen in your body do the ringing. How long they ring depends on the tissue, and a computer turns the echoes into a picture.`,
    deeper: { t: "How MRI makes a picture", x: r`A gradient makes the frequency depend on place: $\omega(x) = \gamma(B_0+G_xx)$. The signal is then $s(t) = \int\rho(x)e^{-i\gamma G_xxt}dx$, the Fourier transform of the spin density at $k_x = \gamma\int G_xdt$. By steering the gradients you travel through **k-space**, and a Fourier transform gives the image. The size of the region sampled in $k$ sets the resolution. Contrast comes from waiting: a long echo time weights by $T_2$ (water bright), a short repetition time by $T_1$ (fat bright). A spin echo, a π pulse halfway, undoes the dephasing caused by static field errors.` },
    worked: { q: r`Find the proton frequency and polarisation at 3 T and body temperature (310 K).`, s: [r`$f = 42.58\times3 = 127.7$ MHz.`, r`Polarisation $\tanh(hf/2k_BT)$.`, r`$hf/2k_BT = 6.63\times10^{-34}\times1.277\times10^8/(2\times1.38\times10^{-23}\times310)$.`], a: r`127.7 MHz and $1.0\times10^{-5}$: only ten in a million protons contribute, but there are so many of them that it is enough.` },
    quiz: [
      { q: r`What is the proton polarisation at 3 T and 310 K, in units of $10^{-5}$?`, n: 0.989, unit: r`$\times10^{-5}$`, why: r`$hf/2k_BT$.`, calc: "h*127.74e6/(2*kB*310)*1e5" },
      { q: r`Magnons in a ferromagnet have, at long wavelength, an energy that goes as…`, o: [r`$k$`, r`$k^2$`, "a constant", r`$1/k$`], a: 1, why: r`In an antiferromagnet it is linear in $k$.` },
      { q: r`Bloch's law: the magnetisation falls as $T^{3/2}$. If it drops by 0.1% at 10 K, by how many % does it drop at 40 K?`, n: 0.8, tol: 0.01, unit: "%", why: r`$4^{3/2}=8$.`, calc: "0.1*4**1.5" },
      { q: r`At what frequency (GHz) do free electrons resonate at 0.35 T?`, n: 9.8, tol: 0.02, unit: "GHz", why: r`28.0 GHz per tesla: the usual X-band of EPR.`, calc: "2.0023*muB*0.35/h/1e9" },
    ],
    story: { y: 1946, t: "A pound of paraffin", x: r`Edward Purcell filled a box with paraffin wax and put it into a magnet borrowed from cosmic-ray research. For days nothing happened. Then, sweeping the field one last time, he saw the needle move: the protons in the wax had answered. He later wrote of looking at the snow around his doorstep in winter and seeing "great heaps of protons quietly precessing in the Earth's magnetic field". Felix Bloch found the same effect in the same weeks in California.` },
  },
  "micromagnetism-domains-and-hysteresis": {
    needs: ["magnetism/ferromagnetism", "magnetism/magnetostatics-and-magnetic-units"],
    simple: r`A piece of iron is divided into small regions called **domains**. Inside each, all spins agree. From one to the next, they point in different directions, and so the whole hides its magnetism.

Bring a magnet near, and the borders move: friendly domains grow, others shrink. The borders catch on flaws, so they move in little jumps. With an amplifier you can hear them crackle.

When you take the magnet away, not everything goes back. The iron remembers. This memory, called **hysteresis**, is what permanent magnets and hard disks live on. In the lab you can shake a magnet and watch the domains.`,
    deeper: { t: "Why walls have a width", x: r`A wall of width δ costs exchange energy $\sim A\pi^2/\delta$ and anisotropy energy $\sim K\delta/2$ per area. The exact profile is $\theta(x) = 2\arctan e^{x/\Delta}$ with $\Delta=\sqrt{A/K}$ and energy $\sigma = 4\sqrt{AK}$. A second length, $\ell_{ex}=\sqrt{2A/\mu_0M_s^2}$, compares exchange with the stray field. Their ratio, the hardness $\kappa=\sqrt{K/\mu_0M_s^2}$, decides whether a material can be a permanent magnet of any shape ($\kappa>1$). Below a radius of about $36\sqrt{AK}/\mu_0M_s^2$ a sphere is too small for any wall and stays a single domain.` },
    worked: { q: r`Find the wall width $\pi\Delta$ and wall energy for iron ($A=2.1\times10^{-11}$ J/m, $K=4.8\times10^4$ J/m³) and for Nd₂Fe₁₄B ($A=8\times10^{-12}$, $K=4.9\times10^6$).`, s: [r`$\Delta=\sqrt{A/K}$: iron $2.1\times10^{-8}$ m; NdFeB $1.3\times10^{-9}$ m.`, r`$\sigma=4\sqrt{AK}$: iron $4.0\times10^{-3}$; NdFeB $2.5\times10^{-2}$ J/m².`], a: r`Iron: 66 nm and 4 mJ/m². NdFeB: 4 nm and 25 mJ/m². Narrow walls get stuck on small flaws, which helps a permanent magnet.` },
    quiz: [
      { q: r`What is the wall width $\pi\sqrt{A/K}$ of iron ($A=2.1\times10^{-11}$, $K=4.8\times10^4$), in nm?`, n: 65.7, unit: "nm", why: r`About 200 atoms turn the spins around.`, calc: "pi*sqrt(2.1e-11/4.8e4)*1e9" },
      { q: r`Why does a magnet form domains at all?`, o: ["To raise its entropy", "To reduce the stray field outside", "Because of impurities", "To increase exchange energy"], a: 1, why: r`Walls cost energy, but a large outside field costs more.` },
      { q: r`A grain with $KV=60\,k_BT$ and attempt time 1 ns keeps its direction for how long, in units of $10^9$ years?`, n: 3.62, tol: 0.05, unit: r`$\times10^9$ years`, why: r`$\tau=\tau_0e^{KV/k_BT}$. The rule for safe data storage.`, calc: "1e-9*exp(60)/3.156e7/1e9" },
      { q: r`If the grain's volume is halved ($30\,k_BT$), it keeps its direction for…`, o: ["half as long", "about 3 hours", "a million years", "the same time"], a: 1, why: r`$10^{-9}e^{30} = 10^4$ s. That is superparamagnetism.` },
    ],
    story: { y: 1919, t: "The sound of iron", x: r`Heinrich Barkhausen wound a coil around a piece of iron, connected it to an amplifier and a loudspeaker, both new inventions, and slowly moved a magnet toward it. There was a rushing, crackling sound. It was the domains turning over, one group after another. It was the first evidence that Weiss's domains really exist, twelve years after he had proposed them.` },
  },
  "magnetic-materials": {
    needs: ["magnetism/micromagnetism-domains-and-hysteresis"],
    simple: r`Two kinds of magnet are needed, and they are opposites. In a transformer the magnetism must turn over 50 times a second without effort: that needs a **soft** magnet. In a motor or a loudspeaker it must stay put whatever happens: that needs a **hard** one.

The strongest hard magnets contain rare earths such as neodymium. One the size of a coin can hold several kilograms. Their atoms have electron clouds shaped like cigars or discs, which like to lie one way in the crystal and refuse to turn.

Wind turbines and electric cars need these magnets, and so rare earths have become a matter of world politics.`,
    deeper: { t: "The best possible magnet", x: r`A magnet's strength is judged by the energy product $(BH)_{\max}$. For a perfect square loop it is $\mu_0M_s^2/4$, provided the coercivity exceeds $M_s/2$. Iron–cobalt with $\mu_0M_s=2.4$ T could reach about 1150 kJ/m³ but has far too little anisotropy. Nd₂Fe₁₄B with 1.6 T has a limit of 510, and 470 has been reached. At 150 °C its anisotropy falls, so a few percent of dysprosium is added for car motors, at the price of some magnetisation, since heavy rare earths couple antiparallel to iron. **Brown's paradox** remains: real coercivities are only 20 to 30% of what $2K/\mu_0M_s$ promises.` },
    worked: { q: r`What is the theoretical limit of $(BH)_{\max}$ for $\mu_0M_s=1.61$ T?`, s: [r`$(BH)_{\max} = \dfrac{(\mu_0M_s)^2}{4\mu_0}$.`, r`$= 2.592/(4\times1.2566\times10^{-6})$.`], a: r`516 kJ/m³. A ferrite magnet, the kind on your fridge, reaches about 30.` },
    quiz: [
      { q: r`What is the limit of $(BH)_{\max}$ for iron ($\mu_0M_s=2.15$ T), in kJ/m³?`, n: 920, tol: 0.02, unit: "kJ/m³", why: r`$(\mu_0M_s)^2/4\mu_0$. Its low anisotropy keeps it far from this.`, calc: "2.15**2/(4*mu0)/1000" },
      { q: r`Why are transformer cores made of thin insulated sheets?`, o: ["To save iron", "To stop eddy currents", "To raise the Curie temperature", "For cooling only"], a: 1, why: r`The loss grows with the square of the sheet's thickness and of the frequency.` },
      { q: r`What gives rare-earth magnets their strong preference for one direction?`, o: ["Their conduction electrons", "The non-round 4f cloud in the crystal's electric field", "Their high density", "Nuclear spins"], a: 1, why: r`Strong spin–orbit coupling ties the moment to the cloud.` },
      { q: r`Magnetite (lodestone) is a…`, o: ["ferromagnet", "ferrimagnet", "paramagnet", "diamagnet"], a: 1, why: r`Two unequal sublattices in opposite directions leave $4\,\mu_B$ per formula unit.` },
    ],
    story: { y: 1982, t: "Sagawa's idea over lunch", x: r`Masato Sagawa worked on cobalt magnets, and cobalt was expensive. At a meeting in 1978 he heard why iron does not work in the same crystal: its atoms sit too close together. "Then add something small, like carbon or boron, to push them apart," he thought. His company was not interested, so he quit and joined another. Within a few months, in 1982, he had the strongest magnet in the world. A group at General Motors found the same compound at the same time.` },
  },
  "spintronics-and-magnetic-recording": {
    needs: ["magnetism/ferromagnetism", "solid/transport-and-the-boltzmann-equation"],
    simple: r`Ordinary electronics uses only the charge of the electron. **Spintronics** uses its spin as well.

Take two thin magnetic layers with a spacer in between. If both point the same way, current flows easily. If they point in opposite ways, it is hindered. So you can read the direction of a magnet simply by measuring a resistance. This is how a hard disk reads your data.

It works the other way round too. A strong current of aligned spins can flip a magnet. That makes a memory chip that forgets nothing when the power goes off.`,
    deeper: { t: "Why MgO made the difference", x: r`Jullière's formula $\mathrm{TMR} = \tfrac{2P_1P_2}{1-P_1P_2}$ gives about 70% for the polarisation of CoFeB, and disordered Al₂O₃ barriers stayed near that. With crystalline MgO(001), the wave symmetry survives tunnelling. States of $\Delta_1$ symmetry decay most slowly in MgO, and in iron along (001) this band crosses the Fermi level for majority spins **only**. So the barrier acts as a spin filter. Theory predicted ratios above 1000% in 2001. In 2004 Yuasa and Parkin reported about 200%, and today more than 600% is reached at room temperature.` },
    worked: { q: r`In the two-channel model of a spin valve, majority electrons see a resistance $r=1$ in a layer and minority electrons $R=5$. Find the GMR ratio.`, s: [r`Parallel: channels $2r$ and $2R$ side by side: $R_P = \tfrac{2rR}{r+R} = \tfrac{10}{6}$.`, r`Antiparallel: both channels have $r+R$: $R_{AP} = \tfrac{r+R}{2} = 3$.`, r`$(R_{AP}-R_P)/R_P$.`], a: r`80%. In general $\dfrac{(R-r)^2}{4rR}$.` },
    quiz: [
      { q: r`What GMR ratio (in %) follows from $r=1$, $R=5$?`, n: 80, tol: 0.01, unit: "%", why: r`$(R-r)^2/4rR$.`, calc: "100*16/20" },
      { q: r`What TMR (in %) does Jullière's formula give for $P_1=P_2=0.5$?`, n: 66.7, tol: 0.01, unit: "%", why: r`$2P^2/(1-P^2)$.`, calc: "100*0.5/0.75" },
      { q: r`Spin-transfer torque means that…`, o: ["a magnet heats a wire", "a spin-polarised current turns a magnet", "spins stop moving", "a field reads a bit"], a: 1, why: r`Angular momentum is handed over from the electrons to the layer.` },
      { q: r`The spin Hall effect turns a charge current into…`, o: ["a sideways spin current", "light", "heat only", "a voltage along the current"], a: 0, why: r`Spin–orbit coupling sends up and down spins to opposite edges.` },
    ],
    story: { y: 1988, t: "From discovery to your desk in nine years", x: r`Albert Fert in Paris and Peter Grünberg in Jülich found giant magnetoresistance independently in 1988, in stacks of iron and chromium a few atoms thick, at low temperature. Stuart Parkin at IBM then tested tens of thousands of layer combinations with a quick sputtering machine, until he had one that worked at room temperature. In 1997 the first disk drives with it were sold, and capacities exploded. The Nobel Prize came in 2007.` },
  },
  "quantum-magnetism": {
    needs: ["magnetism/exchange-interactions", "foundations/tensor-products"],
    simple: r`Two spins that want to be opposite do not settle into "one up, one down". They form a blend of both arrangements at once, a **singlet**, in which neither has a direction. That is cheaper than any arrangement you could draw with arrows.

In a long chain of such spins, no lasting order ever forms, even at absolute zero. The quantum jitter is too strong.

In certain crystals, millions of spins may form a **spin liquid**: they never freeze, but they are all entangled with one another. Physicists have hunted for a clear example for fifty years. It could be useful for quantum computers.`,
    deeper: { t: "Haldane's surprise", x: r`Everyone expected spin chains to behave alike for all spins, with gapless waves. In 1983 Haldane mapped the chain to a field theory, the O(3) sigma model, with a topological term of angle $\theta=2\pi S$. For half-integer $S$ the term gives alternating signs and the chain is gapless. For **integer** $S$ it drops out, and there is an energy gap, $\Delta\approx0.41J$ for $S=1$. The AKLT state shows why. Split each spin 1 into two halves and bind neighbours into singlets. At an open end one spin ½ is left over: a fractional edge state, seen by electron resonance in real chains.` },
    worked: { q: r`Compare the ground state of two spins ½ with coupling $J\vec S_1\cdot\vec S_2$ ($J>0$) with the classical arrangement up–down.`, s: [r`$\vec S_1\cdot\vec S_2 = \tfrac12\big[S(S+1)-\tfrac32\big]$.`, r`Singlet ($S=0$): $-\tfrac34$. Triplet ($S=1$): $+\tfrac14$.`, r`In $|{\uparrow\downarrow}\rangle$ the average is only $\langle S_1^zS_2^z\rangle=-\tfrac14$.`], a: r`$-\tfrac34J$ against $-\tfrac14J$: the singlet is three times lower. The gap to the triplet is $J$.` },
    quiz: [
      { q: r`What is the energy of the singlet, in units of $J$?`, n: -0.75, tol: 0.005, why: r`$\tfrac12(0-\tfrac32)$.`, calc: "0.5*(0-1.5)" },
      { q: r`What is the exact ground-state energy per site of the infinite spin-½ chain, in units of $J$?`, n: -0.4431, why: r`$\tfrac14-\ln2$ (Bethe and Hulthén).`, calc: "0.25-ln(2)" },
      { q: r`A spin-1 chain has…`, o: ["no gap", "a gap, unlike the spin-½ chain", "perfect Néel order", "no ground state"], a: 1, why: r`Haldane's conjecture, confirmed by neutrons in NENP and Y₂BaNiO₅.` },
      { q: r`In the transverse-field Ising chain with coupling $J$ and field $h$, the quantum transition is at $h/J=$`, n: 1, tol: 0.005, why: r`The gap is $2|J-h|$.`, calc: "1" },
    ],
    story: { y: 1931, t: "Bethe's guess", x: r`Hans Bethe was in Rome, aged 25, when he solved the chain of quantum spins exactly. He guessed the form of the wavefunction, and it worked. He ended with the promise to treat two and three dimensions in a later paper. That paper never came: nobody has managed to this day. His trick, the Bethe ansatz, is still used for magnets, cold atoms and even string theory.` },
  },
} satisfies Record<string, Learn>;
