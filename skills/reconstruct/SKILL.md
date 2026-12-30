---
name: reconstruct
disable-model-invocation: true
description: "Recover a result or rule from its source and check it against independent evidence."
---

# Reconstruct

What must the consumer get back? Pin down the source, the distinctions that matter and any acceptable variation. A request to recover one record can end when its identity and contents are verified. A claim about the whole format needs evidence beyond that record.

## Follow the claim

- To find missing items or broken access, trace the [catalog](references/catalogs.md) back to the collection that produces it.
- To reproduce behavior elsewhere, compare the [migration](references/migrations.md) with the source under equivalent inputs and history.
- To answer questions after data changes or expires, check [what survives](references/retention.md).

## Give the source a chance to disagree

Use a check independent of the reconstruction. A matching count can hide a substitution. A round trip can hide a shared mistake. Pick evidence that would reveal the error that matters here.

For a general rule, follow the source's branches, defaults and interactions. Look for a legal case outside your examples. Trace a mismatch to the rule that produced it and check affected neighbors after a repair. A claim of complete coverage needs an argument for every legal case, including failures. State what remains untested.
