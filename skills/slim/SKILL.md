---
name: slim
disable-model-invocation: true
description: "Remove unnecessary code, decisions, or prose while preserving the required outcome."
---

# Slim

Identify the observable result that must survive a reduction. Choose the checks that apply to the artifact and rerun them after each meaningful cut.

- **[Public API](https://semver.org/spec/v2.0.0.html)** (Preston-Werner). Separate protected outcomes from interface choices explicitly allowed to break. For a [minimal reproducer](https://www.sscce.org/) (Thompson), fix the failure signature. Exercise the protected behavior first. Identify affected callers and how they will migrate before breaking a contract.

- **[History](https://git-scm.com/docs/git-log)** (Git). Trace obscure branches, side effects and apparent dead code to callers, tests or the change that introduced them. Include undocumented observable dependencies under [Hyrum’s Law](https://www.hyrumslaw.com/) (Wright). Keep a dependency with an unresolved purpose until the risk is understood.

- **[YAGNI](https://martinfowler.com/bliki/Yagni.html)** (Fowler). First try deleting the requirement-free path, option or wrapper. For an authorized redesign sketch the smallest replacement from surviving uses, then compare with direct use of an existing provider. Include adapters and work transferred to callers in the comparison.

- **[Omit needless words](https://www.gutenberg.org/files/37134/37134-h/37134-h.htm)** (Strunk). For prose, cut repetition and move each rule beside its decision.

- **[Delta debugging](https://www.debuggingbook.org/html/DeltaDebugger.html)** (Zeller). Test reversible cuts from groups down to single candidates. For a redesign migrate the smallest real caller with the cut. For a reduction rerun every protected check. For a reproducer require the original failure signature. Restore failed trials without disturbing unrelated work.

- **[Information hiding](https://www.cs.lafayette.edu/~gexia/cs301/resources/parnas.html)** (Parnas). Compare before and after across API, implementation, tests and callers. Account for lost behavior and work pushed downstream. Stop with a witness for each remaining disputed cut or an explicit untested risk. Report local reduction and migration cost.
