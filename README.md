# skills

[English](README.md) / [简体中文](README.zh-CN.md)

20 `SKILL.md` workflows packaged as a Claude Code plugin marketplace (`.claude-plugin`) and `npx skills` repository.

* [`skills/`](skills/): `algebraize`, `axiomatize`, `compiler-engineering`, `decouple`, `fitness-functions`, `for-the-audience`, `hebtcd-skill-creator`, `is-this-a-thing`, `let-it-crash`, `open-from-day-one`, `performance-engineering`, `pin`, `play-it-back`, `primitives`, `reconstruct`, `research-to-production`, `show-your-math`, `slim`, `what-is-your-taste`, `when-in-rome`
* Manifests: [`.claude-plugin/marketplace.json`](.claude-plugin/marketplace.json), [`.claude-plugin/plugin.json`](.claude-plugin/plugin.json)
* Manual invocation: all 20 skills set `disable-model-invocation: true`
* [`primitives`](skills/primitives/SKILL.md) and [`reconstruct`](skills/reconstruct/SKILL.md) load branch procedures under `references/`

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
