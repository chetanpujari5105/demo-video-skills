---
name: demo-video-brand-film
description: "Make a brand film for a product with code and stock or phone footage: faces first, then the problem, then the product in people's hands with the real app tracked into green screens, then one line to remember. 22 seconds, 16:9, up to 4K, with sound on every cut. Use this whenever someone wants a brand film, an emotional or human product video, a commercial or ad style video, a video with real people or stock footage, or asks how to put an app screen onto a phone or laptop in real footage (screen replacement)."
---

# Brand film

A web page draws every frame, headless Chrome photographs it, and ffmpeg joins the pictures with sound. Everything in the film is code, so any word, colour or move can be changed and rendered again.

**Pick this if:** The feeling matters more than the feature list, and you can film or download a few short clips of people. Otherwise look at demo-video-glass (premium, also vertical) or demo-video-showreel (3D and fast).

## 1. Find out what the film should say

If there is a project folder or a website, read it first and only ask for what is missing. Ask everything in one message:

- Product name, logo file (SVG or PNG with a transparent background) and web address
- Who it is for, and the problem in the words those people use
- The three things it does, verb first ("Drop your files in.")
- Screenshots, if they have them
- Whether they have clips, will film some, or want to start with drawn stand-ins
- Their own sounds or music, if they want to use them

People must understand what the product is and who it is for in the first seconds. If a stranger could not tell after the first sentence, rewrite it before animating anything.

Only show what the product really does. No invented numbers, reviews, customers or logos.

## 2. Set up

Needs Node 20 or newer, ffmpeg and Chrome (Chromium, Brave and Edge also work; set `CHROME=/path` if it is not found). Python 3.10 or newer is only needed for footage.

Copy this skill's `template` folder to where the film should live, never edit it in place, then:

```bash
cd my-film && npm install
```

## 3. Make it theirs

1. **`product.js`**: every word, colour and icon, including the sample message and its answer. Icon names are listed in `stage.js`.
2. **`logo.svg`**: replace it, or point `logo` in `product.js` to another file in the folder.
3. **`app.js`**: the product's screens, drawn as HTML so they stay sharp in 4K. Rebuild the person's real screens from their screenshots and keep the function names, or show a screenshot with `picture('/screens/home.png', 'width:1240px;height:780px')`. Use `picture()` rather than `<img>`: it scales the same way in every frame. The samples show a made-up product called Nookbox: none of it may stay in the film. Use invented names and data in the screens, never real customers.
4. **`styles/brand-film/scene.js`**: the story, scene by scene. Change it when the product needs a different moment, not only different words.

| Seconds | What happens | Comes from |
|---|---|---|
| 0-3 | Four faces, one line across them: who it is for | `who`, shots `face1` to `face4` |
| 3-6 | What goes wrong | `problem`, shots `stuck1`, `stuck2` |
| 6-7.5 | The camera pulls back from one copy to a wall of them | `problem.short` |
| 7.5-9 | The answer: logo and name (music drops here) | `name`, `logo` |
| 9-11.5 | The first moment of relief, close up | `app.message()` |
| 11.5-15 | The product in people's hands | `features`, shots `work`, `phone` |
| 15-16.5 | One click settles it | `app.approve()` |
| 16.5-19 | The line people remember, one piece at a time | `manifesto` |
| 19-22 | Logo, name, one line, web address | `line`, `url`, `small` |

## 4. Look, listen, repeat

```bash
node studio.cjs sheet            # the whole film as one picture, a few seconds
node studio.cjs stills 1,2.5,4   # exact moments
node studio.cjs draft            # small film with sound
node studio.cjs check            # tests the newest film
node studio.cjs final --4k       # leave out --4k for 1080p
```

Open the pictures and look at them after every change. Check for: text cut off or overlapping, anything too small to read on a phone, sample content left behind, a moment with nothing to look at. Show the person the draft before the final, because a 4K render takes several minutes.

Run `check` on the final too. It tests length, sound level, blank frames, leftover sample content, and that every moment draws the same picture each time. If it fails, fix the film, not the check.

## 5. Change the animation

`stage.js` has the helpers: `scene(from, to, background)`, `go` (from one state to another), `to`, `pop`, `rise` (letters), `type` (typing), `cursor`, `press`, and `cue(time, sound)`.

- Everything moves on the one timeline `tl`. No CSS animation, no `Date`, no `Math.random` (use `random()`), or frames will not match.
- Avoid CSS 3D (`rotateX`, `perspective`). It turns soft in 4K.
- Fast in, slow out: `expo.out` for arrivals, `power2.in` for exits, `back.out` for small things. Two things should not stop at the same moment.
- Each sound belongs to a visible moment: `whoosh` for travel, `pop` for arrivals, `click` and `key` for hands, `hit` and `boom` for the big changes, at most two booms. Its loudest point is placed on the exact frame, so give the moment of impact, not the start of the move.
- Their own sounds go in `sounds/`, see `sounds/README.md`.

### Footage

The film works before there is any footage: every shot has a drawn stand-in, so the story and timing can be judged first. Then replace them one by one.

1. Read `styles/brand-film/shots.json`. Each shot says what to look for in `want`. Tell the person that list. They can film with a phone or download clips from a stock site whose licence allows it.
2. Put the clips in `clips/`, for example `clips/face1.mp4`. Set `start`, and `from` and `to` (centre x, centre y, width, as parts of the picture) for the slow push-in. Keep `seconds` as it is unless you also move the cuts in `scene.js`.
3. `work` and `phone` need a plain **green screen** on the device. The script finds its four corners in every frame, puts the app in, and takes the green light off skin and metal. The device should sit in front of something that is not green.
4. Run:

```bash
python3 -m venv .venv && .venv/bin/pip install -r styles/brand-film/requirements.txt   # once
node studio.cjs insert                          # draws the app screens
.venv/bin/python styles/brand-film/prep.py      # grades every clip, fills the green screens (add --4k for a 4K film)
```

On Windows the Python is `.venv\Scripts\python`. `prep.py --test` checks the screen tracking without any footage.

### Rules for this style

- **Real people**: only use footage you have the right to use. Do not suggest that the people in it use or recommend the product, and never add a made-up quote.
- One look for all clips: `prep.py` gives them the same contrast, colour and grain. Use `expose` to match a dark or bright one.
- Look for calm shots with one person and one action. Cut while something is still moving.
- `manifesto` is three short pieces, the last a single word if possible. It is what people repeat.
- Wide only.

## If something goes wrong

- **Chrome not found**: set `CHROME=/full/path/to/chrome`.
- **"The logo has a solid background"**: export it with a transparent one.
- **The computer gets slow**: add `--workers 1` or `2`.
- **Fix one part**: `node studio.cjs final --from 4 --to 6` renders just those seconds, without sound.
