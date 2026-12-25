---
name: Dino Cosic
description: A painted blue wall and one continuous five-band stripe, for a portfolio and technical blog.
colors:
  blue: "#1f2fd0"
  navy: "#0d1450"
  orange: "#ff7a1a"
  yellow: "#ffc53d"
  white: "#ffffff"
  tint: "#e8ebff"
  on-blue: "#dfe3ff"
  ink-soft: "#3b4380"
  line: "#c3c9f2"
  error: "#b3261e"
  code-line: "#3b4593"
  code-comment: "#9aa4e0"
  code-string: "#b8f0c2"
  code-number: "#ffb27a"
  code-function: "#a9d3ff"
typography:
  hero:
    fontFamily: "Figtree, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.75rem, 5.85vw, 5.75rem)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Figtree, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.375rem, 4vw + 1rem, 4.75rem)"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Figtree, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2rem, 2.3vw + 1.1rem, 3.25rem)"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.035em"
  statement:
    fontFamily: "Figtree, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.625rem, 2.9vw, 3.125rem)"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.03em"
  result:
    fontFamily: "Figtree, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.5rem, 1.1vw + 1.1rem, 2.125rem)"
    fontWeight: 700
    lineHeight: 1.18
    letterSpacing: "-0.02em"
  lead:
    fontFamily: "Figtree, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.25rem, 0.5vw + 1.05rem, 1.5rem)"
    fontWeight: 400
    lineHeight: 1.45
  body:
    fontFamily: "Figtree, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.6
  prose:
    fontFamily: "Figtree, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 400
    lineHeight: 1.7
  label:
    fontFamily: "Figtree, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 600
  code:
    fontFamily: "JetBrains Mono, ui-monospace, SF Mono, Menlo, Consolas, monospace"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.6
rounded:
  none: "0px"
spacing:
  gutter: "clamp(20px, 3.35vw, 72px)"
  stripe: "clamp(44px, 10.4vw, 176px)"
  pad: "clamp(72px, 9vw, 150px)"
  bar: "72px"
components:
  button-primary:
    backgroundColor: "{colors.white}"
    textColor: "{colors.blue}"
    rounded: "{rounded.none}"
    padding: "0 28px"
    height: "58px"
  button-primary-hover:
    backgroundColor: "{colors.yellow}"
    textColor: "{colors.navy}"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.white}"
    rounded: "{rounded.none}"
    padding: "0 28px"
    height: "58px"
  button-outline-hover:
    backgroundColor: "{colors.white}"
    textColor: "{colors.blue}"
  header-bar:
    backgroundColor: "{colors.blue}"
    textColor: "{colors.white}"
    height: "{spacing.bar}"
  search-field:
    backgroundColor: "{colors.white}"
    textColor: "{colors.navy}"
    rounded: "{rounded.none}"
    padding: "0 20px"
    height: "60px"
  contents-panel:
    backgroundColor: "{colors.tint}"
    textColor: "{colors.navy}"
    rounded: "{rounded.none}"
  code-block:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.white}"
    typography: "{typography.code}"
    rounded: "{rounded.none}"
    padding: "24px"
  article-nav:
    backgroundColor: "{colors.blue}"
    textColor: "{colors.white}"
    rounded: "{rounded.none}"
    padding: "28px"
  article-nav-hover:
    backgroundColor: "{colors.yellow}"
    textColor: "{colors.navy}"
---

# Design System: Dino Cosic

## Overview

**Creative North Star: "The Painted Wall"**

The site is a 1970s architectural supergraphic: a vivid blue wall, flat fields of colour, and one five-band stripe painted across them. The stripe comes in from the left, makes a single loop, straightens, and then runs down the homepage. It turns at section edges, frames the photograph, and finally writes the D of the logo beside the contact details. It is the headline, "I untangle systems that outgrew their original design", made visible.

Everything else is plain so the stripe can lead. Type is one heavy sans, corners are square, and sections are separated by a change of field. Two brand elements are binding: the one-line portrait and the one-line D mark. Both are single-weight white lines on blue.

Motion has a job in each place it appears. The stripe paints itself as the reader scrolls and stays painted, the portrait untangles from one knotted thread, the flagrm demo shows a flag being removed, and a followed article title travels to its article. Sections do not fade or slide in. Blog pages use the same wall as a header, then go quiet: white page, one reading column, no scroll-painted stripe.

**Key Characteristics:**
- Full-width flat colour fields: blue, white, navy, orange, yellow.
- One continuous stripe with five concentric bands, used as structure and not as decoration.
- Figtree at weight 800 with tight tracking for every heading.
- Square corners and no shadows.
- White one-line drawing for the portrait and the mark.
- Finished states ship first; motion is added on top.

## Colors

Saturated blue carries the site, yellow and orange are the paint on it, and navy does the work of black.

### Primary
- **Wall Blue** (blue, #1f2fd0): the header, hero, contact section, blog page heads and 404 page. On white it marks names and headings worth finding (employers, habits, the newest article), links in prose, hover text and check marks. It is also the stripe's core band on white fields.

### Secondary
- **Stripe Yellow** (yellow, #ffc53d): the outer stripe bands and the Latest writing field. On navy it sets the AI result and the About subheadings. It is the hover or pressed fill for buttons, the "Copied" state, the demo's status bar, the skip link and text selection.

### Tertiary
- **Stripe Orange** (orange, #ff7a1a): the inner stripe bands and the Tools field. In small amounts it is the dot on the D mark, emphasis underlines, prose bullets, the strike through deleted code and the text caret. It is never a text colour.

### Neutral
- **Deep Navy** (navy, #0d1450): all body text on light, orange and yellow fields; the AI and About fields, the footer and code blocks.
- **Plain White** (white, #ffffff): the page, text on blue and navy, the stripe's core band on coloured fields, and the primary button.
- **Lavender Tint** (tint, #e8ebff): small panels only. The contents list, quotes, inline code and the demo's check list.
- **Pale Blue Text** (on-blue, #dfe3ff): secondary text on navy.
- **Soft Ink** (ink-soft, #3b4380): metadata, captions and placeholders on white or tint.
- **Pale Line** (line, #c3c9f2): 1px rules inside articles (tables, breaks, diagrams, the origin note) and the demo's waiting mark.
- **Fault Red** (error, #b3261e): the failed check in the demo and the draft flag on white.
- **Code colours**: on navy only. Border (code-line, #3b4593), comments (code-comment, #9aa4e0), strings (code-string, #b8f0c2), numbers (code-number, #ffb27a) and functions (code-function, #a9d3ff). Keywords use Stripe Yellow.

### Named Rules
**The Five Bands Rule.** The stripe is always yellow, orange, core, orange, yellow. The core is white on coloured fields and blue on white fields, so all five bands show. It does not cross the orange or yellow fields, where two bands would disappear.

**The Navy Ink Rule.** Text on orange or yellow is navy. White on orange is only 2.6:1; navy on orange is 6.5:1 and navy on yellow is 10.8:1.

**The No Pink Rule.** There is no pink anywhere. The user rejected it and yellow took its place. This includes colours that appear only while two pages blend.

## Typography

**Display Font:** Figtree (with ui-sans-serif, system-ui, sans-serif)
**Body Font:** Figtree
**Label/Mono Font:** JetBrains Mono (with ui-monospace, SF Mono, Menlo, Consolas, monospace), for code only

One family does everything. Contrast comes from weight and size: 800 for headings, 700 for results and actions, 600 for metadata, 400 for reading.

### Hierarchy
- **Hero** (800, clamp(2.75rem, 5.85vw, 5.75rem), 1): the homepage sentence. The large scale is deliberate and approved. Also capped at 11.5svh; at 56rem and below it becomes clamp(2.5rem, 11.6vw, 5rem).
- **Headline** (800, clamp(2.375rem, 4vw + 1rem, 4.75rem), 1.02): homepage section headings.
- **Title** (800, clamp(2rem, 2.3vw + 1.1rem, 3.25rem), 1.02 to 1.06): employers, projects, habits and article titles in lists.
- **Statement** (700 or 800, clamp(1.625rem, 2.9vw, 3.125rem), 1.1): the one result to remember in a section. Used for the lead role and the AI result.
- **Result** (700, clamp(1.5rem, 1.1vw + 1.1rem, 2.125rem), 1.18): the outcome line of each other role. The About subheadings share the size at 800.
- **Lead** (400, clamp(1.25rem, 0.5vw + 1.05rem, 1.5rem), 1.42 to 1.5): introductions and longer homepage text, 28em to 40em wide.
- **Body** (400, 1.125rem, 1.6): default text, up to 36em or 41rem wide.
- **Prose** (400, 1.1875rem, 1.7): article text in a 41rem column. At 40rem and below it is 1.0625rem at 1.65.
- **Label** (600 to 700, 0.9375rem): dates, reading time, tags, captions and the footer. Sentence case, no added tracking.
- **Code** (400, 0.875rem, 1.6): code blocks. Inline code is 0.86em.

A few single names go larger than the scale, at -0.04em and a line height of 0.95: Symphony (up to 8rem), flagrm (up to 6.5rem) and the Writing page title (up to 9rem). Article headings step down to 2.125rem, 1.5rem and 1.25rem.

### Named Rules
**The Result Leads Rule.** The outcome is set larger and heavier than the explanation beneath it. Someone who reads only the large text should still get the facts.

**The Plain Label Rule.** Labels are sentence-case text at normal tracking. Section headings stand alone, without a small line above them.

## Layout

Each homepage section is a full-width field with a fluid gutter (clamp(20px, 3.35vw, 72px)) and generous vertical padding (clamp(72px, 9vw, 150px)). Content is left-aligned and has no outer maximum width; text blocks carry their own measures. Above 2200px and 3000px the root size grows to 118% and 140%.

The order is hero (blue), work (white), AI (navy), approach (white, then the five opened rows), tools (orange), latest writing (yellow), about (navy), contact (blue), then a navy footer.

The stripe is a layout column. Its width is clamp(44px, 10.4vw, 176px). Where it runs down a side, text leaves the stripe plus two gutters free, or the stripe plus 16px at 56rem and below. Where it crosses the foot of a section, the section adds 1.25 stripe widths of bottom padding.

Grids are asymmetric or simple pairs: the lead role spans both columns above the rest, flagrm is 4 to 7, blog heads are 7 to 4, and About is photo, stripe, text. The five working habits are full-width painted rows, heading left and text from 42% of the screen width.

Breakpoints:
- **56rem:** grids become one column, the header becomes a full-screen menu, the habit steps are removed, and the stripe runs along the viewport edge. The bar drops from 72px to 64px.
- **40rem:** the demo checks become one column, contact buttons fill the width, article text gets smaller, and code blocks reach the screen edges.
- **82rem** (hero only): smaller action buttons, to clear the loop.

Articles use a 60rem header column above a 41rem reading column, both centred.

## Elevation & Depth

There are no shadows. Depth is paint on a wall: fields butt against each other, the stripe sits above its field and below the content, and the portrait stands on the stripe's top edge. The fixed header is a solid blue bar. Panels separate from their background by colour alone.

### Named Rules
**The Flat Paint Rule.** A surface is one solid colour. Gradients appear only as hard-edged stripe bands, never as blends.

## Shapes

Corners are square: buttons, inputs, panels, code blocks and the photograph on small screens. Curves belong to the stripe, the drawing and the mark. The stripe turns on a radius of 0.73 of its width, measured at its centre line.

The one rounded box is the photograph's lower inside corner on wide screens (0.23 of the stripe width), which matches the inner edge of the stripe bending around it.

Borders are 2px on buttons. Thin 1px rules appear only inside articles and on the code copy button. Links have a 2px underline, 1px for prose and tags. Line icons are drawn as inline SVG strokes.

## Components

### Buttons
Large, square and direct.
- **Shape:** square corners (0px), 58px minimum height, 28px side padding, 2px border, label at 700.
- **Primary:** white with blue text. Hover turns it yellow with navy text.
- **Outline:** transparent with a 2px border in the current text colour. Hover fills it white with blue text.
- **Active:** the outline button turns yellow with navy text; the primary keeps its yellow hover fill.
- **Focus:** 3px outline in the current text colour, 4px away. This is the site default.
- **Motion:** colours change in 0.18s.
- **Copied:** the copy button turns yellow, draws a check mark in 0.3s and resets after 2 seconds. It is hidden when the clipboard is unavailable.
- **Placement:** used on blue and navy fields only.

### Inputs / Fields
- **Search:** a white, borderless, square field 60px high on the blue page head, with a bold label above it. Placeholder text is Soft Ink.
- **Focus:** a 4px yellow outline with no gap.
- **States:** results filter while typing and a status line reports the count or that nothing matches. The form is hidden without JavaScript.

### Navigation
- **Header:** fixed blue bar with the D mark, the name, and links at 1.0625rem, 700. A 6px three-band piece of the stripe (yellow, orange, white) grows under a link on hover and stays under the current place.
- **Mark:** on hover the D writes itself again in 0.8s. The orange dot stays.
- **Small screens:** a white Menu button opens a full-screen blue panel with 2.25rem links, wiped down in 0.4s and up in 0.22s. Escape closes it and returns focus to the button. Without JavaScript the button is hidden and the links sit in one row under the name.
- **Order:** links follow the homepage order: Work, AI, Approach, Writing, About, Contact.
- **Reading progress:** the same 6px band grows along the bottom of the header on articles.

### The Stripe
The signature component. Three concentric strokes on one path (1, 0.627 and 0.227 of the stripe width) make five bands.
- **Routes:** each homepage section with `data-route` owns one length, and the lengths meet at section edges. Routes are the opening loop, side to side, straight down into the opened rows, around the photograph, and the D.
- **Painting:** the opening paints in 1.5 seconds. Other lengths follow scroll depth, wait for the length before them, and never unpaint.
- **Blog heads:** a straight five-band strip, clamp(36px, 4.4vw, 72px) high, across the foot of the blue head. It is CSS and does not animate.
- **Opened rows:** in How I work each of the five bands turns left and widens into a row holding one habit (yellow, orange, blue, orange, yellow). A row wipes out of its band in 0.7s when its top is about 82% down the screen; the stripe's tip runs ahead, past the foot of the screen. Here the stripe runs flush to the right screen edge, so no strip of field shows beside the rows. Use this once; it needs exactly five items.
- **Fallbacks:** reduced motion gets every length finished. Without JavaScript the homepage hero has a straight band, the opened rows keep their bands, and the other lengths are absent.

### Certification Badges
Third-party badges keep their own colours and shape. They sit on navy, always at one shared size (clamp(108px, 30vw, 160px) square), beside a text list that names and links each credential. Files live in `src/assets/badges/`.

### The One-Line Portrait
Binding brand element. White 2.6-unit strokes with round ends, standing on the stripe.
- **Opening:** one tangled thread runs in for 0.8s, then straightens stroke by stroke by about 2.4s. Moving thread is yellow and settled line is white.
- **Pointer:** nearby lines part around a mouse pointer. Touch does nothing.
- **Fallback:** the finished SVG shows with reduced motion, without JavaScript, or if the canvas fails.
- **Source:** `src/_includes/partials/portrait.html` is generated by `tools/build_portrait.py`. Never edit it by hand.

### The One-Line D Mark
Binding brand element. One continuous line, 4.5 units wide in a 64-unit drawing, with an orange dot where it starts. White on blue in the header, favicon and 404 page. The contact section draws the same letter in the stripe.

### flagrm Demo
A white panel on navy with code, a Lavender Tint check list and a yellow status bar. It runs once when 55% visible: the flag is struck out in orange, a check fails in red, the leftover is removed, and everything passes. "Run again" replays it. The panel holds its height throughout, and its markup is the finished result.

### Article List
Large titles without cards or rules. On the Writing page the newest title spans both columns in Wall Blue at up to 5.5rem; it returns to normal size during a search. Hover adds an orange underline.

### Article Panels
- **Contents:** a Lavender Tint disclosure that starts closed and closes again after a jump. The current section is blue and bold.
- **Quote:** Lavender Tint block, 600 weight, 24px by 28px padding.
- **Code:** navy block with a small bordered Copy button at top right.
- **Previous and next:** two blue blocks with a 4px gap that turn yellow on hover.

### Page Change
Only the followed article title travels, in 0.4s, between a list (homepage, Writing or a tag page) and its article. The new page is already whole underneath and the old one clears off it in 0.11s with normal blending. The article's intro then fades in for 0.22s. Reduced motion turns page transitions off.

### Motion Values
The house easing is a quick start with a long settle (cubic-bezier(0.16, 1, 0.3, 1)). Lines that write or strike use cubic-bezier(0.65, 0, 0.35, 1).

## Do's and Don'ts

### Do:
- **Do** keep all five stripe bands visible: white core on coloured fields, blue core (#1f2fd0) on white.
- **Do** end each stripe length where the next one starts, so the page reads as one stripe.
- **Do** reserve space for the stripe before placing text beside it (stripe plus two gutters, or stripe plus 16px at 56rem and below).
- **Do** use navy (#0d1450) for text on orange and yellow.
- **Do** separate sections with a change of field and space.
- **Do** ship the finished state in the markup, then add motion to it.
- **Do** keep the large headline scale. The user approved it.
- **Do** name only the followed title for a page change, and keep normal blending on the page itself.

### Don't:
- **Don't** use pink, including as a side effect of blending two pages.
- **Don't** run the stripe across the orange or yellow fields.
- **Don't** use Lavender Tint (#e8ebff) as a section field. It is for small panels.
- **Don't** set text in Stripe Orange (#ff7a1a) or put white text on it.
- **Don't** round corners on buttons, inputs or panels, and don't add shadows.
- **Don't** build homepage sections from ruled rows. Thin rules belong inside articles.
- **Don't** fade or slide sections in on scroll, and don't unpaint the stripe.
- **Don't** redraw, restyle or hand-edit the portrait, or replace the D mark.
