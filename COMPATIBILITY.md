# Compatibility and test coverage

Chromaforge needs a current browser with custom elements, Shadow DOM, native ES modules, CSS and SVG. Both static leaf demos and bundled applications are supported by the same modules. In server-rendered applications register the modules on the client; running an import in a server process is not equivalent to registering an element.

| Verification surface | Scope |
| --- | --- |
| Node | 22 minimum for maintainers; hosted workflows use Node 24 |
| Desktop browser | Chromium user input, geometry, event timing, and standalone package registration |
| Mobile browser | Chromium emulation at 390 px and true touch events; static no-overflow checks |
| Motion | CSS reduced-motion state plus runtime gauge snap, without changing semantics |
| Other browsers and AT | A modern Firefox/Safari/Edge is a target to test, not a certification promise; check the specific versions and assistive technology you support |

Serve over HTTP with the correct MIME type. Copy the original subdirectory or import the published package entry, not an unsupported mixed path. Avoid loading a conflicting fork of the same custom-element name twice in the same document. Read [Accessibility](docs/accessibility.md) for manual checks and [Troubleshooting](docs/troubleshooting.md) for missing registrations.
