---
name: demo-video-word-swap
description: Use when someone wants a fast typographic product video without a voice, with one short line at a time, words pushing each other out, kinetic type, or a before-and-after told in a few words.
---

# Demo video: Word swap

One short line at a time. Words push each other off the screen, and a full stop swells until it is the next background. No voice, about 18 seconds. Wide only, up to 4K.

Best for products with a **very simple before and after** that fits in ten words.

**Read `GUIDE.md` in this folder first.** It has the set-up, the questions to ask, the building blocks, the checks and the rules, and they apply here too.

## The film

| Scene | In `product.js` |
|---|---|
| The problem | `open`: a plain line, then a line whose last words sit in a pill that drains empty |
| The tiring loop | `loop`: three short orders |
| How it works now | `steps`: three words, the last one fills the screen |
| Everywhere | `both`, with the window and the phone |
| End card | `tagline`, `url`, `note` |

## What makes this one work

- Fewer words are better. Every line in `loop` and `steps` is one to three words with a full stop, because the stop is what grows.
- The window and the phone are seen large: use real screenshots, `shot` and `shotPhone`.
- `BPM` at the top of `film.js` sets the pace of everything.
