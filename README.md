# Demo video skills

Make a product demo video by asking your coding agent for one. You bring a name, a logo and a few words. The skill builds the film, checks it, and renders it wide or vertical, up to 4K.

## Which one do I want?

| | Pick this if | Voice | Length | You bring |
|---|---|---|---|---|
| **[Launch](skills/demo-video-launch)** | You want energy: big words and your product moving to music | No | 16 s | Name, logo, a few words |
| **[Story](skills/demo-video-story)** | Your product needs a sentence of explanation first | Yes, a free AI voice or your own | about 18 s, follows your script | About 8 short lines |
| **[Glass](skills/demo-video-glass)** | The product should look premium: glowing glass, and screens that stay easy to read | No | 23 s | Name, logo, a few words |
| **[3D showreel](skills/demo-video-showreel)** | You want surprise: a 3D logo, flying letters, a new idea every two seconds | No | 18 s, wide only | Name, logo, a few words |
| **[Brand film](skills/demo-video-brand-film)** | The feeling matters most: people first, then your product in their hands | No | 22 s, wide only | Name, logo, a few words, and short clips when you have them |

Not sure? Just say "make me a demo video". The `demo-video` skill asks which kind you want.

### Launch

![Launch film: words, a product window, three cards, a count to 100 and an end card](previews/launch.gif)

### Story

![Story film: a dark problem scene, a question, the product, two claims and an end card](previews/story.gif)

### Glass

![Glass film: a glowing glass question mark, the logo lighting up, a message being answered, the product on desktop and phone, and an end card](previews/glass.gif)

### 3D showreel

![3D showreel: a floating desk of sticky notes, a folder that throws out the product name in 3D letters, app screens, drag and drop, and an end card](previews/showreel.gif)

### Brand film

![Brand film: faces, the problem, a wall of files, the logo, the product on a laptop and phone, one big line, and an end card](previews/brand-film.gif)

The faces above are drawn stand-ins. Add your own clips and the skill grades them and puts your app into any green screen.

These previews are silent and small. The real films have sound.

## Install

**Claude Code**

```
/plugin marketplace add chetanpujari5105/demo-video-skills
/plugin install demo-video-skills@demo-video-skills
```

**Any other agent that reads skills:** copy the folders inside `skills/` into your agent's skills folder. Each one works alone.

You also need [Node](https://nodejs.org) 22.12 or newer, Google Chrome and [ffmpeg](https://ffmpeg.org). Brand film needs Python 3.10 or newer once you add clips. Story also needs [uv](https://docs.astral.sh/uv/) and a one-time download of about 340 MB. That is the free AI voice, which also works out when each word is spoken, so it is needed with your own recording too.

## Use

Say something like:

> Make a launch video for my app. It's called Fernly, it reminds you to water your plants, the site is in this folder.

> Make a vertical story video for my product and write the script with me first.

Your agent asks for what is missing, builds the film in a new folder, shows you a quick draft, and renders the final when you are happy.

Prefer to do it by hand? Copy a `template/` folder, run `npm install`, edit `product.js`, then:

```
node studio.cjs check              finds doubled motion, cut-off text and leftover example text
node studio.cjs sheet              the whole film as one picture
node studio.cjs draft              a quick version
node studio.cjs final              1080p, 60 fps, motion blur (--4k for 4K)
```

Add `--format reel` for vertical (Launch, Story and Glass).

## Good to know

- **Sound effects and the beat are made by code**, so there is nothing to license. Drop your own files into `sfx/` or `music/` (Launch and Story) or `sounds/` (the other three) to replace them, and use only music you have the right to post.
- **The example app is a placeholder.** Swap in your own screens before you post.
- Built and tested on a Mac. Windows and Linux should work but have not been tested.

## Licence

The code is [MIT](LICENSE). Other parts keep their own terms:

| Part | Terms |
|---|---|
| Figtree font (`template/assets/Figtree.ttf`) | SIL Open Font License 1.1, text included |
| GSAP, installed by `npm install` | [GSAP standard licence](https://gsap.com/standard-license), free of charge |
| puppeteer-core and sharp, installed by `npm install` | Apache 2.0 |
| three.js, Figtree and JetBrains Mono, installed by `npm install` in Glass, 3D showreel and Brand film | three.js is MIT, the fonts are SIL Open Font License 1.1 |
| Example narration, made with [Kokoro](https://github.com/hexgrad/kokoro) | The voice model is Apache 2.0 |

Made by [Chetan Pujari](https://github.com/chetanpujari5105).
