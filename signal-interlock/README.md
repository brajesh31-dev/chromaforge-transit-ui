# Signal Interlock

A fictional Hold/Clear switch with a literal pressed state and a relay-driven lamp.

## Try it

[Live standalone demo](https://brajesh31-dev.github.io/chromaforge-transit-ui/signal-interlock/)

Tab to Clear signal and press Space. CLEAR appears immediately; the lever throws and the amber flash resolves to green under normal motion. Activate Hold signal to return.

## Embed it

Serve JavaScript over HTTP. If you copied this module beside your page, use:

~~~html
<script type="module" src="./signal-interlock.js"></script>
<chromaforge-signal-interlock></chromaforge-signal-interlock>
~~~

For bundlers choose the independent package `@brajesh31-dev/chromaforge-transit-ui-signal-interlock` or the umbrella subpath `@brajesh31-dev/chromaforge-transit-ui/signal-interlock`, not both. See the [installation guide](https://github.com/brajesh31-dev/chromaforge-transit-ui/blob/main/docs/installation.md) for checksum and scoped registry guidance.

## State and callbacks

Assign `active` to hydrate silently. A user commit emits `{active, aspect}`. Color and flash never represent real permission. Listen to the bubbling composed `transit-change` event on the component or nearest relevant host. See the [complete API](https://github.com/brajesh31-dev/chromaforge-transit-ui/blob/main/docs/components.md) and [accessibility checklist](https://github.com/brajesh31-dev/chromaforge-transit-ui/blob/main/docs/accessibility.md). Original art and code by Brajesh Kumar; [MIT](LICENSE).
