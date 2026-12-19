---
name: janmayjp.github.io
description: A quiet al-folio academic homepage set in Carnegie red, black and gold, with a serif name and the official CMU/SCS and LTI marks.
colors:
  carnegie-red: "#C41230"
  deep-red: "#8A0C22"
  gold: "#FDB515"
  gold-light: "#FFD978"
  black: "#0F0E0E"
  paper: "#FFFFFF"
  ink: "#151414"
  ink-2: "#57524D"
  rule: "#E7E2DB"
  night-ink: "#F2EFEA"
  night-ink-2: "#B3ADA6"
  night-rule: "#2B2827"
  night-band: "#1A1817"
  footer-ink: "#E9E5DF"
  footer-rule: "#3A3634"
typography:
  display:
    fontFamily: "Source Serif 4, Georgia, serif"
    fontSize: "clamp(2.6rem, 7vw, 4.25rem)"
    fontWeight: 400
    lineHeight: 1.02
    letterSpacing: "-0.02em"
  page-title:
    fontFamily: "Source Serif 4, Georgia, serif"
    fontSize: "clamp(2.4rem, 6vw, 3.5rem)"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Source Serif 4, Georgia, serif"
    fontSize: "1.75rem"
    fontWeight: 600
    lineHeight: 1.15
  greeting:
    fontFamily: "Source Serif 4, Georgia, serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.2
  figure:
    fontFamily: "Source Serif 4, Georgia, serif"
    fontSize: "1.35rem"
    fontWeight: 600
    lineHeight: 1.15
    fontFeature: "tnum, lnum"
  title:
    fontFamily: "Source Serif 4, Georgia, serif"
    fontSize: "1.3rem"
    fontWeight: 600
    lineHeight: 1.3
  title-sm:
    fontFamily: "Source Serif 4, Georgia, serif"
    fontSize: "1.2rem"
    fontWeight: 600
    lineHeight: 1.35
  brand:
    fontFamily: "Source Serif 4, Georgia, serif"
    fontSize: "1.2rem"
    fontWeight: 400
    lineHeight: 1
  lead:
    fontFamily: "Albert Sans, system-ui, sans-serif"
    fontSize: "1.15rem"
    fontWeight: 400
    lineHeight: 1.65
  body:
    fontFamily: "Albert Sans, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.65
  role:
    fontFamily: "Albert Sans, system-ui, sans-serif"
    fontSize: "1.05rem"
    fontWeight: 400
    lineHeight: 1.5
  nav:
    fontFamily: "Albert Sans, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.65
  body-sm:
    fontFamily: "Albert Sans, system-ui, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 400
    lineHeight: 1.65
  caption:
    fontFamily: "Albert Sans, system-ui, sans-serif"
    fontSize: "0.9rem"
    fontWeight: 400
    lineHeight: 1.55
  badge:
    fontFamily: "Albert Sans, system-ui, sans-serif"
    fontSize: "0.9rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.06em"
  label:
    fontFamily: "Albert Sans, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "0.12em"
rounded:
  none: "0px"
spacing:
  hair: "0.3rem"
  xs: "0.5rem"
  sm: "0.75rem"
  md: "1rem"
  lg: "1.25rem"
  xl: "1.6rem"
  2xl: "2.25rem"
  3xl: "2.75rem"
  section: "3.5rem"
  footer-gap: "5rem"
  gutter: "clamp(1.25rem, 4vw, 2.5rem)"
  wrap: "58rem"
components:
  nav-link:
    textColor: "{colors.ink-2}"
    typography: "{typography.nav}"
    padding: "0.35rem 0"
  nav-link-active:
    textColor: "{colors.ink}"
  theme-toggle:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    size: "2.4rem"
  social-link:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.caption}"
    rounded: "{rounded.none}"
    padding: "0.5rem 0.8rem"
  affiliation-strip:
    backgroundColor: "{colors.black}"
    rounded: "{rounded.none}"
    padding: "1.4rem 1.75rem"
  affiliation-strip-dark:
    backgroundColor: "{colors.night-band}"
  section-title:
    textColor: "{colors.ink}"
    typography: "{typography.headline}"
    padding: "0 0 0.55rem"
  news-date:
    textColor: "{colors.carnegie-red}"
    typography: "{typography.body-sm}"
    width: "6.5rem"
  news-date-dark:
    textColor: "{colors.gold}"
  readout-label:
    textColor: "{colors.ink-2}"
    typography: "{typography.label}"
  readout-value:
    textColor: "{colors.carnegie-red}"
    typography: "{typography.figure}"
    padding: "0.6rem 0.9rem 0.65rem"
  readout-value-dark:
    textColor: "{colors.gold}"
  course-code:
    textColor: "{colors.carnegie-red}"
    width: "8.25rem"
  venue-badge:
    backgroundColor: "{colors.carnegie-red}"
    textColor: "{colors.paper}"
    typography: "{typography.badge}"
    rounded: "{rounded.none}"
    padding: "0.45rem 0.3rem"
    width: "5.5rem"
  footer:
    backgroundColor: "{colors.black}"
    textColor: "{colors.footer-ink}"
    padding: "2.5rem 0 2.75rem"
  footer-social-link:
    textColor: "{colors.night-ink}"
    rounded: "{rounded.none}"
---

# Design System: janmayjp.github.io

## Overview

**Creative North Star: "The Carnegie Faculty Page"**

A familiar al-folio academic homepage, kept familiar on purpose: name block, bio beside a portrait, a dated news table, selected work, a timeline, publications, a footer. Identity does not come from layout invention. It comes from three things only: Carnegie red, black and gold; a serif name with the surname set bold in the accent; and the official CMU/SCS and LTI marks sitting on a black strip as they were designed to sit.

The page is quiet and dense in the way a faculty page is dense: one 58rem column, hairline rules between every entry, square corners, no shadows, no imagery beyond the portrait and the logos. The one place it gets loud is the numbers. Project figures are pulled out of prose into ruled readout strips and set in the accent serif, because measured results are what this person leads with.

Two themes share one structure, switched by `data-theme` on `<html>`. Light is the default: white paper. Dark is near-black. Both themes always carry all three colours (user decision): the surname, brand initials, top rule, strip and footer rules, active-nav underline, list markers and venue badges are Carnegie red in both; section underscores are gold in both. Links swap text and underline colour: red text with a gold underline in light, gold text with a red underline in dark (red text on near-black is too low-contrast for body-size links). The rejected stage-lighting world (cyclorama horizon, LX cue labels, stencil display type, glows) is gone and must not return.

**Key Characteristics:**
- al-folio structure, unmodified in order and rhythm
- Carnegie red accent in light, gold accent in dark, black bands in both
- Source Serif 4 for name, titles and figures; Albert Sans for everything read
- Square corners, 1px hairlines, no shadows
- Gold underscore beneath every section title
- Numbers pulled into ruled readout strips

## Colors

A three-colour institutional palette (red, black, gold) over warm neutrals, with the accent role handed from red to gold when the theme goes dark.

### Primary
- **Carnegie Red** (carnegie-red): The light-theme accent, link, focus ring, active-nav underline, surname, news dates, readout figures and course codes. In both themes it is the 4px top rule on `<body>`, the 3px rule on the affiliation strip and footer, and the venue-badge fill.
- **Deep Red** (deep-red): Light-theme link hover only.

### Secondary
- **Carnegie Gold** (gold): The 3rem by 3px underscore beneath every section title in both themes; text selection background; the skip link; the dark-theme accent, link and focus ring; footer links in both themes.
- **Pale Gold** (gold-light): Dark-theme link hover and footer link hover.

### Neutral
- **Carnegie Black** (black): Dark-theme page ground, light-theme affiliation strip, and the footer in both themes. Also the text colour on gold (selection, skip link).
- **Paper** (paper): Light-theme ground; text on the red venue badge.
- **Ink** (ink): Light-theme body text and headings.
- **Ink Secondary** (ink-2): Light-theme metadata: role line, dates, captions, readout labels, nav links at rest.
- **Hairline** (rule): Light-theme rules, borders on portrait, social links and theme toggle.
- **Night Ink** (night-ink): Dark-theme body text; footer social link text in both themes.
- **Night Ink Secondary** (night-ink-2): Dark-theme metadata; footer credits text in both themes.
- **Night Hairline** (night-rule): Dark-theme rules and borders.
- **Night Band** (night-band): Dark-theme affiliation strip, one step lighter than the ground so the strip still reads as a band.
- **Footer Ink** (footer-ink): Footer base text.
- **Footer Hairline** (footer-rule): Borders on footer social links.

### Theme mapping
| Role | Light | Dark |
|---|---|---|
| Ground | paper | black |
| Text | ink | night-ink |
| Secondary text | ink-2 | night-ink-2 |
| Rule | rule | night-rule |
| Accent / link / focus | carnegie-red | gold |
| Link hover | deep-red | gold-light |
| Affiliation band | black | night-band |

### Named Rules
**The Tricolour Rule.** Red, black and gold appear together in both themes; neither theme may drop to two colours. Red is the identity colour (surname, brand, rules, markers, badges) everywhere. Gold is the underscore and the link underline in light, and the link and small-text accent in dark. Gold never sets text on white; red never sets body-size text on near-black.

**The Gold-Is-Not-Text-On-White Rule.** Gold never carries text on the white ground; it fails contrast. In light it appears only as the title underscore, the selection fill and the skip link (with black text).

## Typography

**Display Font:** Source Serif 4 (with Georgia, serif), self-hosted variable 400 to 700
**Body Font:** Albert Sans (with system-ui, sans-serif), self-hosted variable 400 to 700

**Character:** A sturdy text serif for anything that names (the person, sections, projects, institutions, figures) against a clean geometric sans for anything that is read. The pairing is academic without being antique.

### Hierarchy
- **Display** (400, clamp(2.6rem, 7vw, 4.25rem), 1.02, -0.02em): The name on the home page only. The surname is weight 700 in the accent colour.
- **Page Title** (700, clamp(2.4rem, 6vw, 3.5rem), 1.05, -0.02em, capitalised): Inner-page titles (projects, news, CV, 404).
- **Headline** (600, 1.75rem, 1.15): Section titles, always with the gold underscore.
- **Greeting** (600, 1.5rem serif): The "Hi there!" line opening the bio.
- **Figure** (600, 1.35rem serif, tabular lining numerals): Readout values.
- **Title** (600, 1.3rem serif): Project titles, capped at 36ch.
- **Title Small** (600, 1.2rem serif): Timeline organisations. The header brand uses the same size at 400.
- **Lead** (1.15rem sans): The 404 message.
- **Body** (400, 1.0625rem, 1.65): All reading text, capped at 66 to 68ch. Bold is 650.
- **Role** (1.05rem, 1.5): The role and affiliation line under the name.
- **Nav** (1rem): Header links, lowercase as authored.
- **Body Small** (0.95rem): News dates, timeline roles, course lists, advisors, "All news" links.
- **Caption** (0.9rem): Portrait caption, project meta, timeline dates, stack, publication meta, footer credits, social links.
- **Badge** (700, 0.9rem, 0.06em, uppercase): Venue abbreviation in the publication badge; its year is 600 0.75rem.
- **Label** (600, 0.75rem, 0.12em, uppercase): Readout labels only.

### Named Rules
**The Serif-Names Rule.** Serif marks things that are named or measured; sans carries sentences. Do not set body copy in the serif or headings in the sans.

**The Tabular Rule.** Every date, figure and course code uses tabular numerals so columns of them align.

## Layout

A single centred column (max 58rem) with a fluid gutter (clamp(1.25rem, 4vw, 2.5rem)). The home hero is a two-column grid (`.hero`): name, role and bio (max 66ch) stack on the left; the portrait column (clamp(12rem, 24vw, 17rem)) on the right spans both rows, so the photo starts level with the name. Columns sit 2.5rem apart. Sections stack at 3.5rem intervals; the footer sits 5rem below the last section.

Lists that pair a label with content use a fixed left column: timeline and skills 10.5rem, publications 5.5rem, news 6.5rem, course codes 8.25rem. Entries inside a section are separated by 1px top rules, with the first entry's rule removed.

Readout strips are an auto-fit grid (min 8.5rem per cell, max 44rem wide) ruled top and bottom with vertical hairlines between cells.

One breakpoint at 44rem. Below it: the nav drops to a second header row spread edge to edge; the portrait stacks between the role line and the bio (max 20rem wide), caption and social links below it; timelines and skills collapse to one column; news rows become stacked date-over-text blocks; readouts become a 2-up grid (3-up when there are exactly three); course codes sit above their names.

## Elevation & Depth

Flat. There are no box-shadows anywhere. Depth comes from tonal bands (the black affiliation strip and footer) and from rules: the 4px red top rule, 3px red rules on the strip and footer, and 1px hairlines everywhere else. The one translucent surface is the sticky header: the ground colour at 92% with an 8px backdrop blur and a hairline bottom border.

### Named Rules
**The Rules-Not-Shadows Rule.** Separation is drawn with a line or a band, never a shadow or a glow.

## Shapes

Square corners throughout (0 radius): portrait, buttons, social links, venue badges, strip. Borders are 1px hairlines in the theme rule colour; accent rules are 2px (active nav underline), 3px (gold title underscore, red band rules) or 4px (page top rule). The portrait is a full-length 3:4 photo (the subject with the thesis and the university plaque), not a headshot. Icons are Lucide outlines at stroke 1.75 (2 for the small arrow icons), sized 1.2rem, or 0.85em inline after link text.

## Components

### Header and Navigation
Sticky, translucent, hairline-bottomed. Brand at left: "JP" on the home page, "Janmay **Panchal**" on inner pages, serif 1.2rem with the surname bold in the accent. Nav links at right in ink-2; hover goes to ink; the current page goes to ink with a 2px accent underline. Below 44rem the nav moves to its own row.

### Theme Toggle
A 2.4rem square, transparent, with a hairline border. Sun and moon Lucide icons are stacked in one grid cell; the inactive one fades out while rotating -60deg and scaling to 0.6 (0.3s opacity, 0.4s transform on the house ease-out). Hover turns the border and icon to the accent. The aria-label and title always name the theme it will switch to. The theme is chosen from `?theme=`, then localStorage, then light (the default; the system preference is not followed), and is set before first paint.

### Intro and Role
The name in Display, then the role line in ink-2: segments joined by an accent-coloured middle dot, each kept from wrapping mid-segment, and the affiliation as a full-width link with a faint accent underline.

### Portrait
A full-length 3:4 photo with a hairline border, then a 0.9rem caption (LTI linked, school, university, city), then icon-only social links (the text labels are visually hidden).

### Social Links
Bordered square chips: Lucide icon plus lowercase label, 0.9rem, padding 0.5rem 0.8rem. Hover turns the border to the accent and the text to the link colour. In the footer they use night-ink on the footer hairline and go gold on hover. Email is assembled by script so the address is not in the HTML.

### Affiliation Strip
The black band (night-band in dark) with a 3px red top rule, carrying the official CMU/SCS wordmark (2.8rem tall) and the white LTI mark (1.9rem tall), each linked to its institution. Smaller (2.3rem / 1.55rem) under 44rem.

### Section Title
Serif 1.75rem headline over a full-width hairline, with a 3rem by 3px gold underscore sitting on the hairline at the left. When the title links to a page, it keeps the text colour and turns to the link colour on hover.

### News Table
A two-column table: the month and year in the accent colour at 0.95rem weight 600, the item in body text, each row ruled below. On narrow screens each row stacks.

### Project Entry with Readings
Title (serif 1.3rem) and meta (where and dates, 0.9rem ink-2) on one baseline row, then a one-line lede, then the readout strip: uppercase 0.75rem labels over 1.35rem accent serif figures. The full version adds bullet points with accent markers, then a foot line with the stack in ink-2 and bold links with a Lucide arrow-up-right.

### Timeline with Courses
Dates in a 10.5rem left column; organisation (serif 1.2rem, linked in ink), role and place in ink-2, optional "Advised by" line, summary, and for CMU a course list with accent course codes in an 8.25rem column.

### Publication Badge
A 5.5rem Carnegie-red block with white text: the venue abbreviation in 700 0.9rem uppercase, the year beneath in 600 0.75rem. Red in both themes. Beside it, the paper title as a bold ink link with a hairline underline, then a 0.9rem meta line.

### Footer
Black in both themes with a 3px red top rule: social chips, then credits in night-ink-2 at 0.9rem with gold links, and a "Last updated" date.

### Focus and Motion
Every focusable element gets a 2px solid outline in the accent (red light, gold dark) offset 3px. A gold skip link appears top left on focus. Theme changes cross-fade the ground and text over 0.4s on cubic-bezier(0.16, 1, 0.3, 1); links and borders transition over 0.2s. Reduced motion removes all transitions and smooth scrolling.

## Do's and Don'ts

### Do:
- **Do** keep the al-folio order: name, role, bio with portrait, affiliation strip, news, selected projects, experience, education, publications, footer.
- **Do** show red, black and gold together in both themes, through the theme variables (--accent, --accent-ink, --link, --link-line) rather than hard-coded hexes.
- **Do** put the 3rem by 3px gold underscore under every section title.
- **Do** put project numbers in a readout strip (uppercase label over serif figure) instead of leaving them only in prose.
- **Do** use tabular numerals for dates, figures and course codes.
- **Do** separate entries with 1px hairlines and bands, and keep every corner square.
- **Do** use Lucide outline icons at stroke 1.75, inlined as SVG with `aria-hidden`.
- **Do** show the CMU/SCS and LTI marks as the official files on the black strip, unaltered.
- **Do** keep a 2px accent focus outline with 3px offset on every interactive element, in both themes.

### Don't:
- **Don't** bring back any of the stage world: cyclorama gradients, LX cue numbers, stencil display type, glows or lighting metaphors.
- **Don't** add shadows, glows or rounded corners.
- **Don't** set gold text on the white ground.
- **Don't** use red and gold as text accents together in one theme.
- **Don't** add uppercase tracked labels above titles. Uppercase tracking belongs only to readout labels and the venue badge.
- **Don't** recolour, redraw or put the official logos on a light ground.
- **Don't** use emoji or glyph characters as icons.
- **Don't** add font families beyond Source Serif 4 and Albert Sans.
