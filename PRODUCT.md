# Product

## Product Status

Blobi is in private, invitation-only early access for a small number of people. There is no public release or download.

## Platform

Blobi is a native desktop messenger built with Rust and Slint on XMPP. Linux is the primary platform. Windows builds and opens, but has had limited testing. A macOS app has not been built.

## Users

People who miss desktop messengers with a separate contact list, presence and tabbed direct conversations. The site explains what works in early access, what is still being built and how invited people can join. It evokes the period without copying another product's artwork, name or interface.

## Product Purpose

Blobi brings contacts, presence and direct conversations into a desktop app. The website sets accurate expectations and demonstrates the interface in a local browser preview. Early access is by invitation; invitations are not created from inside the app.

## Operating Context

- The website is a static Astro site served by nginx. English is at `/` and Spanish at `/es/`.
- The browser demo uses scripted sample conversations. Presence, theme selection, tabs, nudges and replay are local previews; no message is sent.
- The static origin build must not use cookies, analytics or third-party browser requests. A December 1, 2026 SEO audit found Cloudflare Analytics injected at the public edge; the site source cannot remove that injection. Do not claim the deployed site is tracker-free until its edge configuration is fixed and verified.
- Invitation routes are `/invite/` and `/es/invitacion/`. Preserve invitation checking, redemption, and the `PUBLIC_INVITES_REDEEM` build flag. Never place real invitation tokens in examples, tests, screenshots or public content.
- The waitlist endpoint is not configured. The homepage explains invitation access instead of promising a public build or offering a disabled signup form.

## Capabilities and Limits

The invitation build includes contacts and presence, direct chats in tabs, nudges, typing indicators, emoji, contact requests and blocking, saved messages, favorites, avatars and a photo editor, a tray icon and menu, notifications and sounds, password changes, invitation-based account creation, and English and Spanish.

Message history is optional, encrypted on this device and limited. It does not sync between devices. Blobi does not yet have end-to-end encryption; only its design exists. Group chats, usable voice or video calls, and in-app invitation creation are not available.

The feature registry uses three product states:

- `early-access`: the capability works in the current invitation build.
- `in-progress`: implementation exists but is not ready to use.
- `planned`: design or planning exists; the capability is not implemented.

`available` is reserved for verifiable facts about the website's origin build, such as its privacy behavior. It does not mean that a desktop-app feature is generally available; edge behavior must be verified separately.

## Evidence on Hand

- The app implementation is in `~/Code/blobi` on `main`; verify feature claims against code, not its README.
- The browser preview content is in `src/content/demo/` and is synthetic, scripted data.
- Product marks and theme art are served from `public/brand/` and `public/theme/` unchanged.
- No users, testimonials, public downloads, release dates, usage counts or benchmarks exist. Do not invent them.
- The software is licensed under GPL-3.0, but its repository is private and must not be linked or described as publicly readable.

## Product Principles

- State the invitation-only early-access status before describing features.
- Say plainly what works, what is in progress and what is planned.
- Never imply end-to-end encryption or usable voice/video calls.
- Show the app instead of describing it; label the browser preview as scripted and local.
- Keep privacy claims scoped to the evidence: the origin build and the deployed edge are separate checks.
- Keep the nostalgia, not another messenger's identity.
