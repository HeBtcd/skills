---
name: axiomatize
disable-model-invocation: true
description: "Derive independent axioms from cases and test them against counterexamples. Use for system principles, API laws, operation sets, ambiguous outputs, conflicting requirements, or missing checks."
---

# Axiomatize

Turn examples into independently testable obligations in seven decisions.

1. **[Specification](https://lamport.azurewebsites.net/tla/book.html)** (Lamport). Collect inputs and observable outcomes before proposing rules. For each example state what must hold, what may vary and what would falsify it. For an API distinguish operations from laws about their composition. Pass when each proposed law cites a forcing example.

2. **[Combinatorial testing](https://csrc.nist.gov/pubs/sp/800/142/final)** (Kuhn, Kacker and Lei). Partition relevant inputs, history, clocks, evaluation order and prior artifacts. Cover feasible pairs and known higher-order interactions. Split a cell on a missing fact only when it changes the obligation. Record infeasible pairs and untested combinations.

3. **[Provenance](https://www.w3.org/TR/prov-dm/)** (W3C). Trace each deciding fact to its authoritative source. Derive mirrors and summaries from it. Pass when each copy has a derivation or a check against its owner.

4. **[Nondeterminism](https://lamport.azurewebsites.net/tla/book-02-08-08.pdf)** (Lamport). Give every cell one acceptance rule. Use an exact value, a predicate over allowed results, a specified rejection or a named missing input. For statistical claims specify population, statistic and tolerance. Distinct valid outputs can coexist. Pass when every cell has a check or an explicit gap and no required outcomes are mutually impossible.

5. **[Counterexample](https://alloytools.org/spec.html)** (Alloy Team). Remove one law and seek a case satisfying the rest while violating it. Record a witness, derivation from the survivors or unresolved search for each law. Recheck all cases after a removal. For operation removal use [Primitives](../primitives/SKILL.md).

6. **[Invariant checking](https://lamport.azurewebsites.net/tla/book.html)** (Lamport). Try each new requirement against the surviving laws. Record entailment, a contradiction with the smallest conflicting assumptions, or an uncovered case. Resolve conflicts at the owning boundary. Recheck coverage, consistency and independence after revisions.

7. **[QuickCheck](https://www.cs.tufts.edu/~nr/cs257/archive/john-hughes/quick.pdf)** (Claessen and Hughes). Turn laws into properties and cases into fixtures. Check a rejected example as well as valid ones. Finish with a trace from every law and cell to its evidence or blocker. If code fails a valid check, fix it. If the check fails a valid case, revisit the rule. Distinguish bounded tests from proof.
