# How to make a film with this template

This guide is the same for every style that has a `GUIDE.md`. The `SKILL.md` next to it says what is special about this one. Read both before you start.

## Set up

1. Copy this skill's `template/` folder to a new folder for the person's film, for example `my-product-film/`. Work only in the copy.
2. In the copy run `npm install`. It needs Node 22.12 or newer, Google Chrome and ffmpeg. `node studio.cjs` says so if one is missing.
3. Only if the template has a `script.txt`, the film has a voice. That needs `uv` (https://docs.astral.sh/uv/) and two files, about 340 MB, downloaded once: the free AI voice, which also finds when each word is spoken, so recordings of a person need them too. Tell the person the size and ask before downloading. `uv run voice.py` prints the exact commands.

## Ask first

Ask these together, once, and skip any the person already answered:

- Product name, web address, logo file with a transparent background, one or two brand colours.
- Who it is for, and the one problem it solves for them.
- What is true today for the small print, for example "Free to try".
- For a film with a voice: the free AI voice, or their own recording, one file per line.

These films are wide, 16:9. If the person needs vertical, use Launch, Story or Glass instead.
If they have no product yet, say the film will show a made-up app, and label it as an illustration on the end card.

## Make it theirs

1. **With a voice, `script.txt` first.** One spoken line per row. Read it aloud. `[0.7]` at the end of a row waits 0.7 s, which gives the picture time to finish. Agree the script with the person before you go on. Then `uv run voice.py` makes the voice and `words.js`, the time of every word. Run it again after every change. `--voice am_michael` picks another voice, `--speed 1.0` changes the pace. Own recordings go in `voice/own/01.wav`, `02.wav` and so on.
2. **`product.js`**: everything the film shows and every colour. Colours are hex only. Keep the number of items the comments ask for. Long names shrink to fit.
3. **`film.js`**: the scenes. Every time in it comes from a beat, `b(8)`, or from a spoken word, `at(5,2)` is line 5, word 2. So a new script or a new tempo re-times the whole film.
4. If `product.js` has a `screen`, put real screenshots in `assets/` and name them as `shot` (the window) and `shotPhone`. A film that shows somebody else's app is not done.

If the voice says the name wrong, spell it the way it sounds in `script.txt`, run `voice.py`, then fix the spelling on screen in `words.js`. If one word lands early or late, change its number there.

## Changing the picture

The film is painted from nothing for every moment `t`. Nothing is remembered between frames, so never use `Math.random()`, `Date` or a counter that keeps going. `hash(i)` gives a fixed random number. The stage is 1920 by 1080, `X` and `Y` are its middle, `P` is `product.js` and `K` its colours.

| Name | What it does |
|---|---|
| `scn(a, b, (t, q) => {...})` | a scene from second `a` to `b`. `q` is `t` rounded to the frame: use it for hard cuts |
| `go(t, a, d, ease)` | 0 to 1, starting at `a`, taking `d` seconds. Eases: `EO` `EX` `IO` `XIO` `BO` (a little bounce) `IN` |
| `kf(t, [[time, value, ease], ...])` | a value that moves from one keyframe to the next |
| `tx(text, x, y, size, {w, c, a})` | text. `w` weight, `c` colour, `a: .5` centres it. `fit(text, size, width)` gives a size that fits |
| `flow(t, beat('Three small words', a, .1), x, y, size)` | words that arrive one by one |
| `said(t, line, x, y, size)` | a spoken line, each word as it is said. `{from, to}` picks some of its words |
| `box(x, y, w, h, corner, colour, {sh})` `dot` `ln` `circ` `glow` `icon(name, x, y, size, colour)` | shapes. `x, y` is the top left of a box |
| `put(x, y, size, () => {...}, turn, strength)` | draws something around a centre, so it can grow, turn and fade as one |
| `win()` `phone()` | the product on a computer and on a phone, for styles that show it |
| `hand(x, y, pressAt(t, a))` `ripple` | the pointer, pressing at `a` |
| `cue(t, 'pop')` | a sound whose loudest point lands on `t` |
| `endCard(a, b, {...})` | the last scene: logo, name, tagline, address |

The top of `paint.js` lists the rest, one line each. Icons: `check plus list bell chat cal note star mail bolt lock users up x search folder clock`.

Sounds: `word tick key click pop whoosh swipe rise drop slam ding done confetti sparkle bloom`. A file `sfx/pop.wav` replaces the built-in pop. Any file in `music/` replaces the built-in beat. The voice always stays on top: `studio.cjs sound` prints by how much.

**When the template has a `world.js`, the sets are real 3D.** Build things once at the top of `film.js`, move them in a function of `t`, then `look()` points the camera and `shoot()` takes the picture. Text painted before `shoot()` is behind the set, text painted after it is in front. `rbox` and `plate` make blocks and slabs, `cyl`, `orb` and `lathe` round things, `face` a flat picture painted with the same tools, `spot` tells where a place in the set is on the screen. Sizes are small numbers: a person is about 2 high.

## Look before you render

| Step | Command | What to look for |
|---|---|---|
| 1 | `node studio.cjs check` | Every line says `ok`. Fix the film, not the check |
| 2 | `node studio.cjs sheet .5` | Open `out/sheet.jpg` and actually look: empty frames, text over text, a pointer that misses its button |
| 3 | `node studio.cjs stills 3.2,7.5 --scale 2` | Open single frames at full size: soft edges, tiny text, wrong words |
| 4 | `node studio.cjs draft` | A quick film without motion blur. Show the person this one and ask for changes |
| 5 | `node studio.cjs final` | 1080p at 60 fps with motion blur. Add `--4k` for 3840x2160. Much slower than the draft |

`final` runs the checks again and stops if one fails. A stopped render continues where it left off.
Say what you looked at. You cannot hear the sound, so ask the person to listen before they post.

## Common mistakes

| You see | Cause | Fix |
|---|---|---|
| `check` lists example text | Words from the example are still in `product.js` or `script.txt` | Replace them, or delete the line if the film does not use it |
| `check` says a word touches the edge | It is too long, or it slides out at full strength | Use `fit()`, or fade it while it leaves |
| `this film has a scene for each of 7 script lines` | A line was added to or removed from `script.txt` | Keep the number of lines, or add a scene and change that number in `film.js` |
| `check` lists lines under "the voice says what script.txt says" | `script.txt` changed after the voice was made | Run `voice.py` again |
| Two words on top of each other for a moment | The new line starts before the old one has left | Give the old one an earlier `out` time |
| Something moves but has no motion blur | It was moved without `put()` or `tx()` | Call `mark('a name', x, y)` where it is drawn |
| A 3D object shows in another scene | It was never hidden | `pose(thing, 0, -9, 0, 0, 0, 0, 0)` hides it |
| Logo lost on a dark background | It is a dark logo | Leave it: it gets a white tile. Or add a light version as `logoOnDark` |

## Rules that keep it honest and safe to post

- Every claim in the film is true today. Take numbers from the person, with a source. Leave out a claim you cannot back.
- No invented reviews, users, logos of customers or press quotes. Names inside the pictures are plainly made-up examples.
- When the person shows you a video they like, borrow its pace and structure. Write your own words, screens and drawings.
- Music, sounds, photos and fonts: use the ones that come with the template, or files the person has a licence for.
