# Brake Dial

A native percentage range with an independently damped needle.

## Try it

[Live standalone demo](https://brajesh31-dev.github.io/chromaforge-transit-ui/brake-dial/)

Focus the range and press End. The readout goes to 100% immediately. In normal motion the needle travels through intermediate angles before settling; reduced motion snaps to the angle for the same numeric value.

## Embed it

Serve JavaScript over HTTP. If you copied this module beside your page, use:

~~~html
<script type="module" src="./brake-dial.js"></script>
<chromaforge-brake-dial></chromaforge-brake-dial>
~~~

For bundlers choose the independent package `@brajesh31-dev/chromaforge-transit-ui-brake-dial` or the umbrella subpath `@brajesh31-dev/chromaforge-transit-ui/brake-dial`, not both. See the [installation guide](https://github.com/brajesh31-dev/chromaforge-transit-ui/blob/main/docs/installation.md) for checksum and scoped registry guidance.

## State and callbacks

Read or set `value` in 0–100. The drawing can overshoot, but the committed `{value}` does not. A programmatic assignment is silent. Listen to the bubbling composed `transit-change` event on the component or nearest relevant host. See the [complete API](https://github.com/brajesh31-dev/chromaforge-transit-ui/blob/main/docs/components.md) and [accessibility checklist](https://github.com/brajesh31-dev/chromaforge-transit-ui/blob/main/docs/accessibility.md). Original art and code by Brajesh Kumar; [MIT](LICENSE).
