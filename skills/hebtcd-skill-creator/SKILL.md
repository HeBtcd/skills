---
name: hebtcd-skill-creator
disable-model-invocation: true
description: "Write or revise a skill around a decision better guidance would change."
---

# Hebtcd Skill Creator

Start at the choice where guidance could change the outcome. A recurring mistake is useful evidence. For a new task, name the plausible mistake and test that prediction.

## Find the decision

Use the request and any available work or corrections. Look for an existing skill or project convention that already owns this choice. If the agent lacked a tool or a fact, fix that gap at its source. A new paragraph cannot give an agent access to a missing file.

For a manual skill, give the user a short description of the decision it helps with. This repository defaults to manual invocation. Enable automatic discovery only when the agent needs to recognize the task without a user naming the skill. Where automatic routing is enabled, use the words callers use and distinguish nearby requests that need different handling.

## Write for the person doing the work

Put the useful action where the decision occurs. Explain the consequence of choosing badly if it is easy to miss. Use a worked example for a judgment call, an executable check for a mechanical invariant, and a source link where a reader might need to verify a claim. Let the task determine the structure.

A reader should be able to start with `SKILL.md`. Move lengthy alternatives into linked references and say what makes each relevant. See [progressive disclosure](https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills).

## Look for the shortcut

Imagine an agent following the draft literally while leaving the original problem unsolved. What could it count, recite, or ask the user to approve instead of doing the work? Remove that incentive. Keep hard constraints that protect the user or define correctness.

For example, a rule to ask a clarifying question on every request rewards interruptions. If the user says “make the logo smaller” and identifies the logo, resize it. If “smaller” could mean download size or visual size and the context gives no clue, ask which cost matters.

For a skill that edits a requirements file, apply the same confirmed decision twice and inspect the diff. Also try a near duplicate with a changed limit. A no-op implementation would look perfect on the first experiment and lose the user's change on the second.

## Revisit the draft

Try the draft on the motivating task. If the advice is meant to transfer, change the setting and see whether the same decision still matters. Compare the resulting work with what the user needed. Inspect unexpected successes as carefully as failures. A better result may come from a tool, a clearer request, or an accidental shortcut.

Revise the instruction that influenced the bad choice. Remove instructions that merely generate reports. When a trial is unavailable, distinguish a prediction from an observed result.
