# Authoring callbacks

Import a leaf in a client entry. Let the browser register it before assigning properties. A bare server import encounters browser-only APIs, so use a client-side import in SSR apps.

~~~html
<chromaforge-route-diverter></chromaforge-route-diverter>
<p id="route" role="status">Main route</p>
~~~

~~~js
import '@brajesh31-dev/chromaforge-transit-ui-route-diverter';
await customElements.whenDefined('chromaforge-route-diverter');
const control = document.querySelector('chromaforge-route-diverter');
const output = document.querySelector('#route');
const life = new AbortController();

control.addEventListener('transit-change', ({ detail }) => {
  output.textContent = 'Preview route: ' + detail.route;
}, { signal: life.signal });

// Call life.abort() when your host view tears down.
~~~

Use native controls for the input and update text on semantic events. Do not use rendered animation frames as input or post unvalidated detail to an application. Setting a property is silent; use it to hydrate or sync local state without event loops. Dwell methods start/pause/reset are actions and do dispatch. See [API contract](components.md).
