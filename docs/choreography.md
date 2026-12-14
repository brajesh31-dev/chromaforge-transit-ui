# Choreography and material

![Original motion plates for the relay, track and doors](visuals/choreography.svg)

| Layer | Response to state |
| --- | --- |
| Signal | Hold paints a steady red lens. The clear action throws a damped lever, flashes amber once, then brightens green. Logical state updates immediately; decorative relay timing is not an authorization delay. |
| ETA | Native minute buttons update the number. A short vertical squash and scanline lend split-flap weight and restart cleanly on the next input. |
| Brake | A native range sets actual intent. A second-order damped spring moves the displayed angle, preserving velocity on reversals, then sleeps. The readout and reported value never overshoot. |
| Track | A branch command moves the switch tongue. Its newly selected line traces toward the exit independently of the previous route fading. |
| Doors | Separate leaves glide from the seam, with a short side-to-side phase offset. Light appears behind them; closing settles back to the restrained night plate. |
| Platform | The carriage gives continuous travel between discrete labels. A true pressed button and text readout establish the selected platform. |
| Traction | Signed effort reveals a colored beam and moves a shuttle either side of neutral. |
| Hold | A bounded countdown drives the draw length of the threshold ring. Start, pause, and completion are semantic states, not animation frames. |

The black cel shadows, warm highlights, steel plates and grain are authored vector layers, not stock art. Reduced-motion preferences block decorative CSS effects and snap the gauge drawing. [Accessibility](accessibility.md) explains what stays available without motion.
