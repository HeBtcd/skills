---
name: review-the-pr
description: "Review or sign off on a pull request produced faster than anyone can read it. Use when asked to approve a diff too big to read line by line, or to sweep a codebase for every instance of a defect class."
---

# Review the PR

Aim finite human and reviewer attention at overall code health and structural defect classes.

1. **[The Standard of Code Review](https://google.github.io/eng-practices/review/reviewer/standard.html)** (Google): favor approving changes that clearly improve overall code health over blocking for perfection; name specific health regressions when rejecting.
   > **In general, reviewers should favor approving a CL once it is in a state where it definitely improves the overall code health of the system being worked on, even if the CL isn’t perfect.**
2. **[Navigating a CL](https://google.github.io/eng-practices/review/reviewer/navigate.html)**: read description and tests first, inspect the main design files first, and request splits when a diff hides its core.
3. **[What to Look For](https://google.github.io/eng-practices/review/reviewer/looking-for.html)**: check overall design, user intent, and whether the tests themselves are valid; read every line you sign off on.
4. **[Inspection rate](https://smartbear.com/learn/code-review/best-practices-for-peer-code-review/)** (SmartBear / Cisco): defect discovery collapses above ~400 LOC per session or ~500 LOC/hr; audit highest-risk modules with a checklist and ask the author to annotate large diffs.
5. **[Debugging is twice as hard](https://en.wikiquote.org/wiki/Brian_Kernighan)** (Kernighan & Plauger): require runnable behavior evidence (pinned tests, demo, or repro) for uninspected generated or bulk code.
   > Everyone knows that debugging is twice as hard as writing a program in the first place. So if you're as clever as you can be when you write it, how will you ever debug it?
6. **[Variant analysis](https://codeql.github.com/docs/codeql-overview/about-codeql/)**: encode any discovered defect pattern as a codebase-wide query (`rg`/AST/CodeQL) and triage every match.
7. **[Large-scale changes](https://abseil.io/resources/swe-book/html/ch22.html)** (Wright, SWE at Google ch. 22): shard wide cleanups into testable units and clear every remaining old site so it stops seeding new code.
8. **[Static analysis](https://abseil.io/resources/swe-book/html/ch20.html)** (Sadowski, SWE at Google ch. 20): codify recurring review findings as automated lints or CI checks.
