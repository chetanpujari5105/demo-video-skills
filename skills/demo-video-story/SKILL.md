---
name: demo-video-story
description: Use when someone wants a narrated product video with a voice-over, such as an explainer ad, problem and solution story, voiced app demo or founder pitch film with words appearing as they are spoken, for YouTube, a website, Reels or Shorts.
---

# Demo video: Story

A voice tells the story and the words appear as they are spoken: a messy problem in the dark, a question, the product, how it works, two claims, an end card. About 18 seconds with the example script. **The script drives everything:** change it, and the film re-times itself.

## Set up

1. Copy this skill's `template/` folder to a new folder for the person's film, for example `my-product-film/`. Work only in the copy.
2. In the copy run `npm install`. It needs Node 22.12 or newer, Google Chrome and ffmpeg. `node studio.cjs` says so if one is missing.
3. The voice needs `uv` (https://docs.astral.sh/uv/). It also needs two files, about 340 MB, downloaded once: the free AI voice, which also finds when each word is spoken, so recordings of a person need them too. Tell the person the size and ask before downloading. `uv run voice.py` prints the exact commands.

## Ask first

Ask these together, once, and skip any the person already answered:

- Product name, web address, logo file with a transparent background, one or two brand colours.
- Who it is for, and the one problem it solves for them.
- Real screens: the website, the code, or screenshots.
- Wide (YouTube, website), vertical (Reels, Shorts, TikTok), or both.
- Whose voice: the free AI voice, or their own recording, one file per line. Their own voice is usually the better choice for a founder.

If they have no product yet, say the film will show a made-up app, and label it as an illustration on the end card.

## Make it theirs

1. **`script.txt` first.** One spoken line per row, 4-10 words each, and read it aloud. `[0.7]` at the end of a row waits 0.7 s, which gives the picture time to finish. Agree the script with the person before you go on.
2. **`uv run voice.py`** makes the voice and `words.js`, the time of every word. Run it again after every script change. `--voice am_michael` picks another voice, `--speed 1.0` slows it down. Own recordings go in `voice/own/01.wav`, `02.wav` and so on.
3. `product.js`: name, address, logo, colours, the six little windows of the mess, the two cards.
4. `ui.js`: replace the example to-do app with the person's real screen. A film that shows somebody else's app is not done.
5. `film.js`: scenes match script lines. `at(5,2)` is the moment line 5, word 2 is spoken.

**Eight lines, eight jobs:** 1 the problem, 2 what it feels like, 3 the question, 4 the product's name as the last word, 5 how it works in one action, 6 and 7 one claim each, 8 name and promise. With more or fewer lines, change the scenes in `film.js` too, because each scene names its line.

If the voice says the product's name wrong, spell it the way it sounds in `script.txt` and fix the spelling on screen in `words.js`. Run `voice.py` first, since it rewrites `words.js`.
If one word lands early or late, change its number in `words.js`.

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
| Logo lost on the dark end card | It is a dark logo | Add a light version as `logoOnDark` in `product.js` |
| `check` lists script lines under "the voice says what script.txt says" | `script.txt` changed after the voice was made | Run `voice.py` again |
| `script.txt has no line 9 word 1` | A scene asks for a line that is gone | Change or remove that scene in `film.js` |

## Rules that keep it honest and safe to post

- Every claim in the film is true today. Take numbers from the person, with a source. Leave out a claim you cannot back.
- No invented reviews, users, logos of customers or press quotes. Names inside the screens are plainly made-up examples.
- When the person shows you a video they like, borrow its pace and structure. Write your own words, screens and drawings.
- Music and sounds: use the built-in ones, or files the person has a licence for. Audio lifted from another video is not theirs to post.
