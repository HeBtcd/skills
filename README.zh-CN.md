# skills

[English](README.md) / [简体中文](README.zh-CN.md)

21 个 `SKILL.md` 工作流定义，按 Claude Code 插件市场（`.claude-plugin`）与 `npx skills` 仓库布局打包。

* [`skills/`](skills/)：`algebraize`、`axiomatize`、`compiler-engineering`、`decouple`、`deep-research`、`fitness-functions`、`for-the-audience`、`hebtcd-skill-creator`、`is-this-a-thing`、`let-it-crash`、`open-from-day-one`、`performance-engineering`、`pin`、`play-it-back`、`primitives`、`reconstruct`、`show-your-math`、`slim`、`what-are-we-assuming`、`what-is-your-taste`、`when-in-rome`
* 清单：[`.claude-plugin/marketplace.json`](.claude-plugin/marketplace.json)、[`.claude-plugin/plugin.json`](.claude-plugin/plugin.json)
* 手动触发：全部 21 个技能均设置 `disable-model-invocation: true`
* [`primitives`](skills/primitives/SKILL.md) 与 [`reconstruct`](skills/reconstruct/SKILL.md) 按分支加载 `references/` 下的子流程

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
