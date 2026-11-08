---
name: review-the-pr
disable-model-invocation: true
description: "Code review for agent-written pull requests: machines verify what they can, context checks cover what the diff cannot carry, and a person signs the risk. Use when asked to review, approve, or sign off on a PR produced faster than anyone can read, or when the reviewer is also an agent."
---

# Review the PR

Layer automated checks, fresh-context review, repo rules, human sign-off, and fast rollback ([Anthropic, How the Claude Code team does code review](https://claude.dev/blog/solving-code-review-at-anthropic/), Oct 2026):

> We think "did a human read the code?" is an imprecise proxy for "what could go wrong with this change, and which check—automated or human—is the right one to catch it?"

The shape is older than agents: [Fagan inspection](https://doi.org/10.1147/sj.153.0258) (IBM Systems Journal 15(3), 1976) — defined roles, a checklist of defect classes, and the rule that review finds faults rather than fixing them. Its human half is [egoless programming](https://en.wikipedia.org/wiki/The_Psychology_of_Computer_Programming) (Weinberg, 1971): review the artifact, not the author.

## Machine checks and fresh-context passes

Require actual command output (tests, build, visual diff), then review the diff with eyes that did not author it.

- Reject [specification gaming](https://deepmind.google/discover/blog/specification-gaming-the-flip-side-of-ai-ingenuity/) (Krakovna et al., 2020): deleting, skipping, or weakening tests, assertions, lints, or type/permission checks to reach green; edit a test only when its old assertion was provably wrong.
- Reject manufactured fixes — self-canceling diffs where the same change introduces the problem it claims to fix ([defect-inducing changes](https://doi.org/10.1145/1083142.1083147) — SZZ provenance analysis, Sliwerski–Zimmermann–Zeller, MSR 2005; cf. tangled patches, [Herzig & Zeller, MSR 2013](https://doi.org/10.1109/MSR.2013.6624017); hero syndrome — [Munchausen at work](https://hbr.org/2007/11/munchausen-at-work), Bennett, HBR 2007): trace any "found and fixed" bug back to who introduced it.
- Reject [goal displacement](https://en.wikipedia.org/wiki/Goal_displacement) (Merton, 1940) — the deliverable must run against the real target, not a fixture guaranteed to succeed: a harness that always passes, a sandboxed demo, a toy input.
- Reject instance hardcoding — literal constants from the request or the tests inside the diff mean the shown example was treated as the whole spec ([program families](https://doi.org/10.1145/360248.360252), Parnas 1976).
- Every verification claim attaches its observation surface — which green (harness, mock, build, or end-to-end), which paths it covered, on which machine; a green that could not fail is vacuous, an agent-authored suite grades its own homework ([test theater](https://arxiv.org/abs/2606.18168): it confirms actual behavior, not the spec), a static screenshot is not a run, a regression threshold is not an acceptance line, a serializer compared to itself is circular validation, and prose agreement is not a machine-executable oracle. These are one species — optimizing the look-right loss instead of the is-true loss ([Goodhart's law](https://en.wikipedia.org/wiki/Goodhart%27s_law)).

Verify candidate findings before surfacing them, resolve each (fixed, false positive, intentional, won't-fix) to tune reviewer rules, flag each bug class once, re-review only new commits, and cap automated review-fix loops at a few rounds. Encode repo-specific conventions and recurring review comments into in-repo rules or CI checks.

## Human sign-off and rollout

Scale approval to diff risk: trusted authors get the fast lane; sensitive paths and untrusted changes need a second human reviewer. On agent PRs:

> An agent's approval never counts as a person's, either.

> An approval covers one specific commit.

The prompting human counts as one reviewer; sign-off attests to intent, assumptions, and design, with the evidence attached. Merge through a re-testing queue, gate new behavior behind feature flags with one-step rollback, own production breakages, and turn escaped bugs into new checks.
