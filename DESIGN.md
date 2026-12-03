---
name: Blobi web
description: A playful, nostalgic visual system for Blobi's invitation-only desktop messenger site
colors:
  paper: "#ffffff"
  paper-soft: "#f5f8fc"
  rule: "#e3e9f1"
  rule-strong: "#cdd7e4"
  ink: "#0c1a30"
  ink-hover: "#22334f"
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
typography:
  display:
    fontFamily: "Bricolage Grotesque Variable, system-ui, sans-serif"
    fontSize: "clamp(46px, 6vw, 80px)"
    fontWeight: 720
    lineHeight: 0.98
    letterSpacing: "-0.012em"
  headline:
    fontFamily: "Bricolage Grotesque Variable, system-ui, sans-serif"
    fontSize: "clamp(32px, 3.6vw, 46px)"
    fontWeight: 720
    lineHeight: 1.05
    letterSpacing: "-0.012em"
  body:
    fontFamily: "Figtree Variable, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.6
  lead:
    fontFamily: "Figtree Variable, system-ui, sans-serif"
    fontSize: "clamp(17px, 1.4vw, 19px)"
    fontWeight: 400
    lineHeight: 1.55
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
  nav: "8px"
  control: "10px"
  switch: "12px"
  card: "14px"
  panel: "18px"
  panel-large: "20px"
  circle: "50%"
spacing:
  gutter: "16px"
  section: "96px"
  section-mobile: "64px"
  section-head: "40px"
  hero-gap: "56px"
  status-gap: "72px"
components:
  button-primary:
    backgroundColor: "{colors.blobi-blue}"
    textColor: "{colors.paper}"
    rounded: "{rounded.control}"
    padding: "0 18px"
    height: "46px"
  button-primary-hover:
    backgroundColor: "{colors.blobi-blue-deep}"
  button-secondary:
    backgroundColor: "rgb(255 255 255 / 0.55)"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "0 18px"
    height: "46px"
  nav-cta:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.control}"
    padding: "0 16px"
    height: "40px"
---

# Design System: Blobi web

## Overview

**Creative North Star: "Nostalgia propia, hecha para hoy"**

Blobi feels like a familiar desktop messenger made in its own voice: playful, light, and easy to read. The warmth comes from Blobi's original logo and mascot, lively desktop-window details, and a bright sky-and-meadow setting. Modern spacing and clear language keep the page comfortable to scan.

The landing page opens in Blobi's sky artwork, uses quiet paper-colored reading sections, and closes in its green meadow. Soft card layers add depth where content needs separation. App replicas keep their own typography and theme styling inside the demo windows. Nostalgia should feel personal to Blobi, without borrowing another messenger's marks, artwork, or interface.

**Key Characteristics:**
- Playful details with clear hierarchy.
- Blobi's own sky, meadow, logo, and mascot.
- Soft depth on theme cards and app windows.
- App themes stay visually contained in the browser demo.

## Colors

The palette pairs confident blue for actions with luminous sky and lively green for Blobi's setting; neutral paper and ink keep reading easy.

### Primary
- **Blobi Blue:** The main action, link, and keyboard-focus color.
- **Deep Blobi Blue:** Hover color for the primary action.
- **Blue Wash:** A quiet tint for selected or supporting surfaces.

### Secondary
- **Meadow Greens:** The brand's closing landscape and supporting field artwork.

### Tertiary
- **Open Sky:** The hero atmosphere and the top of the page.
- **Sky Bar and Sky Line:** The scrolled header and its fine separators.

### Neutral
- **Paper and Soft Paper:** Main reading surfaces and gently framed areas.
- **Ink, Secondary Ink, and Muted Ink:** Headings, body copy, and supporting labels.
- **Rules:** Hairline dividers and stronger control outlines.
- **Presence Colors:** Online, away, busy, and offline indicators only. They communicate state and do not decorate unrelated content.

**The Blue Action Rule.** Blobi blue carries actions and focus. Presence colors stay tied to presence and feature state.

## Typography

- **Display Font:** Bricolage Grotesque Variable (system UI sans-serif fallback)
- **Body Font:** Figtree Variable (system UI sans-serif fallback)
- **App Replica Font:** Noto Sans; Live Nostalgia Modern uses Segoe UI, bundled Selawik, Tahoma, then Noto Sans.

**Character:** Bricolage Grotesque gives headings a friendly, compact voice; its width axis is set to 88% with optical sizing on. Figtree keeps paragraphs and controls open and readable. The app replica is deliberately separate so its desktop themes retain their own character.

### Hierarchy
- **Display** (720, 46–80px, 0.98 line height): The landing-page hero heading.
- **Headline** (720, 32–46px, 1.05 line height): Section headings.
- **Body** (400, 17px, 1.6 line height): General site copy.
- **Lead** (400, responsive 17–19px, 1.55 line height): Introductory paragraphs, kept near 46ch.
- **Label** (600, 14px, 1.45 line height): Navigation, status, and compact supporting text.
- **App replica** (400, 13px base, 1.35 line height): The simulated desktop messenger only.

**The Separate Voices Rule.** Keep site typography and app-replica typography independent; the demo's theme owns its window chrome and text.

## Layout

The site uses a centered content area up to 1200px with 16px side gutters. The hero pairs copy with the contacts window and a cropped conversation preview on wide screens, then stacks below 1000px. Section spacing is 96px on wide screens and 64px on phones. Status content moves from a sticky side heading to a stacked layout below 900px; feature rows stack below 800px.

Theme previews form a three-column gallery on wider screens and a horizontally snapping card row on phones. The site header keeps its navigation on a second row on small screens. The app replica has its own layout breakpoints and becomes a single-column conversation below 767px.

## Elevation & Depth

The page stays quiet while cards and app windows sit on soft, structural shadows. Theme cards lift slightly on hover, and the presence menu uses a compact popover shadow. Reserve stronger depth for these contained surfaces; do not spread glass effects or large shadows across the whole page.

### Shadow Vocabulary
- **App Window:** `0 1px 2px rgb(12 26 48 / 0.06), 0 24px 60px -20px rgb(12 26 48 / 0.28)` for the contact and conversation windows.
- **Theme Card:** `0 1px 2px rgb(12 26 48 / 0.06), 0 14px 30px -18px rgb(12 26 48 / 0.35)` at rest; a slightly deeper shadow accompanies its hover lift.
- **Presence Menu:** `0 5px 14px rgb(20 55 90 / 0.14)` to separate the open menu from the contacts window.

**The Soft Layers Rule.** Use gentle depth on theme cards and app windows; keep the surrounding page calm.

## Shapes

Site controls use small, friendly corners; theme cards and app windows use a little more rounding. Contact and conversation panels keep rounded outer edges, with smaller radii inside. Presence dots remain circular. The Live Nostalgia Modern replica may use its own squared window controls and gloss as part of that app theme.

## Components

### Buttons
- **Primary:** A confident blue action with white text, 10px corners, 46px minimum height, and 18px horizontal padding.
- **Secondary:** A translucent white surface with an ink label and a fine outline; keep its visual weight below the primary action.
- **Hover and focus:** Darken the primary action on hover. Keep the global visible focus outline for keyboard users.

### Cards / Containers
- **Theme cards:** 16:9 miniature app previews with a fine border, 14px corners, and a soft shadow. Hover raises the preview slightly.
- **App windows:** Theme-owned chrome, rounded outer panels, and the shared window shadow. The contacts window shows avatars, favorites, and presence; the conversation window shows direct-chat tabs.
- **Reading sections:** Paper surfaces and hairline dividers keep the feature-status content calm and scannable.

### Inputs / Fields
- **Contacts search:** A compact, rounded field inside the simulated contacts window, with a clear border and theme-owned colors.
- **Conversation composer:** A separate app-replica surface; its preview is local and does not send messages.
- **Focus:** Keep a visible focus treatment on all interactive controls.

### Navigation
- **Site navigation:** Compact links with a soft paper hover surface; the wordmark, language switch, project status, and access link stay grouped in the header.
- **Mobile:** Keep section links available on a second row. At the narrowest width the brand text may hide to preserve room for language and access controls.
- **Theme controls:** Keep app theme and appearance choices outside the simulated app window.

### Signature Component
- **Presence period:** The hero heading's final dot reflects the selected presence state. This single signature detail changes with presence and becomes a hollow ring for invisible status.

## Do's and Don'ts

### Do:
- **Do** keep the Blobi logo and mascot intact and use Blobi's own sky and meadow art.
- **Do** use blue for actions and focus, and presence colors only for state indicators.
- **Do** keep demo themes and their distinctive chrome inside the app replicas.
- **Do** use gentle card and window depth to separate content without making the page feel heavy.
- **Do** preserve visible keyboard focus and reduced-motion behavior.

### Don't:
- **Don't** copy MSN or Microsoft marks, artwork, names, or interface details.
- **Don't** use presence colors as general decoration.
- **Don't** spread glass effects or large shadows across the site.
- **Don't** move the light/dark preview control into the simulated app header.
- **Don't** mix the landing page's fonts into the app replica.
