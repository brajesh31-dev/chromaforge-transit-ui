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

## Existing release baseline

The [v1.0.0 release](https://github.com/brajesh31-dev/chromaforge-transit-ui/releases/tag/v1.0.0) contains the umbrella plus eight leaf tarballs and a checksum file. Use those immutable downloads for pinned evaluation. The repository's published Packages gate uses a separate authenticated workflow with registry integrity and exact install checks. A later docs/Pages update should leave all versioned contents and published packages unchanged.

A self-hosted browser example can use the full source at the release tag or unpack the relevant module from a leaf archive. Keep its license with the copy. No GitHub-backed CDN or alternative registry is required for existing users.
