---
name: MicroTop Piese Auto
description: Precision Automotive Engineering design system for Micro Top S.R.L. Iasi.
colors:
  alabaster: "#f7f7f5"
  sheet: "#ffffff"
  rail: "#ecece8"
  border-stone: "#dcdcd6"
  carbon: "#16181b"
  carbon-soft: "#22252a"
  crimson: "#c4161c"
  crimson-hover: "#9f1116"
  crimson-soft: "#fcefef"
  crimson-deep: "#8e1015"
  ink-main: "#181a1e"
  ink-muted: "#525760"
  open-green: "#157347"
typography:
  display:
    fontFamily: "Space Grotesk Variable, system-ui, sans-serif"
    fontSize: "3rem"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.025em"
  sans:
    fontFamily: "DM Sans Variable, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
  mono:
    fontFamily: "JetBrains Mono Variable, ui-monospace, monospace"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0em"
rounded:
  md: "8px"
  lg: "12px"
  xl: "16px"
spacing:
  sm: "8px"
  md: "16px"
  lg: "24px"
components:
  button-primary:
    backgroundColor: "{colors.crimson}"
    textColor: "{colors.sheet}"
    rounded: "{rounded.lg}"
    padding: "12px 24px"
  button-primary-hover:
    backgroundColor: "{colors.crimson-hover}"
  card-surface:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.ink-main}"
    rounded: "{rounded.xl}"
    padding: "24px"
---

# Design System: MicroTop Piese Auto Iași

## Overview
**Creative North Star: "Precision Automotive Engineering"**
Clean alabaster workshop surfaces paired with dark carbon-graphite contrast anchors and MicroTop's signature crimson accent.

## Colors
Crisp alabaster `#f7f7f5` canvas, pure white specification cards, carbon graphite `#16181b` technical showcases, and crimson `#c4161c` primary actions (`#8e1015` on light tints).

## Typography
Self-hosted `Space Grotesk Variable` headings, `DM Sans Variable` body prose and forms (`1rem` on mobile to avoid iOS zoom), and `JetBrains Mono Variable` (`.tabular-data`) for phone numbers, VIN inputs, hours, and CUI.

## Components
- **Catalog & Location Switcher:** Filterable 10-category catalog (quote-only demo, no checkout) + interactive 4-location Iași switcher with real store photos and Lightbox.
- **GDPR & Cookie Controls:** Privacy-first Google Maps gate, Romanian cookie preferences modal, and GDPR modal.

## Do's and Don'ts
### Do:
- **Do** preserve MicroTop's real logo, heritage since 1994, and authentic Iași store/service photography.
- **Do** respect `prefers-reduced-motion: reduce` and maintain ≥44px touch targets on phones.

### Don't:
- **Don't** add ALL-CAPS eyebrow kickers, gradient text, neon glows, emoji icons, or `border-l-4` side bars.
