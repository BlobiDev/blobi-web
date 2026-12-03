---
name: Blobi web
description: Product landing page for an invitation-only early-access desktop messenger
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
  success: "#1d7a3e"
  danger: "#b3261e"
  sky-top: "#7ccbf5"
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
    fontSize: "18px"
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
  control: "10px"
  field: "14px"
  panel: "20px"
  closing: "28px"
spacing:
  gutter: "16px"
  section: "96px"
  section-head: "40px"
  column: "28px"
components:
  button-primary:
    backgroundColor: "{colors.blobi-blue}"
    textColor: "{colors.paper}"
    rounded: "{rounded.control}"
    padding: "0 18px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.blobi-blue-deep}"
  button-primary-disabled:
    backgroundColor: "{colors.rule-strong}"
    textColor: "{colors.ink-secondary}"
  nav-cta:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.control}"
    height: "40px"
  invitation-access:
    backgroundColor: "{colors.paper-soft}"
    textColor: "{colors.ink}"
    rounded: "{rounded.panel}"
---

# Design System: Blobi web

## Overview
A finished desktop-app landing page with a clear early-access message. It opens under a blue sky using Blobi's own `sky.svg` theme art and closes on a green meadow. The reading sections stay quiet and white. Keep the nostalgic warmth without copying another messenger's artwork or interface; use blue for actions and presence colours only for presence and feature state.

## Colors
Sky and meadow bookend the page: the hero sits on `sky-top` plus the Blobi `sky.svg` art and fades to `paper`; the invitation-access closing sits on a rolling `grass-light`/`grass` crest over a `grass` to `grass-deep` field, with `grass-ink` text, and the footer continues in `grass-deep`. Inside, a restrained strategy: `paper` grounds the reading sections; `paper-soft` marks framed areas. `ink` carries headings, `ink-secondary` body and leads, `ink-muted` notes. `blobi-blue` is reserved for actions, links and focus. The four presence colours appear only as presence dots and feature-state lamps, never as decoration.

## Typography
Bricolage Grotesque (the `standard` variable build with width and optical-size axes) for display and section headlines, at `font-stretch: 88%`, weight 720, optical sizing on, balanced wrapping. The H1's closing full stop is the live presence dot: it takes the presence colour the visitor picks in the contacts window (hollow ring for invisible). It is the page's one signature detail; don't repeat it elsewhere. Figtree for everything else on the page. Body measure stays near 46ch in leads. The app replica is isolated from page typography: it uses Noto Sans by default, while Live Nostalgia Modern uses its Segoe UI stack with bundled Selawik fallback, then Tahoma and Noto Sans.

## Layout
Centred `.wrap` of 1200px with a 16px gutter. The hero pairs concise product and invitation copy with the contact window, then stacks under 1000px. Keep section headings near 680px wide and use 96px section spacing (64px on phones). The three product states use a sticky heading column beside grouped rows on wide screens and stack on smaller screens. Keep site navigation available on phones by wrapping it below the brand row.

## Elevation & Depth
Flat page. Depth exists only on the app windows (`shadow-window`: a 1px contact shadow plus a long soft drop) so they read as real windows sitting on the page. The hero overlaps the contacts window over a cropped conversation window that bleeds off the right edge.

## Shapes
Small radii on controls (10px), 20px on framed panels, 28px on the closing block. Dots are circles; nothing else is pill-shaped except the app's own UI.

## Components
Nav: wordmark, section links, invitation-only project status, EN/ES switch and an access link. Hero: one main demo action and one access-details action, with platform status close to the lead. Feature status: a lamp and state name followed by feature names and short summaries; hairlines divide rows. Demo controls for app theme and appearance stay outside the simulated app windows. The contact window shows avatars, favorites and presence; the conversation window shows direct chats only. Theme tiles remain 16:9 and become a horizontal snap row on phones. The demo window floats on the page with its own shadow, without an outer frame. The closing meadow explains invitation access; it is not a waitlist form.

## Do's and Don'ts
- The app replica (`AppContacts`, `AppConversation`, `app-replica.css`, `BlobAvatar`) is isolated from page typography: Noto Sans by default, with Live Nostalgia Modern's documented Segoe UI/Selawik fallback stack.
- Use `early-access`, `in-progress` and `planned` for product capabilities; reserve `available` for verified website facts.
- Do show the app instead of describing it; the replica is the hero image.
- Say plainly that there is no end-to-end encryption, group chat, history sync or usable voice/video yet.
- Label the browser demo as scripted and local. Keep it limited to capabilities that exist; do not imply that it sends messages.
- Keep the light/dark preview control outside the simulated app header.
- Don't add colour fields, gradients, glass or illustrations to the page around the app.
- Don't add kickers or eyebrows above headings, or icon-plus-heading card grids.
- Don't use presence colours for anything except presence and feature state.
