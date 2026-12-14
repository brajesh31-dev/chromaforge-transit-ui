# Accessibility

- Tab visits the labeled native controls. Space/Enter activates a button. Native ranges support Arrow keys and Home/End. Pressed states describe toggle and route choices without requiring color perception.
- Every instrument exposes a text value or selected button state alongside its artwork. SVG illustrations are decorative and hidden from assistive technologies.
- Normal motion enhances logical changes; CSS honors reduced-motion preferences, and Brake Dial snaps its display to the same numeric value. Timer countdown and completion still work when animation is blocked. A polite status announces timer lifecycle changes rather than posting every tick.
- Keyboard focus is visible. Mobile inputs retain native touch gestures. Ensure host layouts do not cover the controls or hide the only labels and status text.

Acceptance covers Chromium, 390px emulation, real keyboard and touch input, and reduced motion. No formal accessibility certification, screen-reader coverage, real-device Safari or cross-engine claim is made. See [verification](verification.md).
