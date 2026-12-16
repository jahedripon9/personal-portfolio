# Design System — "Orangito" Industrial Portfolio

Design language reverse‑engineered from [rameerez.com](https://rameerez.com) (theme name: **orangito**).
It reads as a **physical machine panel / hardware catalogue**: warm sand‑grey body, screwed metal
plates, keycap buttons, engraved micro‑labels, and a single hot‑orange accent. Everything is
"manufactured" — surfaces look stamped, bolted, and recessed rather than flat and airy.

This document captures the tokens, layout, components, motion, and theming rules needed to
rebuild the same feel.

---

## 1. Design Principles

1. **Hardware, not web page.** Each section is a *plate* bolted onto a *body*. Corners are physical
   (screw heads), controls are *keys* and *seats*, readouts are *slots*.
2. **Warm neutrals + one hot accent.** A greyscale family from `paper` → `body` → `groove` →
   `graphite` → `ink`, with a single saturated orange (`#fa5b01`) reserved for the primary action,
   numbering chips, and the marker highlight. Slate/steel are used sparingly for secondary chips.
3. **Micro‑typography as texture.** Uppercase "silk" labels at ~11px with wide tracking act like
   printed legends on equipment. Tabular mono "figures" show codes and years.
4. **Depth via inset shadows, not elevation.** Panels appear embossed; inputs and buttons appear
   physically pressed into the surface.
5. **Playful engineering.** The catalogue numbering (01, 02…), part‑code labels (`PH–22`), the
   interactive face portrait, and the little popping speech bubble give a dry, technical humour.
6. **Restraint & authenticity.** Copy is short, first‑person, and anti‑guru. The design stays
   quiet so content and personality lead.

---

## 2. Color Tokens

Defined in a `:root` theme layer. Semantic text colors use `color-mix` on `--color-ink` so they
follow the ink color automatically (including in dark "finish").

### 2.1 Core palette

| Token | Value | Role |
|---|---|---|
| `--color-paper` | `#ffffff` | brightest surface, hover states, input field face |
| `--color-plate` | `#f3f2ef` | default panel/plate surface |
| `--color-body` | `#e2e1dd` | page background |
| `--color-groove` | `#cdccc7` | hairlines, 1px gaps, secondary chip |
| `--color-steel` | `#8a8a8c` | mid chip / secondary key face |
| `--color-slate` | `#646568` | dark chip / secondary key face |
| `--color-graphite` | `#303032` | default key face / near‑black |
| `--color-ink` | `#0a0a0a` | text, borders, the foreground color |
| `--color-paper-warm` | `#fef6ea` | occasional warm paper |

### 2.2 Accent

| Token | Value | Role |
|---|---|---|
| `--color-orange` | `#fa5b01` | primary accent: CTA key, number chips, marker, lamp |
| `--color-orange-deep` | `#d44d00` | pressed / darker accent |
| `--color-orange-soft` | `#ff8a3d` | light accent tint |
| `--color-on-orange` | `#0a0a0a` | text on orange |
| `--color-on-dark` | `#ffffff` | text on slate/steel/graphite |

> The WordPress editor palette declares `ink #111111`, `paper #fffaf2`, `orange #f97316`,
> `mint #8bd450`, `blue #2563eb` — **these are editor‑only and do not match the live build.**
> Live tokens use `ink #0a0a0a`, `paper #fff`, `orange #fa5b01`. There are **no** mint or blue
> tokens in the shipped CSS.

### 2.3 Semantic text / rules (derive from ink)

| Token | Mix | Role |
|---|---|---|
| `--color-text-strong` | `--color-ink` | strongest text |
| `--color-text` | ink 85% | default body copy |
| `--color-text-muted` | ink 60% | secondary copy, silk labels |
| `--color-text-faint` | ink 42% | placeholders, faint labels |
| `--color-link` | `--color-ink` | links |
| `--color-link-underline` | ink 30% | link underline |
| `--color-rule` | ink 12% | dividers |
| `--color-shine` / `--color-shade` | `#fff` / `#000` | highlight / shadow helpers |

Contrast pair: `--color-contrast: ink`, `--color-on-contrast: plate` (for inverted plates).

---

## 3. Typography

### 3.1 Families

| Token | Stack | Use |
|---|---|---|
| `--font-sans` | `"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif` | UI, body default |
| `--font-display` | `"Zalando Sans Expanded", "Inter Tight", "Inter", …` | headings, silk labels, keys, tabs |
| `--font-reading` | `"SF Pro Display", -apple-system, system-ui, …` | long‑form prose |
| `--font-mono` | `ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, …` | figures, codes, strip numbers |

Google Fonts: `Inter` 400–900, `Inter Tight` 500–900, `Zalando Sans Expanded` 200–900 (with italics).

`body { font-family: var(--font-sans); font-feature-settings: "ss01","cv11"; overflow-x: hidden; }`

### 3.2 Weights

`--weight-display: 800` · `--weight-title: 800` · `--weight-label: 700` · `--weight-silk: 500`

### 3.3 Scale & trackings

Base scale: `xs .75rem` · `sm .875rem` · `base 1rem` · `lg 1.125rem` · `xl 1.25rem` ·
`2xl 1.5rem` · `3xl 1.875rem` · `4xl 2.25rem` · `5xl 3rem` · `6xl 3.75rem`.

Custom silk tokens: `--text-silk: .6875rem` (lh 1.25), `--text-silk-sm: .59375rem`.

Tracking: `--tracking-display: -.05em` · `--tracking-cap: .06em` · `--tracking-cap-wide: .14em` ·
`--tracking-silk: .11em` · `--tracking-tight: -.025em`.

### 3.4 Component text styles

| Class | Family / weight | Size | Tracking / line‑height |
|---|---|---|---|
| `.display-1` | display / 800 | `2.5rem` → 40rem: `3.5rem` → 64rem: `4.25rem` | `-.05em`, lh `1.02` |
| `.display-2` | display / 800 | `1.875rem` → `2.25rem` → `3rem` | lh `1.05` |
| `.section-title` | display / 800 | `2.25rem` → `3rem` → `3.75rem` | lh `1.04` |
| `.heading-3` | display / 800 | `1.5rem` → `1.875rem` | `-.025em`, lh `1.25` |
| `.body-lg` | sans | `1rem` → 40rem: `1.125rem` | lh `1.55` |
| `.body` | sans | `1rem` | lh `1.625`, ink 85% |
| `.eyebrow` | display / 700 | `.75rem` | `.14em`, uppercase |
| `.silk` | display / 500 | `.6875rem` | `.11em`, uppercase, ink 60% |

`.silk--sm` (smaller) · `.silk--strong` (weight 700, ink) · `.silk--orange` (orange).
`.figures` = mono + `font-variant-numeric: tabular-nums`, tracking 0.

---

## 4. Layout, Spacing & Shape

### 4.1 Containers

| Token | Value | Use |
|---|---|---|
| `--container-rack` | `86rem` (1376px) | main `.rack` container |
| `--container-reading` | `48rem` (768px) | prose reading column |

`.rack` (main wrapper):
```css
.rack{
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  width: 100%;
  max-width: var(--container-rack);
  margin-inline: auto;
  padding-inline: var(--spacing-gutter);
  gap: var(--spacing-gutter);
}
```

> Note: no `920px` or `1200px` layout values exist in the build; those numbers in page source are
> Open Graph image dimensions only.

### 4.2 Spacing rhythm (fluid clamps)

| Token | Value | Use |
|---|---|---|
| `--spacing` | `.25rem` | base unit |
| `--spacing-gutter` | `clamp(.625rem, 1.6vw, 1.25rem)` | page gutters / plate gaps |
| `--spacing-plate` | `clamp(1.25rem, 4.2vw, 3.75rem)` | plate interior padding |
| `--spacing-card` | `clamp(1rem, 2.4vw, 1.5rem)` | card padding |
| `--spacing-knob` | `clamp(3.25rem, 17vw, 4.5rem)` | knob size |
| `--spacing-masthead` | `2.75rem` | header bar height |
| `--spacing-screw` | `.75rem` | screw inset from corner |
| `--spacing-screw-head` | `1.375rem` | screw head size |
| `--spacing-grain` | `12.5rem` | grain tile size |

### 4.3 Radius

`--radius-plate: .625rem` · `--radius-key: .25rem` · `--radius-cell: .125rem`.
Pills (avatar, lamp, seat, switch) use `border-radius: 3.40282e38px` (Tailwind `rounded-full`).

### 4.4 Shadows (physical depth)

```css
--shadow-plate:       inset 0 1px 0 #ffffffe6, 0 1px 0 #0000001a, 0 14px 28px -22px #00000073;
--shadow-key:         0 0 0 2px #000000b8, inset 0 1px 0 #ffffff47, inset 0 -2px 0 #00000038;
--shadow-key-pressed: 0 0 0 2px #000000b8, inset 0 2px 3px #00000059;
--shadow-recess:      inset 0 1px 2px #00000038, 0 1px 0 #fffc;
```
- `.plate--edged` adds `0 0 0 1px groove` + drop shadow for stacked cards.
- `.plate--contrast` uses `0 14px 28px -22px #00000073`.
- Signature **hard offset** shadow (no blur) via `filter: drop-shadow(4px 4px 0 var(--color-ink))`
  on the hero speech bubble.

### 4.5 Texture

A single SVG `feTurbulence` grain (200×200, `baseFrequency 1.1`, `numOctaves 2`, `seed 7`) is
applied with `background-blend-mode: soft-light` and a `12.5rem` tile to `.grain` and every
`.plate`. In dark finish it swaps to a darker, subtler grain.

---

## 5. Components

### 5.1 Masthead (top bar) & Tabs
Sticky header holding a plate that becomes "pinned" (slide‑down animation + stronger shadow) once
scrolled past ~120px.

```css
.masthead{
  display: flex; align-items: stretch; overflow: hidden;
  height: var(--spacing-masthead); margin-block: var(--spacing-gutter);
  background: var(--color-plate); border-radius: var(--radius-plate);
  box-shadow: var(--shadow-plate);
}
```
- `.masthead-brand`: round avatar (28px, ring `0 0 0 1.5px ink`) + `@handle` at `font-weight:900`,
  `letter-spacing:-.03em`.
- `.tab`: uppercase silk‑sized nav item, colored by position —
  `4n+0` orange, `4n+2` slate, `4n+3` steel, `4n+4` groove (with dark/ink print accordingly).
- A `.switch` toggle (pill with a `.switch-thumb`) sits at the right for the light/dark "finish".

### 5.2 Plate (generic panel)
The universal container. Add `--screwed` for corner screw heads rendered as 12 layered
radial‑gradients (floor + lit + dim per corner); `--sheet` (paper face), `--contrast` (inverted),
`--edged` (hairline ring).
```css
.plate{
  position: relative;
  background: var(--color-plate);
  border-radius: var(--radius-plate);
  box-shadow: var(--shadow-plate);
  background-image: var(--texture-grain);
  background-size: var(--spacing-grain) var(--spacing-grain);
  background-blend-mode: soft-light;
}
```

### 5.3 Strip (section header)
Numbered catalogue heading: an orange number chip + section title + optional note with a `.lamp`
status dot, separated by a hairline and a fading "studs" track.
```css
.strip{ display:flex; align-items:stretch; min-height:2.25rem; overflow:hidden;
        border-bottom:1px solid var(--color-groove);
        border-radius: var(--radius-plate) var(--radius-plate) 0 0; }
.strip-no{ display:grid; place-items:center; min-width:2.75rem; padding-inline:.75rem;
           background: var(--color-orange); color: var(--color-on-orange);
           font-family: var(--font-mono); font-size: var(--text-silk); font-weight:600;
           letter-spacing:.04em; }
```
Used with ordinal labels `01`, `02`, `03`, `04`.

### 5.4 Key (button / keycap)
Physical keycap look, uppercase silk print, snaps down on press.
```css
.key{
  display: inline-flex; align-items:center; justify-content:center; gap:.5rem;
  min-height: 2.5rem; padding-inline: 1rem;
  background: var(--key-face, var(--color-graphite)); color: var(--key-print, #fff);
  border: 0; border-radius: var(--radius-key); box-shadow: var(--shadow-key);
  font-family: var(--font-display); font-weight: 700; font-size: var(--text-silk);
  letter-spacing: var(--tracking-silk); text-transform: uppercase; line-height: 1;
  transition: transform 80ms ease-out, box-shadow 80ms ease-out,
              background-color .12s, color .12s;
}
.key:active, .key.is-pressed { box-shadow: var(--shadow-key-pressed); transform: translateY(1px); }
@media (hover:hover){
  .key:hover { --key-face: var(--color-orange); --key-print: var(--color-on-orange); }
  .key:hover svg { transform: translateX(3px); }
}
```
Variants: `--orange` (primary CTA), `--light` (plate face), `--steel`, `--sm`.
The arrow `svg` nudges right on hover — a recurring micro‑interaction.

### 5.5 Slot (input / readout)
Recessed field, ink outline, inset shadow.
```css
.slot{
  min-height: 2.75rem; padding-inline: 1rem;
  background: var(--color-paper); color: var(--color-ink);
  border-radius: var(--radius-key); border: 0; outline: none;
  box-shadow: 0 0 0 2px #000000b8, inset 0 2px 3px #00000024;
}
.slot::placeholder{ color: var(--color-text-faint); }
```

### 5.6 Seat (round icon button)
Small recessed circular control used on products/links; turns orange on hover.
```css
.seat{ display:grid; place-items:center; width:2rem; height:2rem; flex-shrink:0;
       background: var(--color-plate); color: var(--color-ink);
       border-radius: 9999px; box-shadow: var(--shadow-recess);
       transition: background-color .12s, color .12s; }
```

### 5.7 Catalogue & Product cards
A 1‑cell gap grid where the groove color shows through as hairline dividers; 1 column (mobile)
→ 3 columns (≥48rem).
```css
.catalogue{ display:grid; gap:1px; background: var(--color-groove); }
@media (min-width:48rem){ .catalogue{ grid-template-columns: repeat(3, minmax(0,1fr)); } }

.product{ display:grid; align-items:center;
  grid-template-columns: auto minmax(0,1fr) auto;
  grid-template-areas: "top top top" "mark name go" "mark does go";
  column-gap: 1rem; padding: 1.125rem var(--spacing-plate) 1.25rem;
  background: var(--color-plate); transition: background-color .16s; }
`.product:hover{ background: var(--color-paper); }`
`.product:hover .seat{ background: var(--color-orange); color: var(--color-on-orange); }`
```
Card anatomy: `top` = part‑code + year (`FIGURES`, e.g. `PH–22` / `2022`), `mark` = centered
logo (forced to ink with `filter: brightness(0)`), `name` (display, 800), `does` (muted tagline),
`go` = arrow seat. On ≥48rem the card is taller (~21rem) with an empty middle row for breathing room.

### 5.8 Shelf (horizontal project scroller)
Flex row: a `.key` step control on the left, then a snap‑scrolling strip of secondary project
marks with soft edge fades (mask‑image driven by `data-more-left/right`). Items are muted at
`opacity:.75` until hover; marks are ink‑filtered logos.

### 5.9 Hero
Two‑column grid (`1fr 1.05fr` at ≥48rem) inside a screwed plate.
- `.hero-copy`: `display-1` headline with the `.marker` highlight on the name, `body-lg`
  intro paragraphs, then the inline newsletter form.
- `.hero-stage`: an interactive **face** portrait (circular frame, "poke" on click), a
  speech‑bubble pitch (`.hero-pitch-bubble`, orange, hard offset shadow, rotated ~6°) that animates
  in and gently bobs, and a "Follow me on X" link.
- `.marker`: a hard‑edged orange highlighter band behind text —
  `linear-gradient(to bottom, transparent 54%, var(--color-orange) 54%, var(--color-orange) 94%, transparent 94%)`.

### 5.10 Newsletter (inline)
Horizontal `slot` + orange `key` "Subscribe" with arrow. On success, the form is replaced in place
by a confirmation with an animated check ring (no page reload); the shell holds its height to
prevent layout jump. Microcopy: "One click to unsubscribe, any time."

### 5.11 Press row & Blog list
- **Press:** a silk label "As featured in" above a wrapped row of monochrome publication logos
  (ink‑filtered), each optionally paired with a small "archived copy" link icon.
- **Blog:** rows of `date (figures) · title · excerpt`, linking to full posts.

### 5.12 Footer
Contact line, social links (X, GitHub, LinkedIn, Instagram), and a quiet
`© <year> · all rights reserved` silk line.

---

## 6. Motion

Global defaults: `--default-transition-duration: .15s`,
`--default-transition-timing-function: cubic-bezier(.4, 0, .2, 1)`, `--ease-out: cubic-bezier(0, 0, .2, 1)`.

| Element | Motion |
|---|---|
| `.key` | `transform`/`box-shadow` `80ms ease-out` (snap); color `.12s`; `svg` `transform .2s` |
| `.seat` | color `.12s`; `svg` `transform .2s` |
| `.tab` | color `.12s` |
| `.product`, `.post-row` | `background-color .16s` |
| `.shelf-item`, `.press-link`, brand | `opacity .15s` |
| `.knob:before` | `transform .38s cubic-bezier(.3, 1.5, .5, 1)` (springy) |
| `.hero-pitch-bubble` | `rotate .16s ease-out` |
| pinned header | `orangito-header-slide-down .26s ease-out` |

Hero pitch keyframes: pops in with a spring overshoot (`.52s cubic-bezier(.3,1.6,.5,1) 1.1s both`),
then bobs (`3.4s ease-in-out 1.7s infinite`, ±.35rem). All hero animation is disabled under
`@media (prefers-reduced-motion: reduce)` (replaced by a simple opacity fade).

Guideline: interactions are **fast and mechanical** (≈80–160ms). Only two "character" animations
exist (the popping bubble and the springy knob).

---

## 7. Theming ("finish")

Theming is **not** `prefers-color-scheme`. It's driven by `:root[data-finish="white|black"]`,
set from `localStorage("finish")` and toggled by the header `.switch`. In black finish the raw
surface tokens are remapped and `--color-ink` inverts to a light value (`#f1f0ed`), so text and
borders flip automatically. Monochrome logos swap their `brightness(0)` filter for
`brightness(0) invert()`.

```css
:root[data-finish="white"]{ --color-plate:#f5f5f3; --color-body:#fff; --color-groove:#dddcd8; }
:root[data-finish="black"]{
  --color-paper:#232325; --color-plate:#19191a; --color-body:#0b0b0c;
  --color-groove:#2c2c2e; --color-steel:#6e6e71; --color-slate:#4c4c50;
  --color-graphite:#3c3c3f; --color-ink:#f1f0ed; --color-shine:#5a5a5e;
}
```

Because semantic text tokens are derived from `--color-ink`, define colors **through** the ink
token wherever possible.

---

## 8. Voice & Content

- Short, confident, self‑deprecating first‑person copy. No hype, no guru tone.
- Concrete proof over adjectives: "4M+ users/mo", "300k+ downloads", "3 of 40+".
- Part‑code style labels (`PH–22`), ordinals (`01`–`04`), and figure captions
  ("Fig. 1 Me, pointing at a chart going up and to the right") reinforce the catalogue conceit.
- Microcopy is warm and human ("Psst. Ow! Fine, Buy my template").

---

## 9. Quick Token Reference (copy‑paste)

```css
:root{
  /* surfaces */
  --color-paper:#fff; --color-plate:#f3f2ef; --color-body:#e2e1dd;
  --color-groove:#cdccc7; --color-steel:#8a8a8c; --color-slate:#646568;
  --color-graphite:#303032; --color-ink:#0a0a0a; --color-paper-warm:#fef6ea;
  /* accent */
  --color-orange:#fa5b01; --color-orange-deep:#d44d00; --color-orange-soft:#ff8a3d;
  --color-on-orange:#0a0a0a; --color-on-dark:#fff;
  /* type */
  --font-sans:"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  --font-display:"Zalando Sans Expanded", "Inter Tight", "Inter", sans-serif;
  --font-mono:ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  --weight-display:800; --weight-label:700; --weight-silk:500;
  --text-silk:.6875rem; --tracking-silk:.11em; --tracking-display:-.05em;
  /* shape */
  --radius-plate:.625rem; --radius-key:.25rem; --radius-cell:.125rem;
  --shadow-plate: inset 0 1px 0 #ffffffe6, 0 1px 0 #0000001a, 0 14px 28px -22px #00000073;
  --shadow-key: 0 0 0 2px #000000b8, inset 0 1px 0 #ffffff47, inset 0 -2px 0 #00000038;
  --shadow-key-pressed: 0 0 0 2px #000000b8, inset 0 2px 3px #00000059;
  --shadow-recess: inset 0 1px 2px #00000038, 0 1px 0 #fffc;
  /* layout */
  --container-rack:86rem; --container-reading:48rem;
  --spacing-gutter:clamp(.625rem,1.6vw,1.25rem);
  --spacing-plate:clamp(1.25rem,4.2vw,3.75rem);
  --spacing-masthead:2.75rem; --spacing-screw:.75rem; --spacing-screw-head:1.375rem;
  --spacing-grain:12.5rem;
}
```
