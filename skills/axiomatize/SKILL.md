---
name: axiomatize
description: "Axiomatize a system: lay its use cases out as coordinates, derive the fewest axioms that decide every cell, and compile each axiom into an invariant. Use when founding a project's principles, when a requirement or use case arrives that the principles must decide, or when an axiom set needs auditing for holes, overlaps, contradictions, or axioms nothing checks."
---

# Axiomatize

Derive the smallest independent axiom set backwards from concrete use cases, and compile every axiom into an executable check.

1. **[Axiomatization](https://en.wikipedia.org/wiki/Axiomatic_system)** & **[First principle](https://en.wikipedia.org/wiki/First_principle)**: gather the concrete body of `(input, expected outcome)` pairs first, then work backwards to axioms.
2. **[Coordinates](https://en.wikipedia.org/wiki/Equivalence_partitioning)** ([All-pairs testing](https://en.wikipedia.org/wiki/All-pairs_testing), [Deterministic algorithm](https://en.wikipedia.org/wiki/Deterministic_algorithm)): name every hidden state, clock, ordering, or prior artifact as an explicit axis, partition each, and cover pairs; a cell with two outcomes means a missing axis.
3. **[Single source of truth](https://en.wikipedia.org/wiki/Single_source_of_truth)** ([Normalization](https://en.wikipedia.org/wiki/Database_normalization)): assign one authoritative owner per fact; derive mirrored tables, statuses, and summaries on read.
4. **[Totality](https://en.wikipedia.org/wiki/Total_functional_programming)** & **[Parse, don't validate](https://lexi-lambda.github.io/blog/2019/11/05/parse-don-t-validate/)** (King): decide every cell by picking a result, taking the deciding input, or rejecting illegal cells at the boundary.
   > Push the burden of proof upward as far as possible, but no further. Get your data into the most precise representation you need as quickly as you can.
5. **[Independence](https://en.wikipedia.org/wiki/Axiomatic_system)**: omit each axiom in turn and re-derive the grid; demote any axiom with no changed witness cell to a theorem.
6. **[Consistency](https://en.wikipedia.org/wiki/Axiomatic_system)**: verify no cell receives conflicting outcomes; when two axioms clash, settle by fact ownership and tighten scope.
7. **[Completeness](https://en.wikipedia.org/wiki/Axiomatic_system)**: test incoming requirements against the grid before coding; accept derived rules, surface contradictions, or add missing axes and re-run checks 5-6.
8. **[Invariants](https://en.wikipedia.org/wiki/Invariant_(mathematics)#Invariants_in_computer_science)** ([Class invariant](https://en.wikipedia.org/wiki/Class_invariant), [Test oracle](https://en.wikipedia.org/wiki/Test_oracle), [Differential testing](https://en.wikipedia.org/wiki/Differential_testing)): compile each axiom into state assertions and each grid cell into a test; fix failing code or escalate failing axioms to the user.
