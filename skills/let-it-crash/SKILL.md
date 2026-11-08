---
name: let-it-crash
disable-model-invocation: true
description: "Design or review failure-path contracts and ownership. Use when deciding who owns a check, auditing error handling, or checking whether a breach could pass unnoticed."
---

# Let It Crash

Draw the caller/callee boundary by contract ([Meyer, Applying "Design by Contract"](https://se.inf.ethz.ch/~meyer/publications/computer/contract.pdf), IEEE Computer, October 1992). Precondition breach is a caller bug; postcondition breach is a callee bug; only outcomes left open by the contract are runtime failure paths. Give each invariant, state, and cache invalidation a single owner, separating rules the code already enforces from ones you propose.

Parse untrusted input once at the boundary into the most precise types needed — precise enough that illegal states cannot be constructed — and delete redundant interior checks; validity checks scattered through processing code are the smell (shotgun parsing — [King, Parse, don't validate](https://lexi-lambda.github.io/blog/2019/11/05/parse-don-t-validate/)).

Fix the defect class, not the instance — whack-a-mole repairs are per-instance, while making the class unconstructible ends it.

A ledger is a disguised guard: registries and audit buckets collect responsibility without discharging it — accidental complexity accrued as ownership — the only legitimate consequence of illegal input is precise rejection at the boundary naming where it died, and every input field lands mapped, explicitly accounted, or flagged red (strict decoding — reject unknown fields; [CWE-390](https://cwe.mitre.org/data/definitions/390.html), detection without action). Transport payloads may carry opaque data for replay, and checks outside the system are not guards.

A component is complete over solvable inputs and loudly rejecting for the rest — a mechanism that reports shape, never a policy adjudicating content; size storage to the source (lossless round-trip): narrower silently drops, source-format cannot overflow, a missing view fails loudly. A declared invariant that nothing enforces is documentation debt; [idempotence](https://httpwg.org/specs/rfc9110.html#idempotent.methods) is half the acceptance test — applying the same plan twice has no additional effect; bitwise-identical output is never a cross-machine contract — narrow it to within one stack.

Do not guard against hypothetical threats you cannot trigger concretely — speculative defenses are scope expansion and belong to the owner's call.

Pick the exception-safety level each failure path requires: basic, strong, or no-throw ([Abrahams, Exception-Safety in Generic Components](https://docs.cppalliance.org/user-guide/exception-safety.html)); fail visibly instead of swallowing errors into corrupt state ([Shore, Fail Fast](https://martinfowler.com/ieeeSoftware/failFast.pdf); [PEP 20](https://peps.python.org/pep-0020/)). If a global exception handler exists, remove interior catch-alls — they starve it.

Silencing or defaulting belongs to the caller's contract; catch only to recover, clean up, or translate into domain terms, and pair every crash with an external supervisor that restores a safe state (crash-only software — Candea & Fox, HotOS IX, 2003; let it crash — [Armstrong](https://erlang.org/download/armstrong_thesis_2003.pdf), PhD thesis, 2003, ch. 13).

Assert internal invariants where relied on, and pair enforcement with detection: name the metric, check, or log that surfaces bypassed or pre-existing breaches and who watches it.
