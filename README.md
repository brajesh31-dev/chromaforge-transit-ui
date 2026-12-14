# Chromaforge Transit UI

![Chromaforge Transit UI: layered cel art of a late-night train and illuminated signals](docs/visuals/transit-hero.svg)

**Eight moving instruments for a fictional night service.** The signal relay flashes and latches, the brake needle settles on a damped spring, and the door leaves slide around a warm threshold. These are working native Web Components, not ambient loops or real transit software.

[Live workbench](https://brajesh31-dev.github.io/chromaforge-transit-ui/) · [Quickstart](#quickstart) · [Technical documentation](docs/README.md) · [Distribution](docs/distribution.md)

| **8 controls** | **9 package manifests** | **No runtime dependency** | **MIT** |
| --- | --- | --- | --- |
| Independent demos | Eight leaves and one umbrella | Browser-native modules | Original code and art |

## Instrument rack

| Instrument | Interaction | Live | Independent package |
| --- | --- | --- | --- |
| [Signal Interlock](signal-interlock/README.md) | A relay flash and lever lead the change from hold to clear. | [Try it](https://brajesh31-dev.github.io/chromaforge-transit-ui/signal-interlock/) | `@brajesh31-dev/chromaforge-transit-ui-signal-interlock` |
| [Arrival Repeater](arrival-repeater/README.md) | A split-flap display and short phosphor scan follow each minute update. | [Try it](https://brajesh31-dev.github.io/chromaforge-transit-ui/arrival-repeater/) | `@brajesh31-dev/chromaforge-transit-ui-arrival-repeater` |
| [Brake Dial](brake-dial/README.md) | A damped gauge needle follows the brake pressure set on a native range. | [Try it](https://brajesh31-dev.github.io/chromaforge-transit-ui/brake-dial/) | `@brajesh31-dev/chromaforge-transit-ui-brake-dial` |
| [Route Diverter](route-diverter/README.md) | Select a junction and see the track light travel behind the lever. | [Try it](https://brajesh31-dev.github.io/chromaforge-transit-ui/route-diverter/) | `@brajesh31-dev/chromaforge-transit-ui-route-diverter` |
| [Dwell Timer](dwell-timer/README.md) | Start, pause, and reset a live countdown. A ring follows the remaining time. | [Try it](https://brajesh31-dev.github.io/chromaforge-transit-ui/dwell-timer/) | `@brajesh31-dev/chromaforge-transit-ui-dwell-timer` |
| [Door Cycle](door-cycle/README.md) | Opposing leaves slide around a warm illuminated threshold. | [Try it](https://brajesh31-dev.github.io/chromaforge-transit-ui/door-cycle/) | `@brajesh31-dev/chromaforge-transit-ui-door-cycle` |
| [Platform Selector](platform-selector/README.md) | A backlit mechanical carriage travels between four platform numbers. | [Try it](https://brajesh31-dev.github.io/chromaforge-transit-ui/platform-selector/) | `@brajesh31-dev/chromaforge-transit-ui-platform-selector` |
| [Traction Meter](traction-meter/README.md) | A signed range drives a shuttle from regeneration through neutral to drive. | [Try it](https://brajesh31-dev.github.io/chromaforge-transit-ui/traction-meter/) | `@brajesh31-dev/chromaforge-transit-ui-traction-meter` |

## Motion studies

![Vector studies of staged signal relay, route lever and door leaves](docs/visuals/choreography.svg)

*Original illustrations, not screenshots.* Input moves separate visual layers: contact light follows the relay, route glow follows the lever, and the needle can overshoot before settling. The same operations are usable through native keyboard and touch controls. Read [choreography](docs/choreography.md) and [accessibility](docs/accessibility.md).

## Quickstart

Serve the HTML over HTTP. The live Pages module tracks the preview, not an immutable release.

~~~html
<script type="module" src="https://brajesh31-dev.github.io/chromaforge-transit-ui/brake-dial/brake-dial.js"></script>
<chromaforge-brake-dial></chromaforge-brake-dial>
~~~

For offline use, run `npm run pack` then install a checksum-verified archive:

~~~sh
npm install ./artifacts/brajesh31-dev-chromaforge-transit-ui-brake-dial-1.0.0.tgz
~~~

~~~js
import '@brajesh31-dev/chromaforge-transit-ui-brake-dial';
const dial = document.querySelector('chromaforge-brake-dial');
dial.addEventListener('transit-change', e => console.log(e.detail.value));
~~~

[Install any leaf or umbrella](docs/installation.md) · [API details](docs/components.md) · [Authoring callbacks](docs/authoring.md).

## Documentation

| Learn | Build with it | Maintain |
| --- | --- | --- |
| [Doc index](docs/README.md) | [Architecture](docs/architecture.md) | [Verification](docs/verification.md) |
| [Motion choreography](docs/choreography.md) | [Keyboard, touch and reduced motion](docs/accessibility.md) | [Release checklist](docs/release.md) |
| [Install and compare channels](docs/installation.md) | [Custom Elements Manifest](custom-elements.json) | [Support](SUPPORT.md) · [Security](SECURITY.md) · [Contributing](CONTRIBUTING.md) |

Use Node 22+ and Playwright/Chromium for verification. Local packing does not establish remote publication. Verify [GitHub Releases](https://github.com/brajesh31-dev/chromaforge-transit-ui/releases), [GitHub Packages](https://github.com/brajesh31-dev/chromaforge-transit-ui/packages) and npmjs.com independently.

Original artwork and code © 2026 [Brajesh Kumar](https://github.com/brajesh31-dev). [MIT](LICENSE) · [Provenance](NOTICE).
