---
name: demo-video-mascot
description: Use when someone wants a cute or funny product video without a voice, with a little character that walks, gets buried and shakes it off, or an app icon with eyes and feet that comes alive and turns into the logo.
---

# Demo video: Mascot

The app's tile has eyes and feet. Everything lands on its head, it shakes it off, the lot marches in line behind it and jumps in, and its face becomes the logo. No voice, about 15 seconds. Wide only, up to 4K.

Best for **consumer apps**, and for anything that should feel friendly.

**Read `GUIDE.md` in this folder first.** It has the set-up, the questions to ask, the building blocks, the checks and the rules, and they apply here too.

## The film

| Scene | In `product.js` |
|---|---|
| The pile | `pile`: four to seven icons of what lands on people, and `ask` |
| It shakes them off | `turn`: two or three words |
| They all jump in | `now`: four to six words |
| The logo, then the end card | `url`, `tagline`, `note` |

## What makes this one work

- The character takes the brand colour. Do not draw somebody else's mascot.
- The eyes lead the viewer. If you move something, make it look there: `look` is left-right and up-down, from -1 to 1.
- `sq` presses it flat, `walk` moves the feet, `open` closes the eyes. Small movements are funnier than big ones.
