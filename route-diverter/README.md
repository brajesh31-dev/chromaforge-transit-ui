# Route Diverter

Select a junction and see the track light travel behind the lever.

[Standalone demo](https://brajesh31-dev.github.io/chromaforge-transit-ui/route-diverter/) · [Component API](https://github.com/brajesh31-dev/chromaforge-transit-ui/blob/main/docs/components.md)

~~~html
<script type="module" src="https://brajesh31-dev.github.io/chromaforge-transit-ui/route-diverter/route-diverter.js"></script>
<chromaforge-route-diverter></chromaforge-route-diverter>
~~~

Use the native controls via keyboard, mouse or touch. Public state: `route: north | center | south`. The bubbling `transit-change` event carries `{route}`. Programmatic property setters are silent.

Independent package: `@brajesh31-dev/chromaforge-transit-ui-route-diverter`. Verify the channel and version before remote installation, or use a checksum-verified local archive. Original work © Brajesh Kumar · [MIT](LICENSE).
