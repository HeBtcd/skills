---
name: open-from-day-one
disable-model-invocation: true
description: "Shape a project so a stranger on a clean machine can build, run, change, release, and take it over without asking you: README, one-step build, self-testing code, CONTRIBUTING, changelog, semver, license, bus factor. Use when starting a repo, open-sourcing one, or auditing what your departure would strand."
---

# Open From Day One

Let a stranger build, test, change, release, and take over. Nine moments.

1. **[Be open from day one](https://producingoss.com/en/setting-tone.html#be-open-from-day-one)** (Fogel): publish repo, tracker, docs, and decisions in standard formats from commit one. Passes when all four public at commit one.
2. **[Make a README](https://makeareadme.com/)** (Guo): put purpose, requirements, install/run steps with examples, maintenance status, and contact channel on front page. Passes when all five present.
3. **[One-step build](https://www.joelonsoftware.com/2000/08/09/the-joel-test-12-steps-to-better-code/)** (Spolsky, step 2): make checkout produce a runnable/shippable artifact in one command. Passes when clean-machine transcript shows one command and artifact.
4. **[Self-testing code](https://martinfowler.com/bliki/SelfTestingCode.html)** (Fowler): pin every non-trivial behavior behind one suite command. Passes when one command runs the suite; every non-trivial behavior has a test.
   > Our attitude is to assume that any non-trivial code without tests is broken.
5. **[CONTRIBUTING](https://docs.github.com/en/communities/setting-up-your-project-for-healthy-contributions/setting-guidelines-for-repository-contributors)** (GitHub): document issue filing, PR opening, and review checks. Passes when CONTRIBUTING covers all three.
6. **[Keep a Changelog](https://keepachangelog.com/en/1.1.0/)** (Lacan): track incoming work under `Unreleased`; promote dated entries at release, flagging deprecations and breaking changes. Passes when `Unreleased` exists; releases are dated; deprecations and breaking changes are flagged.
7. **[Semantic Versioning 2.0.0](https://semver.org/spec/v2.0.0.html)** (Preston-Werner): encode compatibility in `MAJOR.MINOR.PATCH`; keep published versions immutable. Passes when tags match semver; no published artifact changes.
8. **[License](https://choosealicense.com/no-permission/)** (GitHub): commit `LICENSE` before any outside contribution. Passes when `LICENSE` predates the first outside contribution.
9. **[Bus factor](https://en.wikipedia.org/wiki/Bus_factor)**: document release/ops steps and remove single-maintainer bottlenecks. Passes when two maintainers can release using docs alone.
