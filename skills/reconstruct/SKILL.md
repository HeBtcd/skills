---
name: reconstruct
disable-model-invocation: true
description: "Reconstruct from source. Verify catalog completeness, migration or rewrite fidelity, and recoverability before collecting, summarizing, caching or discarding data."
---

# Reconstruct

Define the target independently, replay the derivation, and decide which claims the evidence supports. Five steps.

1. **Specification** (MIT, [Designing Specifications](https://web.mit.edu/6.031/www/sp21/classes/07-designing-specs/)). Define legal source cases S, allowable results per case and the required target set D. Distinguish required coverage from permissible alternatives and define equality on each side. Finish when each claim has a criterion independent of the reconstruction or a named gap in scope.

2. **Reproducibility** (Reproducible Builds, [Definitions](https://reproducible-builds.org/docs/definition/)). Fix the source revision, environment, selectors and side inputs. Rebuild from those inputs in isolation, using a fixture for a proposed design. Finish with the derivation rule, input provenance and replay evidence, marking any variation or unrun checks.

3. **Progressive disclosure** (Anthropic, [Agent Skills](https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills)). Follow the matching procedure for each distinct claim.

   | Claim | Procedure |
   | --- | --- |
   | A reader can discover every item | [Catalogs](references/catalogs.md) |
   | A migration or rewrite preserves behavior or identity | [Migrations](references/migrations.md) |
   | A fact can be recovered after collection, compression or disposal | [Retention](references/retention.md) |

   Finish when each selected procedure returns evidence or a named gap.

4. **Totality and surjectivity** (MIT, [Predicates and Sets](https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2005/284b2a98a400a3f3608fef9d1be01ebc_ln2.pdf#page=13)). Check every legal input for a defined, allowed result. For a coverage claim, trace each member of D back to a witness in S. Separate skips, unsupported outputs and missing targets. Finish each check with a counterexample, a named gap, or exhaustive evidence or proof over the stated scope.

5. **Semantic preservation** (CompCert, [Semantic preservation theorem](https://compcert.org/man/manual001.html)). Compare the actual correspondence or effect against independent expectations. Finish each claim with evidence and a verdict of refuted on a counterexample, verified on agreement throughout its scope, or unresolved with the missing check.
