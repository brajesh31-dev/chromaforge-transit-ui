# Traction Meter

A signed range drives a shuttle from regeneration through neutral to drive.

[Standalone demo](https://brajesh31-dev.github.io/chromaforge-transit-ui/traction-meter/) · [Component API](https://github.com/brajesh31-dev/chromaforge-transit-ui/blob/main/docs/components.md)

~~~html
<script type="module" src="https://brajesh31-dev.github.io/chromaforge-transit-ui/traction-meter/traction-meter.js"></script>
<chromaforge-traction-meter></chromaforge-traction-meter>
~~~

Use the native controls via keyboard, mouse or touch. Public state: `effort: −100 to 100; mode (read-only)`. The bubbling `transit-change` event carries `{effort, mode}`. Programmatic property setters are silent.

Independent package: `@brajesh31-dev/chromaforge-transit-ui-traction-meter`. Verify the channel and version before remote installation, or use a checksum-verified local archive. Original work © Brajesh Kumar · [MIT](LICENSE).
