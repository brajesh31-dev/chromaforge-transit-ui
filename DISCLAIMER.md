# Intended use and limitations

Chromaforge is a fictional transit-themed interface kit for browser demos, prototyping and teaching interaction. It does not connect to or control trains, physical doors, signals, traction, brakes, station power, a traffic network, or other equipment.

| Visible item | What it means here |
| --- | --- |
| Clear or Hold | A local Boolean and drawing response, not an authority to move |
| Route or platform | A fictional UI selection, not a schedule feed or signaller instruction |
| Dwell countdown | Time remaining in one browser instance, subject to browser lifecycle |
| Brake or traction percent | An illustrative bounded input, not an engineering quantity |
| Door state | A reversible in-browser toggle, not a sensor or physical command |

Do not use animation timing, color, or an event as proof of safe state in a real system. Treat timing as illustrative; background tabs and disconnects affect local presentation. Follow [MIT terms](LICENSE) and the [notice](NOTICE) when redistributing original assets.
