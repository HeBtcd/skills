---
name: slim
disable-model-invocation: true
description: "Remove unnecessary decisions, code and prose. Use for breaking redesigns, bloated APIs, speculative features, redundant documents, or shrinking a failing example."
---

# Slim

Reduce the artifact against a fixed observable test in six decisions.

1. **[Public API](https://semver.org/spec/v2.0.0.html)** (Preston-Werner). Separate protected outcomes from interface choices explicitly allowed to break. For a [minimal reproducer](https://www.sscce.org/) (Thompson), fix the failure signature. Pass when each protected outcome has a baseline check, and each permitted break names affected callers and a migration or deliberate retirement.

2. **[History](https://git-scm.com/docs/git-log)** (Git). Trace obscure branches, side effects and apparent dead code to callers, tests or the change that introduced them. Include undocumented observable dependencies under [Hyrum’s Law](https://www.hyrumslaw.com/) (Wright). Pass when every candidate has a known purpose or is marked unresolved and retained.

3. **[YAGNI](https://martinfowler.com/bliki/Yagni.html)** (Fowler). First try deleting the requirement-free path, option or wrapper. For an authorized redesign sketch the smallest replacement from surviving uses, then compare with direct use of an existing provider. Pass when every retained surface protects a required behavior or saves identifiable caller work. Count compatibility layers and duplicated logic.

4. **[Omit needless words](https://www.gutenberg.org/files/37134/37134-h/37134-h.htm)** (Strunk). For prose, cut repetition and move each rule beside its decision. Pass when every remaining line supports a task, check or lookup.

5. **[Delta debugging](https://www.debuggingbook.org/html/DeltaDebugger.html)** (Zeller). Test reversible cuts from groups down to single candidates. For a redesign migrate the smallest real caller with the cut. For a reduction rerun every protected check. For a reproducer require the original failure signature. Restore failed trials without disturbing unrelated work.

6. **[Information hiding](https://www.cs.lafayette.edu/~gexia/cs301/resources/parnas.html)** (Parnas). Compare before and after across API, implementation, tests and callers. Account for lost behavior and work pushed downstream. Stop with a witness for each remaining disputed cut or an explicit untested risk. Report local reduction and migration cost.
