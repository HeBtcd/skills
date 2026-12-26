# skills

[English](README.md) / [简体中文](README.zh-CN.md)

Collection of 22 markdown skills for coding agents (Claude Code and `skills` CLI), organized around the moment a task needs structure.

* Covers the dev loop in [`skills/`](skills/): clarifying specs (`play-it-back`, `pin`), checking claims (`deep-research`), system design (`axiomatize`, `decouple`), implementation, PR review, and plain-language docs
* Packages as a Claude Code marketplace ([`.claude-plugin/marketplace.json`](.claude-plugin/marketplace.json)) and plugin ([`.claude-plugin/plugin.json`](.claude-plugin/plugin.json)), or installs per-skill via `npx skills`
* Keeps prompt context small: skills like [`write-the-docs`](skills/write-the-docs/SKILL.md) use `disable-model-invocation: true` and pull in only the matching template under [`references/`](skills/write-the-docs/references/)
* Pairs code review ([`review-the-pr`](skills/review-the-pr/SKILL.md)) and bug reproduction (`prove-it-wrong`) with concrete line citations and failing inputs before blocking a patch

## Getting Started

Requires Claude Code or Node.js (`npx skills`):

```sh
claude plugin marketplace add HeBtcd/skills
claude plugin install skills@hebtcd
# or install selected skills for other agents:
npx skills add HeBtcd/skills
```

Verify tracked skills match the plugin manifest from a checkout:

```sh
git ls-files 'skills/*/SKILL.md'
claude plugin validate . --strict
```

See [`AGENTS.md`](AGENTS.md), [`hebtcd-skill-creator`](skills/hebtcd-skill-creator/SKILL.md), and the separate [`lambda-ray` skill](https://github.com/HeBtcd/lambda-ray/tree/main/skills/lambda-ray). [MIT](LICENSE).
