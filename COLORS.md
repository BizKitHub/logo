# BizKitHub colours

**The rule: BizKitHub has nine brand colours. Five come from the logo, four support them, and each supporting colour has exactly one job. Every brand-coloured pixel on every BizKitHub surface (logo, avatars, Kit, websites, the administration, e-mails) is one of these nine values. There are no other brand colours, and no "almost brick" shades.**

- Logo guidelines (the authoritative reference for the mark): <https://docs.bizkithub.com/en/logo>
- Colour system as used in the interface: <https://docs.bizkithub.com/en/color>
- Machine-readable source of truth: [`colors/bkh-colors.json`](./colors/bkh-colors.json), CSS variables: [`colors/bkh-colors.css`](./colors/bkh-colors.css)

<p align="center"><img src="./colors/palette.svg" alt="BizKitHub brand colours: brick, terracotta, graphite, sand, white; brick light, terracotta deep, blush, night" width="960"></p>

**Contents**: [Logo colours](#logo-colours) · [Supporting colours](#supporting-colours) · [Which colour for what](#which-colour-for-what) · [Contrast](#contrast) · [Logo, avatars and Kit](#logo-avatars-and-kit) · [Tokens in code](#tokens-in-code) · [What is not a brand colour](#what-is-not-a-brand-colour) · [Keeping it unified](#keeping-it-unified) · [Why this system](#why-this-system) · [Changelog](#changelog)

## Logo colours

These five colours draw every version of the logo. They never change.

| | Name | HEX | RGB | Job |
|---|---|---|---|---|
| <img src="./colors/swatch/brick.svg" width="20" height="20" alt=""> | **Brick** | `#EC6C50` | 236 108 80 | The ring. The brand accent. |
| <img src="./colors/swatch/terracotta.svg" width="20" height="20" alt=""> | **Terracotta** | `#C24E36` | 194 78 54 | The satellite on light surfaces. The action colour: primary buttons with a white label. |
| <img src="./colors/swatch/graphite.svg" width="20" height="20" alt=""> | **Graphite** | `#1D2125` | 29 33 37 | The core and the wordmark. The BizKitHub black and the dark brand surface. |
| <img src="./colors/swatch/sand.svg" width="20" height="20" alt=""> | **Sand** | `#D8B98C` | 216 185 140 | The satellite on dark surfaces. |
| <img src="./colors/swatch/white.svg" width="20" height="20" alt=""> | **White** | `#FFFFFF` | 255 255 255 | Core and wordmark on dark surfaces; negative versions. |

## Supporting colours

The logo colours alone do not cover readable text on light and dark surfaces. Four supporting colours close that gap, one job each.

| | Name | HEX | RGB | Its one job |
|---|---|---|---|---|
| <img src="./colors/swatch/brick-light.svg" width="20" height="20" alt=""> | **Brick light** | `#F59076` | 245 144 118 | Brand text and links **on dark** surfaces. |
| <img src="./colors/swatch/terracotta-deep.svg" width="20" height="20" alt=""> | **Terracotta deep** | `#A6432E` | 166 67 46 | Brand text and links **on light** surfaces; hover state of terracotta. |
| <img src="./colors/swatch/blush.svg" width="20" height="20" alt=""> | **Blush** | `#FBEEEB` | 251 238 235 | Brand tint: selected rows, badges, highlighted blocks, Kit avatar background. |
| <img src="./colors/swatch/night.svg" width="20" height="20" alt=""> | **Night** | `#0C0D0F` | 12 13 15 | The deepest dark: footer, code blocks, hero bands; ink on light marketing pages. |

Terracotta deep is terracotta with the lightness lowered by 7 % (HSL 10.5° 56.6 % 41.6 %). Brick light is the light partner of brick that already lived in every site as `--brand-2`.

## Which colour for what

Pick by job, not by taste. If a job is not in this table, it is not a brand job.

| Job | On light surfaces | On dark surfaces |
|---|---|---|
| Accent: logo ring, icons, focus ring, large headings, progress, chart highlight | Brick `#EC6C50` | Brick `#EC6C50` |
| Primary button (white label) | Terracotta `#C24E36` | Terracotta `#C24E36` |
| Primary button hover / pressed | Terracotta deep `#A6432E` | Terracotta deep `#A6432E` |
| Link, brand-coloured text | Terracotta deep `#A6432E` | Brick light `#F59076` |
| Tint behind selected or highlighted content | Blush `#FBEEEB` | Brick at 12 to 20 % over the surface |
| Dark brand surface: app icon, avatar, dark header, toast | Graphite `#1D2125` | Graphite `#1D2125` |
| Deepest surface: footer, code, terminal | Night `#0C0D0F` | Night `#0C0D0F` |

Two consequences worth remembering:

1. **Brick never carries a white label and is never body text.** White on brick is only 3.1 : 1. A brick button is allowed only with a graphite label (5.3 : 1).
2. **A button may fade from terracotta to terracotta deep**, never from brick. Gradients use palette values only.

## Contrast

WCAG 2.2 ratios. AA needs 4.5 : 1 for normal text and 3 : 1 for large text and UI shapes.

| Foreground | Background | Ratio | Use |
|---|---|---|---|
| White | Terracotta `#C24E36` | 4.73 : 1 | AA. Primary button. |
| White | Terracotta deep `#A6432E` | 6.06 : 1 | AA. Button hover. |
| Terracotta deep `#A6432E` | White | 6.06 : 1 | AA. Links. |
| Terracotta deep `#A6432E` | Blush `#FBEEEB` | 5.35 : 1 | AA. Link in a selected row. |
| Graphite `#1D2125` | Brick `#EC6C50` | 5.27 : 1 | AA. Brick button with a dark label. |
| Brick light `#F59076` | Graphite `#1D2125` | 7.04 : 1 | AA. Links on dark. |
| Sand `#D8B98C` | Graphite `#1D2125` | 8.67 : 1 | AA. Satellite, accent text on dark. |
| White | Graphite `#1D2125` | 16.2 : 1 | AA. Wordmark on dark. |
| White | Brick `#EC6C50` | 3.08 : 1 | **Fails** for text. Never a white label on brick. |
| Brick `#EC6C50` | White | 3.08 : 1 | Large type and icons only. |

## Logo, avatars and Kit

Every artwork file in [`brand/`](./brand/) uses the five logo colours and nothing else. The one addition is blush behind the light Kit avatar. VikiTron and the archived `legacy/` files are outside the rule.

| Artwork | Light version | Dark version |
|---|---|---|
| Logo, symbol, covers | Ring brick, satellite terracotta, core and wordmark graphite | Ring brick, satellite sand, core and wordmark white |
| Avatars | White tile, brick ring, terracotta satellite, graphite core | Graphite tile, brick ring, sand satellite, white core |
| App icon | | Graphite tile, brick ring, sand satellite, white core |
| Mono version | Graphite only | |
| **Kit**, the AI agent | Ring and antenna brick; left eye graphite (`--kit-a`); right eye terracotta (`--kit-b`); avatar on blush | Ring and antenna brick; left eye white; right eye sand |

Kit's right eye is the logo's satellite, so it is exactly terracotta `#C24E36` on light surfaces. (Until December 2026 Kit used `#C24F37`, one step off; it was unified.)

## Tokens in code

Each code base keeps its own variable names, but the values are the palette. Never type a brand HEX that is not in this file.

| Role | Public sites (`frontend`, `docs`, `support`, `status-page`, `cdn`, `pdf`, `proxy`, `backup-web`, `xhp`) | bizkithub.com v3 scope (`.bkh-v3`) | Administration (`admin`, HSL) | E-mails (`core`) |
|---|---|---|---|---|
| Brick | `--brand`, `--color-brand` | `--brick` | `--brand`, `--brand-500` (`10.8 80.4% 62%`) | |
| Brick light | `--brand-2`, `--brand-light` | `--brick-light`, `--link` (dark) | `.dark --brand` (`12.3 86.4% 71.2%`) | |
| Terracotta | `--brand-deep`, `--color-brand-deep` | `--terracotta`, `.btn-primary` | `--brand-700`, `--brand-hover` (`10.3 56.5% 48.6%`) | `Color.orange`, digest `BRAND` |
| Terracotta deep | `--brand-ink` (docs), `.btn-primary:hover` | `--link` (light), `.btn-primary:hover` | `--brand-800` (`10.5 56.6% 41.6%`) | digest `brandText` |
| Blush | `--secondary`, `--color-secondary` | `--tint` (light) | `--brand-50` is a derived tint | digest `brandTint` |
| Graphite | `--ink-soft`, `night-soft` | `--ink`, `--text` | | |
| Night | `--ink`, `night`, footer canvas | | | |
| Kit eyes | `--kit-a`, `--kit-b` | `--kit-a`, `--kit-b` | `[--kit-b:#C24E36]` | |

The admin `--brand-50 … --brand-900` ramp is a derived product-UI scale for tints and states. Its anchors are palette values (500 = brick, 700 = terracotta, 800 = terracotta deep); the other steps are not brand colours and must not be copied into other products.

## What is not a brand colour

These colours are allowed, but they are not part of the brand and the rule above does not govern them:

- **Neutrals** (greys for text, lines and surfaces). Each product tunes its own scale: the marketing sites share one warm grey set, the docs use Tailwind neutral, the administration uses shadcn zinc. Only graphite and night are brand.
- **Status colours**: green, blue, amber and red mean status and are never decoration.
- **Charts and categories**: data palettes, module colours, user-picked colours, file-type icons.
- **Third-party marks**: payment methods, social networks, flags.
- **VikiTron** (`#294159` navy, `#E35840` red) is an independent brand with its own palette; see [VikiTron](./README.md#vikitron).

## Keeping it unified

1. **One source.** [`colors/bkh-colors.json`](./colors/bkh-colors.json) holds the nine values, their roles and the token mapping. [`colors/bkh-colors.css`](./colors/bkh-colors.css) is the same as CSS variables, ready to copy. The pictures in this file are generated from the JSON by [`scripts/render-palette.mjs`](./scripts/render-palette.mjs).
2. **One check.** [`scripts/check-brand-colors.mjs`](./scripts/check-brand-colors.mjs) scans every BizKitHub repository in the workspace and fails on any warm HEX that is close to a brand colour but not equal to it (a typo or a home-made shade). Run it from the workspace root before committing colour changes:

   ```bash
   node logo/scripts/check-brand-colors.mjs          # grouped by colour
   node logo/scripts/check-brand-colors.mjs --list   # one line per hit
   ```

   Deliberate look-alikes (status reds, flags, colour pickers, legacy files) are listed with a reason in [`colors/check-exceptions.json`](./colors/check-exceptions.json).
3. **Changing a colour** means: edit the JSON and CSS here first, regenerate the previews, update the [colour system page](https://docs.bizkithub.com/en/color) (`docs/lib/brand.ts`), then replace the value in every repository until the check passes. A new brand colour is added only with a job that none of the nine can do.

## Why this system

Before December 2026 every site had grown its own "darker brick": `#C8512F` on most public sites (4.49 : 1, just failing AA), `#BB4826` in the docs, a `#C74F37`→`#B5452F` gradient on bizkithub.com, `#B0432D` and `#B5452F` for links, `#C4543A` in the administration, `#E95736` in e-mails, and Kit's eye at `#C24F37`, one step off terracotta. Four options were weighed:

| Option | Verdict |
|---|---|
| Leave each product its own shades | Rejected: this is how the drift happened. |
| Publish an npm package `@bizkithub/brand` | Rejected for now: needs a registry and version bumps across eleven repos with mixed Tailwind 3 and 4 set-ups, for nine values. |
| Load a shared CSS file from the CDN at runtime | Rejected: the workspace forbids runtime third-party CSS, and a CDN outage would recolour every site. |
| **Canonical palette in this repo, values copied into each product, plus an automated near-miss check** | **Chosen.** Same pattern as the shared footer: no runtime dependency, each repo keeps its token names, and drift fails a check instead of hiding. |

The darker brand colour became the logo's own terracotta (4.73 : 1, passes AA) instead of a new invented shade, so the interface and the logo share one red-brown.

## Changelog

| Date | Change |
|---|---|
| 2026-12-10 | v1.0.0. Nine-colour rule. Replaced `#C8512F`, `#BB4826`, `#C74F37`, `#C24F37`, `#C4543A`, `#C44E35`, `#E95736` (buttons) → terracotta `#C24E36`; `#A33F21`, `#B5452F`, `#B0432D`, `#AC412C`, `#C4432A` → terracotta deep `#A6432E`; `#F59A80`, `#F28066`, `#F27E64`, `#FF987E` → brick light `#F59076`; `#FCEDE8`, `#FCEFEA`, `#FDEEE9` → blush `#FBEEEB`; `#F07357`/`#D6503A` gradients → brick/terracotta. Admin `--brand` set to the exact brick HSL. White-on-brick buttons in the public sites and the shared footer moved to terracotta. |
