# Traction Meter

A signed range with separate animated drive and regeneration beams.

## Try it

[Live standalone demo](https://brajesh31-dev.github.io/chromaforge-transit-ui/traction-meter/)

Focus the range and move from Home through zero to End. The label differentiates REGEN, neutral and DRIVE without requiring the colored beam.

## Embed it

Serve JavaScript over HTTP. If you copied this module beside your page, use:

~~~html
<script type="module" src="./traction-meter.js"></script>
<chromaforge-traction-meter></chromaforge-traction-meter>
~~~

For bundlers choose the independent package `@brajesh31-dev/chromaforge-transit-ui-traction-meter` or the umbrella subpath `@brajesh31-dev/chromaforge-transit-ui/traction-meter`, not both. See the [installation guide](https://github.com/brajesh31-dev/chromaforge-transit-ui/blob/main/docs/installation.md) for checksum and scoped registry guidance.

## State and callbacks

Set or read `effort` from −100 to 100; `mode` is derived and read-only. A native input commitment emits `{effort,mode}`. The meter renders a visual intent, not an engineering measure. Listen to the bubbling composed `transit-change` event on the component or nearest relevant host. See the [complete API](https://github.com/brajesh31-dev/chromaforge-transit-ui/blob/main/docs/components.md) and [accessibility checklist](https://github.com/brajesh31-dev/chromaforge-transit-ui/blob/main/docs/accessibility.md). Original art and code by Brajesh Kumar; [MIT](LICENSE).
