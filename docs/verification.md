# Verify the built workbench and packages

Use Node 22+ (CI currently uses Node 24), Chromium, and a separate install of the pinned browser tool. The library has no runtime dependencies.

~~~sh
qa_dir="$(mktemp -d)"
npm install --prefix "$qa_dir" --ignore-scripts playwright@1.62.1
"$qa_dir/node_modules/.bin/playwright" install chromium
npm test
npm run build
npm run pack
(cd artifacts && sha256sum --check SHA256SUMS)
NODE_PATH="$qa_dir/node_modules" npm run test:browser
~~~

Use `CHROMIUM_PATH` to select a compatible local Chromium. The static build embeds the exact source from `SOURCE_SHA`, `GITHUB_SHA`, or the checkout; compare that marker with the intended revision, not just the display version. `working-tree` never proves a deployed build.

| Layer | Regression evidence |
| --- | --- |
| Semantics | All eight keyboard paths; range input commits; timer start/pause/reset/complete and bounded attributes |
| Choreography | Signal light settlement, intermediate brake angles, door positions, drive and regen geometry; state stays separate |
| Mobile | 390 px gallery and each leaf route, touch drive or door, reduced-motion snap |
| Host integration | Scoped event log, authored demo links, reset and no external requests required |
| Archives | Nine tarballs install offline, correct registrations, stable-release digest verification separate |
| Hosted | Source-specific Actions and deployed static files; native alert panels separately from scans |

When reporting a failure, keep the route, expected state plus actual event, exact source, and which browser input was used. A viewport screenshot is not a substitute for an event or archive assertion. See [Accessibility](accessibility.md), [Dependency policy](dependency-policy.md), and [Release](release.md).
