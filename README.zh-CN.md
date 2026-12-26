# skills

[English](README.md) / [简体中文](README.zh-CN.md)

供 Claude Code 与 `skills` CLI 使用的 22 个 Markdown 编程助手技能，按实际任务阶段分类组织。

* [`skills/`](skills/) 覆盖澄清需求（`play-it-back`、`pin`）、查证资料（`deep-research`）、系统设计（`axiomatize`、`decouple`）、实现度量、PR 审查与技术文档撰写
* 通过[插件市场](.claude-plugin/marketplace.json)和[插件清单](.claude-plugin/plugin.json)接入 Claude Code，或用 `npx skills` 按需安装到其他客户端
* 控制上下文体积：[`write-the-docs`](skills/write-the-docs/SKILL.md) 等技能标记了 `disable-model-invocation: true`，按文档类型只加载 [`references/`](skills/write-the-docs/references/) 中对应的一份模板
* 代码审查（[`review-the-pr`](skills/review-the-pr/SKILL.md)）与问题复现（`prove-it-wrong`）要求给出改动行和失败输入，不凭风格偏好阻断合入

## 快速开始

需要 Claude Code 或 Node.js（`npx skills`）：

```sh
claude plugin marketplace add HeBtcd/skills
claude plugin install skills@hebtcd
# 或交互选择技能安装到其他编程助手：
npx skills add HeBtcd/skills
```

在本地仓库核对技能目录与插件清单：

```sh
git ls-files 'skills/*/SKILL.md'
claude plugin validate . --strict
```

更多规范见 [`AGENTS.md`](AGENTS.md) 与 [`hebtcd-skill-creator`](skills/hebtcd-skill-creator/SKILL.md)；[`lambda-ray` 技能](https://github.com/HeBtcd/lambda-ray/tree/main/skills/lambda-ray) 在独立仓库维护。[MIT](LICENSE)。
