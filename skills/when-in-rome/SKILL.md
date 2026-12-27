---
name: when-in-rome
disable-model-invocation: true
description: "Match an established codebase's own conventions when adding code to it. Use when about to write or change code in a project that already has its way of doing things: read the code around the change, let local precedent outrank general style rules, trace odd conventions to their reasons, run the project's own tools, and package each logical change on its own."
---

# When in Rome

Work the seven moments: let local precedent outrank personal or global style.

1. **[When in Rome](https://www.newadvent.org/fathers/1102054.htm)** (Ambrose via Augustine, Letter 54): follow local practice unless it violates a core invariant. Passes when deviations name their invariant; otherwise match local form.
2. **[The golden rule](https://llvm.org/docs/CodingStandards.html)** (LLVM): read surrounding code before writing; match naming, factoring, error handling, and libraries. Passes when the nearest analog is inspected and exceptions are named.
3. **[A foolish consistency](https://peps.python.org/pep-0008/)** (PEP 8): resolve conflicts as module consistency > project guide > general style guide; put backwards compatibility above style. Passes when conflicts cite that order and style-only edits leave behavior unchanged.
   > Consistency within a project is more important. Consistency within one module or function is the most important.
4. **[Chesterton's fence](https://en.wikiquote.org/wiki/G._K._Chesterton#The_Thing_(1929))**: before removing odd conventions, trace `git blame`, comments, and docs. Passes when each removal names evidence checked and why the purpose is gone.
5. **[Rule of three](https://en.wikipedia.org/wiki/Rule_of_three_(computer_programming))** (Roberts / Fowler): keep small duplication local until repetition proves the shared shape; extract earlier only when duplication risks a real invariant or security bug. Passes when premature abstractions are avoided and any early extraction names the invariant or security risk.
6. **[Gofmt's style](https://go-proverbs.github.io/)** (Pike): run the repo's formatter, linter, and tests; accept output as house style. Passes when configured commands pass or failures are reported, with no anti-formatter edits.
7. **[Separate your changes](https://www.kernel.org/doc/html/latest/process/submitting-patches.html)** (Linux Kernel): put each logical change in its own commit; keep pure moves separate from behavior edits. Passes when no commit mixes logical changes or move-only and behavior hunks.
