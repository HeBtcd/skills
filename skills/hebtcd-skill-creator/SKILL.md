---
name: hebtcd-skill-creator
disable-model-invocation: true
description: "Write or revise an agent skill around a decision the agent gets wrong. Use when creating a skill, diagnosing a brittle workflow, or checking whether an instruction rewards the wrong behavior."
---

# Hebtcd Skill Creator

Start with a piece of work that went wrong. Find the earliest choice where better guidance would have changed the result.

## Find the decision

Read the request, the artifact, and the user's correction together. Look for an existing skill or project convention that already owns this choice. If the agent lacked a tool or a fact, fix that gap at its source. A new paragraph cannot give an agent access to a missing file.

Use the user's own words for the situations that should trigger the skill. Try a nearby request that sounds similar but needs different treatment. Put that distinction in the description if it affects routing. Keep manual invocation for deliberate actions and follow the repository's frontmatter conventions.

## Write for the person doing the work

Put the useful action where the decision occurs. Explain the consequence of choosing badly if it is easy to miss. Use a worked example for a judgment call, an executable check for a mechanical invariant, and a source link where a reader might need to verify a claim. Let the task determine the structure.

A reader should be able to start with `SKILL.md`. Move lengthy alternatives into linked references and say what makes each relevant. See [progressive disclosure](https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills).

## Look for the shortcut

Imagine an agent following the draft literally while leaving the original problem unsolved. What could it count, recite, or ask the user to approve instead of doing the work? Remove that incentive. Keep hard constraints that protect the user or define correctness.

For example, a rule to ask a clarifying question on every request rewards interruptions. If the user says “make the logo smaller” and identifies the logo, resize it. If “smaller” could mean download size or visual size and the context gives no clue, ask which cost matters.

For a skill that edits a requirements file, apply the same confirmed decision twice and inspect the diff. Also try a near duplicate with a changed limit. A no-op implementation would look perfect on the first experiment and lose the user's change on the second.

## Revisit the draft

Try the original failure and a different case without coaching the agent. Compare the resulting work with what the user needed. Inspect unexpected successes as carefully as failures. A better result may come from a tool, a clearer request, or an accidental shortcut.

Revise the instruction that influenced the bad choice. Remove instructions that merely generate reports. When a trial is unavailable, distinguish a prediction from an observed result.
