# Architecture

The root workbench uses declarative custom-element HTML and imports the umbrella module. Each top-level component contains a self-contained JavaScript module, standalone demo, manifest, README and MIT license. There is no canonical source folder, external runtime, or server.

Each custom element owns its shadow root, visual layers, native controls, and validated local state. Artwork is existing SVG markup and CSS. Host applications consume a single bubbling event and own persistence, business safety, permissions and control models. The demo cannot act on trains, signals, doors or infrastructure.

The spring gauge cancels frames on disconnect, compares reduced motion at runtime, and settles to zero work. The timer uses a bounded monotonic countdown, unregisters intervals on disconnect, and reports semantic completion. CSS stages the remaining motion with no shared global clock. Build output is static HTML, JavaScript, visuals and a full source SHA in version.json. The build doesn't alter the source.
