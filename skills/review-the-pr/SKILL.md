---
name: review-the-pr
description: "Review or sign off on a pull request produced faster than anyone can read it. Use when asked to approve a diff too big to read line by line, or to sweep a codebase for every instance of a defect class."
---

# Review the PR

Aim finite reviewer attention at overall code health and structural defect classes. Eight moments.

1. **[The Standard of Code Review](https://google.github.io/eng-practices/review/reviewer/standard.html)** (Google): approve changes that clearly improve overall code health even when imperfect; reject only by naming the specific health regression. Passes when every blocking comment cites a regression, not a preference.
   > **In general, reviewers should favor approving a CL once it is in a state where it definitely improves the overall code health of the system being worked on, even if the CL isn’t perfect.**
2. **[Navigating a CL](https://google.github.io/eng-practices/review/reviewer/navigate.html)**: read description and tests first, then the main design files; request a split when a diff hides its core. Passes when you can state intent and test coverage before reading implementation, and oversized diffs carry split requests.
3. **[What to Look For](https://google.github.io/eng-practices/review/reviewer/looking-for.html)**: check design, user intent, and whether the tests themselves are valid; read every line you sign off on. Passes when no approved line went unread and you can say what each key test verifies.
4. **[Inspection rate](https://smartbear.com/learn/code-review/best-practices-for-peer-code-review/)** (SmartBear / Cisco): defect discovery collapses past ~400 LOC per session or ~500 LOC/hr; audit highest-risk modules with a checklist and have the author annotate large diffs. Passes when both caps hold and large diffs carry annotations.
5. **[Debugging is twice as hard](https://en.wikiquote.org/wiki/Brian_Kernighan)** (Kernighan & Plauger): require runnable behavior evidence (pinned tests, demo, or repro) for uninspected generated or bulk code. Passes when no such hunk lacks evidence.
6. **[Variant analysis](https://codeql.github.com/docs/codeql-overview/about-codeql/)**: encode any discovered defect pattern as a codebase-wide query (`rg`/AST/CodeQL) and triage every match. Passes when zero matches remain untriaged.
7. **[Large-scale changes](https://abseil.io/resources/swe-book/html/ch22.html)** (Wright, SWE at Google ch. 22): shard wide cleanups into testable units and clear every remaining old site so it stops seeding new code. Passes when each shard is testable and the old pattern greps to zero.
8. **[Static analysis](https://abseil.io/resources/swe-book/html/ch20.html)** (Sadowski, SWE at Google ch. 20): codify recurring findings as automated lints or CI checks. Passes when no finding is manually raised twice.
