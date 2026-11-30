---
name: The Roxy Encinitas
description: A 1920s rotogravure amusements page, inked in gravure brown on halftone newsprint, whose lead story is tonight's bandstand.
colors:
  paper: "#e9dfc8"
  paper-light: "#f4ecd9"
  ink: "#3a2316"
  ink-deep: "#1f140d"
  ink-soft: "#654a37"
  faded: "#6f5b49"
  red: "#a12f1b"
  red-deep: "#86240f"
  on-red: "#f6eedc"
  on-ink: "#e9dfc8"
  on-ink-soft: "#cdbd9c"
  rule: "rgba(58, 35, 22, 0.22)"
typography:
  display:
    fontFamily: "League Gothic, Libre Franklin, sans-serif"
    fontSize: "clamp(64px, 8.4vw, 124px)"
    fontWeight: 400
    lineHeight: 0.86
    letterSpacing: "0em"
  headline:
    fontFamily: "League Gothic, Libre Franklin, sans-serif"
    fontSize: "64px"
    fontWeight: 400
    lineHeight: 0.85
    letterSpacing: "0em"
  title:
    fontFamily: "League Gothic, Libre Franklin, sans-serif"
    fontSize: "34px"
    fontWeight: 400
    lineHeight: 0.95
    letterSpacing: "0em"
  nav:
    fontFamily: "League Gothic, Libre Franklin, sans-serif"
    fontSize: "26px"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0.04em"
  body:
    fontFamily: "Old Standard TT, Georgia, serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.55
  caption:
    fontFamily: "Old Standard TT, Georgia, serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.35
  label:
    fontFamily: "Libre Franklin, Helvetica Neue, sans-serif"
    fontSize: "12px"
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: "0.16em"
rounded:
  none: "0px"
  round: "50%"
spacing:
  gutter: "24px"
  gutter-phone: "16px"
  column-gap: "32px"
  section: "48px"
components:
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "12px 22px"
    height: "48px"
  button-outline-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  button-solid:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "12px 22px"
    height: "48px"
  button-solid-hover:
    backgroundColor: "{colors.ink-deep}"
  button-red:
    backgroundColor: "{colors.red}"
    textColor: "{colors.on-red}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "12px 22px"
    height: "48px"
  button-red-hover:
    backgroundColor: "{colors.red-deep}"
  slug-on-stage:
    backgroundColor: "{colors.red}"
    textColor: "{colors.on-red}"
    rounded: "{rounded.none}"
    padding: "6px 8px"
  menu-sheet:
    backgroundColor: "{colors.paper-light}"
    rounded: "{rounded.none}"
    padding: "14px"
  dialog:
    backgroundColor: "{colors.paper-light}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "32px 32px 28px"
  ink-band:
    backgroundColor: "{colors.ink-deep}"
    textColor: "{colors.on-ink}"
  dock:
    backgroundColor: "{colors.ink-deep}"
    textColor: "{colors.paper}"
    typography: "{typography.nav}"
---

# Design System: The Roxy Encinitas

## Overview

**Creative North Star: "The Rotogravure Amusements Page"**

The site is set as the picture section of a 1920s Sunday paper, printed in one gravure brown on cream newsprint. Every surface is a printed sheet: a fine halftone screen (1px dots on a 5px grid at 7% ink) covers the whole page, photographs are toned to sepia and re-screened, and structure comes from column rules, double rules and heavy underscores rather than boxes, cards or shadows. The lead story is always tonight's bandstand; everything else (the week's bill, the menu sheet, hours, gift cards, last call) runs below it as further departments of the same page.

Density is newspaper density: tall condensed headlines set tight (line-height 0.82 to 0.95), a serif text face for reading, and small, heavily tracked uppercase labels for metadata. The palette is one ink in three strengths plus a single printer's red. The ink band (deep brown, cream type) is the only inversion and is used for the bulb ROXY marquee and the Last Call footer.

The system refuses the dark gold-Deco speakeasy page and the pastel restaurant template. The old sage and mauve look is retired.

**Key Characteristics:**
- Gravure-brown ink on halftone-dotted newsprint; no white, no black.
- One red, reserved for action and the live/today state.
- League Gothic heads, Old Standard TT text, Libre Franklin labels.
- Square corners everywhere; circles only for the seal, status dot and selected-tab dot.
- Rules, not containers: 1px column rules, 3px underscores, 5px and 3px double rules.
- Real brand cuts as the only ornament: hero SVG nameplate, inked gramophone cut, bulb ROXY wordmark, Restaurant Guru seal.

## Colors

One brown ink printed at three strengths on cream newsprint, with a single printer's red.

### Primary
- **Printer's Red** (`red`): Reserve buttons, the "On stage now" slug, today's date in the week bill and hours table, the selected menu tab, ticket links, link hover, and the focus outline. Hover deepens to **Oxide Red** (`red-deep`). Text on red is **Red-Page Cream** (`on-red`). The only decorative reds in the build are the deck's drop cap and the seal's star; keep it to those two.

### Neutral
- **Newsprint** (`paper`): the page itself, the sticky section index, the seal face. Always carries the halftone screen at the page level.
- **Fresh Sheet** (`paper-light`): lifted paper only: the menu sheet mount, the event dialog, the calendar popover.
- **Gravure Brown** (`ink`): body text, all rules and borders, outline and solid buttons.
- **Deep Gravure** (`ink-deep`): the nameplate, the front headline, the ink band (marquee and Last Call) and the phone dock.
- **Soft Ink** (`ink-soft`): captions, set descriptions, secondary metadata, dotted hours leaders.
- **Faded Ink** (`faded`): closed-day text, the closed status dot, tab counts.
- **Hairline** (`rule`): column rules between bill columns, day cells and visit columns; act separators.
- **Cream on Ink** (`on-ink`) and **Tan on Ink** (`on-ink-soft`): type, field borders and the Join button on the ink band.

### Named Rules
**The One Ink Rule.** Every neutral is the same brown at a different strength. Never introduce a gray, a black or a white; inversions use `ink-deep` and `on-ink`.

**The Printer's Red Rule.** Red marks something you can do or something happening now (Reserve, On stage now, today, selected, focus). It never fills a section background and never colors a headline that is not live.

## Typography

**Display Font:** League Gothic (with Libre Franklin, sans-serif)
**Body Font:** Old Standard TT (with Georgia, serif), regular, italic and bold
**Label Font:** Libre Franklin (500 to 800, with Helvetica Neue, sans-serif)

**Character:** A condensed poster gothic for headlines and act names, a Victorian news serif for reading, and a tracked grotesque for the small print. All three are self-hosted (`src/styles/fonts.css`).

### Hierarchy
- **Display** (400, clamp(64px, 8.4vw, 124px), 0.86, uppercase): the one front-page headline, in `ink-deep`. 64px on phone.
- **Headline** (400, 48 to 96px, 0.82 to 0.9, uppercase): section heads. Now Playing 48px, This Week / Visit 64px, Bill of Fare 96px, Last Call 72px, gift classified and dialog 52px.
- **Title** (400, 22 to 34px, 0.95 to 1.1, uppercase): act names (34px), menu tabs (32px), day heads (30px), visit subheads (28px), week listings (22px).
- **Nav** (400, 21 to 26px, 0.04em, uppercase): section index links, the Reserve slug in the index, phone dock.
- **Body** (400, 18px / 1.55; 17px on phone and in the deck): running text, set in two ruled columns in the front-page deck.
- **Caption** (italic 400, 15 to 17px, 1.35 to 1.45): photo captions, set descriptions, empty and loading states, the walk-in line. Always `ink-soft`.
- **Label** (800, 10 to 13px, 0.14 to 0.18em, uppercase): buttons, dateline, set slots, slugs, listing times, sheet captions.

### Named Rules
**The Gothic Head Rule.** Every heading is League Gothic 400, uppercase, set at or below 0.95 line-height. Weight never changes; size does the work.

**The Italic Aside Rule.** Secondary prose (captions, descriptions, "nothing listed yet" states) is Old Standard italic in `ink-soft`, never a smaller sans.

## Layout

Content sits on a single measure, `min(1280px, 100% - 2 * gutter)`, with a 24px gutter that drops to 16px at 820px. Sections are stacked departments separated by a 1px ink rule, each with 36 to 48px of vertical padding.

- **Masthead:** a three-column nameplate (ear, logo, ear), then a dateline under a 5px double rule, then a sticky section index under a 3px rule with the red Reserve button at its right.
- **Front page:** a 1.75fr / 1fr grid. Headline, sepia plate and two-column deck on the left; the Now Playing bill column on the right behind a 1px ink column rule, 32px column gap.
- **Week bill:** seven ruled day columns; four at 1080px; a horizontal scroll-snap strip of 78%-wide days on phone.
- **Menu:** 1fr / 1.6fr, tab list left, mounted sheet right.
- **Visit:** three ruled columns; two at 1080px; one on phone.

Responsive at 1080px (tablet) and 820px (phone). On phone the ears and section index are hidden, the bill moves above the plate, and a fixed four-slot dock (Tonight, Menu, Map, Reserve) sits at the bottom with safe-area padding. Anchors scroll smoothly with a 72px scroll padding (12px on phone); smooth scroll is off under reduced motion.

## Elevation & Depth

The page is flat print. Depth comes from rules and from three soft, low, diffuse shadows that suggest a separate piece of paper lying on the sheet; nothing floats over the page except the dialog and the seal.

### Shadow Vocabulary
- **Sheet lift** (`box-shadow: 0 18px 40px -24px rgba(31, 20, 13, 0.6)`): the mounted menu sheet.
- **Seal press** (`box-shadow: 0 10px 24px -14px rgba(31, 20, 13, 0.8)`): the Restaurant Guru seal on the plate.
- **Dialog** (`box-shadow: 0 24px 60px -24px rgba(0, 0, 0, 0.6)`): the event dialog over a 62% `ink-deep` backdrop.

### Named Rules
**The Paper-on-Paper Rule.** A shadow means a separate sheet laid on the page, so it is always soft, negative-spread and brown. Buttons, columns and sections never take a shadow.

## Shapes

Square-cornered throughout: buttons, fields, the dialog, the menu sheet, the toggle, calendar buttons and the map all have 0 radius. Circles appear only as true round objects: the seal (rotated -8deg, straightening on hover), the 8px status dot, and the 12px selected-tab dot.

Borders follow newspaper rule weights: 1px for column and cell rules (often the 22% `rule` hairline), 2px for buttons and subheads, 3px underscores beneath section heads, a 3px double rule around the gift classified and the dialog, and a 5px double rule over the dateline. Hours rows use 1px dotted leaders.

## Components

### Buttons
Printed, square and tracked.
- **Shape:** square (0px), 2px border, 48px minimum height, 12px by 22px padding, Label type at 13px.
- **Outline (default):** `ink` border and text on transparent; fills `ink` with `paper` text on hover.
- **Solid:** `ink` fill, `paper` text; hover to `ink-deep`. Used for secondary commitments (Download, Buy a gift card).
- **Red:** `red` fill and border, `on-red` text; hover to `red-deep`. Reserve and Get tickets only.
- **Focus:** 2px `red` outline at 3px offset, site-wide.
- **Transitions:** background, color and border at 0.2s on `cubic-bezier(0.16, 1, 0.3, 1)`.

### Slugs
- **On stage now:** solid red block, `on-red` Label type at 11px, 0.18em tracking, 6px by 8px. Appears only on the act currently playing.
- **Set slot:** the same Label type in `ink-soft` with no fill, for early or late set names.

### Bill Column (signature)
The Now Playing column: a 48px Gothic head over a 3px rule, a bold Libre Franklin "next set" line over a 1px rule, then acts in a 78px / 1fr grid (time in 26px Gothic, act name in 34px Gothic, italic description), separated by hairlines. Past acts fade; the live act carries the red slug. A red Reserve and an outline Directions button close the column.

### Menu Sheet
- **Background:** `paper-light` mount, 14px padding (8px on phone), 1px `ink` border, sheet-lift shadow. The image zooms on click.
- **Caption bar:** Label in `ink-soft` with the section name and updated date, then outline Full size and solid Download buttons.
- **Tabs:** a stacked list of 32px Gothic entries over a 3px top rule; selected turns red with a red dot. On phone it becomes a horizontal scroller with a 3px underline under the red selected tab.

### Inputs / Fields
Found only in the Last Call signup, on the ink band.
- **Style:** a 2px `on-ink-soft` frame around joined fields, 1px faint dividers, transparent fields with Old Standard 17px `paper` text, 48px high.
- **Focus:** 2px `on-ink-soft` inset outline.
- **Submit:** `on-ink-soft` fill with `ink-deep` Label type.

### Navigation
- **Section index:** sticky, `paper` background, 26px Gothic links with 34px gaps, hover to red, red Reserve button at right.
- **Ears:** 1px-ruled boxes flanking the nameplate, a 26px Gothic head over Libre Franklin 14px; the left carries the gramophone cut, the right the open/closed status with a pulsing red dot when open.
- **Phone dock:** fixed, `ink-deep` with a 2px red top rule, four 21px Gothic slots, the last (Reserve) filled red.

### Ink Seal
The Restaurant Guru 2019 award drawn as an SVG seal: three concentric ink rings, the name set on a circular path in tracked Libre Franklin, a red star and a Gothic year, on a `paper` disc tilted -8deg over the lower right of the plate (150px; 104px on phone).

### Plate
The lead photograph at 16:9.5, filtered to sepia (`grayscale(1) sepia(0.75) contrast(1.15) brightness(0.92)`) and re-screened with a 3px halftone overlay, with an italic `ink-soft` caption below.

### Gramophone Cut
The white gramophone PNG inked brown by filter, used as a small printer's cut in the left ear (62px), the gift classified (84px) and, lightened, on the ink band (46px).

## Do's and Don'ts

### Do:
- **Do** print everything in the one brown ink at `ink`, `ink-deep`, `ink-soft` or `faded` on `paper`; use `paper-light` only for a lifted sheet.
- **Do** reserve `red` for Reserve, ticket links, On stage now, today, the selected tab, hover and focus.
- **Do** set every heading in League Gothic 400 uppercase at 0.95 line-height or tighter.
- **Do** separate content with rules (1px hairline columns, 3px underscores, double rules for boxed notices) instead of cards.
- **Do** tone and re-screen any photograph to sepia before it goes on the page, and caption it in italic.
- **Do** keep corners square and buttons at 48px minimum height with a 2px border.

### Don't:
- **Don't** use a dark gold-Deco speakeasy treatment or the pastel restaurant template.
- **Don't** add gray, black or white neutrals; every neutral is the brown ink.
- **Don't** round corners on buttons, fields, sheets or dialogs.
- **Don't** fill a section background with red, or use red for decoration on headlines that are not live.
- **Don't** give buttons, columns or sections a shadow; shadows belong only to a separate sheet laid on the page.
- **Don't** present stock photography as the room; the plate is captioned as atmosphere, not the venue.
