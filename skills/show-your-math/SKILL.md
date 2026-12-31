---
name: show-your-math
disable-model-invocation: true
description: "Check whether the evidence supports a number or default and what would change the decision."
---

# Show Your Math

Start with the choice the number affects. Show enough of the calculation, with units and sources, for someone to change an input and check the result.

## Find what fixes the value

For an existing default, trace its use, specification and [original rationale](https://en.wikiquote.org/wiki/G._K._Chesterton#The_Thing_.281929.29). Check whether the constraint still applies. Label any reconstructed rationale as an inference.

If a contract fixes the value, preserve its units, precision and boundary conditions. Test the boundary and the nearest value on the other side. A limit can rule out values without picking a default. Explain the trade-off behind any margin you choose.

For a [Fermi estimate](https://en.wikipedia.org/wiki/Fermi_problem), break the quantity into factors and justify the bounds that drive the result. Distinguish measurements from assumptions. For time, cost or risk, compare with [actual outcomes of similar completed work](https://en.wikipedia.org/wiki/Reference_class_forecasting) and explain material differences.

## Find where the choice changes

Solve for the input that would reverse the decision. Vary uncertain inputs over combinations that can occur together. If the choice holds throughout, stop refining the estimate. If it changes, measure the input that would settle it or give the conditions under which each choice works.

Suppose a batch has 256 MiB left after overhead and all items stay in memory together. For 32 items to fit, their average footprint at peak must be at most $256 / 32 = 8$ MiB. A measured range of 6–10 MiB per item leaves that decision open.

If 10 MiB is a guaranteed upper bound per item, 25 items always fit under this model. At the bound, 25 use 250 MiB and 26 use 260 MiB. If 10 MiB is merely the largest observation, even 25 is provisional. For a hard cap, check the remaining bytes before each allocation and split or reject a batch that would overflow.

## Check the result

When [tuning a model](https://doi.org/10.1038/427297a), fix its parameters and state [what would falsify its prediction](https://web.stanford.edu/~paulsko/papers/Popper_CandR.pdf). Test it on observations held out from tuning.

For a [visual or physical target](https://x.com/neelwithit/status/2121633125872832921), inspect the result at its intended scale. Adjust for effects such as [optical overshoot](https://en.wikipedia.org/wiki/Overshoot_(typography)) and inspect again within the hard limits.

Decide with unrounded values. Report estimates at the [precision the evidence supports](https://en.wikipedia.org/wiki/False_precision), keeping any distinction that changes the decision.

In code, derive each [non-obvious constant](https://en.wikipedia.org/wiki/Magic_number_(programming)) from its governing rule where possible. Otherwise name it with units and keep its rationale traceable. Share a definition only when the values must change together.
