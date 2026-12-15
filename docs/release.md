# Release gates

This is the gate for a future, authorized tag, not instructions to rerun v1.0.0. Pages can redeploy maintenance changes without creating a new release. The existing package/tag version is not changed by this work.

1. **Identify exact source.** Record main's full SHA and confirm that all nine manifests agree on the new version. Ensure that only main remains after preserving unique work. Review open issues/PRs, Dependabot, CodeQL, native Secret Scanning and Malware independently.
2. **Verify the candidate.** Require exact-source CI, Pages, CodeQL, history secret scan and malware scan. Use the hosted revision marker and representative browser/asset requests. Run the local kit and nine offline installs to isolate package registration.
3. **Check archive contents.** Compare a checksum manifest covering all nine tarballs. Verify entrypoints, license, and expected assets; do not include source secrets, fixtures, or HTML pages in npm packages. Preserve original copyright notices.
4. **Publish only if authorized.** Dispatch the verified release workflow with new tag and expected full main SHA. The workflow rejects existing tags, requires four exact hosted workflows, and verifies scoped publication and installs independently. Do not use the GitHub Packages token against public npm.
5. **Verify externally.** Resolve the immutable tag, download and compare the nine tarballs and checksum file, and keep the authenticated registry integrity check or exact install evidence. Public npm, CDN and shadcn are not verified channels for this candidate unless separately established.

If a check is unverified, mark the actual gap, don't rewrite old release history and don't claim all channels are live. See [Verification](verification.md) and [Distribution](distribution.md).
