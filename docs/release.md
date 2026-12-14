# Release gates

1. Verify source structure, exact SHA static output, every isolated demo and nine independent install paths. Fix any open applicable issues, PRs, failing Actions or dependency alerts before release.
2. Check exact-main hosted CI and Pages. Open the workbench and all eight pages. Compare version.json against the expected SHA.
3. Dispatch the release workflow with the exact allowed SHA and version, after digital artifacts and package rights are verified. Never replace an existing release or tag.
4. Verify release checksums, nine GitHub Packages, and any public npm channel separately. A folder or workflow name is not release proof.
