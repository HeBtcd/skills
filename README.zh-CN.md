# skills

[English](README.md) / [简体中文](README.zh-CN.md)

24 个 `SKILL.md` 工作流定义，按 Claude Code 插件市场（`.claude-plugin`）与 `npx skills` 仓库布局打包。

* [`skills/`](skills/)：`algebraize`、`axiomatize`、`compiler-engineering`、`decouple`、`deep-research`、`for-the-audience`、`hebtcd-skill-creator`、`is-this-a-thing`、`let-it-crash`、`open-from-day-one`、`performance-engineering`、`pin`、`plain-language`、`play-it-back`、`primitives`、`prove-it-wrong`、`reconstruct`、`review-the-pr`、`show-your-math`、`slim`、`straight-answer`、`what-are-we-assuming`、`when-in-rome`、`write-the-docs`
* 清单：[`.claude-plugin/marketplace.json`](.claude-plugin/marketplace.json)、[`.claude-plugin/plugin.json`](.claude-plugin/plugin.json)
* 显式触发：[`write-the-docs`](skills/write-the-docs/SKILL.md) 设置 `disable-model-invocation: true`，按类型加载 [`references/`](skills/write-the-docs/references/) 模板
* [`review-the-pr`](skills/review-the-pr/SKILL.md) 与 [`prove-it-wrong`](skills/prove-it-wrong/SKILL.md) 要求引用改动行号与复现输入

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
