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

<!-- impeccable:design-map -->
Name: Grinding in Grace
Colors: primary: tally #ff4433; secondary: brass #b89463; neutral: studio #120a10; primary: tally-hover #ff5a48; primary: tally-ink #1a0607; neutral: glass #08050a; neutral: rule #33212b (+8 more in the sidecar)
Fonts: Archivo (display, headline, signage, numeral, title, body, label, stamp); Bodoni Moda (voice, voice-sm)
Spacing: margin clamp(20px, 4vw, 64px), section clamp(7rem, 12vw, 12rem), container 1360px
Radius: stamp 3px, lamp 4px, control 10px, frame 12px, figure 14px, figure-lg 16px, panel 20px
North Star: "On Air"
Rules:
- The One Signal Rule. Tally red marks live, active or the primary action, and nothing else.
- The Brass Is Hardware Rule. Brass appears only on the lamp bezel and screws.
- The Lighting Cue Rule. The ground never changes by section blocks; it warms continuously with scroll and changes state once, when the house lights come up at the close.
- The Two Voices Rule. Archivo is the studio, Bodoni Moda is the person.
- The Width Is Volume Rule. Signage runs at wdth 125, headings at 112, buttons around 108, body at 100.
- The Only Glow Rule. Only the lit lamp emits light, and the prompter below it catches its red spill.
Elevation:
- Glass recess: inset 0 1px 0 rgba(255,255,255,0.05), 0 40px 80px -40px rgba(0,0,0,0.9)
- Recording (adds inset 0 0 0 2px rgba(255,68,51,0.7)): studio panel while recording.
- Lamp glow: 0 0 34px 4px rgba(255,68,51,0.42), 0 0 110px 22px rgba(255,68,51,0.13)
- Live button: 0 8px 20px -12px rgba(0,0,0,0.8)
- Hairline: inset 0 1px 0 var(--rule)
Don't:
- Don't add a second accent colour or tint pictures (no plum blend, no duotone).
- Don't put brass on text, rules or dates.
- Don't use coloured glows on buttons or panels.
- Don't draw dividers with borders; use the 1px inset hairline.
- Don't set UI, labels or buttons in Bodoni Moda.
- Don't add small uppercase eyebrows above headings; uppercase belongs to signage at display size.
Do:
- Do reserve tally (#ff4433) for live marks, active states and the primary action, with tally-ink text on it.
- Do keep brass on lamp hardware only; set dates and formats in paper-2.
- Do set spoken words, quotes and scripture in Bodoni Moda and everything else in Archivo, using the width axis (100 to 125) for hierarchy.
- (+4 more)
Full: .impeccable/design-full.md (read a section when you need its detail)
