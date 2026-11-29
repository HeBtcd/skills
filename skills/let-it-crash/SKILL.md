---
name: let-it-crash
description: "Audit failure paths under the let-it-crash doctrine: who detects a failure, who recovers it, who must be correct, and when restarts give up. Use when deciding who validates what on failure paths, auditing error handling, or checking whether a failure could pass unnoticed."
---

# Let It Crash

Six moments on a failure path, in the order the work meets them.

1. **[Define errors out of existence](https://stanford.edu/~ouster/cgi-bin/aposd.php)** (Ousterhout, ch. 10): eliminate the error case before handling any: redefine semantics or parse once at the boundary so the illegal input cannot exist. Write only the normal path; no Result / Either / {ok, err} tagged unions polluting return values, no local rescue.
2. **[State is what makes a crash dangerous](https://raw.githubusercontent.com/papers-we-love/papers-we-love/master/design/out-of-the-tar-pit.pdf)** (Moseley & Marks, 2006): a crash is clean only when state is essential and explicit. Split non-determinism into parts that are each deterministic; where that is impossible, do not adopt a non-deterministic design unless an external constraint forces it. Hidden mutable state and global singletons are what turn a crash into corruption.
   > [...] the presence of state makes programs hard to understand. It makes them complex.
3. **[Fail-fast](https://pages.cs.wisc.edu/~remzi/Classes/739/Fall2015/Papers/gray-why-do-computers-stop-85.pdf)** (Gray, Tandem TR 85.7, 1985): confirm every component either completes correctly or stops immediately and signals a named receiver. No swallowed exceptions, no silent retries, no scanning environment directories that were never passed in: a silent fallback postpones the crash until the state has already rotted.
   > Make each module fail-fast -- either it does the right thing or stops.
4. **[Let it crash](https://erlang.org/download/armstrong_thesis_2003.pdf)** (Armstrong, PhD thesis 2003): separate the small **error kernel** (that must be correct and validates inputs at entry) from workers that code only the normal case and crash cleanly into logs when assumptions fail. A failure reported across a boundary crosses as structured raw fact, not as a digested interpretation.
   > Don't clutter code for the "normal case" with code designed to handle exceptions. [...] The error should be handled in a different process.
   > One of the basic elements of system design is identifying which part of the system has to be correct and which part of the system does not have to be correct. [...] we call this the error kernel.
5. **[Supervision](https://www.erlang.org/doc/system/sup_princ.html)** (Erlang/OTP): specify restart scope (`one_for_one`, `one_for_all`, `rest_for_one`), child strategy (`permanent`, `temporary`, `transient`), and `MaxR`/`MaxT` intensity bounds so repeated crashes escalate instead of looping forever.
6. **[The regular failure case](https://ferd.ca/the-zen-of-erlang.html)** (Hébert, 2016): keep only error handlers that genuinely know how to recover locally; let everything else fall through to a survivable, bounded restart path.
   > If I know how to handle an error, fine, I can do that for that specific error. Otherwise, just let it crash!
