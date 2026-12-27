---
name: primitives
disable-model-invocation: true
description: "Derive relative primitives from a caller’s domain edit, test existing providers, and prune capabilities and wrappers. Use for independent downstream problems, research assumptions, repository splits, agent tools, declarative APIs, learned providers, or creative choices."
---

# Primitives

Turn a caller’s intended change into a tested domain contract in seven decisions.

1. **[Abstraction barriers](https://sicp.sourceacademy.org/chapters/2.1.2.html)** (Abelson and Sussman with Sussman). Name the parent, caller, available facts, computations and authorized effects. Specify one change, what must stay fixed and how the caller will observe both. Finish with a falsifiable example and a second case reserved for transfer, with any cost limits.

2. **[Problem decomposition](https://www.cs.lafayette.edu/~gexia/cs301/resources/parnas.html)** (Parnas). Assume perfect delivery. Trace each remaining difficulty to a missing upstream fact or effect, an agreed recipe, or a downstream decision with its own success criterion. For the last, hold the provider fixed and exhibit two valid results the consumer must distinguish. Record who chooses, what they control and what evidence decides. Recurse only on an independent question. Its answer may serve several parents.

3. **[Progressive disclosure](https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills)** (Anthropic). Follow each applicable branch. Attach its result or missing prerequisite to the relevant dependency.

   | Decision | Procedure |
   | --- | --- |
   | Which premise can the parent borrow? | [Assumptions](references/assumptions.md) |
   | Can repositories evolve independently? | [Repositories](references/repositories.md) |
   | Which operations require host authority? | [Tools](references/tools.md) |
   | How should a domain edit, model swap or creative choice be evaluated? | [Domain controls](references/controls.md) |

4. **[Your Game Is a Harness](https://kylekukshtel.com/ai-harness-engineering-game-development-claude-code)** (Kukshtel). Shortlist established providers by adoption, maintenance and fit. Try a versioned implementation directly, then adapt or compose only where needed. Reproduce the baseline, edit one input, replay and locate the first difference without rebuilding when data suffices. Report history, warm-up or recovery, precision, latency, storage and integration cost. Requery changed external conditions. Identify the smallest unmet obligation before writing a replacement.

5. **[Irredundant generating sets](https://arxiv.org/abs/1705.05709)** (Jonušas and Troscheit). Withhold one capability at a time. After each removal update the basis and reconstruct every required outcome from the survivors. Keep the recipes. For each survivor give indistinguishable inputs needing different answers, an unreachable effect or an explicit gap. Claim only local irredundancy under the stated operations.

6. **[Information hiding](https://www.cs.lafayette.edu/~gexia/cs301/resources/parnas.html)** (Parnas). Separately remove the wrapper. Try inlining the recipe or calling the provider directly. Retain a module only for a decision, invariant, authority or measured change cost it takes off callers. Distinguish an independent research problem from a package boundary.

7. **[Threshold and ceiling](https://www.cs.cmu.edu/~amulet/papers/futureofhciACM.pdf)** (Myers, Hudson and Pausch). Freeze the surface. Try the ordinary edit and reserved case using only the published contract. Record who tried them. Count domain edits, new code, iterations and runtime. Fail any recipe that hides the domain solver in caller code or an unconstrained callback. Stop when both changes preserve the invariants within the stated budgets. Reopen only for a counterexample or measurable gain. Mark unrun checks and their blockers.
