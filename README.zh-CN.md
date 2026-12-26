# skills

[English](README.md) / [简体中文](README.zh-CN.md)

这套技能库包含 24 个面向编程助手的 [Skill](skills/)。每份文件都说明适用场景、执行步骤和完成前要核对的证据。

## 试用代码审查

打开 [review-the-pr](skills/review-the-pr/SKILL.md)，让助手读取待审查的改动。可以直接引用文件，也可以安装后调用。

> 用 review-the-pr 审查这次改动。每个阻塞问题都要指出改动行，给出失败输入，说明改动前的行为。单独列出无法验证的部分。

逐条对照代码差异或可复现的测试。只有风格偏好的意见不应阻止合入。

## 安装

在 Claude Code 中添加[插件市场](.claude-plugin/marketplace.json)并安装[插件](.claude-plugin/plugin.json)。

```sh
claude plugin marketplace add HeBtcd/skills
claude plugin install skills@hebtcd
```

使用 skills CLI 时，可交互选择技能和目标客户端。

```sh
npx skills add HeBtcd/skills
```

在支持 `disable-model-invocation: true` 的客户端中，带此标记的技能需手动调用。例如，[write-the-docs](skills/write-the-docs/SKILL.md) 会根据要写的 README、设计文档、决策记录、变更日志或独立文章，只读取对应的一份[参考文档](skills/write-the-docs/references/)。

## 技能索引

| 任务 | 技能 |
| --- | --- |
| 澄清需求 | [play-it-back](skills/play-it-back/SKILL.md)、[what-are-we-assuming](skills/what-are-we-assuming/SKILL.md)、[pin](skills/pin/SKILL.md) |
| 查证资料和术语 | [deep-research](skills/deep-research/SKILL.md)、[is-this-a-thing](skills/is-this-a-thing/SKILL.md) |
| 验证信息能否还原 | [reconstruct](skills/reconstruct/SKILL.md) |
| 确定系统必须提供的能力 | [primitives](skills/primitives/SKILL.md) |
| 设计系统 | [axiomatize](skills/axiomatize/SKILL.md)、[algebraize](skills/algebraize/SKILL.md)、[decouple](skills/decouple/SKILL.md)、[compiler-engineering](skills/compiler-engineering/SKILL.md)、[let-it-crash](skills/let-it-crash/SKILL.md) |
| 实现和测量 | [when-in-rome](skills/when-in-rome/SKILL.md)、[performance-engineering](skills/performance-engineering/SKILL.md)、[show-your-math](skills/show-your-math/SKILL.md) |
| 审查代码和复现问题 | [review-the-pr](skills/review-the-pr/SKILL.md)、[prove-it-wrong](skills/prove-it-wrong/SKILL.md)、[slim](skills/slim/SKILL.md)、[open-from-day-one](skills/open-from-day-one/SKILL.md) |
| 解释决策和撰写文档 | [for-the-audience](skills/for-the-audience/SKILL.md)、[plain-language](skills/plain-language/SKILL.md)、[straight-answer](skills/straight-answer/SKILL.md)、[write-the-docs](skills/write-the-docs/SKILL.md) |
| 维护本技能库 | [hebtcd-skill-creator](skills/hebtcd-skill-creator/SKILL.md) |

[lambda-ray 技能](https://github.com/HeBtcd/lambda-ray/tree/main/skills/lambda-ray) 在独立仓库维护，需单独安装。

## 检查本地插件

在仓库根目录核对技能目录和插件清单。已安装 Claude Code 时还可运行 `claude plugin validate . --strict`。

```sh
git ls-files 'skills/*/SKILL.md'
python -c "import json,pathlib; p=pathlib.Path; files=json.loads(p('.claude-plugin/plugin.json').read_text())['skills']; assert len(files)==len(set(files))==24 and all((p(d)/'SKILL.md').is_file() for d in files)"
```

[MIT](LICENSE)
