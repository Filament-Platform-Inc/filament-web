# Filament website: design spec

> **Status:** v1.1, 2026-12-04. Name and shape style confirmed. Written to be handed to Claude Code for implementation.
> **Placeholders to confirm before launch** are marked `[CONFIRM]`. Everything else is decided.

---

## 0. Assumptions and open decisions

| # | Item | Current assumption | Status |
|---|------|--------------------|--------|
| 1 | Team / brand name | **"Filament"** | Confirmed |
| 2 | Shape style | **B · Sharp and minimal** (chosen from `shape-style-samples.html`). Use the B column of §4.4 | Confirmed |
| 3 | Team story copy | Placeholder text written in the brand voice. Real story needed | `[CONFIRM]` |
| 4 | Projects | 3 placeholder project cards. Replace as real projects ship | `[CONFIRM]` |
| 5 | Phone, email, service area | Placeholders: `(416) 555-0123`, `hello@filament.example`, "Greater Toronto Area" | `[CONFIRM]` |
| 6 | Translations | English is the source. Spanish, French, Arabic, Chinese (Simplified), Hindi need human review before launch | `[CONFIRM]` |
| 7 | Chinese variant | Simplified (`zh-Hans`) assumed. Add Traditional later if needed | `[CONFIRM]` |

Do **not** implement: pricing, team member section, maps, social feeds, newsletter, client login (planned for later, see §12).

---

## 1. Brand

### 1.1 Positioning
A friendly local partner that builds custom software tools (booking, ordering, quoting, simple dashboards) for small shop owners in the GTA. The team are builders and tinkerers who make exactly what a business needs, fast, affordably, and are easy to reach.

### 1.2 Four promises (use everywhere, in this order)
1. **Saves you time.** Less admin, fewer phone calls, fewer spreadsheets.
2. **Built exactly for you.** No forcing your shop into someone else's software.
3. **Local and easy to reach.** We're in the GTA. Call us, we pick up.
4. **Fast and affordable.** Small, focused tools, delivered in weeks, not months.

### 1.3 Voice
A mix of **casual and human** with **plain and direct**. Think: a helpful neighbour who happens to be a good engineer.

| Do | Don't |
|----|-------|
| Short sentences. One idea each. | Jargon: "leverage", "synergy", "digital transformation", "solutions" |
| Talk about the owner's day ("fewer missed calls") | Talk about tech ("React-based microservices") |
| "We" and "you" | Passive voice, corporate "our clients" |
| A little warmth or a light joke, at most once per section | Exclamation marks everywhere, emoji in UI copy |
| Concrete numbers ("15 minutes", "2 weeks") | Vague claims ("world-class", "cutting-edge") |

### 1.4 Vibe blend
Friendly neighbourhood studio + modern startup + trusted agency + luxury brand. In practice:
- **Friendly studio:** warm copy, soft serif headings, playful micro-interactions.
- **Modern startup:** clean layout, interactive demo, smooth motion.
- **Trusted agency:** strong hierarchy, clear process, real contact details on every page.
- **Luxury:** deep navy + gold, generous whitespace, restraint (one accent, few elements per screen).

---

## 2. Logo

- Mark: navy circle, gold wave line ending in two dots. Source: `FilamentLogo.png` (provided). Ask the team for an SVG; until then, trace it to SVG (the sample file has a rough inline version for reference).
- On dark backgrounds the navy circle can disappear into the page. Use one of:
  - a 1.5px ring in `--border` around the circle, or
  - the **line-only** variant (gold wave + dots, no circle), preferred in the nav.
- Wordmark: "Filament" in the heading font, weight 600, next to the mark, 8px gap.
- Minimum size: 24px mark. Clear space: half the mark's width on all sides.
- Favicon: line-only wave on navy rounded square.

---

## 3. Colour

Sampled from the logo: navy `#0F1F3D`, gold `#E9C96D`.

### 3.1 Tokens

| Token | Dark (default) | Light | Use |
|---|---|---|---|
| `--bg` | `#0A1730` | `#FBF8F1` | Page background |
| `--surface` | `#0F1F3D` | `#FFFFFF` | Cards, nav, panels |
| `--surface-2` | `#13264A` | `#F3EEE2` | Nested cards, inputs, chips |
| `--border` | `#24385E` | `#E2DACA` | Hairlines, input borders |
| `--text` | `#F5F1E6` | `#0F1F3D` | Body and headings |
| `--muted` | `#A9B6CC` | `#4A5878` | Secondary text |
| `--accent` | `#E9C96D` | `#0F1F3D` | Primary button fill |
| `--accent-hover` | `#F2D78C` | `#1C3363` | Primary button hover |
| `--on-accent` | `#0F1F3D` | `#E9C96D` | Text on primary button |
| `--accent-text` | `#E9C96D` | `#7A5C0E` | Links, highlighted words, icons |
| `--gold` | `#E9C96D` | `#E9C96D` | Decorative only (lines, dots, glows). Never text on light |
| `--glow` | `rgba(233,201,109,.35)` | `rgba(233,201,109,.55)` | Shadows, focus halos |
| `--success` | `#7FD1A8` | `#1E7A4F` | Form success |
| `--error` | `#FF9A8B` | `#B3261E` | Form errors |

Note the swap in light mode: the primary button becomes **navy with gold text** (gold on cream fails contrast), and gold text becomes a deep bronze `#7A5C0E`.

### 3.2 Contrast (checked, WCAG 2.2)
| Pair | Ratio |
|---|---|
| text on bg (dark) | 15.8 : 1 |
| muted on bg (dark) | 8.7 : 1 |
| muted on surface-2 (dark) | 7.3 : 1 |
| gold on bg (dark) | 11.1 : 1 |
| navy on gold button | 10.2 : 1 |
| text on bg (light) | 15.4 : 1 |
| muted on bg (light) | 6.7 : 1 |
| bronze accent-text on bg (light) | 5.9 : 1 |

All pass AA for body text. Keep it that way: any new colour pair must reach 4.5:1 (3:1 for large text and UI borders).

### 3.3 Usage rules
- One accent. Gold appears at most in: one button, highlighted words in a headline, icons, and decorative lines.
- No photos (decided). Visual interest comes from type, icons, the wave motif and motion.
- The **wave motif** from the logo is the signature graphic: a thin gold sine line used as section dividers, the hero background animation, and loading states.

---

## 4. Typography

### 4.1 Choice and reasoning
- **Headings: Fraunces** (Google Fonts, variable, axes `opsz`, `wght`, `SOFT`). Set `SOFT` to 100 for rounded, friendly terminals.
  *Why:* the brief blends a friendly neighbourhood studio with a luxury brand. A soft serif does both: the serif reads premium and trustworthy, and the rounded `SOFT` axis keeps it warm and human, echoing the smooth curve of the logo. A geometric sans would read "startup" only; a sharp serif would read "law firm".
- **Body and UI: Plus Jakarta Sans** (Google Fonts). Friendly, very legible at small sizes on phones, full Latin Extended for Spanish and French.

### 4.2 Script fallbacks (load only for that locale)
| Locale | Headings | Body |
|---|---|---|
| `ar` | IBM Plex Sans Arabic 600 | IBM Plex Sans Arabic 400 |
| `zh-Hans` | Noto Serif SC 600 | Noto Sans SC 400 |
| `hi` | Noto Serif Devanagari 600 | Noto Sans Devanagari 400 |
| `en`, `es`, `fr` | Fraunces | Plus Jakarta Sans |

Implement via `:lang()` selectors on `--font-heading` / `--font-body`. Self-host fonts with `font-display: swap` and subset per locale.

For Arabic, Chinese and Hindi: no letter-spacing, no uppercase transforms, and line-height +0.1 on body.

### 4.3 Scale (mobile first, fluid with `clamp`)
| Token | Size | Line height | Weight |
|---|---|---|---|
| `--fs-display` (hero) | `clamp(2.5rem, 6vw + 1rem, 5rem)` | 1.05 | 600 |
| `--fs-h1` | `clamp(2rem, 4vw + 1rem, 3.5rem)` | 1.1 | 600 |
| `--fs-h2` | `clamp(1.5rem, 2vw + 1rem, 2.25rem)` | 1.15 | 600 |
| `--fs-h3` | `1.25rem` | 1.25 | 600 |
| `--fs-body` | `1.0625rem` (17px) | 1.6 | 400 |
| `--fs-small` | `0.875rem` | 1.5 | 500 |
| `--fs-eyebrow` | `0.8125rem`, uppercase, `letter-spacing: .12em` (Latin only) | 1.4 | 700 |

Max line length 62ch for paragraphs.

### 4.4 Shape tokens (swap per chosen style)

| Token | A · Soft | B · Sharp (**chosen**) | C · Glow |
|---|---|---|---|
| `--radius-card` | 20px | 0 | 12px |
| `--radius-panel` | 28px | 2px | 16px |
| `--radius-button` | 999px | 0 | 12px |
| `--radius-chip` | 999px | 0 | 8px |
| `--shadow-button` | `0 6px 18px -6px var(--glow)` | none | `0 0 0 1px rgba(233,201,109,.5), 0 8px 30px -4px var(--glow)` |
| Button style | Filled gold | Outlined gold, fills on hover | Gold gradient `#F2D78C → #E9C96D → #C9A445` |
| Card style | Filled `--surface-2`, no border | Transparent, top hairline + 2px gold left rule | Glassy gradient, gold 22% border |

Reference implementation of all three: `shape-style-samples.html`.

---

## 5. Layout

- **Mobile first.** Design at 375px, then scale up. Breakpoints: `640px`, `960px`, `1280px`.
- **Airy spacing.** 8px base. Tokens: `--space-1: 8px` … `--space-12: 96px`. Section padding: 64px mobile, 96–128px desktop.
- Container: max 1180px, side padding 20px mobile, 40px desktop.
- **Short pages.** Each page has at most 3 content blocks below the hero. On a 1440×900 desktop, the whole page should fit in about 1.5 screens; nobody should need to hunt for the bottom. The footer is slim (one row).
- Grid: 1 column mobile, 2–3 columns from 960px.
- Use logical CSS properties throughout (`margin-inline-start`, `padding-inline`, `inset-inline-end`, `text-align: start`) so RTL works without overrides.

### 5.1 Top navigation (must be very obvious)
- Sticky, 72px tall desktop, 64px mobile. Background `--surface` at 85% with `backdrop-filter: blur(12px)`, bottom border `--border`.
- Left: logo (line-only mark + wordmark) → Home.
- Centre (desktop): **Services · Work & demo · Our story · Free offers · Contact**. 16px, weight 600. Active page: `--text` with a 2px gold wave underline; inactive: `--muted`.
- Right: language switcher (globe icon + current code, e.g. `EN`), theme toggle (sun/moon icon button), and primary button **"Get a free quote"**.
- Mobile: logo left; quote button (short label "Free quote") + menu button right. Menu opens a full-screen sheet with large 24px links, language and theme controls at the bottom. Focus is trapped while open; Esc closes.

### 5.2 Footer (one row)
Logo · phone · email · "Serving the Greater Toronto Area" · language switcher · © year. No social icons, no newsletter.

---

## 6. Pages and copy

Copy is the English source. Keep it this short. All strings go through the CMS / translation files.

### 6.1 Home `/`
**Hero** (full viewport on mobile, ~80vh desktop). Big headline, one button, nothing else competing.
- Eyebrow: `Custom software for GTA small businesses`
- Headline: **Software that fits your shop, *not the other way around.*** (italic part in `--accent-text`)
- Sub (one line): `We build the booking, ordering and quoting tools your business actually needs. Fast, affordable, and local.`
- Button: **Get a free quote** → `/contact?intent=quote`
- Background: animated gold wave line (see §8).

**Block 1: Four promises** (4 icon tiles, 2×2 on mobile)
- Saves you time: `Fewer calls, fewer spreadsheets, more time for customers.`
- Built exactly for you: `Your workflow, your rules. Not a template.`
- Local and easy to reach: `We're right here in the GTA. Call us, we pick up.`
- Fast and affordable: `Small, focused tools, delivered in weeks.`

**Block 2: Free offers strip** (3 chips/cards linking to `/free`)
`Free mock-up` · `Free 15-minute consult` · `Free workflow audit`

**Block 3: Secondary actions** (one line, two text links)
`Prefer to look first? Try a demo →` (`/work#demo`) · `Or just email us →` (`mailto:`)

### 6.2 Services `/services`
- H1: **What we build**
- Intro: `If it's eating your time, we can probably build something for it.`
- 6 cards (icon, title, one line):
  1. Online booking: `Customers pick a time. You get a text.`
  2. Ordering and pickup: `Take orders online without paying big app fees.`
  3. Quotes and invoices: `Send a clean quote in minutes, not evenings.`
  4. Simple dashboards: `See today's sales, bookings and stock at a glance.`
  5. Customer lists and reminders: `Bring regulars back with friendly reminders.`
  6. Something else: `Tell us the problem. We'll sketch a fix for free.`
- How it works (3 steps, horizontal on desktop): **Chat** (`15 minutes, free`) → **Mock-up** (`See it before you pay`) → **Build** (`Usually 2–6 weeks`) `[CONFIRM timeline]`
- CTA: **Get a free quote**

### 6.3 Work & demo `/work`
- H1: **Things we've made**
- **Demo panel first** (`id="demo"`): an interactive, fake booking widget for "Maple Street Barbers" (fictional). User picks a service, a time slot and taps "Book"; a confirmation card animates in with "This is a demo. Imagine this on your site." Pure front end, no data saved. Button below: **Want one like this? Get a free quote**.
- 3 project cards (placeholders, `[CONFIRM]` replace with real work): title, business type, one-line result, 2–3 tags. Example: `Bakery pre-order page · Bakery · Cut phone orders by half` (mark clearly as sample in CMS until real).
- Cards are CMS entries; hide the grid if there are zero published projects.

### 6.4 Our story `/story` (main trust builder)
- H1: **Why we started**
- Story (3 short paragraphs, `[CONFIRM]` real version): 
  > `We're a small team of builders from the GTA who love making things work. We kept meeting shop owners stuck with software that didn't fit: too expensive, too complicated, or built for someone else.`
  > `So we started making small, custom tools instead. One business at a time, built around how you already work.`
  > `We're local, we answer the phone, and we'd rather solve your problem than sell you a subscription.`
- 3 values row: **Listen first** · **Build small, build right** · **Stay reachable**
- Timeline strip (optional, CMS-driven, 3–4 milestones) drawn on the wave line.
- CTA: **Say hello** → `/contact`
- No team photos or team grid (decided).

### 6.5 Free offers `/free`
- H1: **Start free. No catch.**
- 3 cards, each with what you get, how long, and one button that pre-fills the contact form:
  1. **Free mock-up**: `We sketch what your tool could look like, before you spend a dollar.` → `/contact?intent=mockup`
  2. **Free 15-minute consult**: `A quick call to talk through your problem. No sales pitch.` → `/contact?intent=consult`
  3. **Free workflow audit**: `We look at how you work today and point out where time leaks.` → `/contact?intent=audit`
- Small print: `No prices here because every tool is different. Your quote is free.`

### 6.6 Contact `/contact`
Two columns desktop, stacked mobile.
- H1: **Let's talk**
- Left: form. Fields: Name*, Business name, Email*, Phone, "What can we help with?" (select: `Get a quote`, `Free mock-up`, `Free consult`, `Workflow audit`, `Something else`, pre-selected from `?intent=`), Message*. Submit: **Send**. Success: inline card `Thanks! We'll get back to you within one business day.` `[CONFIRM SLA]`
- Right: **Call us** `(416) 555-0123` `[CONFIRM]` (tel link) · **Email us** `hello@filament.example` `[CONFIRM]` (mailto link) · `Mon–Fri, 9am–6pm` `[CONFIRM]` · `Serving the Greater Toronto Area`.
- Spam protection: honeypot field + Cloudflare Turnstile (or host equivalent). No CAPTCHA puzzles.
- Form backend: host's form handling (e.g. Netlify Forms) or a serverless function that emails the team.

### 6.7 Utility
- `/404`: `This page wandered off.` + button **Back home**. Wave line animates as a flat line that "reconnects".
- `/privacy`: plain-language privacy note (form data only, no tracking beyond privacy-friendly analytics).

---

## 7. Components

| Component | Spec |
|---|---|
| **Button / primary** | Height 48px (44px min touch), padding 0 24px, square corners, 1.5px `--accent-text` border, `--accent-text` text, 700 weight, letter-spacing .04em (Latin only). Hover: fills `--accent-text`, text `--bg`. One per view. |
| **Button / secondary** | Transparent, 1.5px `--border`, `--text`. Hover: border `--accent-text`. |
| **Text link** | `--accent-text`, underline offset 4px, thickness 1.5px; arrow `→` nudges 4px on hover (flips to `←` in RTL). |
| **Card** | `--surface-2`, `--radius-card`, padding 24px, icon (40px tile) + h3 + one line. Card style follows shape B: transparent, top hairline, 2px gold start-side rule; hover brightens the rule. |
| **Icon** | Single stroke set (Lucide), 1.75px stroke, `--accent-text`. No mixed icon styles. Mirror directional icons in RTL. |
| **Chip** | `--fs-small`, `--radius-chip`, `--surface-2`. |
| **Section divider** | Thin gold sine wave SVG, 1.5px stroke, 40% opacity, draws in on scroll. |
| **Form field** | 48px tall, `--surface-2` bg, 1px `--border`, `--radius-card / 2`. Label above (never placeholder-only). Focus: 2px `--accent-text` ring + glow. Error text below in `--error` with icon. |
| **Language switcher** | Button with globe icon + code. Opens a list showing each language **in its own script**: English, Español, Français, العربية, 中文, हिन्दी. Stores choice in cookie, navigates to same page in that locale. |
| **Theme toggle** | Icon button (sun/moon), `aria-label` "Switch to light mode"/"Switch to dark mode". See §10. |
| **Demo widget** | See §6.3. Built as an isolated island component. |

---

## 8. Motion (playful and interactive)

Visuals are prioritised over raw speed, but keep it smooth: animate only `transform` and `opacity` (plus SVG stroke), target 60fps on a mid-range phone.

| Where | What | Timing |
|---|---|---|
| Hero wave | Gold sine line slowly undulates (phase shift); on desktop it bends gently toward the cursor; on mobile it reacts to scroll. The two end dots pulse once on load. | 8s loop, ease-in-out |
| Hero headline | Words rise in with 60ms stagger; highlighted phrase gets a gold underline that draws left-to-right (right-to-left in RTL). | 600ms total, `cubic-bezier(.2,.8,.2,1)` |
| Primary button | Outlined gold; hover fills gold with navy text. Press: scale .97. A tiny wave ripple runs across the button on click. | 200ms |
| Cards | Fade + rise 16px on enter (IntersectionObserver, once). Hover: gold rule brightens, icon wiggles 6°. | 400ms, 80ms stagger |
| Section dividers | Wave draws in (stroke-dashoffset) when 30% visible. | 900ms |
| Page transitions | View Transitions API: cross-fade + 8px slide; the nav underline glides to the new active item. | 250ms |
| Theme toggle | Sun/moon morph; page colours cross-fade. | 300ms |
| Demo widget | Slot buttons bounce on select; confirmation card springs in with a small confetti of gold dots. | spring, ~500ms |
| Form success | Check mark draws in, card slides up. | 400ms |

**Reduced motion:** under `prefers-reduced-motion: reduce`, disable the hero wave loop (show static), cursor tracking, staggers, confetti and page slides. Keep simple opacity fades ≤150ms.

Library: CSS for most; a small library (Motion, ~5KB) only for springs and the demo. No heavy animation frameworks.

---

## 9. Accessibility (WCAG 2.2 AA)

- Contrast as in §3.2. Never put text on `--gold` in light mode.
- Every interactive element: visible focus ring (2px `--accent-text` + 2px offset), reachable by keyboard, touch target ≥ 44×44px.
- Semantic landmarks: `header`, `nav`, `main`, `footer`; one `h1` per page; skip link "Skip to content".
- Forms: real labels, `aria-describedby` for errors, errors announced via `aria-live="polite"`; don't rely on colour alone.
- Language: `<html lang>` and `dir` set per locale; language names in the switcher carry their own `lang` attribute.
- Icons: decorative ones `aria-hidden="true"`; icon-only buttons have `aria-label`.
- Demo widget: fully keyboard operable, uses radio groups for slots, announces confirmation.
- Respect `prefers-reduced-motion` (§8) and `prefers-color-scheme` (§10).
- Test with axe and VoiceOver/TalkBack on mobile before launch.

---

## 10. Theme: dark by default, light toggle

- Default follows the system (`prefers-color-scheme`). Since the brand is dark, if the system has no preference, use **dark**.
- Toggle in the nav overrides the system and is saved in `localStorage` (`theme = "dark" | "light"`).
- Set `data-theme` on `<html>` with a tiny inline script in `<head>` **before** CSS paints, to avoid a flash of the wrong theme.
- Also set `<meta name="color-scheme" content="dark light">` and `theme-color` meta for both schemes (`#0A1730` / `#FBF8F1`).
- All colours come from the tokens in §3.1. No hard-coded colours in components.

---

## 11. Internationalisation (6 languages, RTL)

| Locale | Code | Direction | URL prefix |
|---|---|---|---|
| English (default) | `en` | ltr | `/` (no prefix) |
| Spanish | `es` | ltr | `/es/` |
| French | `fr` | ltr | `/fr/` |
| Arabic | `ar` | **rtl** | `/ar/` |
| Chinese (Simplified) | `zh-Hans` | ltr | `/zh/` |
| Hindi | `hi` | ltr | `/hi/` |

- Use the framework's built-in i18n routing (Astro `i18n` config). Add `hreflang` alternates and a canonical per page.
- First visit: suggest (don't force) a language from `Accept-Language` with a small dismissible banner. Remember the choice.
- All UI strings in per-locale files; page content in the CMS with one entry per locale (§12). Missing translation falls back to English, with a console warning in dev.
- Use `Intl` for phone formatting, dates and numbers.
- **RTL (Arabic):**
  - `<html dir="rtl" lang="ar">`. Layout built with logical properties so it mirrors automatically: nav order, card icon side, text alignment, form layout.
  - Mirror directional icons (arrows, chevrons) with `[dir="rtl"] .icon-directional { transform: scaleX(-1) }`. Do **not** mirror the logo, the wave motif, phone numbers or email addresses.
  - Animations that move horizontally (underline draw, arrow nudge, page slide) reverse direction.
  - Phone numbers and emails wrapped in `<bdi>` / `dir="ltr"` spans.
- Text expansion: Spanish/French run ~25–30% longer. Buttons and nav must not wrap or truncate at 375px; test every locale on mobile. If the nav overflows on a locale, collapse to the menu button earlier.
- Translations: machine-translate drafts are fine for development, but every locale needs a native-speaker review before going live `[CONFIRM who reviews]`.

---

## 12. Tech and CMS recommendation

### 12.1 Stack
- **Astro** (static output, islands for the interactive bits). Reasons: fast by default even with rich visuals, built-in i18n routing, content collections for CMS content, and server routes can be added later for client login.
- Styling: plain CSS with custom properties (tokens above) or Tailwind configured to read those tokens. Either is fine; tokens are the source of truth.
- Interactive islands (theme toggle, language switcher, demo widget, form): small vanilla TS or Preact components.
- Hosting: Netlify or Cloudflare Pages (free tier, form handling or functions for the contact form, preview deploys).
- Analytics: privacy-friendly (Plausible or Cloudflare Web Analytics). No cookie banner needed if no tracking cookies.

### 12.2 CMS: Keystatic (recommended)
The team wants to update content **easily and often** themselves.
- **Keystatic** gives a clean editing UI at `/keystatic`, stores content as Markdown/JSON in the Git repo, is free, and integrates directly with Astro content collections. In GitHub mode, the team edits in the browser and each save commits to the repo and triggers a redeploy. No database, no monthly fee, no vendor lock-in.
- Model content as collections, one entry per locale (folder per locale):
  - `pages` (home, services, story, free, contact): hero text, blocks, CTAs
  - `services` (title, line, icon name, order)
  - `projects` (title, business type, result, tags, `isSample`, published)
  - `offers` (title, description, intent key)
  - `milestones` (date, text) for the story timeline
  - `settings` (phone, email, hours, service area) as a singleton
- UI strings (button labels, nav, form errors) stay in code translation files; they rarely change.
- **Alternative** if non-technical people will edit a lot and Git feels awkward: **Sanity** (hosted studio, real-time editing, field-level translations), free tier. Costs more setup and adds a vendor. Start with Keystatic; migrating later is straightforward because content is structured.

### 12.3 Later: client login
Not in this build. Keep a reserved nav slot (right side, before the quote button) and a `/login` route name. When needed: Astro server output + an auth provider (e.g. Clerk or Auth.js).

---

## 13. Build checklist for Claude Code

1. Scaffold Astro with i18n for 6 locales (§11) and Keystatic (§12.2).
2. Add tokens (§3, §4) as CSS custom properties; use shape style **B** (sharp and minimal); set up the theme script (§10).
3. Build components (§7), then nav and footer (§5.1–5.2).
4. Build pages in order: Home, Contact, Free offers, Services, Work & demo, Our story, 404, Privacy (§6).
5. Add motion (§8) with reduced-motion fallbacks.
6. RTL pass in Arabic; mobile pass at 375px in all 6 locales.
7. Accessibility pass (§9): axe clean, keyboard walk-through, screen reader check.
8. Lighthouse target: Accessibility 100, Best Practices 100, SEO 100, Performance ≥ 85 on mobile (visuals are prioritised over the last few points).
9. Leave all `[CONFIRM]` placeholders easy to find (they all live in the CMS `settings` singleton or content entries).
