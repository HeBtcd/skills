---
name: axiomatize
description: "Axiomatize a system: lay its use cases out as coordinates, derive the fewest axioms that decide every cell, and compile each axiom into an invariant. Use when founding a project's principles, when a requirement or use case arrives that the principles must decide, or when an axiom set needs auditing for holes, overlaps, contradictions, or axioms nothing checks."
---

# Axiomatize

Derive independent axioms from use cases; compile executable checks. Eight moments.

1. **[Axiomatization](https://en.wikipedia.org/wiki/Axiomatic_system)** & **[First principle](https://en.wikipedia.org/wiki/First_principle)**: collect `(input, expected outcome)` pairs first; derive axioms backwards. Passes when every axiom cites a forcing pair.
2. **[Coordinates](https://en.wikipedia.org/wiki/Equivalence_partitioning)** ([All-pairs testing](https://en.wikipedia.org/wiki/All-pairs_testing), [Deterministic algorithm](https://en.wikipedia.org/wiki/Deterministic_algorithm)): make every hidden state, clock, ordering, or prior artifact an explicit axis; partition each, cover pairs, and split two-outcome cells on missing axes. Passes when coverage matrix contains every axis-pair value pair; no two-outcome cells.
3. **[Single source of truth](https://en.wikipedia.org/wiki/Single_source_of_truth)** ([Normalization](https://en.wikipedia.org/wiki/Database_normalization)): give each fact one authoritative owner; derive mirrored tables, statuses, and summaries on read. Passes when fact-owner list has no duplicates; copies name owner or derivation.
4. **[Totality](https://en.wikipedia.org/wiki/Total_functional_programming)** & **[Parse, don't validate](https://lexi-lambda.github.io/blog/2019/11/05/parse-don-t-validate/)** (King): decide every cell: return a result, take the deciding input, or boundary-reject illegal input. Passes when cells labeled `result`/`input`/`reject`; post-parse validations: zero.
   > Push the burden of proof upward as far as possible, but no further. Get your data into the most precise representation you need as quickly as you can.
5. **[Independence](https://en.wikipedia.org/wiki/Axiomatic_system)**: omit each axiom and re-derive grid; demote axioms without changed witness cells to theorems. Passes when omission table shows changed cell per retained axiom.
6. **[Consistency](https://en.wikipedia.org/wiki/Axiomatic_system)**: verify no cell receives conflicting outcomes; settle clashes by fact ownership and tightened scope. Passes when zero conflicts; each clash names owner/scope fix.
7. **[Completeness](https://en.wikipedia.org/wiki/Axiomatic_system)**: test requirements before coding: accept derived rules, surface contradictions, or add missing axes and re-run checks 5-6. Passes when each requirement is marked exactly one of `derived`, `contradiction`, or `axis-added`; every `axis-added` reruns 5-6.
8. **[Invariants](https://en.wikipedia.org/wiki/Invariant_(mathematics)#Invariants_in_computer_science)** ([Class invariant](https://en.wikipedia.org/wiki/Class_invariant), [Test oracle](https://en.wikipedia.org/wiki/Test_oracle), [Differential testing](https://en.wikipedia.org/wiki/Differential_testing)): compile axioms into state assertions and cells into tests; fix failing code or escalate failing axioms to the user. Passes when axiom/assertion and cell/test counts match; each failure has a code fix or user escalation.
