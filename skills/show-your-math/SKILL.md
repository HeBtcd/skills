---
name: show-your-math
disable-model-invocation: true
description: "Defend a number, default, or estimate by showing where it came from: trace the reason it was set, rebuild the derivation, weigh it against similar finished cases, test the chain for the answers it rules out, state the precision it earns, and record the source where it lives. Use when a figure is challenged on review, or when writing down a value that will have to stand later."
---

# Show Your Math

A number earns trust from provenance, falsifiable bounds, and rendered behavior. Seven moments.

1. **[Chesterton's fence](https://en.wikiquote.org/wiki/G._K._Chesterton#The_Thing_.281929.29)**: before changing an existing constant, trace git history or spec to find why it was set. Passes when you cite the original reason or record a fruitless search.
2. **[Fermi estimate](https://en.wikipedia.org/wiki/Fermi_problem)**: decompose new figures into bounded factors. Passes when every factor carries its own bound and justification.
3. **[Reference class forecasting](https://en.wikipedia.org/wiki/Reference_class_forecasting)**: anchor cost, time, or risk estimates against outcomes of similar completed cases rather than inside-view optimism. Passes when the reference class and actual case outcomes are cited.
4. **[Von Neumann's elephant](https://doi.org/10.1038/427297a)** (Fermi via Dyson, Nature 2004) & **[Prohibition](https://web.stanford.edu/~paulsko/papers/Popper_CandR.pdf)** (Popper, 1963): perturb each factor across its plausible range; if free parameters can still fit any answer, the math is hindsight, not derivation. State what outcomes the derivation forbids. Passes when the sweep is recorded and one forbidden outcome named.
   > I remember my friend Johnny von Neumann used to say, with four parameters I can fit an elephant, and with five I can make him wiggle his trunk.
5. **[False precision](https://en.wikipedia.org/wiki/False_precision)**: round figures to the significant digits or interval warranted by the coarsest input. Passes when no figure carries more significant digits than the coarsest input earns.
6. **[Overshoot](https://en.wikipedia.org/wiki/Overshoot_(typography))** & **[Don't trust maths in design!](https://x.com/neelwithit/status/2121633125872832921)** (Hoefler & Frere-Jones; Neel): when a value renders visually or physically, inspect the rendered output as the final verdict over arithmetic. Passes when the artifact was inspected and adjusted where arithmetic and appearance disagreed.
   > [...] type design can be a maddening game of drawing things differently in order to make them appear the same.
7. **[Magic number](https://en.wikipedia.org/wiki/Magic_number_(programming))**: bind each surviving non-trivial figure to a single named constant carrying units, and record non-obvious derivation where it belongs (commit message, doc, or constant) without forcing redundant comments. Passes when the figure has one named definition with units and any non-obvious derivation is traceable.
