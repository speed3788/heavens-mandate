# War Games Lab

Sandbox branch for building and testing War Games modes. The live game is on `main`; nothing here goes to `main` directly.

- `lab/<mode-id>.js` — one file per mode (style + script), added on top of the game.
- `lab/build.py` — builds a lab copy of the game with the mode files added.
- `lab/test-picker.js` — test-page start screen: pick a War Game and a computer level.
