# Arrival Repeater

A split-flap display and short phosphor scan follow each minute update.

[Standalone demo](https://brajesh31-dev.github.io/chromaforge-transit-ui/arrival-repeater/) · [Component API](https://github.com/brajesh31-dev/chromaforge-transit-ui/blob/main/docs/components.md)

~~~html
<script type="module" src="https://brajesh31-dev.github.io/chromaforge-transit-ui/arrival-repeater/arrival-repeater.js"></script>
<chromaforge-arrival-repeater></chromaforge-arrival-repeater>
~~~

Use the native controls via keyboard, mouse or touch. Public state: `minutes: 0–99`. The bubbling `transit-change` event carries `{minutes}`. Programmatic property setters are silent.

Independent package: `@brajesh31-dev/chromaforge-transit-ui-arrival-repeater`. Verify the channel and version before remote installation, or use a checksum-verified local archive. Original work © Brajesh Kumar · [MIT](LICENSE).
