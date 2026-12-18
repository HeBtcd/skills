<img src="assets/poster.svg" alt="HeBtcd Skills">

# HeBtcd Skills

Reusable engineering and communication skills for AI coding agents (Claude Code, Codex, Cursor, OpenCode), compiled under Three-Rung Progressive Disclosure: canonical concept links, sharp pre-AI primary tuning forks, and branch files under `references/`.

## Install

**Claude Code plugin**

```sh
claude plugin marketplace add HeBtcd/skills && claude plugin install skills@hebtcd
```

**Any agent harness**

```sh
npx skills add HeBtcd/skills
```

## Skills

| Skill | Use when |
|---|---|
| [algebraize](skills/algebraize/SKILL.md) | Interrogating a problem for exploitable algebraic structure, or auditing claimed laws before building on them. |
| [axiomatize](skills/axiomatize/SKILL.md) | Founding a project's principles from use-case coordinates and compiling axioms into invariants. |
| [compiler-engineering](skills/compiler-engineering/SKILL.md) | Designing IRs, structuring passes, licensing transformations, or building a backend. |
| [decouple](skills/decouple/SKILL.md) | Deciding where boundaries go, auditing hidden coupling in a dependency structure, or judging whether a layer earns its place. |
| [deep-research](skills/deep-research/SKILL.md) | Settle technical decisions with primary-source production evidence. |
| [for-the-audience](skills/for-the-audience/SKILL.md) | Turning scattered discussion into a self-contained document for readers who were not in the room. |
| [hebtcd-skill-creator](skills/hebtcd-skill-creator/SKILL.md) | Creating or restructuring a skill in this repo. |
| [is-this-a-thing](skills/is-this-a-thing/SKILL.md) | Tracing an idea to the name it already has, or checking an attribution before repeating it. |
| [lambda-ray](https://github.com/HeBtcd/lambda-ray/tree/main/skills/lambda-ray/SKILL.md) | Modeling domains in types, keeping state essential, keeping dependency matrices lower-triangular, and pushing effects to the edges (lives in lambda-ray). |
| [let-it-crash](skills/let-it-crash/SKILL.md) | Auditing failure paths for detection, error kernels, supervision bounds, and restart limits. |
| [open-from-day-one](skills/open-from-day-one/SKILL.md) | Making a repo buildable, testable, and handoff-ready for a stranger. |
| [performance-engineering](skills/performance-engineering/SKILL.md) | Estimating, profiling, or proving a performance cost or speedup. |
| [pin](skills/pin/SKILL.md) | Pinning confirmed chat excerpts into a single-file closed-world baseline, superseding conflicts, or auditing plans for unconfirmed scope. |
| [plain-language](skills/plain-language/SKILL.md) | Cutting jargon and bloat from specs, instructions, or UI copy. |
| [play-it-back](skills/play-it-back/SKILL.md) | Replaying the real goal before acting on a short, vague, or solution-shaped ask. |
| [prove-it-wrong](skills/prove-it-wrong/SKILL.md) | Trying to falsify your own diagnosis or plan before trusting it. |
| [review-the-pr](skills/review-the-pr/SKILL.md) | Reviewing a huge diff or sweeping a codebase for a defect class. |
| [show-your-math](skills/show-your-math/SKILL.md) | Defending or recording where a number, default, or estimate came from. |
| [slim](skills/slim/SKILL.md) | Shrinking a bloated artifact or failing repro to its minimum core. |
| [straight-answer](skills/straight-answer/SKILL.md) | Answering a challenged judgment at its strongest or stripping defensiveness and padding from a reply. |
| [what-are-we-assuming](skills/what-are-we-assuming/SKILL.md) | Aligning real intent before acting, handling vague/XY prompts, or surfacing hidden premises in a plan. |
| [when-in-rome](skills/when-in-rome/SKILL.md) | Writing code in an existing repo that already has its own conventions. |
| [write-the-docs](skills/write-the-docs/SKILL.md) | Drafting or syncing a README, design doc, ADR, changelog, or standalone thread writeup (`references/*.md`). |

## License

[MIT](LICENSE)
