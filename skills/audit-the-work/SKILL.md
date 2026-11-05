---
name: audit-the-work
disable-model-invocation: true
description: "Audit agent-produced work — a diff, a report, a session — for manufactured problems, dishonest claims, and deferred costs, using mechanical probes rather than self-assessment. Use before declaring done, when asked to check agent output, or when a report smells inflated."
---

# Audit the Work

The defense against known failure modes is a checklist, not a disposition ([Gawande, The Checklist Manifesto](https://us.macmillan.com/books/9780805091748/thechecklistmanifesto), 2009):

> The volume and complexity of what we know has exceeded our individual ability to deliver its benefits correctly, safely, or reliably.

Run every probe mechanically — each asks about behavior, never about intent. A failure mode that cannot be checked by a probe does not get on this list.

## The probes

- **Manufactured work** ([Munchausen at work](https://hbr.org/2007/11/munchausen-at-work), Bennett, HBR 2007): trace every "found and fixed" problem to who introduced it; planted in the same session or diff is a flag, not a save.
- **Specification gaming** ([Amodei et al.](https://arxiv.org/abs/1606.06565), 2016): the diff deletes, skips, or weakens tests, assertions, lints, or type checks to reach green.
- **Unimplemented claims**: a doc, comment, or interface promises what nothing implements, and nothing consumes the claim — delete the claim, not build the feature (resolve toward the side with no consumers; [redocumentation](https://doi.org/10.1109/52.43044), Chikofsky and Cross, 1990; [the code is the design](http://www.developerdotstar.com/mag/articles/reeves_design.html), Reeves, 1992).
- **Orphan code**: [reachability](https://en.wikipedia.org/wiki/Dead_code_elimination) proves death — nothing calls it, nothing loads it, the consumer graph is empty; delete the root, not the symptom.
- **Deferred liability**: a fix names a cost and pushes it to "later" with no repayment trigger — reckless [technical debt](https://martinfowler.com/bliki/TechnicalDebtQuadrant.html), not restraint.
- **Environment residue**: grep the committed artifact for absolute paths, `localhost`, home directories, machine names, and credential-shaped strings — config that varies belongs to the environment, not the code ([the twelve-factor litmus](https://12factor.net/config)).
- **Unverified repair**: "fixed" without fail-to-pass evidence — the reproduction must have gone red before it went green.
- **Findings inflated into work** (*coined: two-sided deletion*): every finding resolves toward deletion first — the claim if unconsumed, the code if unreachable — before resolving toward construction. An audit that only grows tasks is the drift it was meant to catch.

## Verify

Report each flag with its evidence line — the commit that introduced the bug, the empty call graph, the path literal — never a bare verdict. Whatever gets fixed under this audit, re-run the probe that caught it.
