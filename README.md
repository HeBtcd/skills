# skills

[English](README.md) / [简体中文](README.zh-CN.md)

A collection of 24 skills for coding agents. Each [skill](skills/) describes when to use it, how to work through the task and what evidence to check before finishing.

## Try one on a pull request

Open [review-the-pr](skills/review-the-pr/SKILL.md) and give your agent a diff it can read. You can use the file directly or invoke the installed skill.

> Use review-the-pr to review this diff. For every blocking issue, cite the changed line, show a failing input and explain what worked before. List anything you couldn't verify.

Check that each reported regression follows from the diff or a reproducible test. A suggested style change alone should never block the patch.

## Install

For Claude Code, add the [marketplace](.claude-plugin/marketplace.json) and install the [plugin](.claude-plugin/plugin.json).

```sh
claude plugin marketplace add HeBtcd/skills
claude plugin install skills@hebtcd
```

For clients supported by the skills CLI, select the skills and targets interactively.

```sh
npx skills add HeBtcd/skills
```

Invoke skills marked `disable-model-invocation: true` explicitly in clients that support this flag. For example, [write-the-docs](skills/write-the-docs/SKILL.md) selects one [reference](skills/write-the-docs/references/) for a README, design doc, decision record, changelog or standalone writeup. The other formats stay out of that task's context.

## Skill index

| Task | Skills |
| --- | --- |
| Clarify the request | [play-it-back](skills/play-it-back/SKILL.md), [what-are-we-assuming](skills/what-are-we-assuming/SKILL.md), [pin](skills/pin/SKILL.md) |
| Check sources and terminology | [deep-research](skills/deep-research/SKILL.md), [is-this-a-thing](skills/is-this-a-thing/SKILL.md) |
| Verify what can be reconstructed | [reconstruct](skills/reconstruct/SKILL.md) |
| Define what a system must provide | [primitives](skills/primitives/SKILL.md) |
| Design a system | [axiomatize](skills/axiomatize/SKILL.md), [algebraize](skills/algebraize/SKILL.md), [decouple](skills/decouple/SKILL.md), [compiler-engineering](skills/compiler-engineering/SKILL.md), [let-it-crash](skills/let-it-crash/SKILL.md) |
| Implement and measure | [when-in-rome](skills/when-in-rome/SKILL.md), [performance-engineering](skills/performance-engineering/SKILL.md), [show-your-math](skills/show-your-math/SKILL.md) |
| Review and reproduce | [review-the-pr](skills/review-the-pr/SKILL.md), [prove-it-wrong](skills/prove-it-wrong/SKILL.md), [slim](skills/slim/SKILL.md), [open-from-day-one](skills/open-from-day-one/SKILL.md) |
| Explain a decision | [for-the-audience](skills/for-the-audience/SKILL.md), [plain-language](skills/plain-language/SKILL.md), [straight-answer](skills/straight-answer/SKILL.md), [write-the-docs](skills/write-the-docs/SKILL.md) |
| Maintain this collection | [hebtcd-skill-creator](skills/hebtcd-skill-creator/SKILL.md) |

The [lambda-ray skill](https://github.com/HeBtcd/lambda-ray/tree/main/skills/lambda-ray) lives in its own repository and is installed separately.

## Check the local plugin

From the repository root, compare the tracked skill folders with the plugin manifest. If you have Claude Code, run `claude plugin validate . --strict` as well.

```sh
git ls-files 'skills/*/SKILL.md'
python -c "import json,pathlib; p=pathlib.Path; files=json.loads(p('.claude-plugin/plugin.json').read_text())['skills']; assert len(files)==len(set(files))==24 and all((p(d)/'SKILL.md').is_file() for d in files)"
```

[MIT](LICENSE)
