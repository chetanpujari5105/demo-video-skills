---
name: demo-video-one-shape
description: Use when someone wants a narrated product video with a single 3D-looking block that keeps turning into something else, such as a message, a list, a reminder, an app window, a button and finally the logo.
---

# Demo video: One shape

One thick, soft block stays on screen from the first frame to the last. It is a day, a message, a list, a reminder, then the app that holds them all, a button, and the logo. With a voice, about 15 seconds. Wide only, up to 4K.

Best for **all-in-one products**: many things that become one.

**Read `GUIDE.md` in this folder first.** It has the set-up, the questions to ask, the building blocks, the checks and the rules, and they apply here too.

## The film

| In the script | What you see |
|---|---|
| Line 1 | the whole thing: `day` |
| Lines 2 to 4 | its parts: `message`, `list`, `reminder` |
| Line 5 | one place holds them all |
| Line 6 | one tap, on the first word: `button` |
| Line 7 | end card. The block lands where the logo goes |

## What makes this one work

- Every state is one row in `ST`: place, size, corner, thickness, lean and colour. Change a row and the block finds its own way there. What it shows is in `FACE`, in the same order.
- Say "It's a ..." in lines 2 to 4. The short, equal sentences make the changes land.
- Soft backgrounds, strong blocks: `grounds` light, `blocks` bright.

`script.txt` needs the same number of lines, because each scene belongs to one. Change the words freely, then run `uv run voice.py` and the film times itself again.
