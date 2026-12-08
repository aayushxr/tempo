# Natour Brand Guidelines v1.2

> Last updated: 2026-12-03
> Status: Draft. Arabic copy needs a native-speaker review before launch.

## Quick Reference

| Element | Value |
|---------|-------|
| Name | Natour · ناطور |
| Logo | **natour**: lowercase wordmark, Montserrat ExtraBold, violet |
| Primary Color | #6634EE (Natour Violet) |
| Accent Color | #2DD4A0 (Mint, the "in range" signal) |
| Ink | #16112B |
| Fonts | Montserrat (wordmark and headings), Onest (body, labels, buttons, forms), IBM Plex Sans Arabic (Arabic) |
| Data Font | JetBrains Mono (sensor readings) |
| Voice | Calm, exact, on watch |
| Primary CTA | Book a demo · احجز عرضًا توضيحيًا |

---

## 0. The name

**ناطور (nāṭūr)** is the Arabic word for a watchman: the person who guards an orchard, a vineyard or a building through the night. Natour does the same job for a kitchen's fridges, freezers and hot-holds, so the name is the product.

- Write **Natour** in English running text. The logo is always lowercase **natour**.
- Write **ناطور** in Arabic. Never transliterate it as "Natoor" or "Nator".
- ناطور is most familiar in Levantine Arabic. Gulf audiences understand it, but test it with Qatari customers.

**Taglines**

| English | Arabic |
|---------|--------|
| Always on watch. | دايمًا على الحراسة. |
| Your kitchen's watchman, day and night. | ناطور مطبخك، ليل نهار. |

---

## 1. Color Palette

### Primary Colors

| Name | Hex | RGB | Usage |
|------|-----|-----|-------|
| Natour Violet | #6634EE | rgb(102,52,238) | The logo, primary buttons, links, key highlights |
| Violet Dark | #5426D2 | rgb(84,38,210) | Hover and pressed states |
| Violet Deep | #22104F | rgb(34,16,79) | Dark sections, footer |

### Secondary Colors

| Name | Hex | RGB | Usage |
|------|-----|-----|-------|
| Mint | #2DD4A0 | rgb(45,212,160) | "In range" signals in the product UI, small accents only |
| Violet Tint | #EAE4FF | rgb(234,228,255) | Section washes, badges, icon backgrounds |

### Violet Scale

| 50 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900 | 950 |
|----|-----|-----|-----|-----|-----|-----|-----|-----|-----|-----|
| #F4F1FF | #EAE4FF | #D6CBFF | #B9A5FF | #9775FF | #7A4DFA | **#6634EE** | #5426D2 | #4521AA | #3A1F87 | #22104F |

### Neutral Palette

| Name | Hex | RGB | Usage |
|------|-----|-----|-------|
| Paper | #FFFFFF | rgb(255,255,255) | Page backgrounds |
| Surface | #F7F6FB | rgb(247,246,251) | Cards, alternating sections |
| Ink | #16112B | rgb(22,17,43) | Headings, body text |
| Ink Muted | #5F5A73 | rgb(95,90,115) | Secondary text, captions |
| Line | #E6E3EF | rgb(230,227,239) | Borders, dividers |

### Semantic Colors (temperature status)

These colors mean something in the product. Never use them decoratively.

| State | Hex | Usage |
|-------|-----|-------|
| Safe | #087A5D | Reading inside the safe band |
| Warning | #F2A516 (text: #9A6400) | Drifting toward the limit. Amber is for fills and dots; use #9A6400 for warning text |
| Breach | #CF2E33 | Out of range, action needed |
| Cold / Info | #1A78C2 | Freezer context, informational |

### Accessibility

- White on Natour Violet: 6.4:1 (AA, including small text)
- Ink on white: 18.3:1 (AAA)
- Ink Muted on white: 6.6:1 (AA)
- Mint is never used for text on white (1.9:1). Use Safe #087A5D (5.3:1) for text.
- Status text colors all pass AA on white: Safe 5.3:1, Warning text 5.0:1, Breach 5.1:1, Cold 4.7:1.
- Status is never shown by color alone. Always pair it with an icon or a label.

---

## 2. Typography

### Font Stack

```css
--font-sans: 'Onest', 'IBM Plex Sans Arabic', system-ui, sans-serif;        /* body, labels, buttons, forms */
--font-display: 'Montserrat', 'IBM Plex Sans Arabic', system-ui, sans-serif; /* wordmark and h1–h3 */
--font-arabic: 'IBM Plex Sans Arabic', 'Onest', sans-serif;
--font-mono: 'JetBrains Mono', ui-monospace, monospace;
```

Montserrat stays the brand face for the wordmark and headings; Onest replaced it for running text on 9 Dec 2026 because Montserrat at body sizes read as generic. Neither has Arabic glyphs, so Arabic text falls through to IBM Plex Sans Arabic automatically. All fonts are loaded with `next/font/google` in `src/app/fonts.ts`.

### Type Scale

| Element | Size (Desktop) | Size (Mobile) | Weight | Line Height | Tracking |
|---------|----------------|---------------|--------|-------------|----------|
| Display | 64px | 40px | 800 | 1.05 | -0.03em |
| H1 | 48px | 34px | 800 | 1.1 | -0.025em |
| H2 | 36px | 28px | 700 | 1.2 | -0.02em |
| H3 | 24px | 20px | 700 | 1.3 | -0.01em |
| Body Large | 18px | 18px | 400 | 1.6 | 0 |
| Body | 16px | 16px | 400 | 1.6 | 0 |
| Small | 14px | 14px | 500 | 1.5 | 0 |
| Eyebrow | 12px | 12px | 700 | 1.4 | 0.12em, uppercase |
| Reading | any | any | 500 mono | 1 | tabular numbers |

### Arabic rules

- **Never apply letter-spacing to Arabic.** It breaks the joins between letters. Negative tracking on headings is for Latin only; `:lang(ar)` resets it in globals.css.
- Give Arabic 10–15% more line height than Latin (globals.css sets 1.7).
- Set `lang="ar" dir="rtl"` on every Arabic block so punctuation and numbers order correctly.
- Use Western numerals (3.2°C) in both languages for readings and prices.

---

## 3. Logo Usage

The logo is the name itself: **natour** in lowercase Montserrat ExtraBold (800, tracking -0.03em), in Natour Violet. There is no separate symbol or icon. Always write the logo in lowercase, even at the start of a line.

### Variants

| Variant | File | Use Case |
|---------|------|----------|
| Primary | /brand/natour-logo.svg | Default: violet on white or light backgrounds |
| Reverse | /brand/natour-logo-reverse.svg | White on violet, dark or photo panels |
| Mono | /brand/natour-logo-mono.svg | One-color print, stamps, engraving |
| Arabic | /brand/natour-logo-ar.svg | Arabic-only materials |
| Bilingual | /brand/natour-logo-bilingual.svg | Signage, decks, sensor packaging |

All text in the logo files is converted to outlines, so they render the same without the fonts installed.

**Favicon only:** the browser tab uses the wordmark's lowercase **n** in white on a violet rounded square (`src/app/icon.svg`). It is not a logo and doesn't appear anywhere else.

### Clear Space

Keep clear space around the logo equal to the height of the letter **n**.

### Minimum Size

| Context | Minimum width |
|---------|---------------|
| Digital | 80px |
| Print | 20mm |

### Don'ts

- Don't capitalise it ("Natour" or "NATOUR") in the logo; running text uses "Natour"
- Don't recolor it outside violet, ink or white
- Don't add a symbol, icon or thermometer next to it
- Don't rotate, skew, stretch, outline or add shadows
- Don't retype the wordmark in another font or weight
- Don't place it on busy photos without a solid panel behind it

---

## 4. Voice & Tone

### Brand Personality

| Trait | Description |
|-------|-------------|
| **Calm** | We deal with spoiled stock and failed inspections, and we don't add panic to it |
| **Exact** | Real numbers, real units, real timings: "3.2°C", "alert within a minute" |
| **On watch** | Quietly dependable, like a good night guard. We notice so you don't have to |
| **Local** | Built for Qatar: Arabic and English, local support, local inspection norms |

### Voice Chart

| Trait | We Are | We Are Not |
|-------|--------|------------|
| Calm | Reassuring, steady | Alarmist, fear-selling |
| Exact | Specific, measurable | Vague ("smart", "next-gen") |
| On watch | Dependable, present | Surveillance-y, "big brother" over staff |
| Local | Qatari context, bilingual | Generic global SaaS |

### Tone by Context

| Context | Tone | Example |
|---------|------|---------|
| Marketing | Plain, benefit-first | "Know your walk-in is cold, even at 3am." |
| Alerts | Short, factual, an action | "Freezer 2 is at -12°C. Check the door seal." |
| Onboarding | Encouraging, step-by-step | "Stick the sensor on the top shelf. That's it." |
| Success | Brief | "All 14 units in range." |

### Prohibited Terms

| Avoid | Reason |
|-------|--------|
| Revolutionary, game-changing | Overused, says nothing |
| Seamless | Overused |
| Spy, track your staff | We watch equipment, not people |
| Guaranteed compliance | Inspectors decide compliance; we provide records |
| AI-powered (unless it is) | Don't oversell |

---

## 5. Imagery Guidelines

### Photography Style

- **Subjects:** Real Qatari and Gulf kitchens: hotel back-of-house, café counters, central kitchens, cold rooms, delivery bays. Show staff hands, not posed faces.
- **Lighting:** Clean, cool, slightly bright. Stainless steel and white tile.
- **Color treatment:** Neutral, with a subtle cool cast. Violet appears through the product (sensor, app screen), not as a filter.
- **Composition:** Close and practical: a sensor on a shelf, a phone showing a reading.

### Illustrations

- Simple line icons and UI fragments (reading cards, alert toasts) instead of illustrated people.
- Stroke 1.75px, rounded caps and joins.

### Icons

- Outline, 24px grid, 1.75px stroke, rounded.
- Lucide icons match this style.

---

## 6. Design Components

### Buttons

| Type | Background | Text | Border Radius |
|------|------------|------|---------------|
| Primary | #6634EE (hover #5426D2) | #FFFFFF | 12px |
| Secondary | #FFFFFF, 1px #E6E3EF border | #16112B | 12px |
| On dark | #FFFFFF | #22104F | 12px |

### Spacing Scale

| Token | Value | Usage |
|-------|-------|-------|
| xs | 4px | Tight spacing |
| sm | 8px | Compact elements |
| md | 16px | Standard spacing |
| lg | 24px | Card padding |
| xl | 32px | Group spacing |
| 2xl | 48px | Section dividers |
| 3xl | 96px | Between landing-page sections |

### Border Radius

| Element | Radius |
|---------|--------|
| Buttons, inputs | 12px |
| Cards | 20px |
| Favicon tile | 22% of tile size |
| Pills, status badges | 9999px |

---

## AI Image Generation

### Base Prompt Template

```
Clean commercial photography of a professional kitchen in Doha, Qatar. Stainless steel, white tile, cool natural light, slightly bright exposure, shallow depth of field. A small white wireless temperature sensor with a violet (#6634EE) accent is visible on the equipment. Calm, orderly, realistic, no people's faces, no text.
```

### Style Keywords

| Category | Keywords |
|----------|----------|
| **Lighting** | cool daylight, bright, soft shadows |
| **Mood** | calm, orderly, dependable |
| **Composition** | close-up, practical detail, negative space for copy |
| **Treatment** | neutral, slight cool cast, true-to-life |
| **Aesthetic** | modern commercial kitchen, Gulf hospitality |

### Visual Don'ts

| Avoid | Reason |
|-------|--------|
| Pink or magenta tones | Too close to the main competitor in other markets |
| Spoiled or rotting food | Fear-selling, off-voice |
| Generic Western diner imagery | Doesn't look like Qatar |
| CCTV and surveillance motifs | We watch equipment, not staff |

---

## Changelog

| Version | Date | Changes |
|---------|------|---------|
| 1.0 | 2026-12-02 | Initial guidelines: name, palette, type, logo set, voice |
| 1.1 | 2026-12-03 | Font changed to Montserrat. Logo mark redrawn with a full thermometer (tube, mercury, bulb) |
| 1.2 | 2026-12-03 | Logo simplified to a plain lowercase wordmark with no symbol. Favicon is the lowercase n |
