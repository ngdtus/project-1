---
version: alpha
name: IKIGAI-Traveler-design-system
description: >
  The IKIGAI Traveler design language — adapted from the Supabase-style
  reference (DESIGN-supabase.md) but re-grounded in the IKIGAI brand: a
  two-green identity taken straight from the logo (a deep forest green and a
  lime green), a warm off-white paper canvas, and an optional deep-green dark
  surface. Where Supabase commits to a single emerald on pure white, IKIGAI
  pairs a **deep green** (structure, headers, the dark surface) with a **lime
  green** (highlight, tagline, small accents), over a soft paper canvas that
  reads warmer and more hospitable than a database tool — fitting a travel
  operating system used by guests and on-the-ground escorts alike.

# Brand greens sampled directly from IKIGAI-logo.png:
#   deep forest green  #004831  (the "IKIGAI" wordmark + clover)
#   lime green         #a8c030  (the "U" mark + "Where Miracles Happen")

colors:
  # --- Brand greens (the two logo colors + their ladder) ---
  primary: "#0a7d55"          # brand green — default filled CTA
  primary-deep: "#004831"     # deep forest green — logo text, headers, pressed CTA, dark canvas
  primary-strong: "#063d2c"   # darkest green — dark-surface base
  primary-600: "#0a7d55"
  primary-500: "#12946a"
  primary-400: "#34b27b"      # lighter green — chart/product accents
  primary-100: "#d7ece2"      # green wash — pill/badge fill
  primary-50: "#f3faf6"       # faintest green — hover wash, eta pill

  # --- Lime (the second logo color) — highlight + tagline, used sparingly ---
  lime: "#a8c030"             # logo lime — highlight, active accent, small marks
  lime-strong: "#8aa521"      # pressed/deeper lime
  lime-soft: "#eaf2c9"        # lime wash for subtle backgrounds

  # --- Ink (text) ---
  ink: "#12261f"              # default text — very dark green-black, never pure black
  ink-secondary: "#28413a"
  ink-mute: "#5c716a"         # secondary/helper copy
  ink-faint: "#93a49d"        # placeholder / disabled

  # --- On-color text ---
  on-primary: "#ffffff"       # text on the green CTA — white (unlike Supabase's dark-on-green)
  on-lime: "#26310a"          # text on a lime fill — dark, lime reads as a "lit" chip
  on-dark: "#eef6f1"          # text on the deep-green dark surface

  # --- Surfaces ---
  canvas: "#f3f4f0"           # app background — warm off-white paper
  paper: "#ffffff"            # cards / raised surfaces
  canvas-soft: "#f6f8f7"      # alternating band / inset wash
  canvas-dark: "#063d2c"      # deep-green dark surface (sidebar, dark cards)
  canvas-dark-soft: "#0a4834" # lifted dark for nested chrome

  # --- Hairlines ---
  hairline: "#dfe4e0"         # 1px card/table borders
  hairline-strong: "#c7d0cb"  # emphasis border
  hairline-cool: "#edf0ee"    # finest chrome

  # --- Status (kept minimal; green is the brand, not "success only") ---
  danger: "#c0392b"
  warning: "#b7791f"
  info: "#0a7d55"

typography:
  # IKIGAI ships a no-build PWA using Google Sans (UI/display), Lora (serif
  # accents), and Noto Sans JP (Japanese). No proprietary/Circular tier.
  display-xxl:
    fontFamily: "'Google Sans', 'Noto Sans JP', system-ui, sans-serif"
    fontSize: 56px
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: -1.2px
  display-xl:
    fontFamily: "'Google Sans', 'Noto Sans JP', system-ui, sans-serif"
    fontSize: 40px
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: -0.8px
  display-lg:
    fontFamily: "'Google Sans', 'Noto Sans JP', system-ui, sans-serif"
    fontSize: 30px
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: -0.4px
  serif-accent:
    fontFamily: "Lora, Georgia, 'Times New Roman', serif"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: -0.2px
  heading-lg:
    fontFamily: "'Google Sans', 'Noto Sans JP', system-ui, sans-serif"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: 0
  heading-md:
    fontFamily: "'Google Sans', 'Noto Sans JP', system-ui, sans-serif"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: 0
  body-lg:
    fontFamily: "'Google Sans', 'Noto Sans JP', system-ui, sans-serif"
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: 0
  body-md:
    fontFamily: "'Google Sans', 'Noto Sans JP', system-ui, sans-serif"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0
  button-md:
    fontFamily: "'Google Sans', 'Noto Sans JP', system-ui, sans-serif"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 1.0
    letterSpacing: 0
  eyebrow:
    fontFamily: "'Google Sans', 'Noto Sans JP', system-ui, sans-serif"
    fontSize: 11px
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: 0.14em   # UPPERCASE section labels
  caption:
    fontFamily: "'Google Sans', 'Noto Sans JP', system-ui, sans-serif"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: 0
  stat-number:
    fontFamily: "'Google Sans', 'Noto Sans JP', system-ui, sans-serif"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 1.0
    letterSpacing: 0   # tabular-nums for live ETA / distance

rounded:
  xs: 8px
  sm: 10px
  md: 12px
  lg: 14px
  xl: 18px
  pill: 999px

spacing:
  xxs: 2px
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 22px
  xxl: 32px
  huge: 64px

components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button-md}"
    rounded: "{rounded.pill}"
    padding: 12px 20px
  button-primary-pressed:
    backgroundColor: "{colors.primary-deep}"
    textColor: "{colors.on-primary}"
  button-secondary:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    border: "1px solid {colors.hairline-strong}"
    typography: "{typography.button-md}"
    rounded: "{rounded.pill}"
    padding: 12px 20px
  button-on-dark:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.primary-deep}"
    typography: "{typography.button-md}"
    rounded: "{rounded.pill}"
    padding: 12px 20px
  card:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.xl}"
    padding: 22px
    border: "1px solid {colors.hairline}"
  card-dark:
    backgroundColor: "{colors.canvas-dark}"
    textColor: "{colors.on-dark}"
    rounded: "{rounded.xl}"
    padding: 22px
  pill-green:
    backgroundColor: "{colors.primary-100}"
    textColor: "{colors.primary-deep}"
    typography: "{typography.eyebrow}"
    rounded: "{rounded.pill}"
    padding: 3px 10px
  pill-lime:
    backgroundColor: "{colors.lime}"
    textColor: "{colors.on-lime}"
    typography: "{typography.eyebrow}"
    rounded: "{rounded.pill}"
    padding: 3px 10px
  text-input:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.md}"
    padding: 11px 14px
    border: "1px solid {colors.hairline}"
  stat-tile:
    backgroundColor: "{colors.primary-50}"
    textColor: "{colors.primary-deep}"
    typography: "{typography.stat-number}"
    rounded: "{rounded.lg}"
    padding: 12px 16px
    border: "1px solid {colors.primary-100}"
  sidebar:
    backgroundColor: "{colors.primary-strong}"
    textColor: "{colors.on-dark}"
    typography: "{typography.body-md}"
---

## Overview

IKIGAI Traveler is a trip operating system — a guest PWA and a staff/escort back
office over one API. Its identity comes straight from the logo: a **deep forest
green** (`{colors.primary-deep}` `#004831`) and a **lime green**
(`{colors.lime}` `#a8c030`), the U-and-clover mark, and the tagline *"Where
Miracles Happen."* The system keeps Supabase's discipline — one dominant brand
colour, generous whitespace, thin hairlines — but swaps the near-monochrome
white for a **warm paper canvas** (`{colors.canvas}` `#f3f4f0`) and leads with
**green as structure**, not just as a button.

Two greens, two jobs:
- **Deep forest green** is the load-bearing brand colour: the sidebar and dark
  surfaces, headings, the wordmark, pressed states, and the primary CTA's deep
  variant.
- **Lime green** is the *highlight* — the tagline, small active accents, and the
  occasional "lit" chip. It is scarce by design; it should feel like a spark,
  never a background wash.

**Key Characteristics:**
- A two-green brand: deep forest `#004831` for structure, lime `#a8c030` for the
  highlight — both taken from the logo.
- Warm paper canvas (`{colors.canvas}`), white cards, deep-green dark surfaces.
- Rounded, friendly geometry — pill buttons and 14–18px cards — a hospitality
  product, not a developer console (this is where IKIGAI intentionally diverges
  from Supabase's square 6px radii).
- White text on the green CTA (IKIGAI reads as confident/hospitable), and dark
  text on the rare lime chip.
- Big **tabular-nums stat numbers** for the live escort surface — ETA minutes and
  distance are glanceable while moving.
- Trilingual type stack: Google Sans + Noto Sans JP for UI, Lora for serif
  accents.

## Colors

### Brand greens
- **Green** (`{colors.primary}` `#0a7d55`): default filled CTA and active state.
- **Deep forest green** (`{colors.primary-deep}` `#004831`): logo wordmark,
  headers, sidebar-adjacent chrome, pressed CTA. The anchor of the brand.
- **Darkest green** (`{colors.primary-strong}` `#063d2c`): the dark-surface base
  (sidebar).
- **Green 400** (`#34b27b`) / **100** (`#d7ece2`) / **50** (`#f3faf6`): the ladder
  for accents, badge fills, and hover/ETA washes.

### Lime (second logo colour — use sparingly)
- **Lime** (`{colors.lime}` `#a8c030`): the tagline colour and small highlight —
  active nav marker, a "new"/"live" spark, the clover accent. Never a page fill.
- **Lime strong** (`#8aa521`) pressed; **lime soft** (`#eaf2c9`) for a faint band.

### Surfaces
- **Canvas** (`{colors.canvas}` `#f3f4f0`): warm off-white app background.
- **Paper** (`{colors.paper}` `#ffffff`): cards and raised surfaces.
- **Canvas dark** (`{colors.canvas-dark}` `#063d2c`): deep-green dark surface for
  the sidebar and dark cards; **canvas-dark-soft** `#0a4834` for nested chrome.
- **Hairline** (`#dfe4e0`) / **strong** (`#c7d0cb`) / **cool** (`#edf0ee`).

### Text
- **Ink** (`{colors.ink}` `#12261f`): a very dark green-black — never pure black,
  so text feels of-the-brand.
- **Ink mute** (`#5c716a`) secondary, **ink faint** (`#93a49d`) placeholder.
- **On-primary** (`#ffffff`) on green; **on-lime** (`#26310a`) on lime;
  **on-dark** (`#eef6f1`) on the deep-green surface.

## Typography

Display/UI is **Google Sans** (fallback Noto Sans JP for Japanese, then
system-ui). Serif accents use **Lora**. There is no proprietary tier.

| Token | Size | Weight | Tracking | Use |
|---|---|---|---|---|
| `{typography.display-xxl}` | 56 | 700 | -1.2px | Boot / hero |
| `{typography.display-lg}` | 30 | 600 | -0.4px | Page title |
| `{typography.serif-accent}` | 28 | 600 | -0.2px | Editorial moments (guest) |
| `{typography.heading-md}` | 18 | 600 | 0 | Card title |
| `{typography.body-md}` | 15 | 400 | 0 | Default UI body |
| `{typography.button-md}` | 15 | 600 | 0 | Button label |
| `{typography.eyebrow}` | 11 | 700 | 0.14em | UPPERCASE section label |
| `{typography.stat-number}` | 32 | 700 | 0 | Live ETA / distance (tabular-nums) |

### Principles
- **Green ink, not black.** Body text is `{colors.ink}` `#12261f`.
- **Eyebrows are the brand's section rhythm** — uppercase, tracked, green-mute.
- **Stat numbers are big and tabular** — the escort reads ETA/km at a glance.

## Shapes

Rounded and hospitable — the opposite of a technical console.

| Token | Value | Use |
|---|---|---|
| `{rounded.xs}` 8px | inputs, small chips |
| `{rounded.md}` 12px | inputs, compact cards |
| `{rounded.lg}` 14px | maps, list cards |
| `{rounded.xl}` 18px | primary cards, drawers |
| `{rounded.pill}` 999px | buttons, tags, badges |

## Components

### Buttons
- **`button-primary`** — filled green (`{colors.primary}`), **white** label, pill
  radius. Pressed → `{colors.primary-deep}`. (IKIGAI uses white-on-green, unlike
  the reference's dark-on-green.)
- **`button-secondary`** — white with a `{colors.hairline-strong}` border.
- **`button-on-dark`** — white fill on the deep-green surface.

### Cards
- **`card`** — white, `{rounded.xl}`, 1px `{colors.hairline}`, 22px padding.
- **`card-dark`** — deep-green fill, `{colors.on-dark}` text; used for the escort
  console's dark accents and the sidebar family.

### Pills & badges
- **`pill-green`** — green-wash fill, deep-green text; the default badge.
- **`pill-lime`** — the scarce lime chip (dark text) for a "live"/"new" spark.

### Stat tile (signature)
- **`stat-tile`** — a green-wash tile with a big `{typography.stat-number}` and a
  small label. The live escort surface uses it for **ETA (minutes)** and
  **distance (km)** so they stay glanceable while moving.

### Inputs
- **`text-input`** — white, `{rounded.md}`, 1px hairline; focus lifts the border
  to `{colors.primary}`.

## Do's and Don'ts

### Do
- Lead with the **deep forest green** for structure (sidebar, headers) and use
  the **brand green** for the one filled CTA per view.
- Keep **lime** rare — a highlight/spark (active marker, live pill, clover), never
  a fill.
- Use **white text on green** and **dark text on lime**.
- Use big tabular stat numbers for live ETA/distance.
- Keep the warm paper canvas; cards are white, dark surfaces are deep green.

### Don't
- Don't turn lime into a section background — it overwhelms and cheapens the mark.
- Don't use pure black text or pure white page backgrounds — IKIGAI is warmer.
- Don't add unrelated accent hues; the palette is two greens plus a minimal
  status set (danger/warning).
- Don't square off the geometry — IKIGAI is rounded and hospitable.

## Responsive Behavior

| Name | Width | Key Changes |
|---|---|---|
| Desktop | ≥ 1024px | Sidebar (deep green) + content |
| Tablet | 768–1023px | Sidebar collapses to icons |
| Mobile | < 768px | Sticky topbar + bottom nav; escort console is the primary surface |

### Mobile / escort priorities
- Full-width, ≥48px pill buttons (Start/End a leg) for thumb use.
- The live position + a big ETA/distance **stat block stays sticky** at the top.
- The run-sheet groups activities by day in collapsible cards; the current leg is
  the emphasised (green-accent) hero, completed legs dim back.

## Relationship to DESIGN-supabase.md

This doc keeps the reference's **restraint** — one dominant brand colour, thin
hairlines, generous whitespace, product-first surfaces — but re-skins it for
IKIGAI: two brand greens from the logo instead of a single emerald, a warm paper
canvas instead of pure white, white-on-green CTAs instead of dark-on-green, and
rounded/pill geometry instead of square 6px radii, because IKIGAI is a
hospitality product, not a developer console.
