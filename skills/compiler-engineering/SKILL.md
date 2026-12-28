---
name: compiler-engineering
disable-model-invocation: true
description: "Design and build a compiler as progressive meaning-preserving lowering over well-designed IRs. Use when choosing IR forms, structuring passes, deciding which analyses license which transformations, establishing correctness evidence, choosing between interpreter and compiler, or building a backend."
---

# Compiler Engineering

A compiler is progressive meaning-preserving lowering over a small number of well-designed intermediate representations. Eight moments, in pipeline order. Parsing doctrine lives elsewhere (parse, don't validate); runtime systems are a separate territory.

1. **[Static single-assignment form](https://en.wikipedia.org/wiki/Static_single-assignment_form)**, **[CPS](https://en.wikipedia.org/wiki/Continuation-passing_style), or [ANF](https://cormacflanagan.com/papers/pldi93.pdf)**: choose the IR shape before writing any pass, because the IR decides which optimizations become natural; SSA for dataflow-centric imperative lowering, and know that Flanagan, Sabry, Duba & Felleisen (1993) proved full CPS transformation unnecessary for its benefits.
   > Thus, fully developed CPS compilers do not need to employ the CPS transformation but can achieve the same results with a simple source-level transformation.
2. **[Nanopass](https://www.cs.tufts.edu/comp/150FP/archive/kent-dybvig/nanopass.pdf)** (Sarkar, Waddell & Dybvig, 2004): structure the compiler as many small passes each performing a single task (simplify, verify, convert, analyze, or improve), never a few monolithic ones. When a change cuts across passes, revisit the intermediate representation before adding another layer.
   > Compilers structured as a small number of monolithic passes are difficult to understand and difficult to maintain.
3. **[Abstract interpretation](https://en.wikipedia.org/wiki/Abstract_interpretation)** (Cousot & Cousot, 1977) and **[dataflow analysis](https://en.wikipedia.org/wiki/Data-flow_analysis)** (Kildall, 1973): compute the facts before transforming, since every legal rewrite stands on a computed precondition.
4. **[Deforestation](https://en.wikipedia.org/wiki/Deforestation_(computer_science))** and meaning-preserving rewriting: admit only rewrites with a stated preservation argument; treat pass ordering as the known unsolved phase-ordering problem rather than a solved detail, and measure instead of assuming speedups. Compare the optimized output with the reference on inputs that exercise the rewrite.
5. **[Translation validation](https://en.wikipedia.org/wiki/Translation_validation)**, **[CompCert](https://compcert.org)** (Leroy), and **[differential testing](https://github.com/csmith-project/csmith)** (Yang et al., 2011): pick the correctness evidence route by cost: validate each output, verify the compiler once, or diff against reference compilers on random programs. Preserve a failing input so the first divergent pass can be isolated.
6. **[Partial evaluation](https://en.wikipedia.org/wiki/Partial_evaluation)** and the Futamura projections (Futamura, 1971): before writing a compiler by hand, consider that an interpreter plus a specializer already is one.
7. **[Register allocation](https://en.wikipedia.org/wiki/Register_allocation)** and instruction selection: lower backend choices as cost-model problems (graph coloring versus linear scan, tiling for instruction selection) and state the model. Check that the cost model reflects the target machine.
8. **[MLIR](https://mlir.llvm.org)**-style data-driven construction: make operations, types, and rewrite rules data rather than hand-written traversal, so new dialects and passes are declared rather than coded.
