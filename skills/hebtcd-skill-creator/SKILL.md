---
name: hebtcd-skill-creator
disable-model-invocation: true
description: "Compose a Skill as an ordered basis of Things behind a trigger pointer. Use when deciding whether a capability or recurring move deserves a Skill of its own, or when an existing Skill's basis needs re-cutting."
---

# Hebtcd Skill Creator

A Skill is a trigger pointer in front of an ordered basis of Things. Six moments, in the order the work meets them.

## Whether: is there a Thing here, and is it one Skill?

Keep the established name for `grep` and link a checkable primary source; local transcripts and private files are not sources. Then run Shihipar's no-op test ([Lessons from building Claude Code](https://claude.dev/blog/lessons-from-building-claude-code-how-we-use-skills/)):

> A skill that restates what Claude would do by default adds context without adding value.

## Pointer: the promise the trigger matches

Write `description` as the spine compressed into one verb chain, then a positive trigger list ([Agent Skills](https://docs.claude.com/en/docs/agents-and-tools/agent-skills/overview)):

> The pointer's _wording_, not its target, decides when the agent reaches the material, and how reliably.

The compressed echo of the body is the trigger surface, not redundancy; cut synonyms, never the echo. Set `disable-model-invocation: true` whenever firing should be a deliberate decision: side effects, scaffolding timing, or cost the user did not ask for.

## Basis: the Things span the promise, once each

Treat the skill as an [ordered basis](https://en.wikipedia.org/wiki/Basis_(linear_algebra)) spanning the pointer's territory, bounded by Aquinas's razor ([SEP](https://plato.stanford.edu/entries/simplicity/)):

> If a thing can be done adequately by means of one, it is superfluous to do it by means of several; for we observe that nature does not employ two instruments where one suffices

Each heading owns one decision moment in execution order; branches that cannot join one spine belong in a separate skill or a branch file.

## Wording: the name explains, the text operates

The Thing's name and link carry the concept; the sentence carries only the operational twist (what to do, when, how to decide), never a re-explanation of what pretraining knows. Compression grammar: condition, action, and criterion in one breath, semicolons as joints; concrete artifacts over abstractions (numbers, file names, command shapes); goals and constraints, not mechanical steps. Grade every Thing onto the lightest rung that holds behavior:

- **Rung 0**: established leading word plus canonical link, at most one tight imperative check; zero encyclopedia paragraphs.
- **Rung 1**: the sharpest 1-2 verbatim sentences (`>`) from a pre-AI primary source, only where exact phrasing blocks drift; the rest stand on the name alone.
- **Rung 2**: mutually exclusive branches and heavy tables into `references/*.md`.

Phrase positively; a prohibition convicts the smallest harmful variant, never the whole family. Weave citations inline: author plain text, link on title, no em-dashes in authored prose.

## Shape: each piece on its rung

Open with a one-line frame stating the transformation and the moment count; no preamble. Inline what every run needs, point to `references/` for branch-only detail; a dispatch table is a first-class moment. Keep each folder standalone across sibling skills.

## Test: run it, then falsify it

Read the draft as the model encountering it cold, and watch real trajectories and triggering logs. When a cut touches a skill's survival or ownership, ask the user.
