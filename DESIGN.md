---
name: Blobi web
description: A playful, nostalgic visual system for Blobi's invitation-only desktop messenger site
colors:
  paper: "#ffffff"
  paper-soft: "#f5f8fc"
  rule: "#e3e9f1"
  rule-strong: "#cdd7e4"
  ink: "#0c1a30"
  ink-secondary: "#3f5068"
  ink-muted: "#5d6d84"
  blobi-blue: "#1f6fe5"
  blobi-blue-deep: "#1659bd"
  blobi-blue-wash: "#e8f1fe"
  sky-top: "#7ccbf5"
  sky-bar: "#dcf0fd"
  sky-line: "#b9dff7"
  grass-light: "#a6e65f"
  grass: "#6fd23f"
  grass-mid: "#3cb34a"
  grass-deep: "#2a8a39"
  grass-ink: "#0b3009"
  presence-online: "#2fb35a"
  presence-away: "#e09a12"
  presence-busy: "#de4a3c"
  presence-offline: "#9aa7b8"
  paper-dark: "#0d1829"
  paper-soft-dark: "#14253a"
  ink-dark: "#edf5ff"
  ink-secondary-dark: "#c4d2e5"
  blobi-blue-dark: "#73afff"
  sky-top-dark: "#0a1830"
  sky-bar-dark: "#10284a"
  grass-dark: "#24583f"
typography:
  display:
    fontFamily: "Source Sans 3 Variable, system-ui, sans-serif"
    fontSize: "clamp(2.35rem, 3.8vw, 3.75rem)"
    fontWeight: 700
    lineHeight: 1.03
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Source Sans 3 Variable, system-ui, sans-serif"
    fontSize: "clamp(2rem, 3.4vw, 2.8rem)"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Figtree Variable, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.6
  lead:
    fontFamily: "Figtree Variable, system-ui, sans-serif"
    fontSize: "clamp(16px, 1.3vw, 19.2px)"
    fontWeight: 400
    lineHeight: 1.45
  label:
    fontFamily: "Figtree Variable, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 600
    lineHeight: 1.45
  app-replica:
    fontFamily: "Noto Sans, sans-serif"
  live-nostalgia-modern:
    fontFamily: "Segoe UI, Selawik, Tahoma, Noto Sans, sans-serif"
rounded:
  control: "10px"
  segmented: "12px"
  card: "14px"
  panel: "18px"
  panel-large: "20px"
  circle: "50%"
spacing:
  gutter: "16px"
  section: "88px"
  section-mobile: "64px"
  section-head: "34px"
  hero-gap: "22px"
components:
  nav-cta:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.control}"
    padding: "0 16px"
    height: "40px"
  app-window:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.panel}"
  status-card:
    backgroundColor: "{colors.paper-soft}"
    textColor: "{colors.ink}"
    rounded: "{rounded.panel}"
  theme-card:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
---

# Design System: Blobi web

## Overview

**Creative North Star: "Nostalgia propia, hecha para hoy"**

Blobi feels playful and light, with the easy familiarity of a desktop messenger and a visual voice of its own. Its original logo and mascot sit in a bright sky and lively meadow; clear spacing and calm reading surfaces keep the page comfortable to scan.

Soft layers belong on cards and app windows, where they help separate real interface details. Keep the landscape open and the reading sections quiet. Preserve the logo and mascot artwork intact, and let the app preview keep its own type and window styling.

**Key Characteristics:**
- Confident blue actions against luminous sky and lively green.
- Friendly, rounded controls with restrained depth.
- The real app interface remains the visual center of the demo.
- A distinct Blobi nostalgia, without copying another messenger's identity.

## Colors

Blue carries links, primary actions, and keyboard focus. Sky blue establishes the open atmosphere and scrolled navigation bar. Meadow greens belong to landscape artwork and the closing footer. Paper and ink preserve contrast across reading sections.

### Primary
- **Blobi Blue:** The main link, action, and focus color.
- **Deep Blobi Blue:** A darker interactive state for blue actions.
- **Blue Wash:** A quiet selection and supporting surface.

### Secondary
- **Meadow Green:** Landscape fields, the closing section, and the footer.
- **Presence Colors:** Online, away, busy, and offline indicators. Keep each color tied to presence or product state.

### Tertiary
- **Open Sky:** The hero atmosphere and invitation-page background.
- **Sky Bar and Sky Line:** The scrolled header surface and fine separators.

### Neutral
- **Paper and Soft Paper:** Reading surfaces, cards, and framed content.
- **Ink, Secondary Ink, and Muted Ink:** Headings, body copy, and supporting labels.
- **Rules:** Thin dividers and control outlines.
- **Dark Scheme:** The same roles shift to deep navy surfaces, pale ink, and a lighter blue action when the operating system requests dark mode.

**The Blue Action Rule.** Blue carries actions and focus; presence colors stay attached to status.

**The Sky-to-Meadow Rule.** Brand landscape colors frame the page while text and controls stay on readable surfaces.

## Typography

- **Display and headlines:** Source Sans 3 Variable, locally bundled.
- **Body and labels:** Figtree Variable, locally bundled.
- **App preview:** Noto Sans, with the Live Nostalgia Modern theme using Segoe UI, bundled Selawik, Tahoma, then Noto Sans.

The display face gives the headline a friendly, compact shape. Figtree keeps supporting copy open and readable. App preview typography stays independent so each desktop theme retains its own character. All site fonts load from the project rather than a third-party font service.

### Hierarchy
- **Display** (700, responsive 37.6–60px, 1.03 line height): The main landing-page heading.
- **Headline** (700, responsive 32–44.8px, 1.08 line height): Section headings.
- **Body** (400, 17px, 1.6 line height): General site copy.
- **Lead** (400, responsive 16–19.2px, 1.45 line height): Introductory copy.
- **Label** (600, 14px, 1.45 line height): Navigation and compact support text.
- **App preview** (theme-owned): The simulated desktop messenger only.

**The Separate Voices Rule.** Site typography and app-preview typography remain independent.

## Layout

The shared content width is capped at 1200px with 16px side gutters. Wide layouts use generous section spacing (88px); mobile sections tighten to 64px. Headings and supporting copy use balanced line wrapping.

The site header stays on one row at wide widths and moves its section navigation to a second row below 900px. The app preview overlaps contacts and conversation windows on desktop, then stacks them on narrow screens. Feature status shifts from a two-column layout to a single column below 960px. Theme cards form a three-column gallery on wider screens and a horizontally snapping row on mobile.

Keep the smallest layouts readable at 320 CSS pixels. The preview's internal scrolling is limited to the contacts list; the page itself should not gain horizontal overflow.

## Elevation & Depth

The landscape and reading canvas stay calm. Use soft structural shadows to lift the app windows, theme cards, and status summary from their surroundings. Reserve popover shadows for controls that visibly open above another surface.

### Shadow Vocabulary
- **App Window:** `0 1px 2px rgb(12 26 48 / 0.06), 0 24px 60px -20px rgb(12 26 48 / 0.28)`.
- **Theme Card:** `0 1px 2px rgb(12 26 48 / 0.06), 0 14px 30px -18px rgb(12 26 48 / 0.35)` at rest; hover adds a slight lift and deeper shadow.
- **Dark Scheme:** Replace light shadows with deeper black shadows so window edges remain legible.

**The Soft Layers Rule.** Depth separates contained surfaces; it does not cover the whole page in glass or heavy shadows.

## Shapes

Controls use friendly small corners (10–12px). Cards and windows use broader corners (14–20px); avatars and presence indicators stay circular. Keep nested controls quieter than the panel that contains them. App themes may retain their own squared window controls inside the preview.

## Components

### Navigation
- **Header:** The logo, section links, language switch, and access action sit in one compact line on wide screens. The header begins transparent over the sky and gains a sky-bar surface when scrolled.
- **Mobile:** Keep the navigation links on a second row; preserve space for language and access controls at narrow widths.
- **Footer:** Use the deep meadow surface with the white brand mark and project-status label.

### Actions and controls
- **Access action:** A dark ink surface with a contrasting label, 10px corners, and a 40px minimum height.
- **Language switch:** A compact outlined segmented control with a distinct current-language surface.
- **Theme controls:** Place app theme and appearance controls in the themes section, outside the site header and outside the simulated app chrome.
- **Focus:** Keep the global visible keyboard outline on every interactive control.

### Cards and app windows
- **Status cards:** Soft-paper surfaces, fine rules, and a semantic state lamp. Stack feature name and explanation on mobile.
- **Invitation card:** A quiet, outlined surface with a blue line icon and concise access instruction.
- **App windows:** Show the contacts panel in front of the conversation window. Keep the real avatars, favorites, presence, and conversation visible; the app's selected theme owns its internal chrome and colors.
- **Registered count:** If the optional first-party statistics API is configured, show its localized total only after receiving a safe, non-negative integer. Keep the count hidden when the API is unconfigured or unavailable.
- **Theme cards:** Small 16:9 previews with a fine border, 14px corners, and a gentle hover lift.

**The Real Interface Rule.** Keep the demo composed from current app components so visible controls and details reflect the product.

## Do's and Don'ts

### Do:
- **Do** keep the Blobi logo and mascot intact and use Blobi's own sky and meadow artwork.
- **Do** use blue for actions and focus, and presence colors only for state.
- **Do** keep site fonts self-hosted and app-preview fonts theme-owned.
- **Do** preserve visible keyboard focus, reduced-motion behavior, and readable dark-mode contrast.
- **Do** use gentle depth on cards and app windows while leaving the landscape open.

### Don't:
- **Don't** copy MSN or Microsoft marks, artwork, names, or interface details.
- **Don't** turn the header into a light/dark appearance switch; keep theme controls in the themes section.
- **Don't** spread glass effects, heavy borders, or large shadows across the site.
- **Don't** shrink mobile copy or controls until they clip at narrow widths.
- **Don't** mix landing-page fonts into the app preview.
