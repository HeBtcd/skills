# Migrations

Separate compatibility, mapping accuracy and reversibility. Three steps.

1. **Hyrum's Law** (Wright, [Hyrum's Law](https://www.hyrumslaw.com/)). Check consumers separately from the old implementation. Finish when promises, observed behavior, demonstrated reliance and unknowns are distinct, with a test or migration path for each risk.

2. **Mutation testing** (PIT, [Basic concepts](https://pitest.org/quickstart/basic_concepts/)). Where possible, swap two distinct meanings in a copy while keeping counts and its inverse consistent. Run the independent check against the copy. Finish with the control marked detected, missed or inapplicable, reserving the verdict for the original mapping.

3. **Inverses** (UCL, [Conditions for invertibility](https://www.homepages.ucl.ac.uk/~ucahmto/0005_2021/Ch2.S10.html)). Prefer a bijection on required distinctions. For forward f and reverse g, test f(g(d)) = d for target coverage and g(f(s)) = s for original recovery. Finish when each claimed direction has evidence and every collision is justified by the task or recorded as lost identity.
