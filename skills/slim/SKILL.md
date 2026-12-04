---
name: slim
description: "Reduce a bloated artifact or a failing repro to its essential minimum. Use when code, a feature set, or a document is over-built and the question is what can go, or when a bug reproduction needs shrinking to the smallest case that still fails."
---

# Slim

Work the seven moments in order: fix the check, cut candidates against it, and stop at the irreducible minimum.

1. **The oracle**: before cutting, write an executable check or explicit behavior list. For a repro, keep a [SSCCE](https://sscce.org/) that still fails; for a system, protect every observable behavior callers depend on ([Hyrum's Law](https://www.hyrumslaw.com/)). Passes when written before cutting: the repro still fails, or each behavior has a check.
   > With a sufficient number of users of an API, it does not matter what you promise in the contract: all observable behaviors of your system will be depended on by somebody.
2. **[Dead code](https://en.wikipedia.org/wiki/Dead_code)**: delete unreachable functions, unread results, dead branches, and unused modules after checking each for hidden side effects. Passes when reference search shows no live use and the oracle stays green.
3. **[YAGNI](https://martinfowler.com/bliki/Yagni.html)** (Fowler): drop speculative flags, hooks, and abstractions built only for a presumed future; keep only what current requirements earn. Passes when each survivor has a current caller or written requirement.
   > [...] any abstraction that makes it harder to understand the code for current requirements is presumed guilty.
4. **[Omit needless words](https://www.gutenberg.org/files/37134/37134-h/37134-h.htm)** (Strunk, *The Elements of Style* 1918, rule 13): cut every sentence and word in docs or copy that does no work for the reader. Passes when each sentence is tagged in review as fact, instruction, or decision; untagged sentences are cut.
5. **[Chesterton's fence](https://en.wikiquote.org/wiki/G._K._Chesterton#The_Thing_(1929))** (Chesterton, *The Thing* 1929): before cutting anything unexplained, find the commit, ticket, or call site that put it there and confirm the purpose is gone. Passes when the deletion names the origin evidence and obsolete purpose, or is restored.
   > If you don't see the use of it, I certainly won't let you clear it away. Go away and think. Then, when you can come back and tell me that you do see the use of it, I may allow you to destroy it.
6. **[Delta debugging](https://www.debuggingbook.org/html/DeltaDebugger.html)** (Zeller): cut in shrinking chunks (halves, quarters, single elements), keeping oracle-preserving cuts and restoring oracle-breaking ones. Passes when each accepted chunk has a green oracle run and broken chunks are reverted.
7. **[Nothing left to take away](https://en.wikiquote.org/wiki/Antoine_de_Saint-Exup%C3%A9ry)** (Saint-Exupéry, *Wind, Sand and Stars* 1939): stop when the next cut breaks the oracle. Passes when no candidate remains whose removal keeps the oracle green.
