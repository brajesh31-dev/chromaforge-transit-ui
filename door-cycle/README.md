# Door Cycle

An open/closed toggle with offset leaves and warm light behind the seam.

## Try it

[Live standalone demo](https://brajesh31-dev.github.io/chromaforge-transit-ui/door-cycle/)

Activate Open doors by keyboard or touch. Read OPEN while the two leaves move. Turning on reduced motion reveals the same position without the glide.

## Embed it

Serve JavaScript over HTTP. If you copied this module beside your page, use:

~~~html
<script type="module" src="./door-cycle.js"></script>
<chromaforge-door-cycle></chromaforge-door-cycle>
~~~

For bundlers choose the independent package `@brajesh31-dev/chromaforge-transit-ui-door-cycle` or the umbrella subpath `@brajesh31-dev/chromaforge-transit-ui/door-cycle`, not both. See the [installation guide](https://github.com/brajesh31-dev/chromaforge-transit-ui/blob/main/docs/installation.md) for checksum and scoped registry guidance.

## State and callbacks

The `open` Boolean represents local UI only. User toggles emit `{open}`. Don't use this UI as any indication of real equipment state. Listen to the bubbling composed `transit-change` event on the component or nearest relevant host. See the [complete API](https://github.com/brajesh31-dev/chromaforge-transit-ui/blob/main/docs/components.md) and [accessibility checklist](https://github.com/brajesh31-dev/chromaforge-transit-ui/blob/main/docs/accessibility.md). Original art and code by Brajesh Kumar; [MIT](LICENSE).
