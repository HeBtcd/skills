---
name: open-from-day-one
disable-model-invocation: true
description: "Shape a project so a stranger on a clean machine can build, run, change, release, and take it over without asking you: README, one-step build, self-testing code, CONTRIBUTING, changelog, semver, license, bus factor. Use when starting a repo, open-sourcing one, or auditing what your departure would strand."
---

# Open From Day One

Let a stranger build, test, change, release, and take over. Nine moments.

1. **[Be open from day one](https://producingoss.com/en/setting-tone.html#be-open-from-day-one)** (Fogel): keep repo, issue tracking, docs, and decisions discoverable in standard locations, or record why a repo is private or scoped.
2. **[Make a README](https://makeareadme.com/)** (Guo): let a stranger see purpose, prerequisites, an install or run example, and maintenance status without reading source.
3. **[One-step build](https://www.joelonsoftware.com/2000/08/09/the-joel-test-12-steps-to-better-code/)** (Spolsky, step 2): make checkout produce a runnable or shippable artifact in one command. Try it in a clean environment and open the resulting artifact. If a dependency is missing, say where setup stopped.
4. **[Self-testing code](https://martinfowler.com/bliki/SelfTestingCode.html)** (Fowler): pin every non-trivial behavior behind one suite command. Break a behavior a downstream user depends on and check whether the suite notices.
   > Our attitude is to assume that any non-trivial code without tests is broken.
5. **[CONTRIBUTING](https://docs.github.com/en/communities/setting-up-your-project-for-healthy-contributions/setting-guidelines-for-repository-contributors)** (GitHub): document issue filing, PR opening, and review checks when outside contributions are expected.
6. **[Keep a Changelog](https://keepachangelog.com/en/1.1.0/)** (Lacan): track incoming work under `Unreleased`; promote dated entries at release, flagging deprecations and breaking changes.
7. **[Semantic Versioning 2.0.0](https://semver.org/spec/v2.0.0.html)** (Preston-Werner): encode compatibility in `MAJOR.MINOR.PATCH`; keep published versions immutable.
8. **[License](https://choosealicense.com/no-permission/)** (GitHub): commit `LICENSE` before any outside contribution.
9. **[Bus factor](https://en.wikipedia.org/wiki/Bus_factor)**: document build, release, and recovery steps and flag single-maintainer bottlenecks so another person or future maintainer on a fresh machine can ship without tribal knowledge.
