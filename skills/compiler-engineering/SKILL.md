---
name: compiler-engineering
disable-model-invocation: true
description: "Design compiler passes and verify that each transformation preserves meaning."
---

# Compiler Engineering

Trace one program across the passes affected by the change. At each boundary, identify which behavior must survive and how to check it. Use the relevant design questions below.

- **[Static single-assignment form](https://en.wikipedia.org/wiki/Static_single-assignment_form)**, **[CPS](https://en.wikipedia.org/wiki/Continuation-passing_style), or [ANF](https://cormacflanagan.com/papers/pldi93.pdf)**: choose the IR shape before writing any pass, because the IR decides which optimizations become natural; SSA for dataflow-centric imperative lowering, and know that Flanagan, Sabry, Duba & Felleisen (1993) proved full CPS transformation unnecessary for its benefits.
- **[Nanopass](https://www.cs.tufts.edu/comp/150FP/archive/kent-dybvig/nanopass.pdf)** (Sarkar, Waddell & Dybvig, 2004): structure the compiler as many small passes each performing a single task (simplify, verify, convert, analyze, or improve), never a few monolithic ones. When a change cuts across passes, revisit the intermediate representation before adding another layer.
- **[Abstract interpretation](https://en.wikipedia.org/wiki/Abstract_interpretation)** (Cousot & Cousot, 1977) and **[dataflow analysis](https://en.wikipedia.org/wiki/Data-flow_analysis)** (Kildall, 1973): compute the facts before transforming, since every legal rewrite stands on a computed precondition.
- **[Deforestation](https://en.wikipedia.org/wiki/Deforestation_(computer_science))** and meaning-preserving rewriting: admit only rewrites with a stated preservation argument; treat pass ordering as the known unsolved phase-ordering problem rather than a solved detail, and measure instead of assuming speedups. Compare the optimized output with the reference on inputs that exercise the rewrite.
- **[Translation validation](https://en.wikipedia.org/wiki/Translation_validation)**, **[CompCert](https://compcert.org)** (Leroy), and **[differential testing](https://github.com/csmith-project/csmith)** (Yang et al., 2011): pick the correctness evidence route by cost: validate each output, verify the compiler once, or diff against reference compilers on random programs. Preserve a failing input so the first divergent pass can be isolated.
- **[Partial evaluation](https://en.wikipedia.org/wiki/Partial_evaluation)** and the Futamura projections (Futamura, 1971): before writing a compiler by hand, consider that an interpreter plus a specializer already is one.
- **[Register allocation](https://en.wikipedia.org/wiki/Register_allocation)** and instruction selection: lower backend choices as cost-model problems (graph coloring versus linear scan, tiling for instruction selection) and state the model. Check that the cost model reflects the target machine.
- **[MLIR](https://mlir.llvm.org)**-style data-driven construction: make operations, types, and rewrite rules data rather than hand-written traversal, so new dialects and passes are declared rather than coded.
