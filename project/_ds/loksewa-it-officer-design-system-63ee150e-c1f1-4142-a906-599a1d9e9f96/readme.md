# Loksewa IT Officer — Design System

The design system for **Loksewa IT Officer**, a fully-offline Android study app that prepares candidates for Nepal's three government IT examinations. The aesthetic is **"Indigo Scholar"** — a focused, calm study look built on Material 3, with a deep indigo primary, a warm amber accent, and a distinct gradient identity per exam track.

> **Sources.** This system was reverse-engineered from the app's source: an Android / Jetpack Compose + Material 3 codebase (`com.gatsby.examprep`, package/app name *Loksewa IT Officer*). Key references: `ui/theme/Theme.kt` (colour schemes), `ui/theme/Type.kt` (type scale), `ui/theme/Design.kt` (radii & exam accents), `ui/common/Components.kt` (shared primitives), and the screen files under `ui/`. No Figma was provided.

---

## The product

One app, three exam tracks — each given its own accent identity so the tracks read as different "worlds":

| Track | Exam | Accent |
|---|---|---|
| **NRB** | Nepal Rastra Bank — Assistant Director (IT): Papers I, II & III | Indigo gradient `#5C6BF5 → #8E5CF7` |
| **Lok Sewa P1** | Public Service Commission — Computer Officer, Paper I (General) | Teal gradient `#13B6A0 → #1FA2C8` |
| **Lok Sewa P2** | Public Service Commission — Computer Officer, Paper II (Technical) | Rose gradient `#F0526B → #F0883E` |

Five top-level destinations (bottom nav): **Home · Learn · Practice · Progress · Settings**. Practice fans out into **Quiz** (MCQ with real negative marking), **Flashcards** (FSRS spaced repetition), **Mock test** (full timed papers), and **Model Q&A** (written answers, self-graded). Everything works in airplane mode — the app ships no INTERNET permission.

---

## Content fundamentals

How the app writes copy:

- **Voice: warm, plain, second-person.** Speaks to *you* — "Your offline path to Nepal's top IT jobs", "Which exam are you preparing for?", "You can change this any time in Settings." Encouraging, never stern.
- **Casing.** Sentence case everywhere for titles and buttons ("Start studying", "See results", "Mock submitted"). The **only** uppercase is the small tracked section label ("CHOOSE YOUR EXAM", "STUDY MATERIAL").
- **Tone: calm coach.** Motivating without hype — "Keep practising.", "Below pass mark.", "Drill, test, and review — pick a mode." Honest about gaps ("No mock attempts yet — take a mock test to see your score trend.").
- **Buttons are verbs.** "Start studying", "Check", "Reveal model answer", "Save self-grade", "Done".
- **Numbers carry weight.** Scores, readiness % and streaks are the heroes — rendered big and heavy ("72%", "7 / 10", "🔥 7").
- **Emoji: sparingly, as punctuation of delight.** Only three appear in the whole app — `👋` (welcome), `🔥` (streak), `🎉` (session complete). Never decorative, never in body copy.
- **Trust & provenance matter.** The app is explicit that content is *original* study material modelled on past exams, and that it is an independent aid "not affiliated with NRB or the Public Service Commission."

---

## Visual foundations

- **Colour.** Indigo `#4C5FD5` primary; amber `#FFB020` accent; green `#2BB673` / red `#E5484D` for correct/incorrect. Surfaces are cool and near-white in light (`#F7F8FC` bg, `#FFFFFF` cards), deep slate in dark (`#0F1117` / `#171A22`). Each exam owns a two-stop **gradient** used full-bleed on hero cards. The app also supports Android 12+ dynamic (Monet) colour, but the Indigo Scholar palette is the brand default.
- **Type.** Roboto (Android's platform sans). Tightened Material 3 scale: display & headlines are **Black/ExtraBold with negative tracking** (−0.4 to −0.5px) for a polished, condensed feel; body stays regular at comfortable line-heights. Big stats use a heavy **−1px tracked** number style.
- **Shape & radius.** Generous and rounded — cards `22px`, tiles `20px`, gradient badges `size/3` (~14px), chips/option rows `12px`, pills fully round. Nothing sharp.
- **Cards.** Two registers: **surface** cards (white, soft ambient shadow) for primary content, and **sunken** cards (tonal `surface-variant` fill, *no* shadow) for inset/info blocks. Hero & streak cards use coloured fills (gradient or primary-container). No coloured left-border accent cards.
- **Elevation.** Restrained Material tonal elevation — a soft ambient shadow on surface cards, and a coloured `--shadow-hero` lift under gradient hero cards. Bottom nav sits on a hairline top border, not a drop shadow.
- **The signature element** is the **gradient icon badge**: a rounded-square tile filled with an exam gradient, holding a white Material icon. It anchors exam cards, learn rows and action tiles.
- **Backgrounds** are flat, tonal fields — no imagery, no texture, no decorative gradients behind content. Gradients appear *only* as exam identity on cards.
- **Motion.** Subtle and functional — `AnimatedVisibility` fades/expands for revealing explanations and model answers; the nav indicator and switch thumb slide. No bounces, no looping decoration, no parallax.
- **Interaction states.** Press = a slight scale-down / ripple feel; hover (web) = a gentle brightness shift. Selection is shown by a **2px coloured outline + tinted fill** (indigo for selected, green/red on reveal) rather than heavy shadows. Disabled = 38% opacity (Material standard).
- **Layout.** Single-column, list-driven, `16px` screen gutters, `14px` between cards, content vertically scrollable under a fixed bottom nav. Comfortable density — never cramped.

---

## Iconography

- **System:** Material Symbols Rounded (filled), the web equivalent of the app's Material Icons (filled) set — same rounded, geometric language as Material 3. Loaded from Google Fonts CDN in cards/kits; documented in `guidelines/iconography.html`.
- **Usage:** icons are almost always **white inside a gradient badge** or **tinted inside a tonal chip**, rarely bare. Per-exam glyphs: `account_balance` (NRB), `workspace_premium` (Paper I), `menu_book` (Paper II / Learn). Mode glyphs: `quiz`, `style`, `timer`, `list_alt`. Nav: `home`, `menu_book`, `quiz`, `insights`, `settings`.
- **No emoji-as-icon** beyond the three delight emoji noted above; no Unicode-glyph icons.
- **Substitution flag:** the app uses Android's bundled Material Icons; on web we load **Material Symbols Rounded** from CDN as the closest 1:1 match. If you need pixel-exact parity, swap to the exact Material Icons weights.

---

## What's in here (manifest)

**Foundations** — `styles.css` (entry; `@import`s only) → `tokens/`:
- `tokens/colors.css` — brand core, per-exam gradients, light + dark schemes, semantic aliases.
- `tokens/typography.css` — Roboto scale (display → label), weights, the number style.
- `tokens/spacing.css` — 4px spacing grid, corner radii, shadows, touch targets.
- `tokens/fonts.css` — Roboto + Roboto Mono webfonts. `tokens/base.css` — reset + `.t-*` text helpers.

**Specimen cards** (`guidelines/`, shown in the Design System tab) — Colors (brand, accents, light, dark, feedback), Type (display, body, labels), Spacing (radii, scale, elevation), Brand (logo, iconography).

**Components** (`components/`, bundled to `window.LoksewaITOfficerDesignSystem_63ee15`):
- `core/` — Button, Card, GradientBadge, Pill, Chip, Switch, SectionLabel
- `feedback/` — ProgressBar, OptionRow, ReadinessRing
- `navigation/` — NavBar, Tabs
- `patterns/` — ExamHeroCard, ActionTile, SearchPill, ListItem, StatBlock

Each component dir has `<Name>.jsx` + `<Name>.d.ts` + `<Name>.prompt.md`, and one `*.card.html` specimen.

**UI kit** — `ui_kits/loksewa_app/` — an interactive Android recreation (onboarding → home → practice → live quiz → progress → settings) composed entirely from the components above. Entry: `index.html`.

**Assets** — `assets/logo-icon.svg` (app icon, recreated from the adaptive-icon vector), `assets/logo-lockup.svg` (horizontal lockup).

**Skill** — `SKILL.md` makes this folder usable as a downloadable Agent Skill.

---

## Using the tokens

```html
<link rel="stylesheet" href="styles.css">
```

Then reference variables (`var(--primary)`, `var(--grad-nrb)`, `var(--radius-card)`) or the `.t-*` text helpers. For dark mode, set `data-theme="dark"` on `<html>` or add `class="theme-dark"` to a container.

To use a component in a card or kit, load `_ds_bundle.js` and read it off the namespace:

```js
const { Button, ExamHeroCard } = window.LoksewaITOfficerDesignSystem_63ee15;
```
