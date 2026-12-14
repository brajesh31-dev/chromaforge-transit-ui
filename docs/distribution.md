# Distribution channels

Version 1.0.0 in the manifests is a build input, not evidence of publication.

| Channel | Verify separately |
| --- | --- |
| GitHub Pages | Open the public workbench and all eight leaf routes, and compare its version.json to the intended SHA. |
| Local package archives | Run npm run pack and confirm all nine SHA-256 entries; use the browser suite's offline installs. |
| GitHub Release | Verify the new tag and ten checksum-bearing assets on the Releases page. |
| GitHub Packages | Verify all exact versions and integrity with authorized credentials. |
| npmjs.com | Verify names and exact versions in the public registry before claiming installability. No public npm publication is asserted here. |
| CDN or shadcn | No published CDN, registry template, or shadcn installation is asserted. |
