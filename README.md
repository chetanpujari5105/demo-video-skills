# Demo video skills

Make a product demo video by asking your coding agent for one. You bring a name, a logo and a few words. The skill builds the film, checks it, and renders it wide or vertical, up to 4K.

## Which one do I want?

| | Pick this if | Voice | Length | You bring |
|---|---|---|---|---|
| **[Launch](skills/demo-video-launch)** | You want energy: big words and your product moving to music | No | 16 s | Name, logo, a few words |
| **[Story](skills/demo-video-story)** | Your product needs a sentence of explanation first | Yes, a free AI voice or your own | about 18 s, follows your script | About 8 short lines |

Not sure? Just say "make me a demo video". The `demo-video` skill asks which kind you want.

### Launch

![Launch film: words, a product window, three cards, a count to 100 and an end card](previews/launch.gif)

### Story

![Story film: a dark problem scene, a question, the product, two claims and an end card](previews/story.gif)

These previews are silent and small. The real films have sound.

## Install

**Claude Code**

```
/plugin marketplace add chetanpujari5105/demo-video-skills
/plugin install demo-video-skills@demo-video-skills
```

**Any other agent that reads skills:** copy the folders inside `skills/` into your agent's skills folder. Each one works alone.

You also need [Node](https://nodejs.org) 22.12 or newer, Google Chrome and [ffmpeg](https://ffmpeg.org). Story also needs [uv](https://docs.astral.sh/uv/) for the voice, and downloads about 340 MB once if you use the free AI voice.

## Use

Say something like:

> Make a launch video for my app. It's called Fernly, it reminds you to water your plants, the site is in this folder.

> Make a vertical story video for my product and write the script with me first.

Your agent asks for what is missing, builds the film in a new folder, shows you a quick draft, and renders the final when you are happy.

Prefer to do it by hand? Copy a `template/` folder, run `npm install`, edit `product.js`, then:

```
node studio.cjs check              finds doubled motion, cut-off text and missing files
node studio.cjs sheet              the whole film as one picture
node studio.cjs draft              a quick version
node studio.cjs final              1080p, 60 fps, motion blur (--4k for 4K)
```

Add `--format reel` for vertical.

## Good to know

- **Sound effects and the beat are made by code**, so there is nothing to license. Drop your own files into `sfx/` or `music/` to replace them, and use only music you have the right to post.
- **The example app is a placeholder.** Swap in your own screens before you post.
- Built and tested on a Mac. Windows and Linux should work but have not been tested.

## Licence

The code is [MIT](LICENSE). Other parts keep their own terms:

| Part | Terms |
|---|---|
| Figtree font (`template/assets/Figtree.ttf`) | SIL Open Font License 1.1, text included |
| GSAP, installed by `npm install` | [GSAP standard licence](https://gsap.com/standard-license), free of charge |
| puppeteer-core and sharp, installed by `npm install` | Apache 2.0 |
| Example narration, made with [Kokoro](https://github.com/hexgrad/kokoro) | The voice model is Apache 2.0 |

Made by [Chetan Pujari](https://github.com/chetanpujari5105).
