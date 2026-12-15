# Chromaforge Transit UI

![Original cel illustration: a night train crossing an amber signal against layered station blue](docs/visuals/transit-hero.svg)

**Eight working Web Components with the feel of a hand-drawn night service.** A relay light confirms a semantic toggle, a split-flap passes a new minute, and a layered carriage moves between platforms. The artwork responds to a real native control. It never replaces a label, value, or state.

[![Live workbench](https://img.shields.io/badge/GitHub%20Pages-night%20service-234156)](https://brajesh31-dev.github.io/chromaforge-transit-ui/) [![GitHub release](https://img.shields.io/github/v/release/brajesh31-dev/chromaforge-transit-ui)](https://github.com/brajesh31-dev/chromaforge-transit-ui/releases) [![MIT](https://img.shields.io/badge/license-MIT-e6a64f)](LICENSE)

| 🎛️ Eight instruments | 📦 Nine existing package paths | 🎨 Original vector art | ♿ Native input |
| --- | --- | --- | --- |
| Standalone demos plus a workbench | One umbrella plus eight leaves | SVG and CSS layers, no stock media | Keyboard, touch, and reduced motion |

## Contents

- [🎛️ Instrument rack](#instrument-rack)
- [🎞️ Motion studies](#motion-studies)
- [⚡ Quickstart](#quickstart)
- [📦 Install and distribute](#install-and-distribute)
- [🧪 Verify and contribute](#verify-and-contribute)
- [🛟 Support and project terms](#support-and-project-terms)

## Instrument rack

| Instrument | Interaction | Live | Independent package |
| --- | --- | --- | --- |
| [Signal Interlock](signal-interlock/README.md) | A relay flash and lever lead the change from hold to clear. | [Try it](signal-interlock/index.html) | `@brajesh31-dev/chromaforge-transit-ui-signal-interlock` |
| [Arrival Repeater](arrival-repeater/README.md) | A split-flap display and short phosphor scan follow each minute update. | [Try it](arrival-repeater/index.html) | `@brajesh31-dev/chromaforge-transit-ui-arrival-repeater` |
| [Brake Dial](brake-dial/README.md) | A damped gauge needle follows the brake pressure set on a native range. | [Try it](brake-dial/index.html) | `@brajesh31-dev/chromaforge-transit-ui-brake-dial` |
| [Route Diverter](route-diverter/README.md) | Select a junction and see the track light travel behind the lever. | [Try it](route-diverter/index.html) | `@brajesh31-dev/chromaforge-transit-ui-route-diverter` |
| [Dwell Timer](dwell-timer/README.md) | Start, pause, and reset a live countdown. A ring follows the remaining time. | [Try it](dwell-timer/index.html) | `@brajesh31-dev/chromaforge-transit-ui-dwell-timer` |
| [Door Cycle](door-cycle/README.md) | Opposing leaves slide around a warm illuminated threshold. | [Try it](door-cycle/index.html) | `@brajesh31-dev/chromaforge-transit-ui-door-cycle` |
| [Platform Selector](platform-selector/README.md) | A backlit mechanical carriage travels between four platform numbers. | [Try it](platform-selector/index.html) | `@brajesh31-dev/chromaforge-transit-ui-platform-selector` |
| [Traction Meter](traction-meter/README.md) | A signed range drives a shuttle from regeneration through neutral to drive. | [Try it](traction-meter/index.html) | `@brajesh31-dev/chromaforge-transit-ui-traction-meter` |

## Motion studies

![Three vector plates: relay lever and lens, track diverter, and two door leaves around light](docs/visuals/choreography.svg)

These are original authored plates, not screenshots. The brake readout changes immediately; a damped spring catches up visually. The route tongue moves before the newly selected track accent fades in. The door leaves move independently from the light behind their seam. If the user reduces motion, the same value and event still work.

The [choreography guide](docs/choreography.md) explains interaction timing and the [architecture](docs/architecture.md) shows how a semantic event goes from a native control to a host. The [working dispatch-log example](examples/dispatch-log/index.html) demonstrates a host using that boundary without observing animation frames.

## Quickstart

Run a static server from the checkout, visit http://localhost:8000/, and try the [night service exercise](QUICKSTART.md). No backend or bundle is required for the source gallery.

~~~sh
python3 -m http.server 8000
~~~

For a single local component, keep its directory beside your HTML:

~~~html
<script type="module" src="./brake-dial/brake-dial.js"></script>
<chromaforge-brake-dial></chromaforge-brake-dial>
~~~

For an application using a bundler, import one umbrella subpath, or use the standalone package:

~~~js
import '@brajesh31-dev/chromaforge-transit-ui/brake-dial';
document.querySelector('chromaforge-brake-dial')
  .addEventListener('transit-change', e => console.log(e.detail.value));
~~~

## Install and distribute

| Route | Appropriate use |
| --- | --- |
| [Live Pages workbench](https://brajesh31-dev.github.io/chromaforge-transit-ui/) | Explore the current deployment, then check `version.json` if you need its revision |
| [GitHub Release](https://github.com/brajesh31-dev/chromaforge-transit-ui/releases/tag/v1.0.0) | Download tagged archives and verify `SHA256SUMS` |
| [GitHub Packages](https://github.com/brajesh31-dev/chromaforge-transit-ui/packages) | Install exact versions with an authorized scoped registry configuration |
| Local tarballs | Run `npm run pack`, then install offline to verify package boundaries |

The [installation guide](docs/installation.md) covers package names, local modules, credentials and offline use. Pages is not a package registry. Existing GitHub distributions do not imply public npm or a shadcn registry.

## Verify and contribute

Read the [documentation index](docs/README.md), [API reference](docs/components.md), [keyboard and motion guidance](docs/accessibility.md), and [verification guide](docs/verification.md). CI checks original interaction timing, standalone routes, and the installed registration surfaces. Maintainers should verify the exact source SHA and [distribution evidence](docs/distribution.md) independently. See [Contributing](CONTRIBUTING.md) and the [Code of Conduct](CODE_OF_CONDUCT.md) before opening a change.

## Support and project terms

These are fictional transit-themed UI demonstrators, **not hardware controls, real route planning, or operational safety software**. Report ordinary bugs through [Support](SUPPORT.md) and vulnerabilities via [Security](SECURITY.md). The UI operates locally; see [Privacy](PRIVACY.md) and [Limitations](DISCLAIMER.md).

Original artwork and code © 2026 [Brajesh Kumar](AUTHORS.md). [MIT License](LICENSE) · [Attribution](NOTICE).
