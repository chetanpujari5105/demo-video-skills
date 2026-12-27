---
name: demo-video-showreel
description: "Make a fast 3D motion-graphics showreel for a product with code: a floating desk full of the problem, a 3D folder that opens and throws out the product name in 3D letters, camera jumps between app screens, drag and drop, a pixel wipe, with sound on every beat. 18 seconds, 16:9, up to 4K. Use this whenever someone wants a 3D, playful, energetic, motion-design, showreel or \"lots of cool animations\" video for an app, website, tool or launch, or asks how to animate a logo, a name or icons in 3D for a promo."
---

# 3D showreel video

A web page draws every frame, headless Chrome photographs it, and ffmpeg joins the pictures with sound. Everything in the film is code, so any word, colour or move can be changed and rendered again.

**Pick this if:** You want energy and surprise: a new idea every two or three seconds. Good for launches, X, LinkedIn, YouTube and the top of a website. Otherwise look at demo-video-glass (calm, premium, also vertical) or demo-video-brand-film (people and footage).

## 1. Find out what the film should say

If there is a project folder or a website, read it first and only ask for what is missing. Ask everything in one message:

- Product name, logo file (SVG or PNG with a transparent background) and web address
- Who it is for, and the problem in the words those people use
- The three things it does, verb first ("Drop your files in.")
- Screenshots, if they have them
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
4. **`styles/showreel/scene.js`**: the story, scene by scene. Change it when the product needs a different moment, not only different words.

| Seconds | What happens | Comes from |
|---|---|---|
| 0-2.5 | The old way: a floating desk full of the problem, then everything is sucked away | `problem` |
| 2.5-6 | A 3D folder lands (music drops), opens, and the name flies out in 3D letters | `name`, `logo`, `features` icons |
| 6-8 | One typed line says what it is | `line` |
| 8-12 | The camera jumps from screen to screen, then shows the whole board | `app.js` screens |
| 12-14.5 | Something is dragged in and an answer comes out | `features[2].word` |
| 14.5-18 | Pixel wipe, 3D logo, name, one line, web address | `line`, `url`, `small` |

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

- **3D objects** are functions in `styles/showreel/world.js`: `logo3d`, `word3d`, `blocks` (any icon as little cubes), `folder`, `laptop`, `note`, `envelope`, `mug`. Move their `position`, `rotation` and `scale` on the timeline, and add new ones to `w.track` so motion blur can follow them.
- `set3d(scene, { fov, z, light, sun })` gives a scene its own camera. With the default numbers the picture is about 10.6 units wide and 6 high.
- **Cuts land on the beat**: 120 beats a minute, so every half second. Change `bpm` and the cut times together.
- Let one thing move big at a time, and give the name at least a second at rest. Fast is only fun if people can still read it.
- The desk works best when its notes are things customers really say. Keep them to three words.
- Wide only. For vertical, use the demo-video-glass skill or lay the scenes out again and set `vertical: true`.

## If something goes wrong

- **Chrome not found**: set `CHROME=/full/path/to/chrome`.
- **"The logo has a solid background"**: export it with a transparent one.
- **The computer gets slow**: add `--workers 1` or `2`.
- **Fix one part**: `node studio.cjs final --from 4 --to 6` renders just those seconds, without sound.
