# Verification

Use Node 22+ and a Chromium/Playwright tooling environment. No runtime install is needed.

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

Set CHROMIUM_PATH to an existing Chromium binary if needed. Inspect the actual root and all standalone routes at desktop and 390px touch emulation. Each leaf registration should remain isolated. Browser tests exercise semantic input and visual state separately so a pretty animation cannot mask a broken event. Verify remote channels and exact-hash Pages independently before treating a release as available.
