---
name: demo-video-glass
description: "Make a glowing glass product demo video with code: the product's logo and name turn into glass and light, the app is shown clearly, with sound matched to every move. 23 seconds, wide (16:9) or vertical (9:16, for Reels, Shorts and TikTok), up to 4K. Use this whenever someone wants a glass, glossy, glowing, liquid, gradient or Apple-like demo, promo or launch video for an app, website or tool, or asks for a vertical product demo with a premium look, even if they only say \"make a demo video like this\" and show a glossy example."
---

# Glass demo video

A web page draws every frame, headless Chrome photographs it, and ffmpeg joins the pictures with sound. Everything in the film is code, so any word, colour or move can be changed and rendered again.

**Pick this if:** The product should look premium and its screens should stay easy to read. Comes wide and vertical. Otherwise look at demo-video-showreel (3D and fast) or demo-video-brand-film (people and footage).

## 1. Find out what the film should say

If there is a project folder or a website, read it first and only ask for what is missing. Ask everything in one message:

- Product name, logo file (SVG or PNG with a transparent background) and web address
- Who it is for, and the problem in the words those people use
- The three things it does, verb first ("Drop your files in.")
- Screenshots, if they have them
- Wide, vertical, or both
- Their own sounds or music, if they want to use them

People must understand what the product is and who it is for in the first seconds. If a stranger could not tell after the first sentence, rewrite it before animating anything.

Only show what the product really does. No invented numbers, reviews, customers or logos.

## 2. Set up

Needs Node 20 or newer, ffmpeg and Chrome (Chromium, Brave and Edge also work; set `CHROME=/path` if it is not found).

Copy this skill's `template` folder to where the film should live, never edit it in place, then:

```bash
cd my-film && npm install
```

## 3. Make it theirs

1. **`product.js`**: every word, colour and icon, including the sample message and its answer. Icon names are listed in `stage.js`.
2. **`logo.svg`**: replace it, or point `logo` in `product.js` to another file in the folder.
3. **`app.js`**: the product's screens, drawn as HTML so they stay sharp in 4K. Rebuild the person's real screens from their screenshots and keep the function names, or show a screenshot with `picture('/screens/home.png', 'width:1240px;height:780px')`. Use `picture()` rather than `<img>`: it scales the same way in every frame. The samples show a made-up product called Nookbox: none of it may stay in the film. Use invented names and data in the screens, never real customers.
4. **`styles/glass/scene.js`**: the story, scene by scene. Change it when the product needs a different moment, not only different words.

| Seconds | What happens | Comes from |
|---|---|---|
| 0-2 | Who it is for, letter by letter | `who` |
| 2-5 | The problem: a glass question mark and the messages people really get | `problem` |
| 5-7.6 | Lights out, the logo lights up as glass (music drops here) | `logo` |
| 7.6-11.6 | A message gets answered, the camera follows the typing, the click bursts into light | `app.message()` |
| 11.6-14.6 | The whole product, on desktop and phone | `features[0]`, `app.window()`, `app.phone()` |
| 14.6-19 | The other two features, picked in a dock | `features[1]`, `features[2]` |
| 19-23 | Logo, name, one line, web address | `line`, `url`, `small` |

## 4. Look, listen, repeat

```bash
node studio.cjs sheet            # the whole film as one picture, a few seconds
node studio.cjs stills 1,2.5,4   # exact moments
node studio.cjs draft            # small film with sound
node studio.cjs check            # tests the newest film
node studio.cjs final --4k       # leave out --4k for 1080p
```

Add `--format reel` to any command for vertical. Open the pictures and look at them after every change. Check for: text cut off or overlapping, anything too small to read on a phone, sample content left behind, a moment with nothing to look at. Show the person the draft before the final, because a 4K render takes several minutes.

Run `check` on the final too. It tests length, sound level, blank frames, leftover sample content, and that every moment draws the same picture each time. If it fails, fix the film, not the check.

## 5. Change the animation

`stage.js` has the helpers: `scene(from, to, background)`, `go` (from one state to another), `to`, `pop`, `rise` (letters), `type` (typing), `cursor`, `press`, and `cue(time, sound)`.

- Everything moves on the one timeline `tl`. No CSS animation, no `Date`, no `Math.random` (use `random()`), or frames will not match.
- Avoid CSS 3D (`rotateX`, `perspective`). It turns soft in 4K.
- Fast in, slow out: `expo.out` for arrivals, `power2.in` for exits, `back.out` for small things. Two things should not stop at the same moment.
- Each sound belongs to a visible moment: `whoosh` for travel, `pop` for arrivals, `click` and `key` for hands, `hit` and `boom` for the big changes, at most two booms. Its loudest point is placed on the exact frame, so give the moment of impact, not the start of the move.
- Their own sounds go in `sounds/`, see `sounds/README.md`.

- **Glass shapes** are the `logo`, `word`, `sign` (the question mark) and `cursor` in `styles/glass/glass.js`. Move them like any other element: `to(logo, 5, .8, { x, y, size, alpha, turn }, 'expo.out')`. `sweep` from -1.8 to 2 runs a highlight across. `bright: 1` is for light backgrounds, `0` for dark.
- **Light**: `wave` (from below), `corner`, `wipe` (dark to light), `flood` (a burst from a click). Use one at a time; two at once turn to mud.
- **Colour**: `ramp` in `product.js` runs from darkest to brightest, seven steps. Start with near-black, put the brand colour third, end near white. This one line changes the mood of the whole film.
- A simple logo with a clear outline looks best. The glass uses the outline only, and the end card shows the real logo in its own colours.
- Vertical: `V` is true, and positions switch with `V ? ... : ...`. Check both shapes if you change a position.

## If something goes wrong

- **Chrome not found**: set `CHROME=/full/path/to/chrome`.
- **"The logo has a solid background"**: export it with a transparent one.
- **The computer gets slow**: add `--workers 1` or `2`.
- **Fix one part**: `node studio.cjs final --from 4 --to 6` renders just those seconds, without sound.
