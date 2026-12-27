---
name: demo-video-launch
description: Use when someone wants a music-led product launch video without a voice, such as a SaaS launch ad, app promo, Product Hunt video, kinetic typography ad or feature teaser, for YouTube, a website, Reels or Shorts.
---

# Demo video: Launch

A 16-second product film cut to the beat: big words, the product flying in, one click, three reasons, a count to 100 and an end card. No voice. Everything is a web page that gets photographed frame by frame, so any part can be changed.

## Set up

1. Copy this skill's `template/` folder to a new folder for the person's film, for example `my-product-film/`. Work only in the copy.
2. In the copy run `npm install`. It needs Node 22.12 or newer, Google Chrome and ffmpeg. `node studio.cjs` says so if one is missing.

## Ask first

Ask these together, once, and skip any the person already answered:

- Product name, web address, logo file with a transparent background, one or two brand colours.
- Who it is for, and the one problem it solves for them.
- Real screens: the website, the code, or screenshots.
- Wide (YouTube, website), vertical (Reels, Shorts, TikTok), or both.
- Their own music track, if they have one they may use. Otherwise the built-in beat.

If they have no product yet, say the film will show a made-up app, and label it as an illustration on the end card.

## Make it theirs

1. `product.js`: name, address, logo, colours and all the words. This alone gives a finished film.
2. `ui.js`: replace the example to-do app with the person's real screen. A film that shows somebody else's app is not done.
3. `film.js`: change, add or remove scenes.

**Words.** Hook of 2-4 words naming the problem, then the answer in 2-3. One idea per screen. Three reasons, one word each.

**Time is counted in beats.** `b(8)` is beat 8. Put arrivals on whole beats, and the biggest moments on beats 5 and 24. With the person's own track, set `BPM` and `START` (the second its first beat lands) at the top of `film.js`, and move the big moments to the track's own drops. If you do not know the tempo, ask for it. Tested from 85 to 140 BPM. For a faster track set `BPM` to half its tempo, so a 170 BPM track uses 85, and look at the `sheet`, since the film gets longer.

## Changing the film

`kit.js` has the building blocks. The ones you need most:

| Name | What it does |
|---|---|
| `sc(a, b)` | a scene, on screen from second `a` to `b` |
| `line(scene, words('Two words','g1'), size, y)` | a centred line that shrinks to fit; `g1` paints the last word in the brand colour |
| `show(L, i, t)` / `hide(L, t)` | word `i` arrives at `t` / the line leaves |
| `hi(el, 2)` | wrap anything you tilt, turn or enlarge. Animate the box it returns, otherwise it goes blurry |
| `cursor()`, `go(c, t, x, y)`, `press(c, t)` | the pointer. Get `x, y` from `spot(el, t)` so it really hits the button |
| `cue(t, 'pop')` | a sound whose loudest point lands on `t` |
| `V` | true in the vertical film: use it for different sizes and places |

Sounds: `word tick key click pop whoosh swipe rise drop slam ding done confetti sparkle bloom`. A file `sfx/pop.wav` replaces the built-in pop. Any file in `music/` replaces the built-in beat.

Screens live in `ui.js`. Rebuild the real screens there as HTML, because HTML stays sharp in 4K. Use `shot('assets/home.png', 1200, 780)` for screenshots, 2400 px wide or more. Copy the real product's words, buttons and colours. Only show things the product can do.

## Look before you render

| Step | Command | What to look for |
|---|---|---|
| 1 | `node studio.cjs check` | Every line says `ok`. Fix the film, not the check. |
| 2 | `node studio.cjs sheet .5` | Open `out/sheet.jpg` and actually look: empty frames, text over text, a pointer that misses its button |
| 3 | `node studio.cjs stills 3.2,7.5 --scale 2` | Open single frames at full size: soft edges, tiny text, wrong words |
| 4 | `node studio.cjs draft` | A quick film without motion blur. Show the person this one and ask for changes. |
| 5 | `node studio.cjs final` | 1080p at 60 fps with motion blur. Add `--4k` for 3840x2160. Much slower than the draft. |

Add `--format reel` to any command for the vertical film. Check and look at each shape separately.
On an 11-core Mac a draft takes about half a minute, the 1080p final about three minutes, and 4K about 40 seconds for each second of film.
`final` runs the checks again and stops if one fails. A stopped render continues where it left off.
Say what you looked at. You cannot hear the sound, so ask the person to listen before they post.

## Common mistakes

| You see | Cause | Fix |
|---|---|---|
| A doubled or ghosted object | Two animations move the same property at once. `check` names them | End the first before the second starts, or animate a wrapper |
| Blurry window or card | It is tilted or enlarged without `hi()` | Wrap it, animate the wrapper |
| Something shows before its time | Its start state is only set by a later animation | Add `tl.set(el,{opacity:0},0)` |
| Different picture each render | `Math.random()`, `Date` or a CSS animation | Use `rnd()` and the timeline `tl` only |
| Words feel late | Long entrances | Keep them near .36 s and start them on the beat or word |

## Rules that keep it honest and safe to post

- Every claim in the film is true today. Take numbers from the person, with a source. Leave out a claim you cannot back.
- No invented reviews, users, logos of customers or press quotes. Names inside the screens are plainly made-up examples.
- When the person shows you a video they like, borrow its pace and structure. Write your own words, screens and drawings.
- Music and sounds: use the built-in ones, or files the person has a licence for. Audio lifted from another video is not theirs to post.
