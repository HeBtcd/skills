<img src="asset/poster.svg">

# Skills

## Install

```sh
claude plugin marketplace add HeBtcd/skills && claude plugin install skills@hebtcd
```

```sh
cp -r skills/is-this-a-thing ~/.claude/skills/ # or copy a folder: Claude Code
cp -r skills/is-this-a-thing ~/.agents/skills/ # agents-compatible harnesses
```

## The moments

| Skill | Description |
|---|---|
| [play-it-back](skills/play-it-back/SKILL.md) | Restate the user's goal and the problem behind it, inferring the unspoken from context and workspace before asking, and offer concrete options when only the user can choose. Use when a request is short, vague, or corrective, or the user asks for options (give me options). |
| [what-are-we-assuming](skills/what-are-we-assuming/SKILL.md) | Examine the assumptions a judgment or plan depends on. Use when premises go unstated, when a judgment is challenged, or when the request itself may be a solution rather than the problem (XY problem). |
| [is-this-a-thing](skills/is-this-a-thing/SKILL.md) | Find the established name and original source of a concept, rule, or practice. Use when an idea may already exist under a standard name, including before writing a new Skill or building an unfamiliar capability from scratch. |
| [deep-research](skills/deep-research/SKILL.md) | Find decision-relevant evidence such as field reports, real-world failure cases, and tested alternatives where generic summaries fall short. Use when standard recommendations fail to settle an important decision, or the question is what happens in production — postmortems, incident reports, real failures. |
| [when-in-rome](skills/when-in-rome/SKILL.md) | Match the nearest existing implementations and the house style before writing new code in a codebase that already has conventions. Use when adding a feature, function, test, or file to an established repository. |
| [functional-programming](skills/functional-programming/SKILL.md) | Model a domain so its illegal states cannot be constructed — functional-programming discipline. Use when a domain model has many variants or illegal states to rule out, when an implicit state machine hides in scattered flags or optional fields, when code mixes pure logic with I/O, when a rewrite must preserve semantics, or the user asks for FP style. |
| [let-it-crash](skills/let-it-crash/SKILL.md) | Design or review failure-path contracts and ownership. Use when deciding who owns a check, auditing error handling, or checking whether a breach could pass unnoticed. |
| [open-from-day-one](skills/open-from-day-one/SKILL.md) | Keep a repo or artifact ready to go public or change hands at any moment: a stranger on a clean machine can build, run, change, release, and take it over without asking you. Use when shaping a project, checking repo hygiene, or preparing work for outsiders or future maintainers. |
| [performance-engineering](skills/performance-engineering/SKILL.md) | Model a workload's cost, profile it, and prove claimed speedups. Use when something is too slow or allocation-heavy, when a workload's cost must be modeled, or when a claimed speedup needs proof. |
| [slim](skills/slim/SKILL.md) | Simplify an artifact from the design down: a smaller decomposition, a smaller replacement, or a measured share of removable parts. Use when something is bloated: slim it, cut it down, simplify it, or minimize a failing repro. |
| [show-your-math](skills/show-your-math/SKILL.md) | Derive quantities and defaults from constraints, separating derivation from calibration and preference. Use when a number or default needs defending, or the user asks to see the working (show your work). |
| [write-the-docs](skills/write-the-docs/SKILL.md) | Write or edit project documentation. Use when writing a README, design doc, or module doc. |
| [for-the-audience](skills/for-the-audience/SKILL.md) | Turn messy working materials into a self-contained document for a reader who was not in the room — including a handoff to another agent or person with none of your context. Use when threads, notes, or review back-and-forth must become a document. |
| [plain-language](skills/plain-language/SKILL.md) | Shorten and clarify text in plain language while preserving its exact meaning. Use when text is too long, jargon-dense, or overwrought for its reader, such as specs, instructions, docs, or UI copy. |
| [managing-up](skills/managing-up/SKILL.md) | Report finished work or escalate a decision to a delegator who did not follow the work. Use when an agent reports back or decides whether to interrupt, batch, or escalate. |
| [review-the-pr](skills/review-the-pr/SKILL.md) | Code review for agent-written pull requests: machines verify what they can, context checks cover what the diff cannot carry, and a person signs the risk. Use when asked to review, approve, or sign off on a PR produced faster than anyone can read, or when the reviewer is also an agent. |
| [straight-answer](skills/straight-answer/SKILL.md) | Argue against the user's position fairly and answer criticism without straw-manning, padding, or mis-calibrated commitment. Use when an agent argues against the user's position, answers criticism, drafts an objection or caveat, or a reply reads defensive, padded or mis-calibrated. |
| [prove-it-wrong](skills/prove-it-wrong/SKILL.md) | Stop proving yourself right: try to break the claim until it fails or earns trust. Use when a fix 'should work' but was never run, or an agent has convinced itself by piling up supporting reasons — not for auditing other people's work. |
| [hebtcd-skill-creator](skills/hebtcd-skill-creator/SKILL.md) | Write or refactor a Skill. Use when creating, splitting, renaming or pruning one. |

## License

[MIT](LICENSE)
