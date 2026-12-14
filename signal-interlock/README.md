# Signal Interlock

A relay flash and lever lead the change from hold to clear.

[Standalone demo](https://brajesh31-dev.github.io/chromaforge-transit-ui/signal-interlock/) · [Component API](https://github.com/brajesh31-dev/chromaforge-transit-ui/blob/main/docs/components.md)

~~~html
<script type="module" src="https://brajesh31-dev.github.io/chromaforge-transit-ui/signal-interlock/signal-interlock.js"></script>
<chromaforge-signal-interlock></chromaforge-signal-interlock>
~~~

Use the native controls via keyboard, mouse or touch. Public state: `active: boolean`. The bubbling `transit-change` event carries `{active, aspect}`. Programmatic property setters are silent.

Independent package: `@brajesh31-dev/chromaforge-transit-ui-signal-interlock`. Verify the channel and version before remote installation, or use a checksum-verified local archive. Original work © Brajesh Kumar · [MIT](LICENSE).
