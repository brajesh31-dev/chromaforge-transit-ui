# Brake Dial

A damped gauge needle follows the brake pressure set on a native range.

[Standalone demo](https://brajesh31-dev.github.io/chromaforge-transit-ui/brake-dial/) · [Component API](https://github.com/brajesh31-dev/chromaforge-transit-ui/blob/main/docs/components.md)

~~~html
<script type="module" src="https://brajesh31-dev.github.io/chromaforge-transit-ui/brake-dial/brake-dial.js"></script>
<chromaforge-brake-dial></chromaforge-brake-dial>
~~~

Use the native controls via keyboard, mouse or touch. Public state: `value: 0–100`. The bubbling `transit-change` event carries `{value}`. Programmatic property setters are silent.

Independent package: `@brajesh31-dev/chromaforge-transit-ui-brake-dial`. Verify the channel and version before remote installation, or use a checksum-verified local archive. Original work © Brajesh Kumar · [MIT](LICENSE).
