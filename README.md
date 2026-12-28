

https://github.com/user-attachments/assets/9fb3c648-b6f1-4c47-90fb-db30cd0aaa3f

# Fish tank water widget

An iPhone Home Screen widget that tracks how much water I drink each day. The more I drink, the bigger the fish and its tank get: from a guppy in a plastic bag at 200 ml to a whole aquarium at 3 L.

**Status:** version 1 is built.

![Today, the last 7 days, and the aquarium at 3 L, with example numbers](design/previews/design-e.png)

## Demo video

<a href="demo/demo.mp4"><img src="demo/poster.jpg" width="360" alt="Watch the 29-second demo video of the widget on a phone"></a>

Click the picture to watch (29 seconds, no sound). It is an animation with example numbers, made with the widget's own code. It is not a screen recording.

## How it works

- Tap the pink button to fill the glass by another 100 ml, up to 500 ml. After that it starts again at 100 ml. In the wide size, − and + change it by 50 ml.
- Tap **Add** to add that amount to today's total. **Undo** takes the last one back.
- The round button shows the last 7 days as small tanks. The large size shows the last 30 days.
- At 3 L everything above the bar turns into an aquarium.
- At midnight it starts again with an empty bag.
- **Save to Google Sheets** writes one row per day (date and ml) for every day since the last save. It only saves after a tap.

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
| 3 L | Stingray, whale shark and turtle | Aquarium tunnel |

At 0 ml the bag has water but no fish. If a drink doesn't reach the next tank, the picture flips, so every tap changes something.

## What's in this repository

- `widget/widget.js`: the code of the widget
- `widget/widget.json`: its settings
- `widget/save-test.js`: a test of adding, undo, midnight and saving. Run it with `node widget/save-test.js`
- `demo/`: the demo video and its cover picture
- `tanks/`: the 10 drawings as SVG files
- `design/previews/`: pictures of the designs, with [the first six side by side](design/previews/all-designs.png)
- `design/canvas-source/`: source files of the Claude design canvas. They need that canvas to run, so they don't work if you open them in a browser

## Use it yourself

The widget runs in the Claude app on an iPhone with iOS 26.4 or later. It is not a separate app. Two values in `widget/widget.js` are placeholders:

- `NAME`: the name at the top
- `YOUR_GOOGLE_SHEET_ID`: the ID of a Google Sheet with a tab called `Log`, `Date` in A1, `Water (ml)` in B1, and column A formatted as `yyyy-mm-dd`

`FIRST` in the same file is the date that goes into row 2 of the sheet.

## Later

- See friends' totals. This needs a small shared online list, which is not designed yet.
