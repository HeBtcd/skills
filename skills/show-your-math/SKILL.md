---
name: show-your-math
disable-model-invocation: true
description: "Check the evidence, assumptions, and precision behind a number or default."
---

# Show Your Math

Start with the decision the number affects. Use the checks below that could change the decision or expose unsupported precision.

- **[Chesterton's fence](https://en.wikiquote.org/wiki/G._K._Chesterton#The_Thing_.281929.29)**: before changing an existing constant, trace git history or spec to find why it was set. If the original rationale is missing, distinguish what you inferred from what the history establishes.
- **[Fermi estimate](https://en.wikipedia.org/wiki/Fermi_problem)**: decompose new figures into bounded factors. Explain the source of the bounds that dominate the result.
- **[Reference class forecasting](https://en.wikipedia.org/wiki/Reference_class_forecasting)**: anchor cost, time, or risk estimates against outcomes of similar completed cases rather than inside-view optimism. Use actual outcomes and explain where the comparison breaks down.
- **[Von Neumann's elephant](https://doi.org/10.1038/427297a)** (Fermi via Dyson, Nature 2004) & **[Prohibition](https://web.stanford.edu/~paulsko/papers/Popper_CandR.pdf)** (Popper, 1963): perturb each factor across its plausible range; if free parameters can still fit any answer, the math is hindsight, not derivation. State what outcomes the derivation forbids.
- **[False precision](https://en.wikipedia.org/wiki/False_precision)**: round figures to the significant digits or interval warranted by the coarsest input.
- **[Overshoot](https://en.wikipedia.org/wiki/Overshoot_(typography))** & **[Don't trust maths in design!](https://x.com/neelwithit/status/2121633125872832921)** (Hoefler & Frere-Jones; Neel): when a value renders visually or physically, inspect the rendered output as the final verdict over arithmetic. When they disagree, adjust the model or the figure and inspect the result again.
- **[Magic number](https://en.wikipedia.org/wiki/Magic_number_(programming))**: bind each surviving non-trivial figure to a single named constant carrying units, and record non-obvious derivation where it belongs (commit message, doc, or constant) without forcing redundant comments.
