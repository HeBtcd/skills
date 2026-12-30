---
name: open-from-day-one
disable-model-invocation: true
description: "Check whether a newcomer can install, test, release, and recover a project."
---

# Open From Day One

Start from what an unfamiliar user or maintainer should be able to do. Choose the applicable checks below. For an existing release, test the artifact users actually receive. For a new project, establish the smallest working path from a clean checkout.

## Release checklist

- [ ] **Discover.** From the public or intended entry page, find the purpose, prerequisites, support status, issue tracker, and a runnable example. Check links with the intended reader's access.
- [ ] **Install and run.** Follow the documented commands in a clean environment. Build or install from the declared dependencies, run the example, and inspect its output. Add any missing prerequisites to the setup path.
- [ ] **Catch a regression.** Run the documented test command on the working build. In an isolated copy, break a behavior a downstream user relies on and verify the relevant test fails. Restore the behavior and run it again.
- [ ] **Contribute.** When accepting contributions, verify a newcomer can find the contribution terms, reproduce review checks, and locate where to propose a change.
- [ ] **Distribute.** Verify the license and redistribution rights for code and bundled assets. Inspect the release contents for secrets, private inputs, machine-specific paths, and missing runtime files.
- [ ] **Upgrade.** Compare the public contract with the last release. Document breaking changes, deprecations, and migration steps in the [changelog](https://keepachangelog.com/en/1.1.0/). Follow the project's versioning policy and keep released versions immutable.
- [ ] **Recover.** From the release instructions alone, rehearse rebuilding the release and restoring the last known good state in isolation. Identify any access or knowledge held by a single maintainer.

A successful run includes the expected result. A command that exits cleanly but produces an unusable artifact fails the check. Fix what you can and rerun the affected path. Report remaining blockers and untested steps, including the first point where a newcomer would get stuck. Publishing requires separate authorization.
