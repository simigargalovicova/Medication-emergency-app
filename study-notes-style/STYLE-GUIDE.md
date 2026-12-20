# Coloring-Workbook Study Page: Style Guide

This guide is reverse-engineered from the sample pages on the site: `top-01`, `top-03`, `top-06`, the reader-colored `page-5` and the table of contents in `page-6`. It describes only the visual system. It copies no text, names or artwork from the samples.

> **Heads-up: the site shows four different visual systems, not one.**
> | Sample | System | Coloring-book? |
> |---|---|---|
> | `top-01/03/06`, `page-5`, `page-6` | **Top-200 workbook**: black line art, outline display type, dotted/dashed boxes | **Yes — this guide** |
> | `hy-01…11` | Full-color pastel AI illustration card, 3 color-coded tip panels + "memory hook" bar | No (pre-colored) |
> | `card-*` | Graph-paper background, product photo-render in center, mint-highlight label tags with bracket leader lines | No |
> | `byg-*` | Editorial watercolor, serif headline, 4 numbered quadrant cards around a central realistic illustration | No |
>
> Your brief (line art, white spaces left for coloring, mnemonic anchor) matches only the first row. The other three are summarized in the appendix.

All measurements were taken from 640 × 829 px renders of a US Letter page (about 75 px per inch), so treat them as ±10%.

---

## 1. Page architecture and grid

| Property | Spec |
|---|---|
| Format | **US Letter portrait, 8.5 × 11 in**. The sample's 640:829 ratio is 0.772, which is Letter. Printed, perfect-bound workbook. |
| Background | Pure white paper. No tint, texture or grid. |
| Margins | About 0.55 in top, 0.6 in sides and 0.65 in bottom. The page number sits in the lower-outer corner, about 0.3 in from the edges. |
| Header/footer bars | **None.** There's no running head, no colored bar and no footer rule, only a plain page number in regular weight at about 12 pt. |
| Grid | An informal **2-column asymmetric grid** that zig-zags: the heavy block alternates left/right from row to row. Columns are about 42/58 on top and about 56/44 in the middle. The bottom block spans the full width. |
| Whitespace | Generous. About 20–25% of the page is empty white, and the illustration floats with no frame. |

### Layout A: class page (`top-03` SSRIs, `top-06` ACE-I)

```
┌─────────────────────────────────────────────┐
│ [■ CLASS PILL ■]        Rx-ONLY mark        │  ROW 1  (~30%)
│  LIST LABEL             Class: …            │
│ ┌┈┈┈┈┈┈┈┈┈┈┈┈┈┐       ┌┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┐    │  dotted boxes
│ ┊ Outline name┊       ┊ USES: ……       ┊    │
│ ┊ Outline name┊       └┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┘    │
│ ┊ …           ┊        Note: …  ↗ (arrow)   │
│ └┈┈┈┈┈┈┈┈┈┈┈┈┈┘                             │
├─────────────────────────────────────────────┤
│                         ┌┈┈┈┈┈┈┈┈┈┈┐        │  ROW 2  (~40%)
│   HERO METAPHOR         ┊  CLASS   ┊        │
│   ILLUSTRATION          ┊  Think   ┊  ←mnemonic anchor
│   (unframed, ~55% w)    ┊  OBJECT  ┊        │
│                         └┈┈┈┈┈┈┈┈┈┈┘        │
│                         • analogy bullet    │
│                         • analogy bullet    │
├─────────────────────────────────────────────┤
│                 MECHANISM HEADER:  (outline)│  ROW 3  (~25%)
│ ┌ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ┐   │  dashed box
│   centered mechanism paragraph              │
│           SIMPLIFIED (outline)              │
│   DECREASED x    ━━━▶    INCREASED y        │
│ └ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ┘   │
│ 32                                          │
└─────────────────────────────────────────────┘
```
The ACE-I page mirrors this layout: mechanism top-right, hero bottom-left, mnemonic anchor mid-right. **Rows may swap position**, but the alternating left/right weight stays.

### Layout B: single-topic page (`top-01` Levodopa)

There are two columns, about 52/48, split by **solid horizontal rules** of about 1.5 pt that run under each block. Reading order:

1. **Left column:** small caps label, big heavy name, arrow, dotted badge with the alternate name, small spot illustrations, arc acrostic line, rule, then the **WARNINGS:** header and a box with dotted left and bottom borders.
2. **Right column:** arc acrostic line, hero character, rule, black tab callout, a **solid-border** key-points box, then "THINK" with huge outline letters, a black PRACTICE pill with a hand-drawn arrow, and a dashed fill-in box.

### Vertical reading flow (both layouts)

**Identity** (what it is) → **anchor** (the memory picture and hook) → **meaning** (mechanism or uses) → **simplified** (one causal arrow) → **danger** (warning) → **active recall** (practice blanks).

---

## 2. Typography and hierarchy

The samples use four type voices and **no color at all**. Hierarchy comes only from weight, outlines and boxes.

| Role | Look in samples | Free stand-in | Size (print) | Case |
|---|---|---|---|---|
| **Heavy display**: topic name, anchor lines, pill text | Ultra-bold, rounded, slightly condensed, solid black | Lilita One · Luckiest Guy | 26–36 pt | Title Case (names) / ALL CAPS (anchor, pill) |
| **Outline display**: list names, the "Think" word, alt-name badge | Rounded **hollow outline** with white fill, so it can be colored | Lilita One + `-webkit-text-stroke`, or Londrina Outline | 22–30 pt | Title Case |
| **Section header**: MECHANISM, USES, SIMPLIFIED, WARNINGS, SIDE EFFECTS | Blocky **double/inline-outline** caps, always ending in a colon | Bungee Outline · Bungee Inline | 15–22 pt | ALL CAPS + ":" |
| **Body** | Condensed humanist sans, often **fully justified**, key phrases in heavy weight | Fira Sans Condensed · Roboto Condensed | 9.5–11 pt, tight 1.2 leading | Sentence case |
| **Micro labels**: GENERIC NAME, Class: | Heavy condensed caps, centered above their box | same body family, 800 weight | 8.5–10 pt | ALL CAPS |
| **Playful arc line** | Rounded sans set **on a curve**, with key letters enlarged and bolded to form an acrostic | Baloo 2 | 13–16 pt (key letters +20%) | mixed: CAPS mark the hook |

**Rules**
- Section headers always end with a **colon** and use outline caps, never solid.
- Solid black weight goes to only three things: the topic name, the "CLASS / OBJECT" anchor lines and pill text.
- "**DECREASED / INCREASED**" are bold caps used as fixed tokens in the Simplified flow.
- Pills and badges come in three kinds:
  - a **black filled rounded rectangle** (radius about 0.2 in) with white heavy text, sometimes arched into a banner
  - a **dotted ticket** around an outline word
  - a **black tab** with a small offset drop-shadow for one-line tips

---

## 3. Coloring-book illustration and color system

### Palette
| Token | Value | Use |
|---|---|---|
| Paper | `#FFFFFF` | Everything. Every fill inside an outline is left white. |
| Ink | `#111111` (near-black) | Every stroke, every solid display word and every pill |
| Accent | **none in print** | The original prints 100% monochrome. `page-5` shows readers adding teal, lime, yellow highlighter and crayon. The template's `--accent` defaults to ink and can be set to one category color if you want. |

There's no gray, no halftone, no hatching and no gradients. Readers supply the color, so every closed shape is a coloring target.

### Line weights (at print size)
| Element | Weight |
|---|---|
| Illustration outer contour | about **2.5–3 pt**, uniform, round caps and joins |
| Illustration interior detail (windows, rivets, key teeth) | about **1.25–1.75 pt** |
| Motion, wind and sparkle doodles | about 1.5 pt, open strokes |
| Dotted ticket boxes | round dots about 2–2.5 pt |
| Dashed mechanism and practice boxes | about 1.25 pt, 6–8 pt dash length |
| Solid boxes and horizontal rules | about 1.5 pt |

### Illustration rules
- **One hero metaphor per page** turns the concept into a physical object, e.g. "N members = N parts of the object". It takes about 45–55% of the page width and 35–40% of the height, with **no frame**, floating on white.
- **Kawaii personification:** objects and organs get dot eyes, a small open smile and sometimes rosy-cheek ovals left as outlines. Small mascot figures (an organ with arms and legs, a waving character) are used as supporting spots.
- A **cartoon stroke style** with clean, closed shapes keeps regions large enough to color, at least about 0.25 in.
- **Doodle accents** around the hero: curved motion or wind lines, 4-point sparkles and a scribbled grass tuft at the base.
- **Labels inside the art:** the samples letter list items onto parts of the object, e.g. each windmill blade carries one item name in bold caps. Generate the art **without text** and add the labels as HTML or vector text afterwards (see §6).
- The **hand-drawn arrow** is a curved single stroke with an open chevron head. It links the art to a box or a "PRACTICE" pill to its blanks.
- **Linking metaphor:** the bullets beside the hero must state the parallel explicitly (count, function and a shared phrase), so the picture and the words point at the same idea.

---

## 4. Repeatable content blocks

| # | Module | Border / shape | Corners | Content | Word budget |
|---|---|---|---|---|---|
| 1 | **Class pill** | Solid black fill (or arched banner) | ~0.2 in radius | Abbreviated group name, white heavy | 1–3 words |
| 2 | **Name list ticket** | Dotted 2.2 pt, label centered above | Square | One outline name per line | 2–6 items |
| 3 | **Tag + Class line** | None. Centered small text under a heavy mark. | — | "Class: category – full name" | ≤ 10 words |
| 4 | **USES box** | Dotted, outline header on the left, centered text on the right | Square | Main uses | ≤ 12 words |
| 5 | **Note** | None. Underlined bold "Note:", with a curved arrow in the margin. | — | Exception or nuance | 30–50 words |
| 6 | **Mnemonic anchor** | Dotted ticket, 3 stacked lines: **SOLID CAPS / outline "Think" / SOLID CAPS** | Square | `[TOPIC] Think [OBJECT]` | 3 lines, 1–2 words each |
| 7 | **Analogy bullets** | Plain round bullets, bold key phrases | — | Count parallel, function parallel, "why it fits" | 2–3 bullets × 20–40 words |
| 8 | **Mechanism box** | **Dashed** 1.25 pt. Outline header sits on the top edge, usually right-aligned. | Square | Centered or justified causal paragraph, 2–3 bold terms | 45–75 words |
| 9 | **Simplified flow** | Inside #8: outline "SIMPLIFIED" header, optional tiny caps sub-tag, 3-column row | — | **DECREASED** cause → heavy filled arrow → **INCREASED** effect | ≤ 6 words per side |
| 10 | **Arc acrostic** | Text on a gentle curve, no box | — | A sentence whose enlarged CAPS letters spell the term | ≤ 8 words |
| 11 | **Black tab tip** | Solid black, white text, 3 pt offset shadow | Square | Bonus rhyme or tip | 10–18 words |
| 12 | **Key-points box** | **Solid** 1.5 pt, outline header | Square | 4 bullets whose bold first letters share one letter | 4 × ≤ 7 words |
| 13 | **THINK + big letters** | Outline letters at about 58 pt | — | "THINK" + count + letter, e.g. "4 L" | 2 tokens |
| 14 | **Practice blanks** | Black PRACTICE pill → curved arrow → dashed box with ruled lines | Pill rounded, box square | One outline cue letter + a blank line per item | 0 words (student fills in) |
| 15 | **Warning box** | Outline "WARNINGS:" header; box has **dotted left and bottom borders only** | Square | Bold risk lead-in + justified paragraph | 45–70 words |
| 16 | **Rules** | Solid 1.5 pt horizontal, column width | — | Separates stacked blocks in Layout B | — |

**Icon style:** there are no icon sets. Every "icon" is part of the same hand-drawn line language: arrows, sparkles, small spot characters and simple molecule or head-profile diagrams in outline.

---

## 5. Print template

See **`template.html`** in this folder. Open it in Chrome and choose Print → "Save as PDF", Letter size, margins **None**, with **Background graphics** on.

- **Page 1:** Layout A (class page). **Page 2:** Layout B (single-topic page).
- Replace every `[BRACKETED PLACEHOLDER]`. The word budgets are written as HTML comments next to each block.
- Each `[IMAGE SLOT]` is a `.slot` div. Put `<img src="your-art.png">` inside it. Empty slots print invisible.
- Change fonts, weights and an optional accent color in the `:root` tokens.
- `template-preview.pdf` shows how the blank template prints.

---

## 6. AI illustration prompt template

**Formula**

```
[SUBJECT METAPHOR], [ACTION/POSE], [N COUNTABLE PARTS if the metaphor encodes a count],
cute kawaii personification with simple dot eyes and a small smile,
black and white coloring book page, clean bold uniform black outlines (thick outer contour,
thinner interior details), closed shapes with large empty white areas ready to color,
cartoon vector line art, a few simple motion lines and 4-point sparkle doodles around it,
[OPTIONAL GROUND: small scribbled grass tuft at the base],
single centered spot illustration on a pure white background, no frame, no border.
Negative: no text, no letters, no numbers, no labels, no words, no watermark, no shading,
no gray, no gradients, no hatching, no cross-hatching, no color fill, no background scene,
no shadows, no photorealism, no sketchy or broken lines.
Aspect ratio: [1:1 for class-page hero | 4:3 for side spots | 3:4 for tall characters].
```

**Fill-ins**
- `[SUBJECT METAPHOR]` is a concrete object or character whose *structure* or *action* mirrors the concept. Examples: a lighthouse with 4 beams for 4 members of a group, a bouncer blocking a doorway for a blocker, a sponge soaking up water for an absorber.
- `[ACTION/POSE]` should be one readable verb: blocking, holding, pumping, unlocking, climbing.
- `[N COUNTABLE PARTS]`: when the count matters, say "exactly 4 identical blades, evenly spaced, each with a blank flat label area". You then letter the labels yourself in the HTML.

**Example (original, not from the samples)**
> A friendly cartoon lighthouse with exactly four wide light beams fanning out, each beam a long blank rectangle, waves curling at its base, cute kawaii face on the tower with dot eyes and a small smile, black and white coloring book page, clean bold uniform black outlines, thick outer contour and thinner interior details, large empty white areas ready to color, simple wave and sparkle doodles, single centered spot illustration on pure white background, no frame. Negative: no text, no letters, no numbers, no shading, no gray, no gradients, no hatching, no color. Aspect ratio 1:1.

**Post-processing:** threshold the image to pure black and white (no anti-alias gray halos), and export as PNG or SVG at 300 dpi for the slot size. The hero slot is about 4.1 × 4.0 in, so about 1230 × 1200 px.

---

## Appendix: the other three styles on the site (not coloring-book)

- **`hy-*` pastel visual cards** (≈ 2:3 card): a small caps series line on top, a huge heavy rounded title, then a pastel pill subtitle. Below is a wide full-color cute illustration with handwritten callout labels and arrows, one summary sentence, **three equal tinted panels** (pink, mint, butter) each with an icon, a caps header and 2–3 lines, and a full-width lavender "memory hook" bar with an icon and a pill label. The footer is a tiny disclaimer and source line.
- **`card-*` graph-paper cards** (square): light gray grid paper, a giant black condensed-sans title with a mint highlighter pill subtitle, a single glossy object render in the center, and mint tag labels with left or right bracket leader lines listing items in two flanking columns. A black corner tab sits at the bottom right.
- **`byg-*` editorial case pages** (2:3): a thin top kicker line and rule, a big serif headline with a serif subhead, **four numbered quadrant cards** (01–04, each with its own hue: teal, ochre, red, blue) with tinted header strips around a central watercolor illustration, connected by thin colored leader lines that end in dots. A thin footer rule carries a disclaimer and page number.
