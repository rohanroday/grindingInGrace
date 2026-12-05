---
name: Grinding in Grace
description: Navy and warm gold. A premium personal-brand agency page, built on the structure of the Lara Acosta reference sites, in Cassandra's own colours.
colors:
  navy-950: "#070f24"
  navy-900: "#0b1530"
  navy-800: "#13213f"
  navy-700: "#1c2d52"
  navy-600: "#2a3f6b"
  gold: "#d6b062"
  gold-bright: "#e8c886"
  gold-deep: "#8a6418"
  gold-50: "#fbf7ee"
  gold-100: "#f5ecd8"
  gold-200: "#e7d4ab"
  ink: "#0e1a33"
  ink-2: "#3f4b66"
  ink-3: "#5c6781"
  paper: "#ffffff"
  mist: "#f4f5f9"
  line: "#e2e5ee"
  on-dark: "#ffffff"
  on-dark-2: "#c2cadc"
  on-dark-3: "#97a3bf"
typography:
  display:
    fontFamily: "Onest, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.7rem, 7vw, 5.6rem)"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Onest, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2rem, 3.6vw, 3.1rem)"
    fontWeight: 800
    lineHeight: 1.08
    letterSpacing: "-0.032em"
  title:
    fontFamily: "Onest, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.3rem"
    fontWeight: 800
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Onest, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.65
  voice:
    fontFamily: ""Bodoni Moda", Georgia, serif"
    fontStyle: italic
    fontWeight: 500
    purpose: "Spoken words only: the big testimonial, the dare quote, scripture, the footer sign-off."
rounded:
  sm: 12px
  md: 18px
  lg: 24px
  xl: 32px
  pill: 999px
spacing:
  section: "clamp(4.5rem, 9vw, 7.5rem)"
  gutter: "clamp(20px, 5vw, 40px)"
  wrap: 1200px
  nav: 76px (68px under 640px)
---

# Design System: Grinding in Grace

## North star

**Navy and warm gold, built like a modern personal-brand agency.** The page follows the structure the user chose from two references (laraacostaltd.co.uk and laraacosta.com/new-home): a dark centred hero with a two-line headline whose second line carries the accent colour, a pill badge, two pill CTAs, a large video frame that overlaps into a white facts strip, then alternating white, mist and navy bands of centred headings over cards. Everything that makes it hers is content: the 2019 dare, her three-line script, her podcast, her faith. Lara's purple and orange, copy and assets are not used.

## Colour

- **Navy** is the ground of every dark band (hero, Sound familiar, podcast, footer) and of the solid surfaces inside light bands (the grace-way card, the dare panel, the offer, the contact card, icon tiles on services).
- **Gold** (#d6b062) is the single accent: primary buttons, the second headline line, icons on navy, timeline progress, stars. On white, gold text is always **gold-deep** (#8a6418, 5.3:1). Tints gold-50/100/200 are for chips, the big quote card, the verse and icon tiles on white.
- Light bands alternate **paper** (#fff) and **mist** (#f4f5f9). Secondary text on navy is tinted from navy (on-dark-2/3), never grey.
- No gold radial "spotlights". Depth on navy comes from navy-to-navy gradients and offset shadows.

## Type

- **Onest** for everything structural: display 800 at -0.04em, headings 800 balanced, UI 600-700, body 400 at 1.65.
- **Bodoni Moda italic** is the voice, used only where someone is speaking or scripture is quoted. Never in the h1.
- The hero accent is colour, not a different face: line two of the h1 is the same Onest 800 in gold.

## Components

- **Buttons:** pill, 48px (56px large). `btn-gold` primary (navy text), `btn-line` outline on navy, `btn-navy` on white. The arrow nudges 3px on hover.
- **Badge:** pill, gold border at 38%, gold text, a pulsing dot that marks the free live training. Links to #training.
- **Icon tile:** 48px (44px beside a heading), radius 14. On white: gold-100 with gold-deep icon; `ico-gold`: navy with gold icon. Icons are authored SVG, 24 viewBox, 1.7 stroke.
- **Chips:** small gold-50 pills with gold-200 border, under service cards.
- **Cards:** white, 1px line, radius 24, soft offset shadow, 4px lift on hover (services). The fears and audience grids put the icon beside the heading.
- **Placeholders:** `.ph` with `data-placeholder`, dashed border and diagonal hatching, plus a label saying what belongs there and its ratio. `ph-dark` on navy, `ph-light` on white. They replace with `<img>` or `<video>` at the same aspect ratio.
- **Timeline:** cards on a 2px rail; a gold line fills as you scroll and each dot lights as its card passes 60% of the viewport.
- **The dare builder:** navy panel with two inputs and a white LinkedIn-post preview card (the one card inside a card, on purpose) plus a copy button.
- **Offer card:** navy, centred, with a gold "Free" tag sitting on the top edge, the way the reference's price tag does.
- **FAQ:** native `<details>`, height animated with `::details-content` where supported; the plus turns into a navy x.

## Motion

- One authored moment: the hero rises in on load (badge, line one, line two, sub, actions with 6px blur, then the video frame), 1s expo-out with stagger.
- Functional motion only after that: the nav goes solid after 24px of scroll, the timeline fills with reading progress, the FAQ opens smoothly, the copy button pops a tick, cards lift on hover.
- `prefers-reduced-motion`: all of it collapses to instant, the badge pulse is removed, and the timeline shows complete.

## Rules

- Only Cassandra's real facts: 58,600 followers, founded 2019, 1,300+ posts, podcast (14 episodes, 5.0 on Apple Podcasts), Local Business Person 2023 on Alignable, the three real recommendations, the free Unlock Your Voice training. No invented stats, logos, clients, prices or testimonials.
- Never publish her street address. Location is "Austin, Texas" only.
- No section eyebrows/kickers above headings. The only pill above a heading is the hero badge, which is a link to a real event.
- Placeholders stay visibly marked until real photos arrive; the email hello@grindingingrace.com is a placeholder too.
