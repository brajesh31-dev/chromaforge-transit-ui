# Route Diverter

Choose one of three fictional branches; trace a light through the chosen path.

## Try it

[Live standalone demo](https://brajesh31-dev.github.io/chromaforge-transit-ui/route-diverter/)

Tab to South and press Enter. Verify South text and the selected state before following the track glow. Try fast switches between branches and the same thing with reduced motion.

## Embed it

Serve JavaScript over HTTP. If you copied this module beside your page, use:

~~~html
<script type="module" src="./route-diverter.js"></script>
<chromaforge-route-diverter></chromaforge-route-diverter>
~~~

For bundlers choose the independent package `@brajesh31-dev/chromaforge-transit-ui-route-diverter` or the umbrella subpath `@brajesh31-dev/chromaforge-transit-ui/route-diverter`, not both. See the [installation guide](https://github.com/brajesh31-dev/chromaforge-transit-ui/blob/main/docs/installation.md) for checksum and scoped registry guidance.

## State and callbacks

Set `route` to north, center, or south; a user choice emits `{route}`. This is intentionally separate from actual transit routing. Listen to the bubbling composed `transit-change` event on the component or nearest relevant host. See the [complete API](https://github.com/brajesh31-dev/chromaforge-transit-ui/blob/main/docs/components.md) and [accessibility checklist](https://github.com/brajesh31-dev/chromaforge-transit-ui/blob/main/docs/accessibility.md). Original art and code by Brajesh Kumar; [MIT](LICENSE).
