---
name: demo-video-ui-reel
description: Use when someone wants a polished UI animation reel without a voice, where a camera flies over a wall of interface parts such as search, switches, a slider, chat, a calendar, a menu, a dock and a button, each working as it arrives.
---

# Demo video: UI reel

A wall of nine tiles. The camera flies from one to the next, each part does its trick when it lands, and then the whole wall is seen at once with the name in the middle. No voice, about 24 seconds. Wide only, up to 4K.

Best for **showing craft**: design tools, apps with a beautiful interface, a portfolio or a launch thread.

**Read `GUIDE.md` in this folder first.** It has the set-up, the questions to ask, the building blocks, the checks and the rules, and they apply here too.

## The film

| Scene | In `product.js` |
|---|---|
| Search | `search`: the start of a question, then the words that take turns |
| Switches | `no`: three things people can forget |
| Slider | `slider`: a label, and the number it goes from and to |
| Chat | `ask` |
| Calendar | `date`: month, day, what is on it |
| Menu | `menu`, `menuPick` |
| Dock | `dock`: five icons with labels |
| Button | `button`: before and after |
| The wall, then the end card | `name`, `tagline`, `url`, `note` |

## What makes this one work

- Use the product's real menu names and button labels, and only controls it really has.
- Each tile is one entry in `PARTS`: a colour, and a function that paints it around 0,0 from the moment `a` the camera lands. Swap one for a part of your own.
- `GRID` is the route. `AR` is how long the camera stays.
