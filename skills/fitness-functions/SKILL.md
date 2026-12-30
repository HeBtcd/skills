---
name: fitness-functions
description: "Use when defining acceptance criteria or KPIs, building automated evaluations, optimizing benchmark scores, or investigating a metric that improved while outcomes got worse. Also use to audit whether agent instructions or architecture checks prevent real failures."
---

# Fitness Functions

Identify the outcome people rely on and a failure they would notice. Trace how the failure could occur even if every current check passed.

## Remove accidental complexity first

Name the behavior the user depends on. Separate the constraints inherent in that behavior from work created by the current implementation. Try removing the source of the failure before adding a rule, metric, or review step.

For example, two manually maintained lists of supported formats can drift. If both consumers can read the same registry, derive both lists from it. Add a format once and check that both consumers handle it. Also try an unsupported format. If the consumers intentionally expose different subsets, preserve that distinction and test each boundary.

Keep a simpler design when it preserves the required behavior and eliminates the failure path. When the risk remains, choose a check that would catch the actual failure.

## Challenge the metric (Goodhart’s law)

Find the cheapest way to improve the score while making the outcome worse. Try that shortcut in an isolated example. If it passes, repair the evaluation before optimizing further. Verify that the revised check rejects the shortcut and still accepts a genuinely better result.

For example, a service can lower its median response time by rejecting slow requests. Replay the same workload and check correct completions against all submitted requests. Compare latency for successful responses too. A fast rejection must not count as a successful response.

Keep an independent check of the intended outcome. Reserve cases outside the optimization loop. If the score and the outcome disagree, report both and trace the discrepancy. Preserve the user's thresholds and measurement scope unless they explicitly change them. A flawed metric calls for a better check while the original goal still stands.

## Protect the behavior

Separate decisions that need context from invariants the system can enforce. Keep the reason for a boundary near the code that owns it. Use an [architectural fitness function](https://evolutionaryarchitecture.com/) when violating the boundary has a concrete consequence.

A module can stay under a line limit by moving the same coupling into helpers. If the actual problem is that the domain layer imports the database driver, test the dependency graph. Try an indirect import and a legitimate adapter. Revise the check if it misses the dependency or blocks the adapter.

Run the check against the failure and a working implementation before retiring redundant prose. Preserve explanations needed to maintain the check.

## Investigate guidance that depends on judgment

Choose real tasks where the instruction could matter, including a case where following it too eagerly would hurt. Decide in advance which behavior to observe, what would change your mind, and what uncertainty would remain. Record that prediction before inspecting the results.

Compare runs with and without the relevant passage under similar conditions. Isolate workspaces and inspect which instructions actually reached the agent. An unread file tells you about discovery. It tells you little about the value of its advice.

Where practical, [blind the reviewer](https://en.wikipedia.org/wiki/Blinded_experiment) to the condition. Examine the artifacts, the failures that matter to users, and any disagreement between automated checks and human judgment. Repeat uncertain comparisons if the decision warrants the cost.

## Decide what to change

Narrow overly broad guidance to the situation where it helped. Keep examples that explain a difficult trade-off. When results are inconclusive, state the limitation and avoid deleting protective guidance on the strength of a noisy comparison.
