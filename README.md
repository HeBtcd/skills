# skills

[English](README.md) / [简体中文](README.zh-CN.md)

Skills packaged as a Claude Code plugin marketplace (`.claude-plugin`) and `npx skills` repository.

* [`skills/`](skills/): `algebraize`, `compiler-engineering`, `fitness-functions`, `for-the-audience`, `hebtcd-skill-creator`, `is-this-a-thing`, `let-it-crash`, `open-from-day-one`, `performance-engineering`, `pin`, `play-it-back`, `primitives`, `reconstruct`, `research-to-production`, `show-your-math`, `slim`, `what-is-your-taste`
* Manifests: [`.claude-plugin/marketplace.json`](.claude-plugin/marketplace.json), [`.claude-plugin/plugin.json`](.claude-plugin/plugin.json)
* [`fitness-functions`](skills/fitness-functions/SKILL.md) and [`is-this-a-thing`](skills/is-this-a-thing/SKILL.md) support automatic discovery. Invoke the other skills manually.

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
