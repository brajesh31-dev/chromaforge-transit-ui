# Contributing to Chromaforge Transit UI

Chromaforge combines original cel visuals, semantic native inputs, and reusable leaf modules. A contribution should make one of those clearer without mixing decoration with program state. Read the [Code of Conduct](CODE_OF_CONDUCT.md) and [architecture](docs/architecture.md) first.

## Pick the smallest appropriate surface

| Change | Where to start | Evidence to include |
| --- | --- | --- |
| A keyboard or visual interaction | The existing leaf directory | Native input, text/event result, and same result under reduced motion |
| A drawing or motion fix | The specific component; use the existing choreography | A defined layer, original artwork rights, actual geometry, and no idle work |
| An install or build change | Manifest, pack or build script | Offline registration, exact exports, and static route verification |
| A docs change | The existing canonical guide | Working links, verified commands, and noted manual gaps |
| A report involving secrets or code scanning | [Security](SECURITY.md) | A private, non-sensitive report rather than a public patch description |

## Build, observe, and test

Use Node 22 or newer. Run `npm test`, `npm run build`, and `npm run pack`. Verify checksum output before using fixture archives, then run the Playwright suite using the separately installed QA environment in [Verification](docs/verification.md). Open the built workbench and one leaf from a static server. Use rounded desktop and 390 px touch behavior as explicit test surfaces rather than relying on a screenshot.

Trace an issue backwards from text or event to the validated local state. For motion, start with expected values and then look at visual stages. The Brake Dial should settle to the true value after a visible spring, but the headline value never overshoots. Dwell completion happens when local time reaches zero, not at the end of a CSS animation. Avoid tying a logical transition to decorative delay.

## A coherent review

Use one changed file per meaningful commit and continue until all required files are done. A single PR can contain those commits. Describe the instrument, expected outcome, affected input path (keyboard, touch, pointer or property), and observed result. Use fictional routes and values. Only include assets whose source and redistribution rights are known; do not remove existing license notices.

If a change shifts delivery, compare exact Pages source, original tag, and archive/API availability. Do not rewrite a release tag or public npm version to correct a mistake. Include **Not verified** for tests you couldn't run. See [Release gates](docs/release.md) and [Support](SUPPORT.md).
