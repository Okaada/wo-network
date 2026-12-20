---
name: W.O Network
description: IT field service, infrastructure and fiber optics since 2000
colors:
  signal-yellow: "#ffc929"
  action-yellow: "#eab308"
  action-yellow-deep: "#ca8a04"
  icon-yellow-deep: "#ca8a04"
  card-wash: "#fef9c3"
  paper: "#ffffff"
  mist: "#f9fafb"
  ink: "#1f2937"
  body-gray: "#374151"
  muted-gray: "#4b5563"
typography:
  display:
    fontFamily: "Geist, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 700
    lineHeight: 1.375
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Geist, sans-serif"
    fontSize: "3rem"
    fontWeight: 700
    lineHeight: 1
  title:
    fontFamily: "Geist, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.75
  body:
    fontFamily: "Geist, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "Geist, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.25
rounded:
  lg: "8px"
  xl: "12px"
  full: "9999px"
spacing:
  section-y: "48px"
  gutter: "16px"
  card: "32px"
  card-compact: "24px"
  grid-gap: "32px"
components:
  button-primary:
    backgroundColor: "{colors.signal-yellow}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "12px 24px"
  button-primary-hover:
    backgroundColor: "{colors.action-yellow}"
  nav-link:
    textColor: "{colors.ink}"
  card-service:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.xl}"
    padding: "32px"
  card-service-featured:
    backgroundColor: "{colors.card-wash}"
    rounded: "{rounded.xl}"
    padding: "32px"
  input:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.body-gray}"
    rounded: "{rounded.lg}"
    padding: "8px"
---

# Design System: W.O Network

> **Stale:** written before PR #1 (DM Sans, light/dark theme, footer, certification grid) was merged. Colour roles, the Contrast Debt Rule and the Field Technician direction still hold; typography, components and layout values below describe the pre-#1 build. Re-run `/impeccable document` to refresh.

## Overview

**Creative North Star: "The Field Technician"**

W.O Network should look like the technician who shows up on site: high-visibility yellow over clean white, plain words, and every tool named exactly. The site is a single bright page of white and near-white sections. One signal colour marks what matters: headlines and the path to contact. Nothing here should feel like a startup pitch. It should read as an established crew that knows its cabinets, cables and firewalls.

The incumbent build gets the basics right: white ground, Ink headings marked in yellow, outline icons, and service copy that names real technologies (Fortigate, VMware, Hyper-V, SAP S/4HANA, Active Directory). Earlier drift (a blue submit button, an unloaded font, bouncing decorative circles, cards that grew on hover, yellow text on white) has been removed; the Don'ts below keep it from returning.

**Key Characteristics:**
- White and near-white sections stacked on one anchor-navigated page.
- Ink headlines marked with Signal Yellow; yellow lives in fills, rules and icons, never as text on white.
- Gray body copy at generous size (18–20px) and relaxed leading.
- Outline icons (Heroicons 24 outline) in yellow above service titles.
- Rounded cards with soft drop shadows for services.
- Certification badges shown as real artefacts, not illustrations.

## Colors

One loud colour on a quiet white field: yellow is the signal, gray is the voice.

### Primary
- **Signal Yellow** (#ffc929): Brand colour. Primary button fill, the 64×4px rule under section titles, the highlight behind the hero's key phrase, nav-link underline, text selection. Binding brand commitment.
- **Action Yellow** (#eab308): Button hover, service icons.
- **Action Yellow Deep** (#ca8a04): Button active state; icon colour on the featured service card.
- **Card Wash** (#fef9c3): Background of the featured (Suporte Técnico) service card only.

### Neutral
- **Paper** (#ffffff): Default section and card background, header background (95% opacity).
- **Mist** (#f9fafb): Alternate section background (page shell, contact section).
- **Ink** (#1f2937): All headlines, nav links, card titles, text on yellow fills, focus outlines, carousel controls.
- **Body Gray** (#374151): Main body copy, form labels and input text.
- **Muted Gray** (#4b5563): Secondary card copy.

### Named Rules
**The One Signal Rule.** Yellow is the only accent. Any action, link or highlight uses the yellow family; no blue, green or second brand colour.

**The Contrast Debt Rule.** Signal Yellow (#ffc929) and Action Yellow (#eab308) on white fail WCAG AA for text on white (1.5:1 and 1.9:1); even Action Yellow Deep (#ca8a04) reaches only 2.9:1, and white text on these fills fails the same way. They fail even the 3:1 large-text minimum. Use yellow for fills, rules, icons and highlights behind Ink text; never set yellow text on white.

## Typography

**Sans Font:** Geist (self-hosted `src/app/fonts/GeistVF.woff`, variable 100–900), falling back to sans-serif. Wired as Tailwind `font-sans` via `--font-geist-sans`. One family everywhere.

### Hierarchy
- **Display** (700, 36px on mobile, 48px from 640px up, line-height 1.375, tracking -0.025em): Hero headline only, Ink, key phrase on a Signal Yellow highlight.
- **Headline** (700, 30px on mobile, 48px from 640px up, line-height 1): Section titles ("Nossas Soluções", "Sobre Nós", "Nossos Profissionais"), Ink, with a Signal Yellow rule beneath (`.section-title`).
- **Title** (600, 20px; 24px on the featured card): Service card titles, Ink.
- **Body** (400, 18px on mobile, 20px from 640px up, line-height 1.625): Paragraphs, Body Gray, measure capped around 672px for centred intros.
- **Label** (500, 14px): Form field labels.

## Layout

- Single page, anchor navigation (`#apresentacao`, `#trabalhos`, `#sobre`, `#profissionais`, `#contato`), fixed header, 80px scroll padding.
- Tailwind `container mx-auto`; breakpoints at the Tailwind defaults (640, 768, 1024, 1280, 1536px).
- Sections use 48px vertical padding and 16px side gutters (32px from 640px up).
- Two-column split (text left, image right, 50/50) for the hero and About; the image hides below 768px.
- Services use a 1-column grid on mobile and 2 columns from 768px, with 32–40px gaps; the first three cards span the full width.
- Contact form is a single centred column, max 512px wide.

## Elevation & Depth

Lifted cards on a flat page. Only service cards and the fixed header carry shadows.

**Shadow Vocabulary**
- **Card rest** (`0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)`, Tailwind `shadow-lg`): Large service cards and header.
- **Card compact rest** (`0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)`, `shadow-md`): Small service cards.
- **Card hover** (`0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)`, `shadow-xl`): Hover lift on large cards.

## Shapes

- Gently rounded controls: 8px radius on buttons and inputs.
- Softer cards: 12px radius on service cards.
- Inputs use a 1px default gray border; no other borders in the system.

## Components

### Buttons
Direct and solid: the one thing on the page to press.
- **Primary** (`.btn-primary`: "Fale Conosco", "Enviar mensagem"): Signal Yellow fill, Ink semibold text (10.7:1), 8px radius, 12px × 24px padding; hover Action Yellow, active Action Yellow Deep, 300ms colour transition; 2px Ink focus-visible outline offset 2px; disabled at 60% opacity while sending.

### Navigation
- Fixed white header at 95% opacity with a `shadow-lg`; the logo is on the left and the links are on the right.
- Links (`.nav-link`): bold Ink, 32px apart; hover and focus-visible show a 2px Signal Yellow underline offset 8px. "Trabalhe Conosco" opens the external careers site in a new tab.
- Below 768px: a hamburger toggle (Heroicons `Bars4Icon` / `XMarkIcon`, 32px, Ink, labelled "Abrir/Fechar menu", `aria-expanded`) opens a stacked list; tapping a link closes it.

### Service Cards
Plain-spoken spec sheets: icon, title, what we do.
- 12px radius, white fill, soft shadow, centred content; an outline icon (48–56px, yellow) sits above the title.
- The featured card (Suporte Técnico) uses the Card Wash fill, a 56px icon in Action Yellow Deep, and a 24px title.
- Hover deepens the shadow over 300ms; no scaling.

### Inputs
- Full width, 8px padding, 1px gray-300 border, 8px radius, Body Gray text, gray-500 placeholder; the label (linked by `htmlFor`) sits above at 14px/500.
- Focus: 2px Signal Yellow ring, Ink border.
- Status message below the form (`role="status"`): green-700 success, red-700 error, Body Gray while sending, 14px, centred.

### Certification Carousel (signature)
- Swiper with coverflow (rotate 30°, depth 100), loop, arrows and clickable dots; shows 1/2/3 slides at 640/768/1024px.
- Inactive slides sit at 50% opacity and 0.85 scale, and the active slide is at full size; transitions run at 0.3s ease.
- Badges are 160px wide, and each has alt text naming the certification.

## Do's and Don'ts

### Do:
- **Do** set headlines in Ink and mark them with Signal Yellow (rule, highlight); use Signal Yellow fills with Ink text for every action.
- **Do** name real technologies and services in copy; the Field Technician speaks precisely.
- **Do** keep sections on Paper (#ffffff) or Mist (#f9fafb), with 48px vertical padding.
- **Do** use Heroicons outline at 48px in yellow for service markers.
- **Do** show real certification badges and the real logo (`public/images/wo.png`).

### Don't:
- **Don't** use blue (or any second accent) for buttons.
- **Don't** add bouncing or pulsing decorative circles (`animate-bounce`/`animate-pulse` blobs).
- **Don't** scale cards on hover (`hover:scale-105`); lift with shadow only.
- **Don't** declare a font you do not load; Geist via `--font-geist-sans` is the only family.
- **Don't** set text in Signal Yellow or Action Yellow on white at any size; it fails contrast, headlines included.
