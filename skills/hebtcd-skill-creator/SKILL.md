---
name: hebtcd-skill-creator
disable-model-invocation: true
description: "Compose a Skill as a trigger pointer in front of an ordered basis of Things, where every moment is an established Thing and every sentence either executes or discloses its source. Use when deciding whether a capability or recurring move deserves a Skill of its own, or when an existing Skill's basis needs re-cutting."
---

# Hebtcd Skill Creator

A Skill is a trigger pointer in front of an ordered basis of Things. Six moments, in the order the work meets them. This file is written in the form it mandates; use it as the exemplar.

1. **[No useful no-op](https://claude.dev/blog/lessons-from-building-claude-code-how-we-use-skills/)** (Shihipar): before writing, check whether the candidate restates what the agent does by default; if it does, stop. Every Thing in the basis keeps its established public name and links a checkable primary source; local transcripts and private files are not sources.
   > A skill that restates what Claude would do by default adds context without adding value.
2. **[The pointer decides reach](https://github.com/mattpocock/skills/blob/main/skills/productivity/writing-for-agents/SKILL.md)** (Pocock): write `description` as the spine compressed into one verb chain, then a positive trigger list; the compressed echo of the body is the trigger surface, not redundancy. Set `disable-model-invocation: true` whenever firing should be a deliberate decision: side effects, scaffolding timing, or cost the user did not ask for.
   > The pointer's _wording_, not its target, decides when the agent reaches the material, and how reliably.
3. **[Occam's razor](https://plato.stanford.edu/entries/simplicity/)** (Aquinas): the numbered moments form an ordered basis spanning the pointer's territory; each moment owns one decision in execution order, and branches that cannot join one spine belong in a separate skill or a branch file.
   > If a thing can be done adequately by means of one, it is superfluous to do it by means of several; for we observe that nature does not employ two instruments where one suffices.
4. **[Verifiability, not truth](https://en.wikipedia.org/wiki/Wikipedia:Verifiability)**: the moment **is** the Thing, never an authorial frame with Things nested inside; an invented moment name is slop regardless of how well it reads. Every sentence either tells the agent what to do or carries its provenance (name, link, author, year); the author's unsupported assertion count is zero. Compression is downstream of disclosure, and the budget is one tight sentence pair per moment: condition, action, and criterion in one breath, semicolons as joints, concrete artifacts over abstractions. Verbatim quotes (`>`), 1-2 sharpest sentences from the primary source, only where exact phrasing blocks drift; the rest stand on the name alone.
5. **[Progressive disclosure](https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills)** (Anthropic): open with a one-line frame stating the transformation and the moment count, no preamble; inline what every run needs, push mutually exclusive branches into `references/*.md`, and treat a dispatch table as a first-class moment. Citations weave inline: author plain text, link on title, no em-dashes in authored prose.
6. **[Falsifiability](https://web.stanford.edu/~paulsko/papers/Popper_CandR.pdf)** (Popper, 1963): read the draft as the model encountering it cold, then test it in use and attack it; a form rule the draft itself violates is refuted regardless of how well it reads.
   > Every 'good' scientific theory is a prohibition: it forbids certain things to happen.
