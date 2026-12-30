---
name: let-it-crash
disable-model-invocation: true
description: "Decide who detects failures, owns recovery, and stops unsafe retries."
---

# Let It Crash

Follow a concrete failure from detection to recovery. Check that the responsible component receives enough information to act and that repeated failure has a safe stopping point.

- **[Define errors out of existence](https://stanford.edu/~ouster/cgi-bin/aposd.php)** (Ousterhout, ch. 10): eliminate illegal or impossible error states by parsing at the boundary or refining domain semantics rather than wrapping normal paths in defensive checks. Keep explicit error returns only where the caller genuinely recovers, and never replace recoverable domain failures with panics.
- **[State is what makes a crash dangerous](https://raw.githubusercontent.com/papers-we-love/papers-we-love/master/design/out-of-the-tar-pit.pdf)** (Moseley & Marks, 2006): keep only essential explicit state; remove hidden mutable state and global singletons. Isolate non-determinism so other parts are deterministic; where impossible, use non-deterministic design only under external constraint.
- **[Fail-fast](https://pages.cs.wisc.edu/~remzi/Classes/739/Fall2015/Papers/gray-why-do-computers-stop-85.pdf)** (Gray, Tandem TR 85.7, 1985): make every component complete correctly or stop immediately and signal a named receiver; remove swallowed exceptions, silent retries, fallbacks, and scans of environment directories that were never passed in.
- **[Let it crash](https://erlang.org/download/armstrong_thesis_2003.pdf)** (Armstrong, PhD thesis 2003): separate the small **error kernel** that must be correct and validates inputs at entry from workers coding only the normal case and crashing cleanly into logs when assumptions fail; cross boundaries as structured raw fact, not digested interpretation.
- **[Supervision](https://www.erlang.org/doc/system/sup_princ.html)** (Erlang/OTP): specify restart or retry scope (such as Erlang's `one_for_one`, `one_for_all`, `rest_for_one`), failure policy (`permanent`, `temporary`, `transient` or equivalent), a rate or count cap over a time window, and escalation or stop behavior when exceeded so repeated crashes cannot loop forever. Exercise a persistent failure to see whether retries can exhaust the supervisor.
- **[The regular failure case](https://ferd.ca/the-zen-of-erlang.html)** (Hébert, 2016): keep only handlers that can recover locally; let everything else fall through to a survivable, bounded restart path.
