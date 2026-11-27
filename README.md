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
| [what-are-we-assuming](skills/moments/what-are-we-assuming/SKILL.md) | Aligning real intent before acting, handling vague/XY prompts, or surfacing hidden premises in a plan. |
| [straight-answer](skills/moments/straight-answer/SKILL.md) | Answering a challenged judgment at its strongest or stripping defensiveness and padding from a reply. |
| [deep-research](skills/moments/deep-research/SKILL.md) | Settling decisions with primary production evidence, or tracing concept names and quote attributions (`references/attribution.md`). |
| [when-in-rome](skills/moments/when-in-rome/SKILL.md) | Writing code in an existing repo that already has its own conventions. |
| [lambda-ray](https://github.com/HeBtcd/lambda-ray/tree/main/skills/lambda-ray/SKILL.md) | Modeling domains in types, keeping state essential, keeping dependency matrices lower-triangular, and pushing effects to the edges (lives in lambda-ray). |
| [let-it-crash](skills/moments/let-it-crash/SKILL.md) | Auditing failure paths for detection, error kernels, supervision bounds, and restart limits. |
| [open-from-day-one](skills/moments/open-from-day-one/SKILL.md) | Making a repo buildable, testable, and handoff-ready for a stranger. |
| [performance-engineering](skills/moments/performance-engineering/SKILL.md) | Estimating, profiling, or proving a performance cost or speedup. |
| [slim](skills/moments/slim/SKILL.md) | Shrinking a bloated artifact or failing repro to its minimum core. |
| [show-your-math](skills/moments/show-your-math/SKILL.md) | Defending or recording where a number, default, or estimate came from. |
| [write-the-docs](skills/moments/write-the-docs/SKILL.md) | Drafting or syncing a README, design doc, ADR, changelog, or standalone thread writeup (`references/*.md`). |
| [plain-language](skills/moments/plain-language/SKILL.md) | Cutting jargon and bloat from specs, instructions, or UI copy. |
| [review-the-pr](skills/moments/review-the-pr/SKILL.md) | Reviewing a huge diff or sweeping a codebase for a defect class. |
| [prove-it-wrong](skills/moments/prove-it-wrong/SKILL.md) | Trying to falsify your own diagnosis or plan before trusting it. |
| [axiomatize](skills/moments/axiomatize/SKILL.md) | Founding a project's principles from use-case coordinates and compiling axioms into invariants. |
| [hebtcd-skill-creator](skills/personal/hebtcd-skill-creator/SKILL.md) | Creating or restructuring a skill in this repo. |
| [roundtrip-harness](skills/roundtrip-harness/SKILL.md) | Non-invasive orthogonal verification harness and `assay` attestation gate for Figma-Unity Roundtrip. |

## License

[MIT](LICENSE)
