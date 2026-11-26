---
name: slim
description: "Reduce a bloated artifact or a failing repro to its essential minimum. Use when code, a feature set, or a document is over-built and the question is what can go, or when a bug reproduction needs shrinking to the smallest case that still fails."
---

# Slim

Fix the check, cut candidates against it, and stop at the irreducible minimum.

1. **The oracle**: pin what must still hold before cutting. For a repro, keep a [SSCCE](https://sscce.org/) that still fails; for a system, protect every observable behavior callers depend on ([Hyrum's Law](https://www.hyrumslaw.com/)).
   > With a sufficient number of users of an API, it does not matter what you promise in the contract: all observable behaviors of your system will be depended on by somebody.
2. **[Dead code](https://en.wikipedia.org/wiki/Dead_code)**: delete unreachable functions, unread results, dead branches, and unused modules, checking first for hidden side effects.
3. **[YAGNI](https://martinfowler.com/bliki/Yagni.html)** (Fowler): drop speculative flags, hooks, and abstractions built only for a presumed future; keep only what current requirements earn.
   > [...] any abstraction that makes it harder to understand the code for current requirements is presumed guilty.
4. **[Omit needless words](https://www.gutenberg.org/files/37134/37134-h/37134-h.htm)** (Strunk, *The Elements of Style* 1918, rule 13): cut every sentence and word in docs or copy that does no work for the reader.
   > A sentence should contain no unnecessary words, a paragraph no unnecessary sentences, for the same reason that a drawing should have no unnecessary lines and a machine no unnecessary parts.
5. **[Chesterton's fence](https://en.wikiquote.org/wiki/G._K._Chesterton#The_Thing_(1929))** (Chesterton, *The Thing* 1929): before cutting anything unexplained, find the commit, ticket, or call site that put it there and confirm the purpose is gone.
   > If you don't see the use of it, I certainly won't let you clear it away. Go away and think. Then, when you can come back and tell me that you do see the use of it, I may allow you to destroy it.
6. **[Delta debugging](https://www.debuggingbook.org/html/DeltaDebugger.html)** (Zeller): cut in shrinking chunks (halves, quarters, single elements), keeping cuts that preserve the oracle and restoring cuts that break it.
7. **[Nothing left to take away](https://en.wikiquote.org/wiki/Antoine_de_Saint-Exup%C3%A9ry)** (Saint-Exupéry, *Wind, Sand and Stars* 1939): stop when the next cut breaks the oracle.
   > In anything at all, perfection is finally attained not when there is no longer anything to add, but when there is no longer anything to take away, when a body has been stripped down to its nakedness.
