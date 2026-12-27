---
name: open-from-day-one
disable-model-invocation: true
description: "Shape a project so a stranger on a clean machine can build, run, change, release, and take it over without asking you: README, one-step build, self-testing code, CONTRIBUTING, changelog, semver, license, bus factor. Use when starting a repo, open-sourcing one, or auditing what your departure would strand."
---

# Open From Day One

Let a stranger build, test, change, release, and take over. Nine moments.

1. **[Be open from day one](https://producingoss.com/en/setting-tone.html#be-open-from-day-one)** (Fogel): keep repo, issue tracking, docs, and decisions discoverable in standard locations, or record why a repo is private or scoped. Passes when those four locations are discoverable or explicitly scoped out.
2. **[Make a README](https://makeareadme.com/)** (Guo): let a stranger see purpose, prerequisites, an install or run example, and maintenance status without reading source. Passes when a cold reader can grasp what the project does and run it from the README alone.
3. **[One-step build](https://www.joelonsoftware.com/2000/08/09/the-joel-test-12-steps-to-better-code/)** (Spolsky, step 2): make checkout produce a runnable or shippable artifact in one command. Passes when a clean-environment or CI run shows the command and artifact, or names the environment blocker.
4. **[Self-testing code](https://martinfowler.com/bliki/SelfTestingCode.html)** (Fowler): pin every non-trivial behavior behind one suite command. Passes when one command runs the suite; every non-trivial behavior has a test.
   > Our attitude is to assume that any non-trivial code without tests is broken.
5. **[CONTRIBUTING](https://docs.github.com/en/communities/setting-up-your-project-for-healthy-contributions/setting-guidelines-for-repository-contributors)** (GitHub): document issue filing, PR opening, and review checks when outside contributions are expected; mark N/A on solo repos rather than adding boilerplate. Passes when outside-contributor repos cover all three, or solo repos mark it N/A.
6. **[Keep a Changelog](https://keepachangelog.com/en/1.1.0/)** (Lacan): track incoming work under `Unreleased`; promote dated entries at release, flagging deprecations and breaking changes. Passes when `Unreleased` exists; releases are dated; deprecations and breaking changes are flagged.
7. **[Semantic Versioning 2.0.0](https://semver.org/spec/v2.0.0.html)** (Preston-Werner): encode compatibility in `MAJOR.MINOR.PATCH`; keep published versions immutable. Passes when tags match semver; no published artifact changes.
8. **[License](https://choosealicense.com/no-permission/)** (GitHub): commit `LICENSE` before any outside contribution. Passes when `LICENSE` predates the first outside contribution.
9. **[Bus factor](https://en.wikipedia.org/wiki/Bus_factor)**: document build, release, and recovery steps and flag single-maintainer bottlenecks so another person or future maintainer on a fresh machine can ship without tribal knowledge. Passes when release and recovery steps are runnable from docs alone, or remaining single-owner risks are named.
