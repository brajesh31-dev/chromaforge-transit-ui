# Architecture: state first, drawing second

Chromaforge Transit UI is a static workbench and an ES-module library. The umbrella imports eight modules and registers their tags. Each leaf contains its element, native controls, state and inline visual layers; the standalone HTML demonstrates just that leaf. There is no shared runtime dependency, backend, vehicle connection, or application-level permissions model.

```mermaid
flowchart LR
  H[Gallery HTML] --> U[Umbrella module]
  E[Stand-alone demo or host] --> L[Single leaf import]
  U --> L
  L --> S[Shadow root with controls]
  S --> V[Validate and update local state]
  V --> T[Text and semantic state]
  V --> A[SVG and CSS visual response]
  V --> C[Committed transit-change]
  C --> O[An embedding host]
```

## State and motion lifetimes

| Mechanism | Owner | State behavior |
| --- | --- | --- |
| Discrete controls | Element instance | A boolean, route, minute count or platform is validated and reflected in text as input succeeds |
| Range instruments | Native range and element | Preview is continuous; native commitment emits. The brake needle can lag and settle, but the value remains the range's numeric state |
| Dwell timer | Element instance | Start/pause/reset/complete are lifecycle transitions. Timer work is canceled when disconnected; no global clock is shared |
| Animation | SVG/CSS and a brake frame loop | Drawing responds to state, then settles. Decorative stages never enforce access or logic |
| Host listener | Application | Receives a composed event; owns any retention or interpretation, without controlling infrastructure |

```mermaid
stateDiagram-v2
  [*] --> Ready
  Ready --> Holding: Start
  Holding --> Paused: Pause
  Paused --> Holding: Resume
  Holding --> Complete: Time reaches zero
  Paused --> Ready: Reset
  Holding --> Ready: Reset
  Complete --> Ready: Reset
```

Programmatic property assignment generally hydrates appearance without a user event. Dwell methods are actions; see the [API](components.md). Do not build a host feedback loop that rewrites values on every frame or assumes the composed event is an authorization signal.

## Build and package boundaries

The static builder stages gallery, SVG, docs, and each standalone demo under a repository subpath, with exact source in `version.json`. An archive contains only the intended umbrella or leaf plus its applicable license; packing does not run a browser or claim remote publication. The published source tag and archive digests are checked separately from deploy state. The [verification guide](verification.md) and [release gates](release.md) explain those boundaries.
