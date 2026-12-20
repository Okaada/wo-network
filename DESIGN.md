---
name: W.O Network
description: Suporte técnico e infraestrutura de TI, em serviço desde 3 de agosto de 2000
colors:
  signal-yellow: "#ffc929"
  signal-deep: "#e6b000"
  signal-pressed: "#cc9c00"
  logo-amber: "#f3aa2d"
  graphite: "#15181b"
  wall: "#dcdfe2"
  tag: "#c5c9cd"
  tag-hi: "#e4e6e8"
  tag-deep: "#b3b8bd"
  etch: "#1b1f23"
  etch-soft: "#3a4148"
  on-wall: "#15181b"
  on-wall-soft: "#3d444c"
  hole: "#5b6269"
  wall-dark: "#111315"
  tag-dark: "#33383e"
  tag-hi-dark: "#444a51"
  tag-deep-dark: "#2a2e33"
  etch-dark: "#e8eaec"
  etch-soft-dark: "#aab1b9"
  on-wall-soft-dark: "#9aa2ab"
  hole-dark: "#0a0b0c"
  graphite-text: "#c9ced3"
  graphite-muted: "#9aa2ab"
  field-white: "#ffffff"
  field-dark: "#1f2327"
  error: "#8a1c12"
  error-dark: "#ffb4a8"
typography:
  display:
    fontFamily: "Barlow Condensed, sans-serif"
    fontSize: "clamp(3.5rem, 10vw, 8rem)"
    fontWeight: 800
    lineHeight: 0.88
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Barlow Condensed, sans-serif"
    fontSize: "4.5rem"
    fontWeight: 800
    lineHeight: 0.9
  title:
    fontFamily: "Barlow Condensed, sans-serif"
    fontSize: "1.875rem"
    fontWeight: 700
    lineHeight: 0.95
  action:
    fontFamily: "Barlow Condensed, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    letterSpacing: "0.08em"
  label:
    fontFamily: "Barlow Condensed, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    letterSpacing: "0.18em"
  serial:
    fontFamily: "Barlow Condensed, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    letterSpacing: "0.3em"
  body:
    fontFamily: "Barlow, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.625
  value:
    fontFamily: "Barlow, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 500
  wordmark:
    fontFamily: "Nunito, sans-serif"
    fontSize: "1.65rem"
    fontWeight: 800
    letterSpacing: "-0.02em"
rounded:
  sm: "2px"
  md: "6px"
  lg: "8px"
  tag: "14px"
spacing:
  gutter-sm: "16px"
  gutter: "32px"
  card-gap: "20px"
  section-sm: "64px"
  section: "96px"
  header: "72px"
  container: "1320px"
components:
  button-signal:
    backgroundColor: "{colors.signal-yellow}"
    textColor: "{colors.graphite}"
    typography: "{typography.action}"
    rounded: "{rounded.lg}"
    padding: "16px 28px"
  button-signal-hover:
    backgroundColor: "{colors.signal-deep}"
  button-signal-active:
    backgroundColor: "{colors.signal-pressed}"
  tag-plate:
    backgroundColor: "{colors.tag}"
    textColor: "{colors.etch}"
    rounded: "{rounded.tag}"
    padding: "40px 28px"
  inlay:
    backgroundColor: "{colors.signal-yellow}"
    textColor: "{colors.graphite}"
    typography: "{typography.serial}"
    padding: "4px 12px"
  field-label:
    textColor: "{colors.etch-soft}"
    typography: "{typography.label}"
  input:
    backgroundColor: "{colors.field-white}"
    textColor: "{colors.graphite}"
    rounded: "{rounded.md}"
    padding: "12px 14px"
  input-dark:
    backgroundColor: "{colors.field-dark}"
    textColor: "{colors.etch-dark}"
  graphite-band:
    backgroundColor: "{colors.graphite}"
    textColor: "{colors.etch-dark}"
    padding: "96px 32px"
  header:
    backgroundColor: "{colors.wall}"
    height: "{spacing.header}"
---

# Design System: W.O Network

## Overview

**Creative North Star: "Plaqueta de patrimônio"**

The site is the etched aluminium asset tag riveted onto every machine W.O Network keeps running, scaled up to page size and stamped "Em serviço desde 2000". Every major surface is a brushed anodized plate with four drilled corner holes, hung on a wall: pale concrete in light mode, a graphite rack wall in dark mode. Type is etched into the metal, not printed on it. Content is laid out as a tag's spec rows: tiny tracked field labels over ruled values, a serial number, a barcode.

The world argues for longevity and physical presence, not software. It rejects the blue-and-white IT-vendor template with a stock photo on the right, and anything that reads startup or SaaS: gradients beyond the metal grain, glow, icon tiles, hype words, photos of people at laptops. Signal Yellow is rationed to two jobs, the stamped field and the action, so it stays loud.

**Key Characteristics:**
- Brushed aluminium plates (`.tag`) with four drilled holes (`.tag-holes`) as the main container.
- Black condensed uppercase type, etched with a one-pixel light/dark text-shadow on plates.
- Ruled spec rows: 2px rules, tracked field labels, medium-weight values.
- Signal Yellow only as stamped inlay, primary button, link underline, and highlight on graphite.
- One graphite band (História) and a graphite footer break the wall rhythm.
- Single signature motion: one scanner pass over the hero barcode.

## Colors

Cool, neutral metals and greys carry everything; one warm yellow does the talking.

### Primary
- **Signal Yellow** (#ffc929): brand commitment. Primary button fill, the stamped serial inlay, link underlines (`decoration-signal`), selection highlight, the dark-mode border on the graphite band, the theme-toggle sun, and the logo mark. As text only on graphite.
- **Signal Deep** (#e6b000) and **Signal Pressed** (#cc9c00): button hover and active fills.
- **Logo Amber** (#f3aa2d): the deeper squares inside the logo mark only.

### Neutral
- **Concrete Wall** (#dcdfe2; dark: #111315): page background behind plates.
- **Aluminium** (#c5c9cd base, #e4e6e8 sheen, #b3b8bd deep; dark: #33383e, #444a51, #2a2e33): the plate surface, always as the 100deg brushed gradient plus noise, never flat.
- **Etch** (#1b1f23; dark: #e8eaec): type and 2px rules on a plate. **Etch Soft** (#3a4148; dark: #aab1b9): plate body copy and field labels.
- **On Wall** (#15181b; dark: #e8eaec) and **On Wall Soft** (#3d444c; dark: #9aa2ab): type and rules set directly on the wall, outside a plate.
- **Graphite** (#15181b): the História band and footer, and the text color on yellow. Text on graphite: #e8eaec headings, #c9ced3 body, #9aa2ab captions.
- **Hole** (#5b6269; dark: #0a0b0c): drilled-hole bore.
- **Error** (#8a1c12; dark: #ffb4a8): form send failure message only.

### Named Rules
**The Two Jobs Rule.** Signal Yellow does exactly two jobs: the stamped field and the action. If yellow appears on something that is neither a stamp, a button, a link underline, nor the logo, it is wrong.

**The No Yellow Text Rule.** Yellow is never text: on metal or the wall it fails contrast, and on graphite a yellow keyword reads as a SaaS highlight. Yellow stays in fills (stamp, inlay, actions) and in underline and focus marks.

**The Grain Is the Only Gradient Rule.** The brushed-metal gradient and noise on `.tag` is the only gradient in the system. No decorative gradients, glows, or tinted washes.

## Typography

**Display Font:** Barlow Condensed (sans-serif fallback), weights 500 to 800. Uppercase, tight leading, the voice of a stamped plate.
**Body Font:** Barlow (sans-serif fallback), weights 400 to 600, for prose and spec values.
**Wordmark Font:** Nunito 500/800, used only inside the logo lockup as a stand-in until the original vector wordmark exists.

### Hierarchy
- **Display** (800, clamp(3.5rem, 10vw, 8rem), line-height 0.88, -0.01em, uppercase): the hero line "Em serviço desde 2000." only.
- **Headline** (800, 3rem mobile / 4.5rem from 640px, line-height 0.9, uppercase): section h2s, set in two broken lines.
- **Title** (700, 1.875rem; lead card 2.25rem / 3rem, line-height 0.95, uppercase): service plate h3s.
- **Action** (700, 1.25rem, 0.08em, uppercase): buttons and display links ("Ver serviços", "Fale com a equipe"). Nav links use the same family at 600, 1.125rem.
- **Body** (Barlow 400, 1.125rem to 1.25rem, line-height 1.625, max ~42rem): lead and section prose.
- **Value** (Barlow 500, 1.125rem): spec-row values and list items (1rem in service lists).
- **Label** (600, 0.875rem, 0.18em, uppercase): field labels over values, form labels, footer column labels.
- **Serial** (600 to 700, 0.875rem to 1.25rem, 0.2em to 0.3em): the serial WO-2000-08-03 in the inlay and under the barcode.

## Layout

Single page, anchor-navigated: Header, Hero, Serviços, História, Certificações, Contato, Footer. Content sits in a 1320px max container with 16px side gutters on mobile and 32px from 640px. Sections breathe at 64px vertical, 96px from 640px. The fixed header is 72px tall; scroll padding is 88px so anchors clear it.

Plates pad 40px/28px on mobile, 56px from 640px, and 64px/80px from 1024px for hero and contact. Service plates sit in a 2-column grid from 768px with a 20px gap; the lead service spans both columns and splits internally 1.1fr/1fr from 1024px. Section intros split heading and lede 1fr/1fr over a 2px bottom rule. The hero spec row is 2 cells, 4 from 1024px, divided by 2px rules. Certifications run 2, 4, then 7 columns. Breakpoints are Tailwind defaults (640, 768, 1024px).

## Elevation & Depth

Depth is physical, not ambient: plates are lit metal objects hung on a wall.

**Shadow Vocabulary**
- **Plate** (`inset 0 1px 0 rgb(255 255 255 / 0.35), inset 0 -1px 0 rgb(0 0 0 / 0.18), 0 1px 2px rgb(0 0 0 / 0.18), 0 14px 28px -18px rgb(0 0 0 / 0.55)`): every `.tag`. Lit top edge, shadowed bottom edge, a tight contact shadow and a short drop.
- **Inlay** (`inset 0 1px 0 rgb(255 255 255 / 0.5), inset 0 -1px 0 rgb(0 0 0 / 0.25), 0 0 0 1px rgb(0 0 0 / 0.2)`): the yellow anodized field set into the plate.
- **Etch** (text-shadow light: `0 1px 0 rgb(255 255 255 / 0.45), 0 -1px 0 rgb(0 0 0 / 0.25)`; dark: `0 -1px 0 rgb(0 0 0 / 0.6), 0 1px 0 rgb(255 255 255 / 0.08)`): h1 to h3 inside a plate.
- **Drilled hole**: radial gradient per corner, 16px, bore then shadowed lip then lit rim, inset 18px from the plate edge.

The wall, graphite band, and footer are flat. Nothing floats, hovers up, or scales.

### Named Rules
**The Hung Plate Rule.** Only `.tag` plates cast a shadow. Wall-level content (section intros, certifications, graphite band) stays flat.

## Shapes

Plates have softly cut corners (14px) and always carry four drilled holes. Buttons are 8px, inputs 6px, focus outlines on links 2px. Rules are structural: 2px solid for spec rows, section intros, and list heads; 1px at 35% (plates) or 25% (wall) opacity for list item dividers. The logo mark is built from small squares with 16% corner rounding. The barcode is a crisp, deterministic Code 39-style SVG.

## Components

### Buttons
**Signal Button** (`.btn-signal`): the stamped action, flat yellow, graphite type. Shape 8px radius, padding 16px 28px (header variant 10px 20px at 1.125rem), Action typography. Hover fill Signal Deep, active fill Signal Pressed, 150ms color transition. Focus: 3px outline in Etch at 3px offset. Disabled: 60% opacity, not-allowed cursor. Labels are verbs: "Solicitar atendimento", "Enviar solicitação".

### Links
**Etched Link** (`.link-etch`): underline in Signal Yellow, 2px thick, 4px offset; hover thickens to 3px. Focus: 2px outline in current color. Nav links in the header show the yellow underline (3px, 10px offset) only on hover and focus.

### Tag Plate (signature)
**Asset Tag** (`.tag .tag-holes`): brushed aluminium plate with four holes. Used for the hero, each service, and the contact form. Text inside uses Etch and Etch Soft. Content inside a plate is organized as spec rows, not cards within cards.

### Spec Row
A `dl` with a 2px top rule: each cell is a **field label** over a Value, divided by 2px rules. Service plates end in a ruled list of items with 1px dividers.

### Inlay
**Stamped Serial** (`.inlay`): yellow anodized field, graphite type, 4px 12px padding, Inlay shadow. Used once, for the serial Nº WO-2000-08-03 at the top right of the hero plate.

### Inputs
Inputs and textarea: 2px Graphite border (dark: #aab1b9), white fill (dark: #1f2327), 6px radius, padding 12px 14px, 1rem text. Focus: no outline, 3px Signal Yellow ring. Labels use field-label in Etch. Status messages sit in a polite live region beside the button; error text uses Error.

### Navigation
Fixed header on the wall at 95% opacity with backdrop blur and a 1px bottom hairline. Logo left, then nav links, the compact Signal Button, and the theme toggle. Below 768px: theme toggle plus a Heroicons menu button; the menu drops as a ruled list in display type.

### Graphite Band
História section: full-bleed graphite with light text, headline with one yellow word. In dark mode it gains 2px Signal Yellow top and bottom borders so it separates from the dark wall.

### Barcode and Scanner
Barcode SVG in Etch, 56px tall, 260 to 300px wide, serial under it in Serial type. On first load a 3px Signal Yellow scan line sweeps once across it (1.4s, `cubic-bezier(0.16, 1, 0.3, 1)`, 0.5s delay). Under reduced motion it never shows.

### Logo
Inline SVG mark traced from `public/images/wo.png` (Signal Yellow squares, Logo Amber deep squares) plus a two-line Nunito wordmark, "W.O" over "network" at 80% opacity. Wordmark color: #4a4a4a in the light header, #e8eaec on dark and graphite.

### Theme Toggle
36px icon button, Heroicons Moon (light) and Sun in Signal Yellow (dark). Hover tint 10% black or white.

## Do's and Don'ts

### Do:
- **Do** put every primary content block on a `.tag` plate with four holes (14px radius, Plate shadow).
- **Do** set headings in Barlow Condensed uppercase, 800 for display and headlines, with line-height 0.88 to 0.95.
- **Do** express facts as spec rows: field label (0.875rem, 600, 0.18em tracking) over a Value, divided by 2px rules.
- **Do** use Signal Yellow (#ffc929) for the Signal Button, the stamped inlay, link underlines, and the logo, with Graphite (#15181b) text on it.
- **Do** keep yellow to fills (stamp, inlay, actions) and focus/underline marks; never highlight a word in yellow.
- **Do** define both light and dark values for every wall and plate token, and check both themes.
- **Do** disable the scan line and smooth scrolling under `prefers-reduced-motion`.

### Don't:
- **Don't** set Signal Yellow text on aluminium or the concrete wall.
- **Don't** add gradients, glows, or tinted washes beyond the brushed-metal grain.
- **Don't** add icon tiles, stock photos, or 3D renders; the only images are real certification badges.
- **Don't** lift, scale, or bounce plates on hover; plates are bolted down.
- **Don't** introduce blue or other accent hues; the palette is metal, graphite, and one yellow.
- **Don't** use hype words or SaaS-style copy; state facts that are true.
- **Don't** nest plates inside plates.
