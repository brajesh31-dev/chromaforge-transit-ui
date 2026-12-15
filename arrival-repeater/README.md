# Arrival Repeater

A local minutes field with a split-flap rhythm and phosphor scan.

## Try it

[Live standalone demo](https://brajesh31-dev.github.io/chromaforge-transit-ui/arrival-repeater/)

Use Next arrival minute with Enter or tap and verify the visible minutes and pad display. Sequential changes restart the short accent, without making a network request.

## Embed it

Serve JavaScript over HTTP. If you copied this module beside your page, use:

~~~html
<script type="module" src="./arrival-repeater.js"></script>
<chromaforge-arrival-repeater></chromaforge-arrival-repeater>
~~~

For bundlers choose the independent package `@brajesh31-dev/chromaforge-transit-ui-arrival-repeater` or the umbrella subpath `@brajesh31-dev/chromaforge-transit-ui/arrival-repeater`, not both. See the [installation guide](https://github.com/brajesh31-dev/chromaforge-transit-ui/blob/main/docs/installation.md) for checksum and scoped registry guidance.

## State and callbacks

Assign `minutes` in the range 0–99. A user update emits `{minutes}`. This is a demo counter, not a feed or measured arrival time. Listen to the bubbling composed `transit-change` event on the component or nearest relevant host. See the [complete API](https://github.com/brajesh31-dev/chromaforge-transit-ui/blob/main/docs/components.md) and [accessibility checklist](https://github.com/brajesh31-dev/chromaforge-transit-ui/blob/main/docs/accessibility.md). Original art and code by Brajesh Kumar; [MIT](LICENSE).
