# Component API

Every leaf registers one browser custom element; the umbrella registers all eight. Property assignment updates local state without emitting. All user events are called `transit-change`, bubble, and cross the shadow boundary.

| Custom element | Public state and methods | Event detail |
| --- | --- | --- |
| `chromaforge-signal-interlock` | `active: boolean` | `{active, aspect}` |
| `chromaforge-arrival-repeater` | `minutes: 0–99` | `{minutes}` |
| `chromaforge-brake-dial` | `value: 0–100` | `{value}` |
| `chromaforge-route-diverter` | `route: north | center | south` | `{route}` |
| `chromaforge-dwell-timer` | `duration: 1–120; seconds, running; start(), pause(), reset()` | `{seconds, running, reason}` |
| `chromaforge-door-cycle` | `open: boolean` | `{open}` |
| `chromaforge-platform-selector` | `platform: 1–4` | `{platform}` |
| `chromaforge-traction-meter` | `effort: −100 to 100; mode (read-only)` | `{effort, mode}` |

Brake and Traction continuously preview while the range moves and emit on commit. Dwell Timer start, pause, reset and completion emit a `reason`; setting its duration resets silently. The shape of the detail belongs to the specific source component. These are local visual values, not safety or permission decisions.
