---
name: show-your-math
disable-model-invocation: true
description: "Check what determines a number, when to recompute it, and whether the evidence supports the choice."
---

# Show Your Math

Start with the decision the number affects. Show the inputs, units and sources needed to reproduce the calculation.

## Find the invariant

Before replacing a [magic number](https://en.wikipedia.org/wiki/Magic_number_(programming)), trace its consumers, specification and [original rationale](https://en.wikiquote.org/wiki/G._K._Chesterton#The_Thing_.281929.29). Check what callers rely on today. Label inferred intent as such.

Change an upstream input in a thought experiment. Predict what should change and what must stay fixed. If several rules fit today's value, pick a change that separates them.

Under constant gravity $g=20\,\mathrm{m/s^2}$ with no drag, a jump speed of $10\,\mathrm{m/s}$ gives both a height of $2.5\,\mathrm{m}$ and a time to apex of $0.5\,\mathrm{s}$. Double gravity. Preserving height requires $v=\sqrt{2gh}\approx14.14\,\mathrm{m/s}$. Preserving time requires $v=gt=20\,\mathrm{m/s}$. Both formulas pass dimensional analysis. Only the intended behavior selects one.

If the evidence leaves the choice open, preserve existing behavior and name the missing decision. Keep independently chosen settings separate even when their values coincide.

## Choose when to compute

Give each independent input one source of truth. Name it with units where applicable and keep its rationale traceable. Encode the governing relationship once and derive the result from those inputs. Check dimensions and unit conversions. Carry full precision until the rule requires rounding.

Choose a binding time that matches the lifetime of the inputs. Evaluate fixed expressions at compile or build time when practical. Read settings fixed for a session at initialization. For live inputs, compute on use or cache the result and invalidate it when any dependency changes. For generated tables, keep the generator and verify regeneration. Preserve historical snapshots when consumers depend on the original value.

Exercise the real consumer after changing an input. Assert both the expected change and the invariant independently of the implementation formula. For the jump, measure the simulated apex. For a cache, populate it first. Vary each dependency in turn enough to change the expected result. Compare the next read with a fresh computation.

## Check the evidence

Preserve exact contractual values. For a limit, test the boundary and the nearest value across it. Explain the trade-off behind any discretionary margin.

For a [Fermi estimate](https://en.wikipedia.org/wiki/Fermi_problem), justify the bounds on the dominant factors. Distinguish measurements from assumptions. For time, cost or risk, compare with [actual outcomes of similar work](https://en.wikipedia.org/wiki/Reference_class_forecasting) and explain material differences.

Use sensitivity analysis to find where the decision reverses. Vary inputs in combinations that can occur together. Stop refining once the choice holds across the plausible range. Otherwise measure the decisive input or give conditional answers. Report only the [precision the evidence supports](https://en.wikipedia.org/wiki/False_precision).

For example, with 256 MiB available after overhead and a guaranteed maximum of 10 MiB per resident item, 25 fit and 26 can overflow. If 10 MiB is a sample maximum, even 25 is provisional. Enforce a hard budget before allocating.

For a [fitted model](https://doi.org/10.1038/427297a), freeze the parameters and state [what would falsify the prediction](https://web.stanford.edu/~paulsko/papers/Popper_CandR.pdf). Test on observations held out from tuning.

For a [visual or physical target](https://x.com/neelwithit/status/2121633125872832921), inspect the result at its intended scale. Adjust for effects such as [optical overshoot](https://en.wikipedia.org/wiki/Overshoot_(typography)) and inspect again within the hard limits.
