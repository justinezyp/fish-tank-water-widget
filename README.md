# Fish tank water widget

A phone Home Screen widget that tracks how much water I drink each day. The more I drink, the bigger the fish and its tank get: from a guppy in a plastic bag at 200 ml to a stingray aquarium at 3 L.

**Status:** design stage. The widget itself is not built yet.

## Chosen design: E, fill the glass

![Design E at 200 ml, 1 L, 2.2 L and 3 L, in the small and wide sizes](design/previews/design-e.png)

- Tap the pink button to fill the glass by another 100 ml, up to 500 ml. After that it starts again at 100 ml.
- Tap **Add** to add that amount to today's total.
- The wide size also has − and + for steps of 50 ml, and an Undo button.
- `NAME` at the top is a placeholder for the name of the person using the widget.
- The background is coral pink, `#F88379`. At 3 L the area above the buttons turns into an aquarium.

## The 10 tanks

![All 10 tanks](design/previews/tanks.png)

| From | Fish | Tank |
|---|---|---|
| 200 ml | Guppy | Plastic bag |
| 400 ml | Neon tetras | Jam jar |
| 600 ml | Betta | Glass vase |
| 800 ml | Pufferfish | Cube tank |
| 1 L | Goldfish | Round bowl |
| 1.4 L | Clownfish | First real tank |
| 1.8 L | Angelfish | Planted tank |
| 2.2 L | Reef fish | Coral tank |
| 2.6 L | Reef shark | Glass column |
| 3 L | Stingray | Aquarium tunnel |

At 0 ml the bag has water but no fish. If a drink doesn't reach the next tank, the picture flips, so every tap changes something.

## What's in this repository

- `tanks/`: the 10 drawings as SVG files
- `design/previews/`: pictures of the designs, with [all six side by side](design/previews/all-designs.png)
- `design/canvas-source/`: source files of the Claude design canvas (designs A to F). They need that canvas to run, so they don't work if you open them in a browser.

## To decide

- iPhone or Android
- Small or wide size
- Reset to an empty bag at midnight?

## Later

- See friends' totals. This needs a small shared online list, which is not designed yet.
