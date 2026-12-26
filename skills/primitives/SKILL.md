---
name: primitives
description: "Derive and test the primitives needed to isolate a research dependency, split repositories, or design agent tools and MCP interfaces."
---

# Primitives

Separate what the agent can construct from what this layer must provide. Four steps.

1. **Abstraction barriers** (Abelson and Sussman with Sussman, [Abstraction Barriers](https://sicp.sourceacademy.org/chapters/2.1.2.html)). Define the parent question and an independent success criterion. Inventory available facts, computation, authorized effects and obligations inherited from actual use. Finish when every required outcome has a construction, a provider or a named gap.

2. **Progressive disclosure** (Anthropic, [Agent Skills](https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills)). Follow the matching procedure for each boundary under review.

   | Decision | Procedure |
   | --- | --- |
   | What can research take as given? | [Assumptions](references/assumptions.md) |
   | Can two repositories evolve independently? | [Repositories](references/repositories.md) |
   | Which agent operations must the host expose? | [Tools](references/tools.md) |

   Finish when each proposed dependency has a contract and a way to test it.

3. **Irredundant generating sets** (Jonušas and Troscheit, [Random Ubiquitous Transformation Semigroups](https://arxiv.org/abs/1705.05709)). Withhold one candidate. Try a construction using the rest. Update the set after each removal and replay every recipe with the survivors alone. Finish with a recipe for each removal and evidence for each survivor (indistinguishable states requiring different choices, an unreachable effect or a named uncertainty).

4. **Composability** (Shipper and Claude, [Agent-native Architectures](https://every.to/guides/agent-native), Jones and Kelly, [Code execution with MCP](https://www.anthropic.com/research/code-execution-with-mcp)). Use the resulting basis to derive a consequence or run a new strategy on an isolated fixture. Limit the conclusion to the evidence. Finish with a proof, a reproducible comparison of expected and observed results, or an explicitly unrun test with its missing prerequisite.
