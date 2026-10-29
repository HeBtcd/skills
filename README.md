<img src="asset/poster.svg">

# Skills

## Install

```sh
claude plugin marketplace add HeBtcd/skills && claude plugin install skills@hebtcd
```

```sh
cp -r skills/is-this-a-thing ~/.claude/skills/    # or copy a folder: Claude Code
cp -r skills/is-this-a-thing ~/.agents/skills/  # agents-compatible harnesses
```

## The moments

**The request needs work**

| Skill | Use when |
|---|---|
| [read-between-the-lines](skills/read-between-the-lines/SKILL.md) | a vague or corrective message — infer intent from context before asking |
| [give-me-options](skills/give-me-options/SKILL.md) | you must ask — a few concrete options, not an open question |
| [play-it-back](skills/play-it-back/SKILL.md) | restate the goal and problem so the user can correct them |
| [what-are-we-assuming](skills/what-are-we-assuming/SKILL.md) | unstated assumptions — or the request is an XY problem |
| [be-more-ambitious](skills/be-more-ambitious/SKILL.md) | the prompt is a dry deliverables checklist |

**Before you decide or build**

| Skill | Use when |
|---|---|
| [is-this-a-thing](skills/is-this-a-thing/SKILL.md) | the idea probably already has a name and a literature — check before building from scratch |
| [deep-research](skills/deep-research/SKILL.md) | the decision needs war stories and primary sources, not summaries |

**Writing code**

| Skill | Use when |
|---|---|
| [when-in-rome](skills/when-in-rome/SKILL.md) | adding code to a repo that already has conventions |
| [functional-programming](skills/functional-programming/SKILL.md) | make invalid states unrepresentable; keep core logic pure |
| [let-it-crash](skills/let-it-crash/SKILL.md) | design or audit error handling: who owns each check, what fails fast |
| [open-from-day-one](skills/open-from-day-one/SKILL.md) | the repo must be able to go public or change hands at any time |

**Improving what exists**

| Skill | Use when |
|---|---|
| [performance-engineering](skills/performance-engineering/SKILL.md) | too slow, too many allocations, or a speedup claim that needs proof |
| [slim](skills/slim/SKILL.md) | simplify a design or minimize a failing repro; prove what can be deleted without breaking checks |

**Someone has to read this**

| Skill | Use when |
|---|---|
| [write-the-docs](skills/write-the-docs/SKILL.md) | a README, design doc, module doc, or task record |
| [for-the-audience](skills/for-the-audience/SKILL.md) | messy notes or a thread into a doc for people who weren't in the room |
| [plain-language](skills/plain-language/SKILL.md) | text too long or jargon-heavy — tighten without changing meaning |
| [managing-up](skills/managing-up/SKILL.md) | reporting back to someone who delegated the work |
| [show-your-math](skills/show-your-math/SKILL.md) | defending a number — formula shown, math separated from policy |

**Checking the output**

| Skill | Use when |
|---|---|
| [review-the-pr](skills/review-the-pr/SKILL.md) | signing off on agent-written code that outpaces human review |
| [straight-answer](skills/straight-answer/SKILL.md) | check a reply before sending: real point, no filler, matches evidence |
| [prove-it-wrong](skills/prove-it-wrong/SKILL.md) | a conclusion you talked yourself into — try to break it first |

**This collection has a gap**

| Skill | Use when |
|---|---|
| [hebtcd-skill-creator](skills/hebtcd-skill-creator/SKILL.md) | create, split, rename, or retire a skill |

## License

[MIT](LICENSE)
