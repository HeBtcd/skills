# skills

[English](README.md) / [简体中文](README.zh-CN.md)

24 `SKILL.md` workflows packaged as a Claude Code plugin marketplace (`.claude-plugin`) and `npx skills` repository.

* [`skills/`](skills/): `algebraize`, `axiomatize`, `compiler-engineering`, `decouple`, `deep-research`, `for-the-audience`, `hebtcd-skill-creator`, `is-this-a-thing`, `let-it-crash`, `open-from-day-one`, `performance-engineering`, `pin`, `plain-language`, `play-it-back`, `primitives`, `prove-it-wrong`, `reconstruct`, `review-the-pr`, `show-your-math`, `slim`, `straight-answer`, `what-are-we-assuming`, `when-in-rome`, `write-the-docs`
* Manifests: [`.claude-plugin/marketplace.json`](.claude-plugin/marketplace.json), [`.claude-plugin/plugin.json`](.claude-plugin/plugin.json)
* Manual-invocation flag: [`write-the-docs`](skills/write-the-docs/SKILL.md) sets `disable-model-invocation: true` and references templates under [`references/`](skills/write-the-docs/references/)
* [`review-the-pr`](skills/review-the-pr/SKILL.md) and [`prove-it-wrong`](skills/prove-it-wrong/SKILL.md) require line citations and failing inputs

## Getting Started

Claude Code or Node.js (`npx skills`):

```sh
claude plugin marketplace add HeBtcd/skills
claude plugin install skills@hebtcd
# or per-skill install:
npx skills add HeBtcd/skills
```

```sh
git ls-files 'skills/*/SKILL.md'
claude plugin validate . --strict
```

[`AGENTS.md`](AGENTS.md) · [`hebtcd-skill-creator`](skills/hebtcd-skill-creator/SKILL.md) · [`lambda-ray` skill](https://github.com/HeBtcd/lambda-ray/tree/main/skills/lambda-ray) · [MIT](LICENSE)
