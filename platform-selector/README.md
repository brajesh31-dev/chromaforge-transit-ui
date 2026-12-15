# Platform Selector

Choose one of four platform labels through native pressed buttons.

## Try it

[Live standalone demo](https://brajesh31-dev.github.io/chromaforge-transit-ui/platform-selector/)

Select Platform 04; verify the text and pressed state while the decorative carriage travels. Change it again using keyboard without following the drawing.

## Embed it

Serve JavaScript over HTTP. If you copied this module beside your page, use:

~~~html
<script type="module" src="./platform-selector.js"></script>
<chromaforge-platform-selector></chromaforge-platform-selector>
~~~

For bundlers choose the independent package `@brajesh31-dev/chromaforge-transit-ui-platform-selector` or the umbrella subpath `@brajesh31-dev/chromaforge-transit-ui/platform-selector`, not both. See the [installation guide](https://github.com/brajesh31-dev/chromaforge-transit-ui/blob/main/docs/installation.md) for checksum and scoped registry guidance.

## State and callbacks

Set or read `platform` (1–4); a user activation emits `{platform}`. The labels refer to a fictional station. Listen to the bubbling composed `transit-change` event on the component or nearest relevant host. See the [complete API](https://github.com/brajesh31-dev/chromaforge-transit-ui/blob/main/docs/components.md) and [accessibility checklist](https://github.com/brajesh31-dev/chromaforge-transit-ui/blob/main/docs/accessibility.md). Original art and code by Brajesh Kumar; [MIT](LICENSE).
