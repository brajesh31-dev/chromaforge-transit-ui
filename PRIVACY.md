# Privacy in the Chromaforge workbench

The eight modules run in the browser and do not implement sign-in, telemetry, storage, or background requests. Example values, the timer and the example dispatch log exist only on the page. Reloading clears them. Removing a component stops its timer or rendering work as documented; it does not erase state already captured by the host.

## What an integrator may see

The `transit-change` event bubbles beyond each shadow root. A host can observe the route, platform, time or gauge state and choose to store or forward it. The supplied example uses fictional choices and keeps a short in-memory list displayed as text. Do not wire state to tracking by default or store sensitive values from your application in URLs. The host is responsible for its own policy, retention and security.

## Hosted services

GitHub serves Pages, repository and package requests under its own privacy practices. Shields badges in the README are external images; they are not needed for the control gallery. For offline work, use local tagged assets and HTTP. Do not put tokens, live routes, or private logs in a support issue. See [Support](SUPPORT.md) and [Security](SECURITY.md).
