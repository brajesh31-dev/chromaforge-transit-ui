# Dwell Timer

An in-browser countdown with ready, holding, paused, and completed states.

## Try it

[Live standalone demo](https://brajesh31-dev.github.io/chromaforge-transit-ui/dwell-timer/)

Start, pause, and reset via visible buttons. Try a one-second duration: completion emits once; the output remains useful without the indicator ring.

## Embed it

Serve JavaScript over HTTP. If you copied this module beside your page, use:

~~~html
<script type="module" src="./dwell-timer.js"></script>
<chromaforge-dwell-timer></chromaforge-dwell-timer>
~~~

For bundlers choose the independent package `@brajesh31-dev/chromaforge-transit-ui-dwell-timer` or the umbrella subpath `@brajesh31-dev/chromaforge-transit-ui/dwell-timer`, not both. See the [installation guide](https://github.com/brajesh31-dev/chromaforge-transit-ui/blob/main/docs/installation.md) for checksum and scoped registry guidance.

## State and callbacks

Configure `duration` in 1–120 seconds. Read `seconds` and `running`; use `start()`, `pause()`, or `reset()` as actions. The event reports `{seconds,running,reason}`. This UI timer is not an operational schedule. Listen to the bubbling composed `transit-change` event on the component or nearest relevant host. See the [complete API](https://github.com/brajesh31-dev/chromaforge-transit-ui/blob/main/docs/components.md) and [accessibility checklist](https://github.com/brajesh31-dev/chromaforge-transit-ui/blob/main/docs/accessibility.md). Original art and code by Brajesh Kumar; [MIT](LICENSE).
