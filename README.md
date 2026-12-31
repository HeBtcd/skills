# skills

[English](README.md) / [简体中文](README.zh-CN.md)

Engineering decision checklists in plain Markdown: rewrite laws, compiler passes, fault tolerance, profiling, module boundaries, and spec control.

* Systems and correctness: [`algebraize`](skills/algebraize/SKILL.md) (rewrite laws, congruence, CRDTs), [`compiler-engineering`](skills/compiler-engineering/SKILL.md) (IR shape, nanopasses, translation validation), [`let-it-crash`](skills/let-it-crash/SKILL.md) (fail-fast, error kernels, supervision), [`performance-engineering`](skills/performance-engineering/SKILL.md) (back-of-the-envelope, profiling, Amdahl), [`primitives`](skills/primitives/SKILL.md) (abstraction barriers, minimal capabilities), [`reconstruct`](skills/reconstruct/SKILL.md) (source recovery, migrations, retention)
* Evidence, metrics, and scope: [`fitness-functions`](skills/fitness-functions/SKILL.md) (acceptance checks, metric gaming), [`is-this-a-thing`](skills/is-this-a-thing/SKILL.md) (prior art, attribution), [`pin`](skills/pin/SKILL.md) (approved scope baseline), [`research-to-production`](skills/research-to-production/SKILL.md) (comparing options on real inputs), [`show-your-math`](skills/show-your-math/SKILL.md) (Chesterton's fence, Fermi bounds, false precision), [`slim`](skills/slim/SKILL.md) (safe deletion, Hyrum's Law), [`what-is-your-taste`](skills/what-is-your-taste/SKILL.md) (explicit assumptions, reversible defaults)
* Writing and shipping: [`for-the-audience`](skills/for-the-audience/SKILL.md) (standalone docs, ADRs, handoffs), [`open-from-day-one`](skills/open-from-day-one/SKILL.md) (clean-room install, release, recovery), [`play-it-back`](skills/play-it-back/SKILL.md) (goal restatement, XY problems), [`hebtcd-skill-creator`](skills/hebtcd-skill-creator/SKILL.md) (editing these notes)

## Usage

Read [`skills/`](skills/) directly as Markdown (also published at [hexson.dev/skills](https://hexson.dev/skills)), or load them into an agent harness as `SKILL.md` files. Only [`fitness-functions`](skills/fitness-functions/SKILL.md) and [`is-this-a-thing`](skills/is-this-a-thing/SKILL.md) allow automatic discovery; the rest are manual-only.

```sh
# Optional: sync into a local harness
npx skills add HeBtcd/skills

# Optional: Claude Code plugin layout
claude plugin marketplace add HeBtcd/skills
claude plugin install skills@hebtcd
```

```sh
npm test
```

[hexson.dev/skills](https://hexson.dev/skills) · [`AGENTS.md`](AGENTS.md) · [`loadout`](https://github.com/HeBtcd/loadout) · [`lambda-ray`](https://github.com/HeBtcd/lambda-ray/tree/main/skills/lambda-ray) · [MIT](LICENSE)
