---
name: open-from-day-one
disable-model-invocation: true
description: "Shape a project so a stranger on a clean machine can build, run, change, release, and take it over without asking you: README, one-step build, self-testing code, CONTRIBUTING, changelog, semver, license, bus factor. Use when starting a repo, open-sourcing one, or auditing what your departure would strand."
---

# Open From Day One

Set each piece up once so a stranger on a clean machine can build, test, change, and release without asking you.

1. **[Be open from day one](https://producingoss.com/en/setting-tone.html#be-open-from-day-one)** (Fogel): keep repo, tracker, docs, and decisions in standard public formats from commit one.
2. **[Make a README](https://makeareadme.com/)** (Guo): state what it does, requirements, install/run steps with examples, maintenance status, and contact channel on the front page.
3. **[One-step build](https://www.joelonsoftware.com/2000/08/09/the-joel-test-12-steps-to-better-code/)** (Spolsky, step 2): reduce clean checkout to runnable/shippable artifact to a single command, tested on a clean machine.
4. **[Self-testing code](https://martinfowler.com/bliki/SelfTestingCode.html)** (Fowler): provide one command that runs the suite and pins every non-trivial behavior.
   > Our attitude is to assume that any non-trivial code without tests is broken.
5. **[CONTRIBUTING](https://docs.github.com/en/communities/setting-up-your-project-for-healthy-contributions/setting-guidelines-for-repository-contributors)** (GitHub): document how to file issues, open PRs, and pass review checks.
6. **[Keep a Changelog](https://keepachangelog.com/en/1.1.0/)** (Lacan): track incoming work under `Unreleased` and promote dated entries at release, highlighting deprecations and breaking changes.
7. **[Semantic Versioning 2.0.0](https://semver.org/spec/v2.0.0.html)** (Preston-Werner): encode compatibility in `MAJOR.MINOR.PATCH`; treat published versions as immutable.
8. **[License](https://choosealicense.com/no-permission/)** (GitHub): commit `LICENSE` before accepting any outside contribution so reuse rights stay clear.
9. **[Bus factor](https://en.wikipedia.org/wiki/Bus_factor)**: document release/ops steps and eliminate single-maintainer bottlenecks.
