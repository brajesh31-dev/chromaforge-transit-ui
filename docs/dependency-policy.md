# Dependency and workflow policy

The delivered UI has no runtime package dependencies. Node builds static files, while Playwright is explicitly installed only in QA. Keep this separation: introducing a package in an instrument imposes cost on umbrella users and may break independent delivery.

## Review updates

Check the Dependabot issue queue and native advisories separately. Review workflow changes for pinned verified actions, trigger scope, credential persistence and permissions. A dependency request should explain which part of the project needs it and include uninstall or isolation alternatives. Test exact SHA CI, offline imports, local route paths, mobile native interaction and reduced-motion effects.

## Record security evidence

Use separate CodeQL and repository secret/malware workflows plus the corresponding GitHub alert panels where available. The history scan redacts detected values; never copy potential credentials into logs or tickets. ClamAV uses signed Ubuntu tooling and current official signature databases to scan the tracked source snapshot. These checks do not certify an artifact hosted elsewhere; use release digests, validate the source and release tag separately, and report anything unavailable.

Only publish when authorized and the gates in [release](release.md) pass. Do not mutate an existing tag; keep registry tokens outside the repository. Follow [Security](../SECURITY.md) when an alert needs investigation.
