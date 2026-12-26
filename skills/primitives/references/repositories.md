# Repositories

Turn a parent dependency into an independently testable child problem. Two steps.

1. **Abstraction barriers** (Abelson and Sussman with Sussman, [Abstraction Barriers](https://sicp.sourceacademy.org/chapters/2.1.2.html)). Specify units, identity, ordering and errors relevant to the contract. Test the parent using a substitute and the child against independent ground truth. Finish with a separate expected result and verified or pending status for each side.

2. **Submodules** (Git, [Submodules](https://git-scm.com/docs/gitsubmodules)). Identify the child revision consumed by the parent. Compare a replacement at the same boundary before advancing that revision. Finish with a reproducible version choice, the compatibility check and any integration work still unverified.
