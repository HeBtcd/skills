<img src="asset/poster.svg">

# Skills

Reusable methods for coding agents, organized by the moment you reach for them. Each skill is a folder with a `SKILL.md`: the name and description state when the skill triggers, and the body grounds each method in its original primary source with verbatim quotations.

Two self-check skills are model-invoked (`straight-answer` and `prove-it-wrong`): their failure modes are silent and they add no extra turn to the conversation. Every other skill sets `disable-model-invocation: true` and runs only when you call it.

## Install

No installer needed. Copy any skill folder into your agent's skills directory:

```sh
cp -r skills/is-this-a-thing ~/.claude/skills/     # Claude Code
cp -r skills/is-this-a-thing ~/.agents/skills/   # agents-compatible harnesses
cp -r skills/is-this-a-thing .devin/skills/      # Devin
```

Or manage the collection with [skill-loadout](https://github.com/HeBtcd/skill-loadout).

## The moments

**The request isn't clear yet**

| Skill | Use when |
|---|---|
| [read-between-the-lines](skills/read-between-the-lines/SKILL.md) | a short, vague, or corrective message leaves intent and scope unspoken — infer from context and check the repo before asking |
| [give-me-options](skills/give-me-options/SKILL.md) | you genuinely need to ask: frame a small set of concrete options that unblocks the choice |
| [play-it-back](skills/play-it-back/SKILL.md) | you want to restate the goal and problem so the user can confirm or correct them before work starts |
| [what-are-we-assuming](skills/what-are-we-assuming/SKILL.md) | a plan or judgment rests on unstated assumptions — or the request itself might be an XY problem |
| [be-more-ambitious](skills/be-more-ambitious/SKILL.md) | a prompt reads like a dry checklist of deliverables — raise its altitude, depth, or range |

**Look before you build**

| Skill | Use when |
|---|---|
| [is-this-a-thing](skills/is-this-a-thing/SKILL.md) | an idea, rule, or mechanism probably already has an established name and literature |
| [deep-research](skills/deep-research/SKILL.md) | an important decision needs real production war stories and primary evidence, not generic summaries |
| [when-in-rome](skills/when-in-rome/SKILL.md) | you are adding code to an existing repo — match the house conventions instead of inventing your own |

**Design decisions**

| Skill | Use when |
|---|---|
| [functional-programming](skills/functional-programming/SKILL.md) | modeling state so invalid states cannot be constructed, keeping core logic pure, or isolating decisions likely to change |
| [let-it-crash](skills/let-it-crash/SKILL.md) | designing failure contracts: who owns each check, where input is parsed, and what should fail fast |
| [performance-engineering](skills/performance-engineering/SKILL.md) | something is too slow or allocation-heavy, a workload's cost needs modeling, or a speedup claim needs proof |
| [open-from-day-one](skills/open-from-day-one/SKILL.md) | shaping a repo or artifact that must be able to go public or change hands at any moment — nothing stuck to your machine, your head, or your accounts |

**Delivering to people**

| Skill | Use when |
|---|---|
| [write-the-docs](skills/write-the-docs/SKILL.md) | writing or editing a README, design doc, module doc, or decision record |
| [for-the-audience](skills/for-the-audience/SKILL.md) | turning messy work notes or a review thread into a clean document for an audience that was not in the room |
| [plain-language](skills/plain-language/SKILL.md) | tightening text that is too long, jargon-heavy, or overwrought without changing what it means |
| [managing-up](skills/managing-up/SKILL.md) | reporting back or escalating a decision to someone who delegated the work and did not watch every step |
| [show-your-math](skills/show-your-math/SKILL.md) | defending a number, timeout, or default by showing the formula and separating math from policy |

**Trust but verify**

| Skill | Use when |
|---|---|
| [review-the-pr](skills/review-the-pr/SKILL.md) | reviewing or signing off on agent-written PRs where code arrives faster than a human can read line by line |
| [straight-answer](skills/straight-answer/SKILL.md) | checking a reply before sending so it attacks the real point, drops defensive filler, and matches its evidence |
| [prove-it-wrong](skills/prove-it-wrong/SKILL.md) | testing a conclusion you talked yourself into — try to break it before you ship it |
| [slim](skills/slim/SKILL.md) | simplifying a bloated design or proving how much of an artifact can be deleted without breaking its checks |

**Meta**

| Skill | Use when |
|---|---|
| [skill-creator](skills/skill-creator/SKILL.md) | creating, splitting, renaming, or retiring a skill |

## Sources and verification

Every block quote in a `SKILL.md` is verbatim from the linked source, with omitted words marked `[...]`. The link sits in the sentence that introduces the quote — or at the first quote in a run that shares one source — plus a pinpoint (chapter, section, page, or timestamp) when the source is long. Fetch the link to check the quote against the original.

## License

[MIT](LICENSE)
