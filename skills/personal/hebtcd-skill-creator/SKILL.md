---
name: hebtcd-skill-creator
disable-model-invocation: true
description: "Compose a Skill as an ordered basis of Things behind a trigger pointer, using Three-Rung Progressive Disclosure. Use when deciding whether a capability, recurring move, or named concept deserves a Skill of its own, or when an existing Skill's basis needs re-cutting."
---

# Hebtcd Skill Creator

A Skill is a trigger pointer in front of an ordered basis of Things. Six moments, in the order the work meets them.

## Whether: is there a Thing here, and is it one Skill?

Check for an existing project first ([Fogel](https://producingoss.com/en/getting-started.html)), run Shihipar's no-op test ([Lessons from building Claude Code](https://claude.dev/blog/lessons-from-building-claude-code-how-we-use-skills/)), and dig where agents actually struggle ([Anthropic](https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills)):

> A skill that restates what Claude would do by default adds context without adding value.

Keep the established name for `grep` and link a checkable primary source; local transcripts and private files are not sources.

## Pointer: the promise the trigger matches

Write `description` as a positive trigger list, not a summary ([Agent Skills](https://docs.claude.com/en/docs/agents-and-tools/agent-skills/overview); Pocock, [writing-for-agents](https://github.com/mattpocock/skills/blob/main/skills/productivity/writing-for-agents/SKILL.md)):

> The pointer's _wording_, not its target, decides when the agent reaches the material, and how reliably.

Front-load the leading word, give one trigger per distinct branch, cut synonyms and restatements of the body, and use `disable-model-invocation: true` only when the workflow has deliberate side effects or scaffolding timing ([Skills](https://code.claude.com/docs/en/skills)).

## Basis: the Things span the promise, once each

Treat the skill as an [ordered basis](https://en.wikipedia.org/wiki/Basis_(linear_algebra)) spanning the pointer's territory, bounded by Aquinas's razor ([SEP](https://plato.stanford.edu/entries/simplicity/)):

> If a thing can be done adequately by means of one, it is superfluous to do it by means of several; for we observe that nature does not employ two instruments where one suffices

Each heading owns one decision moment in execution order; branches that cannot join one spine belong in a separate Skill or a branch file. Inspect the reason behind an existing vector before cutting it ([Chesterton's fence](https://en.wikiquote.org/wiki/G._K._Chesterton#The_Thing_%281929%29)).

## Wording: Three-Rung Progressive Disclosure

State the goal and constraints, not every mechanical step (Shihipar; DHH relaying Boris on [Lex Fridman #501](https://lexfridman.com/dhh-2-transcript/)), phrase positively to avoid negation rebound (Pocock), and grade every Thing onto the lightest rung that holds behavior:

- **Rung 0 (Noun + canonical link)**: For concepts strong in pretraining, write the established leading word with its source link and at most one tight imperative check. Zero encyclopedia paragraphs.
- **Rung 1 (1-2 sentence pre-AI tuning fork)**: Keep **only 1-2 sharpest verbatim sentences** (`>`) from a pre-AI primary source *only* where exact phrasing blocks AI-slop drift or a known model bias.
- **Rung 2 (`references/*.md`)**: Push mutually exclusive branches and heavy reference tables into `references/*.md`; keep `SKILL.md` focused on dispatch and shared invariants.

Weave citations inline (author plain text, link on title, no whole-citation link blobs, no em-dashes in authored prose).

## Shape: each piece on its rung

Rank material by immediacy on Pocock's information hierarchy and split mutually exclusive paths out of `SKILL.md` ([Anthropic](https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills)): inline what every run needs, point to `references/` for branch-only detail, and keep each folder standalone across sibling skills.

## Test: run it, then falsify it

Read the draft as the model encountering it cold (Askell, [Lex Fridman #452](https://lexfridman.com/dario-amodei-transcript/)), watch real trajectories and triggering logs, and validate against `grep`, collection indexes, validator tooling, and upstream source diffs. When a cut touches a Skill's survival or ownership, ask the user.
