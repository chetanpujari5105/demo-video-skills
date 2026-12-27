---
name: demo-video
description: Use when someone asks for a demo video, product video, promo, launch film, app ad or explainer and has not said which style they want, or asks what kinds of demo video can be made.
---

# Which demo video?

Help the person pick one style, then use that style's skill. Do not start building here.

If their request already points to one style, say which one and why in one sentence, and go on. Otherwise ask one question, with these choices:

| Pick | When they want | They need to bring | Skill |
|---|---|---|---|
| **Launch** | Energy. Big words and the product moving to music, no voice. Good for a launch day post | Name, logo, a few words | `demo-video-launch` |
| **Story** | An explanation. A voice tells the problem and the fix, with words on screen. Good for something people don't get at a glance | A script of about 8 short lines, or let you draft it | `demo-video-story` |
| **Glass** | A premium look. Glowing glass logo and name, app screens kept clear, no voice | Name, logo, a few words | `demo-video-glass` |
| **3D showreel** | Surprise and speed. 3D logo and letters, a new idea every two seconds, no voice. Wide only | Name, logo, a few words | `demo-video-showreel` |
| **Brand film** | A feeling. People first, then the product in their hands, no voice. Wide only | Name, logo, a few words, and short clips when they have them | `demo-video-brand-film` |

Quick test: if a stranger understands the product from one screenshot, suggest Launch. If it needs a sentence of explanation, suggest Story. If they talk about looks, suggest Glass or 3D showreel. If they talk about people, suggest Brand film.

All styles go up to 4K. Launch, Story and Glass make wide and vertical films. If the person needs vertical, offer only those three. If the person wants both a teaser and an explanation, make one first, then reuse its words, colours and logo for the other. Fill in the other skill's own `product.js` again: the files do not have the same shape. Launch and Story keep their screens in `ui.js`, the other three in `app.js`.

If the chosen skill is not installed, tell them how to add it: https://github.com/chetanpujari5105/demo-video-skills
