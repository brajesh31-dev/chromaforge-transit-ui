# Dwell Timer

Start, pause, and reset a live countdown. A ring follows the remaining time.

[Standalone demo](https://brajesh31-dev.github.io/chromaforge-transit-ui/dwell-timer/) · [Component API](https://github.com/brajesh31-dev/chromaforge-transit-ui/blob/main/docs/components.md)

~~~html
<script type="module" src="https://brajesh31-dev.github.io/chromaforge-transit-ui/dwell-timer/dwell-timer.js"></script>
<chromaforge-dwell-timer></chromaforge-dwell-timer>
~~~

Use the native controls via keyboard, mouse or touch. Public state: `duration: 1–120; seconds, running; start(), pause(), reset()`. The bubbling `transit-change` event carries `{seconds, running, reason}`. Programmatic property setters are silent.

Independent package: `@brajesh31-dev/chromaforge-transit-ui-dwell-timer`. Verify the channel and version before remote installation, or use a checksum-verified local archive. Original work © Brajesh Kumar · [MIT](LICENSE).
