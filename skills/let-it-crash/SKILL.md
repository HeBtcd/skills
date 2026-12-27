---
name: let-it-crash
disable-model-invocation: true
description: "Audit failure paths under the let-it-crash doctrine: who detects a failure, who recovers it, who must be correct, and when restarts give up. Use when deciding who validates what on failure paths, auditing error handling, or checking whether a failure could pass unnoticed."
---

# Let It Crash

Audit a failure path in the order the work meets it. Six moments.

1. **[Define errors out of existence](https://stanford.edu/~ouster/cgi-bin/aposd.php)** (Ousterhout, ch. 10): eliminate illegal or impossible error states by parsing at the boundary or refining domain semantics rather than wrapping normal paths in defensive checks. Keep explicit error returns only where the caller genuinely recovers, and never replace recoverable domain failures with panics. Passes when avoidable defensive checks are removed and remaining error returns name the caller recovery.
2. **[State is what makes a crash dangerous](https://raw.githubusercontent.com/papers-we-love/papers-we-love/master/design/out-of-the-tar-pit.pdf)** (Moseley & Marks, 2006): keep only essential explicit state; remove hidden mutable state and global singletons. Isolate non-determinism so other parts are deterministic; where impossible, use non-deterministic design only under external constraint. Passes when each mutable variable on this path has one owner, no global singleton remains, each non-deterministic input enters at an explicit boundary, and any non-deterministic remainder names its external constraint.
3. **[Fail-fast](https://pages.cs.wisc.edu/~remzi/Classes/739/Fall2015/Papers/gray-why-do-computers-stop-85.pdf)** (Gray, Tandem TR 85.7, 1985): make every component complete correctly or stop immediately and signal a named receiver; remove swallowed exceptions, silent retries, fallbacks, and scans of environment directories that were never passed in. Passes when no non-propagating catch/rescue, silent retry, fallback, or environment scan remains, and every stop names its receiver.
   > Make each module fail-fast -- either it does the right thing or stops.
4. **[Let it crash](https://erlang.org/download/armstrong_thesis_2003.pdf)** (Armstrong, PhD thesis 2003): separate the small **error kernel** that must be correct and validates inputs at entry from workers coding only the normal case and crashing cleanly into logs when assumptions fail; cross boundaries as structured raw fact, not digested interpretation. Passes when the design names the kernel, entry validations, worker log path, and fact schema, and workers lack recovery branches for unknown errors.
   > Don't clutter code for the "normal case" with code designed to handle exceptions. [...] The error should be handled in a different process.
   > One of the basic elements of system design is identifying which part of the system has to be correct and which part of the system does not have to be correct. [...] we call this the error kernel.
5. **[Supervision](https://www.erlang.org/doc/system/sup_princ.html)** (Erlang/OTP): specify restart or retry scope (such as Erlang's `one_for_one`, `one_for_all`, `rest_for_one`), failure policy (`permanent`, `temporary`, `transient` or equivalent), a rate or count cap over a time window, and escalation or stop behavior when exceeded so repeated crashes cannot loop forever. Passes when scope, failure policy, time-windowed cap, and escalation or stop behavior are named.
6. **[The regular failure case](https://ferd.ca/the-zen-of-erlang.html)** (Hébert, 2016): keep only handlers that can recover locally; let everything else fall through to a survivable, bounded restart path. Passes when each handler names its specific error and recovery, and every unmatched error reaches the bounded restart path.
   > If I know how to handle an error, fine, I can do that for that specific error. Otherwise, just let it crash!
