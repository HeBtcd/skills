# skills

[English](README.md) / [简体中文](README.zh-CN.md)

一组纯 Markdown 编写的工程决策检查单，覆盖代数重写定律、编译 pass、容错与监督、性能剖析、模块边界与一句话便签。

* 系统与正确性：[`algebraize`](skills/algebraize/SKILL.md)（重写定律、同余关系、CRDT）、[`compiler-engineering`](skills/compiler-engineering/SKILL.md)（IR 选型、nanopass、翻译验证）、[`let-it-crash`](skills/let-it-crash/SKILL.md)（快速失败、错误内核、监督树）、[`performance-engineering`](skills/performance-engineering/SKILL.md)（量级估算、profiling、Amdahl 定律）、[`primitives`](skills/primitives/SKILL.md)（抽象屏障、最小能力集）、[`reconstruct`](skills/reconstruct/SKILL.md)（溯源复原、迁移对照、数据留存）
* 证据、度量与范围：[`fitness-functions`](skills/fitness-functions/SKILL.md)（验收标准、指标失真）、[`is-this-a-thing`](skills/is-this-a-thing/SKILL.md)（既有术语与出处核查）、[`pin`](skills/pin/SKILL.md)（用一句话记下灵感）、[`research-to-production`](skills/research-to-production/SKILL.md)（真实输入下的方案对照）、[`show-your-math`](skills/show-your-math/SKILL.md)（切斯特顿栅栏、费米估算、虚假精度）、[`slim`](skills/slim/SKILL.md)（安全删减、Hyrum 定律）、[`what-is-your-taste`](skills/what-is-your-taste/SKILL.md)（显式假设、可逆默认值）
* 文档与交付：[`for-the-audience`](skills/for-the-audience/SKILL.md)（独立文档、ADR、交接说明）、[`open-from-day-one`](skills/open-from-day-one/SKILL.md)（洁净环境安装、发布与恢复）、[`play-it-back`](skills/play-it-back/SKILL.md)（目标复述、XY 问题）、[`hebtcd-skill-creator`](skills/hebtcd-skill-creator/SKILL.md)（修订本仓文档）

## 使用

可直接阅读 [`skills/`](skills/) 中的 Markdown（同步发布在 [hexson.dev/skills](https://hexson.dev/skills)），也可按 `SKILL.md` 布局接入各类 coding agent。仅 [`fitness-functions`](skills/fitness-functions/SKILL.md) 与 [`is-this-a-thing`](skills/is-this-a-thing/SKILL.md) 允许自动触发，其余均为手动调用。

```sh
# 可选：同步到本地 agent 目录
npx skills add HeBtcd/skills

# 可选：按 Claude Code 插件布局安装
claude plugin marketplace add HeBtcd/skills
claude plugin install skills@hebtcd
```

```sh
npm test
```

[hexson.dev/skills](https://hexson.dev/skills) · [`AGENTS.md`](AGENTS.md) · [`loadout`](https://github.com/HeBtcd/loadout) · [`lambda-ray`](https://github.com/HeBtcd/lambda-ray/tree/main/skills/lambda-ray) · [MIT](LICENSE)
