---
name: Grinding in Grace
description: On Air. A broadcast studio the moment the red light comes on.
colors:
  studio: "#120a10"
  glass: "#08050a"
  rule: "#33212b"
  paper: "#f3ece3"
  paper-2: "#d9cdc4"
  dim: "#937382"
  tally: "#ff4433"
  tally-hover: "#ff5a48"
  tally-ink: "#1a0607"
  lamp-off: "#2b1a21"
  brass: "#b89463"
  house-cue: "#3b1a21"
  house: "#f2e8dc"
  house-ink: "#261018"
  house-2: "#5a3a45"
typography:
  display:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(2.1rem, 1rem + 4.2vw, 5.2rem)"
    fontWeight: 800
    lineHeight: 1.04
    letterSpacing: "-0.03em"
    fontVariation: "\"wdth\" 112"
  headline:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(2.1rem, 1.3rem + 2.8vw, 4rem)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.03em"
    fontVariation: "\"wdth\" 112"
  signage:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(2.6rem, 1.6rem + 3.4vw, 5rem)"
    fontWeight: 900
    lineHeight: 0.9
    letterSpacing: "-0.02em"
    fontVariation: "\"wdth\" 125"
  numeral:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(6rem, 17vw, 17rem)"
    fontWeight: 900
    lineHeight: 0.78
    letterSpacing: "-0.04em"
    fontFeature: "\"tnum\" 1"
  voice:
    fontFamily: "Bodoni Moda, Iowan Old Style, Georgia, serif"
    fontSize: "clamp(1.7rem, 1.2rem + 1.6vw, 2.6rem)"
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: "-0.015em"
  voice-sm:
    fontFamily: "Bodoni Moda, Iowan Old Style, Georgia, serif"
    fontSize: "clamp(1.45rem, 1.2rem + 0.8vw, 1.9rem)"
    fontWeight: 400
    lineHeight: 1.2
  title:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.22rem"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.015em"
    fontVariation: "\"wdth\" 106"
  body:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
    fontVariation: "\"wdth\" 100"
  label:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.92rem"
    fontWeight: 600
    lineHeight: 1.4
    fontVariation: "\"wdth\" 112"
  stamp:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.82rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.06em"
    fontVariation: "\"wdth\" 115"
rounded:
  stamp: "3px"
  lamp: "4px"
  control: "10px"
  frame: "12px"
  figure: "14px"
  figure-lg: "16px"
  panel: "20px"
spacing:
  margin: "clamp(20px, 4vw, 64px)"
  section: "clamp(7rem, 12vw, 12rem)"
  container: "1360px"
components:
  button-live:
    backgroundColor: "{colors.tally}"
    textColor: "{colors.tally-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "0 1.2rem"
    height: "46px"
  button-live-hover:
    backgroundColor: "{colors.tally-hover}"
  button-live-lg:
    backgroundColor: "{colors.tally}"
    textColor: "{colors.tally-ink}"
    rounded: "{rounded.control}"
    padding: "0 1.6rem"
    height: "56px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.paper}"
    rounded: "{rounded.control}"
    padding: "0 1.2rem"
    height: "46px"
  lamp:
    backgroundColor: "{colors.brass}"
    textColor: "{colors.paper}"
    typography: "{typography.signage}"
    rounded: "{rounded.lamp}"
    padding: "11px 18px"
  prompter:
    backgroundColor: "{colors.glass}"
    textColor: "{colors.paper}"
    typography: "{typography.display}"
    rounded: "{rounded.panel}"
  studio-panel:
    backgroundColor: "{colors.glass}"
    textColor: "{colors.paper}"
    rounded: "{rounded.panel}"
    padding: "clamp(1.5rem, 3.5vw, 3rem)"
  date-stamp:
    backgroundColor: "rgba(12, 9, 10, 0.78)"
    textColor: "#ffffff"
    typography: "{typography.stamp}"
    rounded: "{rounded.stamp}"
    padding: "0.28em 0.55em 0.24em"
  console:
    backgroundColor: "rgba(18, 10, 16, 0.94)"
    textColor: "{colors.paper-2}"
    height: "68px"
  house-panel:
    backgroundColor: "{colors.house}"
    textColor: "{colors.house-ink}"
    padding: "clamp(7rem, 12vw, 12rem) clamp(20px, 4vw, 64px)"
---

# Design System: Grinding in Grace

## Overview

**Creative North Star: "On Air"**

The page is a broadcast studio in the second the red light comes on. The ground is a plum-black studio, almost lightless; type is warm paper; and exactly one thing is coloured, the tally red that marks whatever is live, active or the next action. The hardware of the room (a brass-framed light box with two screws, teleprompter glass, a tape counter, a show rundown) carries the identity instead of ornament. Brass exists only as that hardware.

Two voices share the page. Archivo, a variable-width grotesque, is the studio: signage at full expansion, headings slightly expanded, UI at normal width. Bodoni Moda is the person speaking: quotes, spoken lines, scripture, the sign-off. As the visitor scrolls, the studio slowly warms (a scroll-linked lighting cue from #120a10 toward a deep plum-red), and at the contact section the house lights come up as one moment, flipping the ground to warm paper.

Density is generous and cinematic: very large sections (7 to 12rem apart), oversized numerals, few elements per viewport. Every picture is clean neutral black and white.

**Key Characteristics:**
- One signal colour (tally red); nothing else is coloured.
- Brass is lamp hardware only: bezel and screws.
- Archivo for the studio, Bodoni Moda for the spoken voice.
- Dark studio ground that warms on scroll and ends in a paper house-light close.
- Neutral grayscale imagery with real date stamps.
- Recessed glass panels (prompter, studio) instead of cards.

## Colors

A near-black plum studio, warm paper type, one hot tally red, a brass accent reserved for hardware, and a paper house-light palette for the close.

### Primary
- **Tally Red** (`tally`): the only signal colour. Live buttons, the tally dot inside them and in captions, the prompter cue triangle, the colon of the 20:00 counter, the lit lamp face, the recording outline on the studio panel, the focused input underline, the rundown row bullet on hover, focus rings, selection and caret. Hover lightens to Tally Hover (`tally-hover`). Text on tally is Tally Ink (`tally-ink`), never white, except the lit lamp face (#fff6ee).

### Secondary
- **Lamp Brass** (`brass`): the ON AIR bezel gradient (#d4b88a to #9a7a4c to #b89463) and its screw heads. Never text, never rules, never dates.

### Neutral
- **Studio** (`studio`): the page ground, console background (at 94%), scrollbar track.
- **Prompter Glass** (`glass`): the recessed teleprompter and studio panels, one step darker than the ground.
- **Rule** (`rule`): 1px hairlines (drawn as inset shadows) between rundown rows and episodes, the console underline, idle row bullets, scrollbar thumb.
- **Paper** (`paper`): primary type on studio; active prompter line.
- **Paper Two** (`paper-2`): secondary copy, nav links, dates, service formats, captions, notes (9.9:1 on studio).
- **Unlit Signage** (`dim`): rundown block names at rest; large text only (4.3:1). Lights to paper on hover.
- **Lamp Off** (`lamp-off`): the unlit lamp face, with #8a6470 lettering.
- **House Cue** (`house-cue`): the end of the scroll lighting cue and the contact section before the lights come up.
- **House Paper** (`house`), **House Ink** (`house-ink`), **House Two** (`house-2`): the lit close (contact, footer, credits page): ground, type, and secondary type. Hairlines on house are rgba(38, 16, 24, 0.16 to 0.18).

Inactive prompter and script lines use paper at 54 to 55% alpha rather than a separate token.

### Named Rules
**The One Signal Rule.** Tally red marks live, active or the primary action, and nothing else. No second accent, no coloured headings, no tinted panels.

**The Brass Is Hardware Rule.** Brass appears only on the lamp bezel and screws. Dates, formats and labels run in paper-2.

**The Lighting Cue Rule.** The ground never changes by section blocks; it warms continuously with scroll and changes state once, when the house lights come up at the close.

## Typography

**Display Font:** Archivo (variable, wdth 62 to 125, wght 300 to 900), with Helvetica Neue, Arial
**Voice Font:** Bodoni Moda (variable, opsz 6 to 96, italic), with Iowan Old Style, Georgia

**Character:** Archivo's width axis is the studio's signage system: wider means louder and more mechanical. Bodoni Moda's high contrast is a human voice laid over the hardware; it never sets UI.

### Hierarchy
- **Display**: the prompter lines. The active line (h1) is weight 800 at wdth 112; the surrounding lines are 700 at wdth 100, smaller (clamp(1.45rem, 0.7rem + 2.7vw, 3.4rem)) and dimmed. The studio script lines use the same 700 weight at clamp(1.6rem, 1rem + 2.6vw, 3.4rem), line-height 1.22.
- **Headline**: section headings, sentence case, balanced wrapping.
- **Signage**: uppercase, weight 900, full width (wdth 125) for rundown block names, the Unlock your voice title (up to 6rem) and the lit lamp lettering (letter-spacing 0.12em). The contact title and footer mark use the same 900/wdth 125 in sentence case.
- **Numeral**: the 20:00 counter, the 58,600 audience figure (up to 21rem, line-height 0.8), the studio countdown and the hero tape counter (800, wdth 118). Always tabular figures.
- **Voice**: spoken lines and short quotes. Large testimonial at clamp(2.6rem, 1.4rem + 4.4vw, 6rem); scripture in italic at clamp(2.5rem, 1.2rem + 5vw, 6rem), max 17ch; footer sign-off italic.
- **Title**: service names, timeline frame titles (1.3rem), episode guests (clamp(1.25rem, 1rem + 0.8vw, 1.6rem)), weight 700, slightly expanded.
- **Body**: 1.0625rem / 1.6, measures held between 30ch and 58ch, pretty wrapping.
- **Label**: dates, formats, captions, nav (0.8125 to 0.95rem), weight 600, wdth 110 to 112, sentence case.
- **Stamp**: the date stamp on timeline pictures, tabular, tracked 0.06em.

### Named Rules
**The Two Voices Rule.** Archivo is the studio, Bodoni Moda is the person. If the words are something someone says, set them in Bodoni Moda; everything else is Archivo.

**The Width Is Volume Rule.** Signage runs at wdth 125, headings at 112, buttons around 108, body at 100. Do not use weight alone to build hierarchy.

## Layout

Edge margin is a fluid `margin` token; content containers cap at `container` (1360px) and sections are separated by `section` padding. The hero fills the viewport below the 68px sticky console: lamp centered, full-width prompter, then a desk row (lead copy 5fr, actions, tape counter 4fr, right-aligned).

Recurring grids: a 7/5 split for headings with copy (dare, your turn, faith); a 4/8 split with a sticky side column (top 110px) for the rundown and podcast; a 12-column field for testimonials, with the main quote over ten columns and two smaller quotes offset; a 6/6 split for the house-light contact. The timeline is a horizontal scroll-snapped tape (frames clamp(250px, 24vw, 340px), 4:5 pictures, 20px gaps) that drags to scrub with a mouse.

Rundown rows are a strict three-column grid (name 5fr, description 6fr, format auto, right aligned) with a bullet in the left gutter.

**Responsive.** At 1080px and below, all splits collapse to one column, sticky sides become static, the desk stacks left-aligned, and the podcast figure goes 16:9. At 720px and below, the console drops its nav (wordmark and button only, 60px tall), the prompter fixes to 21rem with narrower insets, hero buttons go full width, timeline frames are 72vw, script blanks become full-width block fields, rundown rows become name and format on one line with the description below, and the footer grid goes two columns.

## Elevation & Depth

Depth is lighting, not stacking. Surfaces sit flat on the studio ground; the recessed glass panels read as set into the console via an inset top highlight and a long, soft drop. The lamp is the only object that glows.

### Shadow Vocabulary
- **Glass recess** (`inset 0 1px 0 rgba(255,255,255,0.05), 0 40px 80px -40px rgba(0,0,0,0.9)`): prompter and studio panels. The prompter adds a red underglow (`0 -24px 70px -40px rgba(255,68,51,0.4)`) and a 172deg glass sheen.
- **Recording** (adds `inset 0 0 0 2px rgba(255,68,51,0.7)`): studio panel while recording.
- **Lamp glow** (`0 0 34px 4px rgba(255,68,51,0.42), 0 0 110px 22px rgba(255,68,51,0.13)`): the lit lamp face only.
- **Live button** (`0 8px 20px -12px rgba(0,0,0,0.8)`, hover `0 12px 26px -12px rgba(0,0,0,0.85)`): soft, dark, diffuse.
- **Hairline** (`inset 0 1px 0 var(--rule)`): row and list dividers; on house paper, rgba(38,16,24,0.16 to 0.18).

### Named Rules
**The Only Glow Rule.** Only the lit lamp emits light, and the prompter below it catches its red spill. Buttons and other panels get soft dark shadows, never coloured halos.

## Shapes

Gently rounded hardware. Controls are 10px; timeline frames 12px; inline figures 14px; the contact figure 16px; glass panels 20px (16px on phone). The lamp is nearly square-cornered (4px bezel, 2px face) and date stamps are 3px, like printed labels. Tally dots and rundown bullets are perfect circles (7 to 9px). Dividers are 1px inset shadows, never borders. The script inputs are borderless with a 3px underline.

## Components

### Buttons
Tactile console keys.
- **Shape:** gently rounded (10px), 46px tall, 56px for the large size.
- **Live:** tally ground, tally-ink text, Archivo 700 at wdth 108, leading tally dot drawn in tally-ink. Used for every booking and recording action.
- **Ghost:** transparent, paper text, 1.5px inset ring at paper 28%; ring goes full paper on hover. Optional 18px stroked SVG icon (mic, copy).
- **States:** hover lightens tally (200ms); press nudges down 1px and scales to 0.98 (140ms). Focus is a 2px tally outline offset 4px.

### ON AIR Lamp (signature)
A brass-framed light box: vertical brass gradient bezel with highlight and shadow insets, two radial-gradient screws, and a recessed face in uppercase signage. Unlit: lamp-off face with muted lettering. Lit: radial tally face with #fff6ee lettering and the lamp glow. On page load the hero lamp flickers on with a stepped power-up (1.4s, steps(1)); the small REC lamp lights while recording; the LIVE lamp before the free training sits lit. Small size: 7px 13px bezel, 4px screws.

### Teleprompter (signature)
A full-width glass panel with a tally cue triangle in the left margin. The script rolls up on load (lines at 0.9s, 1.9s, 3s; 1100ms transform on the expo-out ease) and rests on the h1, showing the whole script when it fits. Top and bottom edges fade with a 7% mask. Without JS the lines stack statically.

### Tape Counter and Dare Counter
The hero desk carries a live tape counter: tally dot and "Your take" label, a tabular 00:MM:SS that counts the visitor's time from arrival and stops at 20:00, and a one-line caption. The dare section's giant 20:00 has a tally colon. The audience figure counts up once from zero over 1.8s.

### Tape Timeline
Horizontally scrolling frames: 4:5 grayscale picture with a dark date stamp in the bottom-left corner, title, and a short line in paper-2. Hover zooms the picture to 1.045 over 1.2s.

### Your Turn Studio (signature)
A glass panel with the REC lamp and a large countdown at the top, the three-line script with fill-in blanks, and controls (Record live button, Copy ghost button, a right-aligned note). Recording outlines the panel in tally, lights the lamp, and walks the active line every 3.2s while the others dim.

### Inputs / Fields
- **Style:** inline blanks inside the script line; transparent, no border except a 3px underline in paper at 35%, inheriting the line's size and weight. Placeholder at paper 55%.
- **Focus:** the underline turns tally; no outline. Width grows with the text on desktop.

### Rundown
Service sheet: an unlit uppercase block name, then hairline-separated rows with a circular bullet that turns tally on row hover and a faint row wash (white at 2.5%). Hovering a block lights its name to paper.

### Navigation
Sticky console: wordmark left (800, wdth 120), three centered paper-2 links that turn paper on hover, a compact live button right. On phone the links drop.

### House Lights Close
Contact and footer on house paper. With motion allowed, the contact section holds at house-cue with content at 35% opacity until it is 30% in view, then the lights come up together over 1.4s. The booking list is a hairline definition list. Footer links draw a 1px underline from the left on hover; the footer ends in a full-width signage wordmark (8.4vw). The credits page uses the same house palette.

### Placeholders
Content still to confirm with the client carries a dotted underline and a "To confirm" title: the email hello@grindingingrace.com, the service cadences in the rundown format column, and the "By video" discovery call line. This is a pitch-stage marker, not a permanent style.

## Do's and Don'ts

### Do:
- **Do** reserve tally (#ff4433) for live marks, active states and the primary action, with tally-ink text on it.
- **Do** keep brass on lamp hardware only; set dates and formats in paper-2.
- **Do** set spoken words, quotes and scripture in Bodoni Moda and everything else in Archivo, using the width axis (100 to 125) for hierarchy.
- **Do** show every picture in neutral black and white (`grayscale(1) contrast(1.08) brightness(1.02)`) on a #141213 backing, with real dates where it is a moment in time.
- **Do** use tabular figures for every counter, date and stamp.
- **Do** build depth from recessed glass and lighting; let only the lit lamp glow.
- **Do** honour reduced motion: the prompter rests on the h1, the lamp is lit without flicker, counters stay static, the loop video pauses, the house lights are simply up.

### Don't:
- **Don't** add a second accent colour or tint pictures (no plum blend, no duotone).
- **Don't** put brass on text, rules or dates.
- **Don't** use coloured glows on buttons or panels.
- **Don't** draw dividers with borders; use the 1px inset hairline.
- **Don't** set UI, labels or buttons in Bodoni Moda.
- **Don't** add small uppercase eyebrows above headings; uppercase belongs to signage at display size.
