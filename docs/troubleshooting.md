# Troubleshooting Chromaforge Transit UI

| Symptom | What to check |
| --- | --- |
| Control exists in markup but has no behavior | Serve over HTTP, inspect the module path/MIME, and wait for the matching custom element definition |
| Works locally but not under GitHub Pages | Compare `version.json` and use relative paths appropriate to the project subpath |
| All eight tags register in a single-item demo | Check whether the import resolves to the umbrella instead of the leaf package or subpath |
| Looking at the range value but no event fires | Changing a property is silent; Brake and Traction preview while moving and emit when the native input commits |
| Needle lags but readout changes correctly | Normal mode draws through a spring; the numeric value remains authoritative |
| Needle or door jumps | Reduced motion is probably on, which deliberately removes decorative interpolation |
| Dwell holds while paused | Remaining seconds are a pause snapshot. Reset returns to the selected duration; completion happens only after a running hold |
| Install says not found | Check scope, pinned version, and authorized GitHub Packages credential. Do not assume the public npm registry mirrors it |
| Browser test cannot find Playwright | Set `NODE_PATH` to the separately installed QA tooling or follow [Verification](verification.md) |

For support include the route, commit or release, browser, keyboard/touch path, motion setting, and observed text/event. Don't upload credentials or real operating examples. If the problem is security-sensitive, follow [Security](../SECURITY.md).
