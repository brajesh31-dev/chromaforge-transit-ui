# Accessibility for the night workbench

## Operate each family with native input

| Interface | Native operation | Verify without visuals |
| --- | --- | --- |
| Signal, doors | Tab to the button, then Space or Enter | Label and pressed state convey the action |
| Arrival, route, platform | Tab between named controls and activate the desired button | Minute, route, or platform appears in text |
| Brake and traction ranges | Tab, then arrow keys; Home/End target boundaries | Percentage and signed effort are available before movement finishes |
| Dwell timer | Start or pause with the named action; reset separately | Running, paused and complete are spoken/text status; ticks do not continually interrupt |

## Motion preferences and integration

Run the same operations in motion-reduced mode. The brake drawing snaps; doors, signal and routing don't require decorative transitions; countdown behavior remains; same state and event semantics apply. Do not overlay artwork above essential labels or rely on red/green or red/amber distinctions alone. Keep visible focus on keyboard controls and sufficient room for touch. In your host, avoid announcing every range preview and test announcements from nested Shadow DOM with the actual assistive technology supported by your application.

## Verified versus manual

Automated checks cover Chromium keyboard, 390 px touch, SVG pose, and known reduced-motion paths. They do not certify a particular screen reader, forced-color configuration, browser engine or physical device. Test zoom, focus under forced colors, contrast and reading order manually before an integration promises those capabilities. See [Compatibility](../COMPATIBILITY.md), [Verification](verification.md), and [Support](../SUPPORT.md).
