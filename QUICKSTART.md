# Quickstart: a fictional night service

Start in the [live workbench](https://brajesh31-dev.github.io/chromaforge-transit-ui/) or serve a checkout with `python3 -m http.server 8000`. No hardware or real schedule is required. Use the controls to learn their state, then remove motion and repeat the same inputs.

1. **Signal Interlock:** Tab to **Clear signal** and press Space. Read **CLEAR** before waiting for the decorative relay and lamp. Activate the same button, now **Hold signal**, to return.
2. **Arrival Repeater:** Increase the displayed minutes and observe the number change before the phosphor animation settles. This is a local preview counter, not a schedule service.
3. **Brake Dial:** Tab onto the range, press Home or End, then Arrow keys. Verify the percentage label tracks the real value while the draw needle catches up.
4. **Route Diverter and Platform Selector:** Select different routes and platform numbers. Check the reported text and pressed state rather than relying on the moving accent. No route controls a physical device.
5. **Dwell Timer:** Start, pause, and reset. A short hold can finish naturally; its completion is a semantic event. Demo state is lost on reload.
6. **Door Cycle and Traction Meter:** Activate the door control and cycle the signed range across negative, zero, and positive. The words and output stand on their own without colors.
7. **Host example:** Open the [dispatch log](examples/dispatch-log/index.html). Try a route, a platform, and a timer action; the log records only local demo events.

To reuse a control, see [installation](docs/installation.md) and [authoring callbacks](docs/authoring.md). For results that differ, use [troubleshooting](docs/troubleshooting.md).
