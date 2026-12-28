---
name: demo-video-checklist
description: Use when someone wants a cheerful product video without a voice where chores get done one by one, such as a to-do list in bright bands of colour, an assistant or automation demo, or an app that takes work off people's hands.
---

# Demo video: Checklist

Three chores fill the screen as three bands of colour. Each band opens, the product does the job inside it, and it folds up with a tick. Then they all slide away. No voice, about 18 seconds. Wide only, up to 4K.

Best for products that **do things for people**: assistants, automations, admin and support tools.

**Read `GUIDE.md` in this folder first.** It has the set-up, the questions to ask, the building blocks, the checks and the rules, and they apply here too.

## The film

| Scene | In `product.js` |
|---|---|
| The day | `title`: two to four words |
| Three bands slide in | `chores`: three chores in the customer's own words, each with a tired little aside |
| Each band opens | `jobs`: a reply being typed, a search that finds it, a meeting that gets moved |
| All gone, one big tick | `finish` |
| End card | `tagline`, `url`, `note` |

## What makes this one work

- The three job cards are a **reply**, a **search** and a **calendar**. When the product does something else, draw that card in `body` in `film.js`. Do not bend the truth to fit the cards.
- Ask for the three chores people complain about most. Real complaints make this film.
- The band colours are in `jobs`. Keep them bright and far apart.
