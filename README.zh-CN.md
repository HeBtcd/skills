# skills

[English](README.md) / [简体中文](README.zh-CN.md)

本仓库按 Claude Code 插件市场（`.claude-plugin`）与 `npx skills` 仓库布局打包。

* [`skills/`](skills/)：`algebraize`、`compiler-engineering`、`fitness-functions`、`for-the-audience`、`hebtcd-skill-creator`、`is-this-a-thing`、`let-it-crash`、`open-from-day-one`、`performance-engineering`、`pin`、`play-it-back`、`primitives`、`reconstruct`、`research-to-production`、`show-your-math`、`slim`、`what-is-your-taste`
* 清单：[`.claude-plugin/marketplace.json`](.claude-plugin/marketplace.json)、[`.claude-plugin/plugin.json`](.claude-plugin/plugin.json)
* [`fitness-functions`](skills/fitness-functions/SKILL.md) 和 [`is-this-a-thing`](skills/is-this-a-thing/SKILL.md) 支持自动调用，其余技能由用户手动调用。

## 快速开始

Claude Code 或 Node.js（`npx skills`）：

```sh
claude plugin marketplace add HeBtcd/skills
claude plugin install skills@hebtcd
# 或按需安装单个技能：
npx skills add HeBtcd/skills
```

```sh
git ls-files 'skills/*/SKILL.md'
claude plugin validate . --strict
```

[`AGENTS.md`](AGENTS.md) · [`hebtcd-skill-creator`](skills/hebtcd-skill-creator/SKILL.md) · [`lambda-ray` skill](https://github.com/HeBtcd/lambda-ray/tree/main/skills/lambda-ray) · [MIT](LICENSE)
