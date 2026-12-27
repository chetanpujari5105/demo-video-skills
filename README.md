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

## What they can look like

The moving pictures below are films made for [Sidekick](https://sidekickapp.in), an app that puts your Android on your Mac. The skills grew out of these films. Each skill starts you with a shorter film for a made-up app, and you and your agent build it up from there with your own screens and words.

### Launch

![Sidekick launch film: a photo stack between the words No cable and No cloud, phones circling, a progress bar reaching 100, confetti, floating cards and the logo](https://raw.githubusercontent.com/chetanpujari5105/demo-video-skills/films/launch.gif)

[Download the full film](https://github.com/chetanpujari5105/demo-video-skills/raw/films/launch.mp4) (33 s, no sound in this copy)

<details>
<summary>See the film you start from</summary>

![Launch film: words, a product window, three cards, a count to 100 and an end card](previews/launch.gif)

</details>

### Story

![Sidekick story film: photos flying past the word away, notifications and photos moving from an Android to a Mac, a reply being typed and the logo](https://raw.githubusercontent.com/chetanpujari5105/demo-video-skills/films/story.gif)

[Download the full film](https://github.com/chetanpujari5105/demo-video-skills/raw/films/story.mp4) (60 s, with voice and music)

<details>
<summary>See the film you start from</summary>

![Story film: a dark problem scene, a question, the product, two claims and an end card](previews/story.gif)

</details>

### Glass

![Sidekick glass film: a glass Android robot, a glowing mask, a message being answered, windows floating in the dark and copy and paste between devices](https://raw.githubusercontent.com/chetanpujari5105/demo-video-skills/films/glass.gif)

[Download the full film](https://github.com/chetanpujari5105/demo-video-skills/raw/films/glass.mp4) (40 s, with music)

<details>
<summary>See the film you start from</summary>

![Glass film: a glowing glass question mark, the logo lighting up, a message being answered, the product on desktop and phone, and an end card](previews/glass.gif)

</details>

### 3D showreel

![Sidekick showreel: a 3D folder throwing out letters, a floating desk, a pixel phone, app tiles, drag and drop and the logo](https://raw.githubusercontent.com/chetanpujari5105/demo-video-skills/films/showreel.gif)

[Download the full film](https://github.com/chetanpujari5105/demo-video-skills/raw/films/showreel.mp4) (20 s, with sound)

<details>
<summary>See the film you start from</summary>

![3D showreel: a floating desk of sticky notes, a folder that throws out the product name in 3D letters, app screens, drag and drop, and an end card](previews/showreel.gif)

</details>

### Brand film

![Sidekick brand film: faces behind the word Android, a tired person, a wall of photos, the app on a desk, a phone and a laptop, and the line Left out is over](https://raw.githubusercontent.com/chetanpujari5105/demo-video-skills/films/brand-film.gif)

[Download the full film](https://github.com/chetanpujari5105/demo-video-skills/raw/films/brand-film.mp4) (40 s, with voice and music)

<details>
<summary>See the film you start from</summary>

![Brand film: faces, the problem, a wall of files, the logo, the product on a laptop and phone, one big line, and an end card](previews/brand-film.gif)

</details>

The Sidekick film uses stock clips. The film you start from has drawn faces instead: add your own clips and the skill grades them and puts your app into any green screen.

These previews are silent, small and cut short. Every film you make has sound.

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
node studio.cjs check              tests the film and finds leftover example text
node studio.cjs sheet              the whole film as one picture
node studio.cjs draft              a quick version
node studio.cjs final              1080p with motion blur (--4k for 4K)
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

The Sidekick films are examples to watch and are not covered by the MIT licence. Their [credits](https://github.com/chetanpujari5105/demo-video-skills/tree/films#credits) are on the `films` branch.

Made by [Chetan Pujari](https://github.com/chetanpujari5105).
