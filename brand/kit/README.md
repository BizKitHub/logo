<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./animated/kit-wake-dark.svg">
    <img src="./animated/kit-wake-light.svg" alt="Kit waking up from the BizKitHub logo" width="200">
  </picture>
</div>

# Kit, the BizKitHub AI agent

**Kit** is the AI agent built into BizKitHub. It is the BizKitHub logo that woke up: the same ring, core and satellite, rearranged into a face. This page is Kit's character sheet: what Kit is, where it came from, how it is drawn, and which variants and animations exist.

- **What Kit does** (product docs): <https://docs.bizkithub.com/en/ai-assistant-and-agents>
- **Kit on the website**: <https://bizkithub.com/en/ai>
- **Kit in the logo guidelines**: <https://docs.bizkithub.com/en/logo#kit> (live, animated Kit)
- **Logo guidelines** (the mark Kit is built from): <https://docs.bizkithub.com/en/logo>
- **Back to the brand kit**: [`../../README.md`](../../README.md)

**Contents**: [Who Kit is](#who-kit-is) · [Meaning](#meaning-the-logo-that-woke-up) · [Story](#story) · [Construction](#construction) · [Colours](#colours) · [Poses](#poses) · [Animation](#animation) · [Where Kit appears](#where-kit-appears) · [Usage rules](#usage-rules) · [Files](#files)

## Who Kit is

Kit is an **AI agent that works with the organisation's data**, not a decorative mascot. It sits in a chat window available in every admin module and answers the way a colleague would: it explains why an order was not paid, proofreads an article, or summarises a long e-mail.

- **Reads with your permissions.** Kit can see orders, invoices, contacts, products, calendar, e-mails, issues, files, activity, statistics, settings and the documentation, but each source needs the same permission as the module itself.
- **Reads, does not write.** In the chat Kit only reads data. When an action makes sense (an e-mail, a task for colleagues, a support ticket), it prepares a draft and a person confirms it.
- **Works out loud.** While it works, Kit shows each step (*Looking up order 2026-0142*, *Checking GoPay payments*), so you can see which data it reads.
- **Accountable.** It runs on models from Google and OpenAI; every call is logged with its token count and cost, and the audit tells a person, an API key and a system job apart.

Kit introduces itself as: *"Hi, I'm Kit. In BizKitHub I watch orders, match payments and prepare invoices. How can I help you?"* Its name is the middle of Biz**Kit**Hub.

→ Full behaviour, data access and how to switch AI off: [AI assistant and agents](https://docs.bizkithub.com/en/ai-assistant-and-agents).

## Meaning: the logo that woke up

Kit is not a new drawing. It reuses the three parts of the [Orbit Satelit mark](https://docs.bizkithub.com/en/logo#meaning) and moves them:

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./kit-wake-storyboard-dark.svg">
  <img src="./kit-wake-storyboard-light.svg" alt="Kit waking up from the logo mark into a face, in five steps" width="750">
</picture>

| Logo part | Meaning in the logo | Becomes in Kit |
|---|---|---|
| **Ring** (brick) | the platform | the head. It turns a quarter (−45°), so the gap moves from the upper right to the top. |
| **Core** (graphite) | the customer's home | the **left eye** |
| **Satellite** (terracotta) | the detail we take care of | rides the gap to the top and drops in as the **right eye** |
| *(new)* | | an **antenna** grows out of the gap: the signal that Kit is listening and working |

So the agent literally looks at the world with the customer and the detail, framed by the platform. When Kit is asleep, it *is* the logo; when it wakes up, nothing is added except the antenna. That is why Kit and the BizKitHub mark can never drift apart.

## Story

| Until 23 November 2026: "Agent" | Since 23 November 2026: Kit |
|---|---|
| <img src="./legacy/agent-golem.svg" alt="Agent, the steam-golem mascot that preceded Kit" height="200"> | <picture><source media="(prefers-color-scheme: dark)" srcset="./kit-dark.svg"><img src="./kit-light.svg" alt="Kit" height="160"></picture> |

- **17 August 2026.** The admin's AI agent got its first mascot, **Agent**: a steam golem in brand colours with a kettle on its back, a glowing chest furnace, steam puffs and blinking eyes. In the header it had to be cropped to the head only ([`agent-golem-head.svg`](./legacy/agent-golem-head.svg)), because the full figure turned to mush at icon size.
- **23 November 2026.** The new bizkithub.com homepage introduced **Kit** (*"Meet Kit. The AI agent that works with your data."*), and on the same day Kit replaced the golem everywhere in the admin: header button, side panel, chat and the Connect AI agent dialog. Kit got its moods (thinking, answering, error) the same day.
- **8 December 2026.** Kit learned to **squint** while searching, and the homepage hero became a clickable admin demo in which Kit works out loud.

Kit won because it is built from the logo itself: it reads at 14 px, needs no separate icon crop, and every Kit on screen is also a BizKitHub mark.

## Construction

Kit is drawn on the same **64 × 64 grid** as the [logo construction](https://docs.bizkithub.com/en/logo#construction) (see also [Construction](../../README.md#construction) in the brand kit). The viewBox is `-4 -6 72 72`, which adds room above the grid for the antenna.

| Part | Awake geometry (grid units) |
|---|---|
| Ring | Identical to the logo (axis radius 20, stroke 10, gap 56°), rotated **−45°** around 32 / 32, so the gap points straight up. |
| Left eye (core) | Pill **7.5 × 11**, fully rounded, centred at **25.5 / 33**. Shrinks from the core's Ø 13. |
| Right eye (satellite) | Pill **7.5 × 11**, centred at **38.5 / 33**. Grows from the satellite's Ø 10. |
| Antenna | Stem from y 17 up to y 4, stroke **3.2** with round caps; tip Ø **6.8** at 32 / 4. |
| Happy eyes | The pills fade into arcs (stroke 3.2, round caps), ±3.6 wide. |

The wake-up morph takes the ring rotation, the satellite's path over the top (a quadratic curve with a slight overshoot as it drops in), the eye resize and the antenna growth through one progress value from 0 (logo) to 1 (face), as in the storyboard above.

## Colours

| Part | On light surfaces | On dark surfaces |
|---|---|---|
| Ring and antenna | Brick `#EC6C50` | Brick `#EC6C50` (never changes) |
| Left eye (core) | Graphite `#1D2125` | White `#FFFFFF` |
| Right eye (satellite) | Terracotta `#C24F37` | Sand `#D8B98C` |

This mirrors the logo's [colour versions](https://docs.bizkithub.com/en/logo#color-versions): primary on light, primary-dark on dark. In code, the left eye is `--kit-a` (default `currentColor`), the right eye `--kit-b`, and `tone="dark"` switches the right eye to sand.

## Poses

Every pose exists for light and dark surfaces (the images below switch with your GitHub theme). All files are in [`poses/`](./poses/).

| Awake | Asleep (logo) | Happy | Wink |
|:-:|:-:|:-:|:-:|
| <picture><source media="(prefers-color-scheme: dark)" srcset="./kit-dark.svg"><img src="./kit-light.svg" alt="Kit awake" width="96"></picture> | <picture><source media="(prefers-color-scheme: dark)" srcset="./poses/kit-logo-dark.svg"><img src="./poses/kit-logo-light.svg" alt="Kit asleep, which is the logo mark" width="96"></picture> | <picture><source media="(prefers-color-scheme: dark)" srcset="./poses/kit-happy-dark.svg"><img src="./poses/kit-happy-light.svg" alt="Kit happy" width="96"></picture> | <picture><source media="(prefers-color-scheme: dark)" srcset="./poses/kit-wink-dark.svg"><img src="./poses/kit-wink-light.svg" alt="Kit winking" width="96"></picture> |
| Default. Blinks every few seconds. | Before waking up; identical to the symbol. | After finishing a task, on hover, when greeting. | On click, after an answer arrives. |

| Thinking | Searching | Answering | Error |
|:-:|:-:|:-:|:-:|
| <picture><source media="(prefers-color-scheme: dark)" srcset="./poses/kit-thinking-dark.svg"><img src="./poses/kit-thinking-light.svg" alt="Kit thinking" width="96"></picture> | <picture><source media="(prefers-color-scheme: dark)" srcset="./poses/kit-searching-dark.svg"><img src="./poses/kit-searching-light.svg" alt="Kit searching" width="96"></picture> | <picture><source media="(prefers-color-scheme: dark)" srcset="./poses/kit-answering-dark.svg"><img src="./poses/kit-answering-light.svg" alt="Kit answering" width="96"></picture> | <picture><source media="(prefers-color-scheme: dark)" srcset="./poses/kit-error-dark.svg"><img src="./poses/kit-error-light.svg" alt="Kit in the error state" width="96"></picture> |
| Looks up and to the left; the antenna pulses. | Eyes narrow while reading through data. | Looks down at the text it writes; the antenna pulses. | Eyes droop and drop. |

**Avatars** for chat integrations and profile pictures: [`kit-avatar-light`](./kit-avatar-light.svg) (blush `#FBEEEB` disc) and [`kit-avatar-dark`](./kit-avatar-dark.svg) (graphite `#1D2125` disc), SVG and 512 px PNG.

## Animation

Kit is alive in the product. The animated SVGs in [`animated/`](./animated/) reproduce the real motion for places where React is not available (slides, docs, README files):

| Wake-up loop (9 s) | Working loop (6 s) |
|:-:|:-:|
| <picture><source media="(prefers-color-scheme: dark)" srcset="./animated/kit-wake-dark.svg"><img src="./animated/kit-wake-light.svg" alt="Kit waking up, winking, smiling and falling asleep again" width="140"></picture> | <picture><source media="(prefers-color-scheme: dark)" srcset="./animated/kit-working-dark.svg"><img src="./animated/kit-working-light.svg" alt="Kit thinking, searching, answering and smiling" width="140"></picture> |
| asleep → wake → wink → smile → blink → asleep | thinking → searching → answering → happy |

| Behaviour | Timing in the product |
|---|---|
| Wake-up (logo → face) | 1.6 s, starts when 60 % of Kit is in view (or on mount) |
| Blink (both eyes) | 0.17 s, every 2.8 to 6.2 s at random |
| Wink (right eye) | 0.34 s; on click, after an answer, every 9 s when greeting |
| Antenna pulse | ±32 % at 1.6 Hz, only while thinking or answering |
| Gaze, squint, smile | eased with a 0.12 s time constant |
| `prefers-reduced-motion` | Kit becomes a still image |

All Kits on a page share one animation loop that parks when nothing moves, so an idle Kit in the header costs a few DOM writes every ~3 seconds.

## Where Kit appears

| Surface | Kit there |
|---|---|
| **Admin header** | 28 px button that opens the chat. Follows the header colour (sand eye on dark headers), looks up and smiles on hover, winks on click, shows an unread badge. |
| **Admin chat window** | 26 px avatar with a presence dot: green idle, pulsing amber while working, red on error. Smiles and winks when an answer is done. |
| **Chat messages** | 27 px avatar next to each answer, showing the live mood. |
| **Universal search** | Kit sits in the search field (on a graphite tile in the *Ask Kit* entry) and hands over to a spinner while results load. |
| **Connect AI agent dialog** | 160 px Kit that wakes up, greets and looks around. |
| **Issues** | 26 px avatar on AI-written comments; 14 px in the issue preview's last-comment line. |
| **bizkithub.com** | Homepage hero demo (Kit works out loud), *Meet Kit* section where a big Kit wakes up and greets the docked one, and the docked chat bubble in the corner of every page. |

## Usage rules

- **Kit is the agent, never the company.** Use the [BizKitHub logo](https://docs.bizkithub.com/en/logo) for the brand; use Kit only where the AI agent speaks or acts.
- **Pick the tone by surface**, exactly like the logo's colour versions. The ring and antenna stay brick on every background.
- **Do not redraw Kit.** No mouth, body, limbs, extra accessories or new colours. Its whole expression is the eyes and the antenna.
- **Do not animate Kit by hand.** Use the files here or the `Kit` component, so the motion stays the same everywhere.
- Kit stays legible down to **14 px**.

## Files

| File | Use |
|---|---|
| [`kit-light.svg`](./kit-light.svg) · [`.png`](./kit-light.png) / [`kit-dark.svg`](./kit-dark.svg) · [`.png`](./kit-dark.png) | Default awake Kit, transparent background |
| [`kit-avatar-light.svg`](./kit-avatar-light.svg) · [`.png`](./kit-avatar-light.png) / [`kit-avatar-dark.svg`](./kit-avatar-dark.svg) · [`.png`](./kit-avatar-dark.png) | Round avatar |
| [`poses/`](./poses/) | Asleep, happy, wink, thinking, searching, answering, error (light + dark) |
| [`animated/`](./animated/) | Wake-up and working loops (animated SVG, light + dark) |
| [`kit-wake-storyboard-light.svg`](./kit-wake-storyboard-light.svg) / [`-dark.svg`](./kit-wake-storyboard-dark.svg) | Logo → face storyboard |
| [`legacy/`](./legacy/) | *Agent*, the steam golem that preceded Kit (full figure + head crop, animated) |

The files are rendered from the `Kit` React component, which is the source of truth for geometry and motion. It lives in three identical copies: `frontend/components/kit/Kit.tsx` (bizkithub.com), `admin/src/components/Kit/Kit.tsx` (admin) and `docs/app/components/brand/Kit.tsx` (docs.bizkithub.com). When the component changes, port the change to [`scripts/render-kit.mjs`](../../scripts/render-kit.mjs) and regenerate (then drop the duplicate `poses/kit-awake-*.svg`, the awake pose is `kit-{light,dark}.svg`):

```bash
node scripts/render-kit.mjs brand/kit
rm brand/kit/poses/kit-awake-*.svg
for f in kit-light kit-dark kit-avatar-light kit-avatar-dark; do rsvg-convert -w 512 brand/kit/$f.svg -o brand/kit/$f.png; done
```
