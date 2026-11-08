---
name: prove-it-wrong
disable-model-invocation: false
description: "Stop proving yourself right: try to break the claim until it fails or earns trust. Use when a fix 'should work' but was never run, or an agent has convinced itself by piling up supporting reasons — not for auditing other people's work."
---

# Prove It Wrong

From [Popper, Science: Conjectures and Refutations](https://archive.org/details/conjecturesrefut0000popp):

> It is easy to obtain confirmations, or verifications, for nearly every theory — if we look for confirmations.

> Confirmations should count only if they are the result of risky predictions [...]

State the claim sharply enough to name the concrete observation that would falsify it, then attack it with [Platt, Strong Inference](https://doi.org/10.1126/science.146.3642.347) (Science 1964):

> Strong inference consists of applying the following steps to every problem in science, formally and explicitly and regularly:
> 1) Devising alternative hypotheses;
> 2) Devising a crucial experiment (or several of them), with alternative possible outcomes, each of which will, as nearly as possible, exclude one or more of the hypotheses;
> 3) Carrying out the experiment so as to get a clean result;
> 4) Recycling the procedure, making subhypotheses or sequential hypotheses to refine the possibilities that remain [...]

> Any conclusion that is not an exclusion is insecure and must be rechecked.

Put rival hypotheses on the table and test where their predictions split. For universal claims ("all inputs, replays, or orderings"), encode the invariant (round-trip inversion, idempotency, conservation/monotonicity, authorization bounds, reference equivalence) and hunt counterexamples across the input space with property-based testing ([Claessen and Hughes, QuickCheck](https://doi.org/10.1145/351240.351266), ICFP 2000).

Name the done before claiming it: a claim is a falsifiable contract — acceptance criteria, evidence, boundary list ([definition of done](https://www.scrum.org/resources/what-definition-done)) — and names the asked thing, verification not validation (Boehm, *IEEE Software* 1(1), 1984 — building the product right versus building the right product). Falsify the judge before trusting its verdict: feed the oracle inputs it must catch (mutation testing, DeMillo, Lipton and Sayward, *Computer* 11(4), 1978; a negative control that cannot pass honestly) — agreement from a judge that never saw the input is no evidence, and a self-authored check is the weakest judge: generated tests confirm what the code already does and can write the bug in as expected, shielding it across commits (fault-enforcing tests, [arXiv 2610.11835](https://arxiv.org/abs/2610.11835)).

Count a passing test only when it had a real chance to fail (Dijkstra, [EWD249](https://www.cs.utexas.edu/~EWD/transcriptions/EWD02xx/EWD249.html), 1969 — testing shows the presence of bugs, never their absence), and count a reported fix only with its evidence line — the red-to-green run, the diff hunk, the command output — because a fix that "should work" is unverified. Then build the strongest case that your conclusion is wrong in a fresh context that did not produce it — a judge that inherits your seed is self-review, not verification. Report what you attacked, what broke and replaced it, what survived, and what remains untested.
