# Component API

Every leaf registers one browser custom element; the umbrella registers all eight. Property assignment updates local state without emitting. All user events are called `transit-change`, bubble, and cross the shadow boundary.

| Custom element | Public state and methods | Event detail |
| --- | --- | --- |
| `chromaforge-signal-interlock` | `active: boolean` | `{active, aspect}` |
| `chromaforge-arrival-repeater` | `minutes: 0–99` | `{minutes}` |
| `chromaforge-brake-dial` | `value: 0–100` | `{value}` |
| `chromaforge-route-diverter` | `route: north, center, or south` | `{route}` |
| `chromaforge-dwell-timer` | `duration: 1–120; seconds, running; start(), pause(), reset()` | `{seconds, running, reason}` |
| `chromaforge-door-cycle` | `open: boolean` | `{open}` |
| `chromaforge-platform-selector` | `platform: 1–4` | `{platform}` |
| `chromaforge-traction-meter` | `effort: −100 to 100; mode (read-only)` | `{effort, mode}` |

Brake and Traction continuously preview while the range moves and emit on commit. Dwell Timer start, pause, reset and completion emit a `reason`; setting its duration resets silently. The shape of the detail belongs to the specific source component. These are local visual values, not safety or permission decisions.

## Check the correct boundary

The properties are intended for client-side hydration after registration. A label, pressed state or range value is the canonical visible state; drawing transforms can be in motion. A custom event originating in the element is an in-browser state notification, not a dispatch or hardware authorization. A host should match on both tag and expected payload: a `value` belongs to the brake dial, while `effort` and `mode` belong to traction.

The [dispatch-log example](../examples/dispatch-log/index.html) scopes its listener to three components, records at most eight entries, and renders with text nodes. See [authoring callbacks](authoring.md) for teardown and the [manifest](../custom-elements.json) for tooling.
