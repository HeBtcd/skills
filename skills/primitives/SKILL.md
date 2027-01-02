---
name: primitives
disable-model-invocation: true
description: "Decide where to split a problem, what to keep as a domain operation and when to stop abstracting."
---

# Primitives

Pick a change the caller needs and a nearby case that must behave differently. Derive expectations from user intent, existing consumers and relevant domain practice. Search by effect for proven solutions and combine what fits.

Split where a decision can vary independently or a guarantee can move out of the caller. Fix what callers may know, choose and combine. Keep obligations spanning parts with the parent. Vary each side independently against the versions consumers actually use.

Try removing a capability across its aliases, merging parts or changing the split. Replay both cases using public operations within the caller's permissions and budget. Reject a cut that makes callers solve the subproblem again. Pixels can reproduce a button while leaving every caller to rebuild keyboard activation and focus.

Reassemble the whole task. Check interactions and failures against the original expectations. Verify provider guarantees on the real implementation in isolation. For generation, change an input to rule out replay. Have a fresh caller try a different task without the recipe. If untested, leave reuse unverified.

Keep generality that follows from the same solution. Stop when the parent works and no concrete failure, repeated work or independent change calls for another abstraction.
