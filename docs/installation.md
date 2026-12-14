# Installation

## Browser modules

Serve from an HTTP site, or load a reviewed module URL. Pages development previews track their deployed SHA rather than acting as immutable sources.

~~~html
<script type="module" src="https://brajesh31-dev.github.io/chromaforge-transit-ui/door-cycle/door-cycle.js"></script>
<chromaforge-door-cycle></chromaforge-door-cycle>
~~~

## Independent archives

Run npm run pack in a Node 22+ checkout and verify the checksums before installation. The umbrella registers all eight; an independent leaf registers only one.

~~~sh
(cd artifacts && sha256sum --check SHA256SUMS)
npm install ./artifacts/brajesh31-dev-chromaforge-transit-ui-door-cycle-1.0.0.tgz
~~~

## Authenticated registry

Configure the GitHub Packages scoped registry and an authorized credential in environment or CI settings, never in source. Verify actual publication separately before choosing these eight install commands; each line is an independent choice.

~~~sh
npm install @brajesh31-dev/chromaforge-transit-ui-signal-interlock@1.0.0
npm install @brajesh31-dev/chromaforge-transit-ui-arrival-repeater@1.0.0
npm install @brajesh31-dev/chromaforge-transit-ui-brake-dial@1.0.0
npm install @brajesh31-dev/chromaforge-transit-ui-route-diverter@1.0.0
npm install @brajesh31-dev/chromaforge-transit-ui-dwell-timer@1.0.0
npm install @brajesh31-dev/chromaforge-transit-ui-door-cycle@1.0.0
npm install @brajesh31-dev/chromaforge-transit-ui-platform-selector@1.0.0
npm install @brajesh31-dev/chromaforge-transit-ui-traction-meter@1.0.0
~~~

For the umbrella use @brajesh31-dev/chromaforge-transit-ui. Public npm and GitHub Packages are separate channels; see [distribution](distribution.md).
