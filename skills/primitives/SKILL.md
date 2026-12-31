---
name: primitives
disable-model-invocation: true
description: "Test which capabilities callers need and which module boundaries let them change independently."
---

# Primitives

Start with something the caller wants to change and what must stay true. Fix the [abstraction barrier](https://sicp.sourceacademy.org/chapters/2.1.2.html) before comparing designs. What can the caller know, choose and combine? Which guarantees belong to the provider?

## Try removing a capability

Set aside the ability across its aliases. Use the remaining operations to recover the same result, including relevant failures and costs. Keep the recipe if it works. A renamed option, privileged callback or caller reimplementing a provider guarantee still counts as a dependency.

For example, a caller can take the first result of an ordered search if it can afford the full list and reproduce the empty-result behavior. A caller asking whether the match is unique cannot answer from the first result alone.

If removal fails, show what distinguishes the cases, which effect becomes unreachable, or what remains untested. Recheck dependent recipes after a cut. A necessary capability may still have a disposable wrapper. If claiming the design transfers, try the same contract on a different case. Necessity within one design leaves room for another.

## Freeze the basis as vectors

Record the surviving basis alongside a portable conformance vector suite (for example, `vectors.json`) built from the distinguishing cases: valid regimes, boundary and invalid guards, and required failures. Verify every substitute implementation or target-language port against the same vectors so the contract, not one codebase, remains the source of truth.

## Follow the open question

- Does one change force unrelated changes elsewhere? [Module boundaries and coupling](references/boundaries.md)
- Does the answer depend on an unresolved premise? [Assumptions](references/assumptions.md)
- Can the parts ship independently? [Repositories](references/repositories.md)
- What must the host provide? [Tools](references/tools.md)
- Can callers express an edit or swap providers while preserving the result? [Domain controls](references/controls.md)
