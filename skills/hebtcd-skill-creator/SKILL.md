---
name: hebtcd-skill-creator
disable-model-invocation: true
description: "Write or refactor a Skill. Use when creating, splitting, renaming or pruning one."
---

# Hebtcd Skill Creator

A `SKILL.md` carries only two payloads: task-shaped trigger phrases in the `description`, and failure-shaped corrections, decision rules, or checkable probes in the body. Everything else — names, sources, quotes — is provenance: keep it locatable, never let it displace payload.

## Earn the Skill

Start from an observed model failure on a real task ([Anthropic, Equipping agents for the real world with Agent Skills](https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills); [Anthropic, Lessons from building Claude Code: How we use skills](https://claude.dev/blog/lessons-from-building-claude-code-how-we-use-skills/)). Cut any Skill whose content the model already produces without it — restating default behavior adds context, not value.

Apply the razor: one Skill per trigger moment; fold into an existing Skill when the moment is already owned — folding saves selection cost (decision time grows with option count, [Hick–Hyman law](https://en.wikipedia.org/wiki/Hick%27s_law)) but a merged wall adds reading cost (extraneous [cognitive load](https://en.wikipedia.org/wiki/Cognitive_load), Sweller), so a correct fold keeps the layered entry — and before deleting an obsolete Skill, reconstruct the failure it was written for and confirm the successor covers it. Aim at the layer the failure lives in; polishing a mechanical loop fixes nothing when the missing piece is judgment.

A **Thing** is a method or concept with an established name and checkable source — the name is a `grep` key and provenance, not the payload; keep it in `SKILL.md`, never invent house jargon, and mark any unlinked well-known term `unsourced` — counting each mechanism once across its aliases, hosts, and re-citations. A mechanism may be *described* in any skill that needs it but is *named and cited* in exactly one, its owner; other hosts describe the behavior without the name — that is what makes count-once compatible with never naming siblings.

## Frontmatter, invocation, and routing

A Skill is a `kebab-case` folder holding one `SKILL.md` file with one `# Title` heading.

Every `SKILL.md` starts with `name` (matching the folder), `disable-model-invocation`, and `description` — a trigger spec, not a topic summary: what it does, when it fires, and user trigger phrases, tight since it loads on every turn ([Anthropic, Equipping agents for the real world with Agent Skills](https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills)).

Set `disable-model-invocation: false` only when all three hold: (1) silent failure mode, (2) narrow trigger moment, and (3) zero extra conversation turns. Every other Skill sets `true`.

## Naming

Search existing practice before naming. Use a broad discipline name only when that single umbrella covers every Thing inside; when combining peer Things, use a natural phrase for the moment of need — the sentence you would say at the trigger moment, a short imperative or question rather than a mechanism name or noun pile — and keep individual technical terms inside the body as sourced anchors. Provenance lives on the Skill: spoken phrases in `description`, borrowed titles cited in `SKILL.md`.

## Quotes and locators

Carry each rule in your own prose as a decision rule or probe; link each mechanism to its primary source, adding a chapter, section, page, or timestamp on long sources.

- **Locator link** is the default — on the concept words (`[Bates's berrypicking](url)`) or a compact end-of-sentence parenthetical (`([Author, Title](url), section/year)`); use last names for academics, org names for standards, and full names for podcast guests (`[Guest, Lex Fridman Podcast #NNN](url)`).
- **Block quote (`>`)** only when the reader must reproduce the exact wording — a question to ask verbatim, a litmus sentence, a definition whose phrasing is the test. Mark omissions with `[...]`; put the link in the lead-in; consecutive quotes from the same source inherit it. If the rule survives paraphrase, paraphrase and keep only the locator.

Write prose thin: a sentence that can be deleted without losing a mechanism is padding. Before keeping a quote, delete it mentally — if no decision changes, cut it; a quote that restates your prose is anthology, not payload.

## Give information, not marching orders

State the goal, failure modes, and constraints rather than a rigid script ([Anthropic, Lessons from building Claude Code: How we use skills](https://claude.dev/blog/lessons-from-building-claude-code-how-we-use-skills)). Add rules only for observed failures, collect them in a Gotchas section — the highest-signal block in the file — and extract invariant mechanisms rather than incidental surface (rhetorical numbers, single-domain examples, repo file names, industry quirks).

Destructive or normalizing instructions carry a fence: reconstruct why material was written before deleting, folding, or rewriting it, and leave the owner's calls (ambiguous cases, scope, taste, irreversible choices) to the owner. Enumerated lists are open lists under a falsifiable test, not closed taxonomies; a probe that reduces to "be honest" is dead — write its mechanically checkable form instead. When a Skill could be over-applied, state what it is not in one line.

Never name a sibling Skill or outside tool; describe the behavior directly so the folder works copied alone.

A Skill that works from information declares its required slots — the inputs it cannot proceed without — and carries the sync state: an unfilled required slot triggers elicitation, never a guess (slot filling — Bobrow et al., GUS, *Artificial Intelligence* 8(2), 1977; reject option, Chow, IRE Trans. 1957).

## Layout and debugging

Keep everything in `SKILL.md` until it outgrows a single read, then split the overflow into referenced files — progressive disclosure ([Anthropic, Equipping agents for the real world with Agent Skills](https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills)).

Debug against the model on real tasks ([Lex Fridman Podcast #452](https://lexfridman.com/dario-amodei-transcript/) — Amanda Askell segment, chapters Talking to Claude and Prompt engineering). Have the model write its observed mistakes and successful approaches into the Skill; on a misfire, ask what went wrong before patching. Write each rule from inside the model's seat — where would a literal reader misread it or stall — and close the loop with the counterfactual question:

> What could I have said that would make you not make that error? Write that out as an instruction

## Sync and verification

On add, rename, split, or retirement, update `name`, every index the collection keeps (each index entry carrying the same trigger wording as the `description`), and every `grep` match; run the collection's validator when it ships one. Before finishing, fetch each linked source and diff every block quote in `SKILL.md` against the original.

When this file's conventions drift from stock Skills, surface the drift and confirm the retrofit before editing stock.
