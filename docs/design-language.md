# Design language: "HUD / tech panel"

A portable description of the Jaisor Gadgets website's visual style, for
building another UI that looks like it belongs to the same family. Read
it top to bottom once, then use the reference files and the checklist at
the end.

The style in one paragraph: a near-black page with a faint cyan
blueprint grid; content sits in dark, opaque panels with **chamfered
corners** (top-right and bottom-left cut at 45°) and a 1 px glowing
outline; headings are wide, uppercase **Orbitron**; every label, button,
spec and number is uppercase **Share Tech Mono** with wide letter
spacing; a small set of saturated accents (cyan, magenta, gold, red)
each carry one meaning. It should feel like a sci-fi heads-up display
or instrument panel, but stay quiet: thin lines, soft glows, lots of
dark space, no gradients on text, no noise.

## 1. Reference files

The source repo is **private**:
`https://github.com/jaisorgadgetsllc/jaisorgadgetsllc.github.io`. Links
below open in a browser for anyone with access. From another Claude Code
project, fetch a file with the GitHub CLI (already authenticated as a
user with access):

```sh
gh api -H "Accept: application/vnd.github.raw" \
  repos/jaisorgadgetsllc/jaisorgadgetsllc.github.io/contents/src/index.css
# binary files (images): add > file.jpg
```

| What | File | Why look at it |
| --- | --- | --- |
| Screenshot: home | [docs/design/home.jpg](https://github.com/jaisorgadgetsllc/jaisorgadgetsllc.github.io/blob/main/docs/design/home.jpg) | Hero panel, section headings, card grids, gold band, footer |
| Screenshot: catalog | [docs/design/products.jpg](https://github.com/jaisorgadgetsllc/jaisorgadgetsllc.github.io/blob/main/docs/design/products.jpg) | Filter rail, product cards, "coming next" (magenta) |
| Screenshot: product page | [docs/design/product.jpg](https://github.com/jaisorgadgetsllc/jaisorgadgetsllc.github.io/blob/main/docs/design/product.jpg) | Gallery, buy panel, tables, notes and warnings, sidebar |
| Screenshot: support | [docs/design/support.jpg](https://github.com/jaisorgadgetsllc/jaisorgadgetsllc.github.io/blob/main/docs/design/support.jpg) | Search, tiles, FAQ, resource lists |
| Tokens + panel/button CSS | [src/index.css](https://github.com/jaisorgadgetsllc/jaisorgadgetsllc.github.io/blob/main/src/index.css) | **The core of the style.** Copy it. |
| Page frame | [src/components/Layout.tsx](https://github.com/jaisorgadgetsllc/jaisorgadgetsllc.github.io/blob/main/src/components/Layout.tsx) | Backdrop grid + glows, sticky header, active nav underline, footer, `SectionHeading` |
| Cards | [src/components/ProductCard.tsx](https://github.com/jaisorgadgetsllc/jaisorgadgetsllc.github.io/blob/main/src/components/ProductCard.tsx), [NewsCard.tsx](https://github.com/jaisorgadgetsllc/jaisorgadgetsllc.github.io/blob/main/src/components/NewsCard.tsx) | Badges, image frame, price row, "photo pending" line art |
| Body content | [src/components/Blocks.tsx](https://github.com/jaisorgadgetsllc/jaisorgadgetsllc.github.io/blob/main/src/components/Blocks.tsx) | Sub-headings, diamond bullets, note/warn panels, numbered steps, tables |
| Hero + sections | [src/pages/HomePage.tsx](https://github.com/jaisorgadgetsllc/jaisorgadgetsllc.github.io/blob/main/src/pages/HomePage.tsx) | Hero callout tags, process tiles, gold call-to-action band |
| Logo (SVG, in code) | [src/components/Logo.tsx](https://github.com/jaisorgadgetsllc/jaisorgadgetsllc.github.io/blob/main/src/components/Logo.tsx) | J-hexagon mark + two-line wordmark |
| Favicon | [public/favicon.svg](https://github.com/jaisorgadgetsllc/jaisorgadgetsllc.github.io/blob/main/public/favicon.svg) | Square version of the mark |
| Logo PNGs | [assets/](https://github.com/jaisorgadgetsllc/jaisorgadgetsllc.github.io/tree/main/assets) | Horizontal and stacked logos, Etsy banner |
| Wireframe | [wireframes/WebWire.jpg](https://github.com/jaisorgadgetsllc/jaisorgadgetsllc.github.io/blob/main/wireframes/WebWire.jpg) | The original four-screen concept the style came from |

The logo and the company name belong to Jaisor Gadgets. Reuse them only
in a Jaisor Gadgets project; for anything else, borrow the style and
make a new mark.

## 2. Principles

- **Dark only.** `color-scheme: dark`. There is no light theme.
- **Every color means something.** Cyan = interactive/primary, magenta
  = news/new/upcoming, gold = primary call to action and "open/free",
  red = buy/act and danger. Don't pick an accent for looks.
- **Lines, not fills.** Panels are dark with a 1 px colored outline.
  Accent colors fill only small things: buttons, the 4 px heading bar,
  bullet diamonds, active-nav underline.
- **Glow is a highlight, not a texture.** A soft `drop-shadow` on hover,
  on the hero panel and on thin accent bars. Never on body text.
- **Mono for data, display for titles, system sans for reading.**
  Paragraphs stay in a plain sans so long text is easy to read.
- **Uppercase + tracking** for every label, kicker, button and nav item.
  Sentence case for paragraphs.
- **Restraint.** No gradients on text, no animated scanlines, no
  glitch effects, no stock photos. Real product photos in dark frames.

## 3. Color tokens

| Token | Hex | Role |
| --- | --- | --- |
| `ink` | `#05070c` | Page background |
| `panel` | `#080c16` | Panel fill (must be opaque) |
| `raised` | `#0d1422` | Inputs, table header rows, image backgrounds, inline code |
| `line` | `#1c2a42` | Hairlines, idle outlines, table borders |
| `frost` | `#f0f8ff` | Headings, primary text, prices |
| `haze` | `#a3b3c6` | Body text |
| `dim` | `#64768e` | Captions, meta, dates, table row labels |
| `cyan` | `#2ec4f1` | Primary accent: outlines, links, kickers, active nav, focus ring |
| `magenta` | `#c45a9e` | News, "what's new", coming soon |
| `gold` | `#ddb256` | Primary CTA (Shop), "open design" badges, hook/pull-quote, taglines |
| `signal` | `#ff2b2b` | Heading accent bars, Buy buttons, warnings and safety notes |
| `logo` | `#56c2cf` | The logo artwork only |

Shades come from opacity (`text-cyan/70`, `border-gold/70`,
`bg-ink/85`), never from new hex values. Panel outlines are mixed toward
`line` so they read as glowing wire, not paint:
`color-mix(in srgb, var(--color-cyan) 55%, var(--color-line))`.

In Tailwind v4, `--color-*: initial;` inside `@theme` removes the
default palette, so only these tokens exist as utilities. That is
deliberate: it makes an off-brand `text-blue-500` a build-time miss.

## 4. Typography

Google Fonts (both OFL):

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Orbitron:wght@500;700;800&family=Share+Tech+Mono&display=swap" rel="stylesheet" />
```

| Use | Font | Style |
| --- | --- | --- |
| Page title (h1) | Orbitron 800 | uppercase, `text-3xl → xl:text-5xl`, `leading-tight`, `letter-spacing: .02em` |
| Section title (h2) | Orbitron 800 | uppercase, `text-2xl sm:text-3xl` |
| Card / block title (h3) | Orbitron 700 | uppercase, `text-base` or `text-lg`, `leading-snug` |
| Kicker over a heading | Share Tech Mono | `text-xs`, `tracking-[0.25em]`, uppercase, cyan, written `// 01  LABEL` |
| Nav, buttons | Share Tech Mono | `text-sm`, `tracking-[0.12–0.15em]`, uppercase |
| Badges, meta, dates | Share Tech Mono | `text-[0.65rem]–text-xs`, `tracking-wider`–`0.2em`, uppercase |
| Prices, specs, model numbers | Share Tech Mono | `text-lg` for prices, frost |
| Paragraphs | system UI sans | `text-sm`–`text-lg`, haze, `leading-relaxed` |

Font gotchas:

- **Orbitron has no `·` glyph.** Use `/` or `+` in anything set in it.
- **Orbitron's zero is slashed**, so "T096" reads "TØ96". Set model
  numbers and anything digit-heavy in Share Tech Mono (inline as
  `.code`), and avoid digits in Orbitron titles when you can.

## 5. Page frame

- **Backdrop** (fixed, behind everything, `aria-hidden`):
  - a 48 px grid of 1 px cyan lines at 5% opacity:
    `linear-gradient(rgb(46 196 241 / .05) 1px, transparent 1px), linear-gradient(90deg, rgb(46 196 241 / .05) 1px, transparent 1px)`, `background-size: 48px 48px`
  - two blurred color pools: cyan/10 top-left (`36rem`, `blur(120px)`),
    magenta/10 bottom-right (`32rem`)
  - on large screens, four 32 px corner brackets 12 px inside the
    viewport, 1 px `frost/20`
- **Header:** sticky, 64 px tall, `bg-ink/85` + `backdrop-blur-md`,
  bottom hairline `border-line`. Logo left; mono uppercase nav right;
  the active item is cyan with a 2 px cyan underline that glows
  (`box-shadow: 0 0 10px cyan`); a small gold "Shop" button ends the
  row. Below `md` the nav collapses to a small HUD-panel menu button.
- **Content width:** `max-w-7xl`, `px-4 sm:px-6 lg:px-8`, sections
  `pt-20` apart.
- **Footer:** hairline on top, `bg-ink/90`, a logo column plus three
  link columns with mono kicker titles; a bottom strip in
  `text-[0.7rem]` mono `dim`.

## 6. The HUD panel (the signature element)

A chamfered panel with a 1 px outline, built from two clipped
pseudo-elements: `::before` is the outline color, `::after` (inset 1 px)
is the fill. Copy this as is:

```css
.hud {
  --cut: 16px;
  --hud-line: color-mix(in srgb, var(--color-cyan) 55%, var(--color-line));
  --hud-fill: linear-gradient(160deg,
    color-mix(in srgb, var(--color-cyan) 6%, var(--color-panel)),
    var(--color-panel) 55%);
  position: relative;
  isolation: isolate;
}
.hud::before, .hud::after {
  content: ""; position: absolute; z-index: -1; pointer-events: none;
}
.hud::before {
  inset: 0;
  background: var(--hud-line);
  clip-path: polygon(0 0, calc(100% - var(--cut)) 0, 100% var(--cut),
    100% 100%, var(--cut) 100%, 0 calc(100% - var(--cut)));
  transition: background-color 150ms;
}
.hud::after {
  inset: 1px;
  background: var(--hud-fill);
  clip-path: polygon(0 0, calc(100% - var(--cut) + 0.5px) 0,
    100% calc(var(--cut) - 0.5px), 100% 100%,
    calc(var(--cut) - 0.5px) 100%, 0 calc(100% - var(--cut) + 0.5px));
}
.hud-sm { --cut: 10px; }   /* buttons, chips, thumbnails */
.hud-lg { --cut: 26px; }   /* hero and feature panels */
.hud-magenta {
  --hud-line: color-mix(in srgb, var(--color-magenta) 70%, var(--color-line));
  --hud-fill: linear-gradient(160deg,
    color-mix(in srgb, var(--color-magenta) 8%, var(--color-panel)),
    var(--color-panel) 55%);
}
.hud-gold   { --hud-line: color-mix(in srgb, var(--color-gold) 70%, var(--color-line)); }
.hud-signal { --hud-line: color-mix(in srgb, var(--color-signal) 70%, var(--color-line)); }
.hud-dim    { --hud-line: var(--color-line); }
.hud-glow   { filter: drop-shadow(0 0 10px color-mix(in srgb, var(--hud-line) 40%, transparent)); }
.hud-link   { transition: filter 150ms; }
.hud-link:hover, .hud-link:focus-visible {
  --hud-line: var(--color-cyan);
  filter: drop-shadow(0 0 10px color-mix(in srgb, var(--color-cyan) 45%, transparent));
}
```

Rules that keep it from breaking:

- The fill must be **opaque**, or the outline color shows through.
- Don't put `overflow: hidden` on a `.hud` (it clips nothing useful and
  can cut the glow), and don't add another `::before`/`::after` to it.
- Content needs no z-index: `isolation: isolate` + `z-index: -1` on the
  pseudo-layers keeps them behind.
- Pick the outline by meaning: default cyan for content, `hud-dim` for
  quiet tiles, `hud-magenta` for news/upcoming, `hud-gold` for an
  open/free or primary-CTA band, `hud-signal` for warnings.

## 7. Buttons

All buttons: `inline-flex`, `gap-2`, `px-4 py-2.5`, mono, `text-sm`,
`tracking-[0.12em]`, uppercase, chamfered with the same polygon as the
panel at `--cut: 10px` (7 px for `.btn-sm`).

| Class | Look | Use |
| --- | --- | --- |
| `.btn .btn-gold` | solid gold, `ink` text | the one primary action per view (Shop) |
| `.btn .btn-signal` | solid red, white text | Buy / commit actions |
| `.btn .btn-outline .hud .hud-sm .hud-link` | HUD outline, cyan text, glows on hover | secondary actions (Details, Browse, Guides) |
| add `.btn-sm` | `px-3 py-1.5 text-xs` | in cards and section headers |

Icons (lucide, 14–16 px) sit before the label; a trailing arrow
(`ArrowRight`) marks "go to" links and nudges right on hover.

## 8. Components

- **Section heading:** a 4 px vertical red bar with a red glow
  (`shadow-[0_0_8px_signal]`) to the left of a mono kicker
  `// 02  CATALOG` and an Orbitron title; optional intro paragraph and a
  right-aligned small outline button ("All products →").
- **Kicker:** `font-mono text-xs tracking-[0.25em] text-cyan uppercase`,
  always prefixed `// ` and, for numbered sections, a two-digit index
  and two spaces.
- **Hero:** a `.hud .hud-lg .hud-glow` panel, two columns: kicker,
  big title, gold mono tagline, paragraph, button row; right side a
  photo inside a `.hud-sm` frame with three floating **callout tags**
  (1 px `gold/70` border, `bg-ink/85` + blur, tiny gold mono label over a
  frost mono value), overlapping the photo edges like HUD annotations.
- **Product card:** `.hud .hud-link`, `p-3`; 4:3 image with **badges**
  stacked on top (mono `text-[0.65rem]`, 1 px border, `bg-ink/70` +
  blur; cyan, or gold for "Open design"); mono `dim` model line; h3
  name that turns cyan on card hover; 3-line clamped summary; footer row
  with a mono price (frost, `text-lg`) and Details + Buy small buttons.
  Upcoming items switch to `.hud-magenta` and show a magenta "Coming
  soon" instead of a price.
- **News card:** whole card is a link, `.hud .hud-magenta .hud-link`,
  mono kind label in magenta + date in dim on one line, h3 title,
  summary, mono "READ →".
- **Process / feature tiles:** `.hud .hud-dim p-5`, cyan lucide icon
  top-left, mono `01` index top-right in dim, small uppercase title.
- **Call-to-action band:** `.hud .hud-gold .hud-lg p-8`, gold kicker,
  title, one paragraph, gold outline + solid gold buttons on the right.
- **Note / warning:** `.hud .hud-sm p-4` (cyan) or with `.hud-signal`
  (red); first line is a mono `text-xs tracking-[0.2em]` uppercase label
  with an icon in the accent color; body in haze.
- **Pull quote / hook:** a gold left border, gold Orbitron question,
  frost answer.
- **Lists:** each item has a 6 px **cyan diamond** bullet
  (`size-1.5 rotate-45 bg-cyan`), not a disc.
- **Numbered steps:** mono cyan `01`, `02` … then a frost title and
  haze text.
- **Tables:** 1 px `line` frame, header row `bg-raised` with mono cyan
  `text-xs` uppercase labels, row labels (`th scope="row"`) in mono dim
  uppercase, rows split by 1 px `line`. Wide tables scroll inside the
  frame (`overflow-x-auto`, `min-w-[32rem]`).
- **Spec list (sidebar):** a `.hud` panel with a kicker title
  (`// SPECS`), rows of mono dim label left / sans value right, hairline
  dividers.
- **Inline code / model numbers:** `.code` = `bg-raised px-1.5 py-0.5
  font-mono text-[0.92em] text-frost`.
- **Links in prose:** cyan, underline at `cyan/40`, `underline-offset-4`,
  full cyan underline on hover.
- **Image without a photo:** never a stock image. A `raised` box with a
  20 px cyan grid at 8%, a cyan line-art isometric box in the center and
  a mono `// PHOTO PENDING` caption bottom-left.
- **Breadcrumb:** mono `text-xs` tracking-wide uppercase, dim, current
  page in frost, `>` separators.

## 9. Motion and focus

- Transitions 150 ms on color, outline and filter. Nothing else moves,
  except a 4 px nudge on trailing arrows.
- Focus: `outline: 2px solid cyan; outline-offset: 3px` on
  `:focus-visible`; `.hud-link` also glows on focus.
- Text selection: cyan at 35% behind frost text.
- `scroll-behavior: smooth`, and `scroll-padding-top: 5rem` so anchor
  jumps clear the sticky header.

## 10. Accessibility rules carried with the style

- Decorative layers (backdrop, callouts, accent bars, bullet diamonds,
  icons) get `aria-hidden`.
- Icon-only buttons get an `sr-only` label.
- `aria-current="page"` on the active nav item; keep a "Skip to
  content" link.
- Body text is `haze` on `ink`/`panel` (passes WCAG AA); keep `dim` for
  short meta only.

## 11. Porting checklist

1. Load Orbitron (500/700/800) and Share Tech Mono.
2. Add the tokens from section 3. In Tailwind v4, put them in `@theme`
   with `--color-*: initial;` first. Without Tailwind, declare them as
   CSS custom properties on `:root`.
3. Copy the `.hud`, `.btn`, `.kicker`, `.prose-link` and `.code`
   classes from [src/index.css](https://github.com/jaisorgadgetsllc/jaisorgadgetsllc.github.io/blob/main/src/index.css).
4. Set the base: `body { background: ink; color: haze; font-family:
   system sans }`, `h1–h3 { font-family: Orbitron; color: frost;
   letter-spacing: .02em }`, dark `color-scheme`, the focus ring.
5. Add the backdrop (grid + two glows + corner brackets) once, in the
   app shell.
6. Build the header, `SectionHeading` and footer as in
   [Layout.tsx](https://github.com/jaisorgadgetsllc/jaisorgadgetsllc.github.io/blob/main/src/components/Layout.tsx).
7. Assign accent colors by meaning (section 2) before styling anything
   else; then compare against the screenshots in section 1.
