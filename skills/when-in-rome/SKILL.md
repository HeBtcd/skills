---
name: when-in-rome
description: "Match an established codebase's own conventions when adding code to it. Use when about to write or change code in a project that already has its way of doing things: read the code around the change, let local precedent outrank general style rules, trace odd conventions to their reasons, run the project's own tools, and package each logical change on its own."
---

# When in Rome

A change to an established codebase is a visit: local precedent outranks personal or global style.

1. **[When in Rome](https://www.newadvent.org/fathers/1102054.htm)** (Ambrose via Augustine, Letter 54): conform to prevailing local practice where it violates no core invariant.
2. **[The golden rule](https://llvm.org/docs/CodingStandards.html)** (LLVM): read the surrounding code before writing a line; match its naming, factoring, error handling, and libraries.
   > If you are extending, enhancing, or bug fixing already implemented code, use the style that is already being used so that the source is uniform and easy to follow.
3. **[A foolish consistency](https://peps.python.org/pep-0008/)** (PEP 8): prioritize module consistency > project guide > general style guide, and preserve backwards compatibility above style rules.
   > Consistency within a project is more important. Consistency within one module or function is the most important.
4. **[Chesterton's fence](https://en.wikiquote.org/wiki/G._K._Chesterton#The_Thing_(1929))**: trace odd conventions via `git blame`, comments, and docs before removing them.
5. **[Rule of three](https://en.wikipedia.org/wiki/Rule_of_three_(computer_programming))** (Roberts / Fowler): match existing duplication locally until the third concrete instance earns extraction.
6. **[Gofmt's style](https://go-proverbs.github.io/)** (Pike): run the repository's own formatter, linter, and test tools; accept tool output as house style.
7. **[Separate your changes](https://www.kernel.org/doc/html/latest/process/submitting-patches.html)** (Linux Kernel): isolate each logical change in its own commit, keeping pure code moves separate from behavior edits.
