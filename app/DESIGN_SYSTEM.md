# Indigo Scholar — Design System

Implementation reference for the Todo app. **This document is the contract.** Every value here is
literal and lifted from source — use it exactly rather than approximating.

**Source of truth:**
- Tokens — `src/styles/{colors,typography,spacing,fonts,base}.css` (byte-identical copies of
  `project/_ds/loksewa-it-officer-design-system-63ee150e-…/tokens/`)
- Components — `src/ds/*.tsx`, ported from `project/_ds/…/_ds_bundle.js`
- App layout — `project/Todo App.dc.html` (the design prototype)

---

## Ground rules

Read these before writing a single line of CSS.

1. **Never invent a color.** Only the tokens listed in §1 exist. No raw hex, no `rgb()`, no
   `--color-*` (that namespace is not defined anywhere — it was a past bug, see §5).
2. **Never hardcode a spacing or radius value** where a token exists. Use `var(--radius-card)`, not `22px`.
3. **Dark mode is free if you use tokens.** The theme is `data-theme="dark"` on `<html>`; every color
   token is redefined there. If you write a literal color, dark mode breaks and nothing warns you.
4. **Do not edit the five token CSS files.** They're byte-identical to the design-system source so a
   future DS update is a clean copy. App-specific additions go in the marked block at the end of
   `colors.css`.
5. **Do not edit `src/ds/*.tsx`.** All nine match the bundle. They are the vocabulary; build with them.
6. Icons are **Material Symbols Rounded**. Any icon span needs `className="material-symbols-rounded"` —
   without it you render the literal text `"work"` instead of a glyph.

---

## 1. Tokens

### Brand core

| Token | Value | Use |
|---|---|---|
| `--indigo` | `#4C5FD5` | brand primary |
| `--indigo-light` | `#8E9BFF` | primary on dark; link hover; toast action |
| `--amber` | `#FFB020` | secondary / accent |
| `--amber-deep` | `#B97800` | secondary on light surfaces; **due-today** |
| `--green` | `#2BB673` | success; completed |
| `--red` | `#E5484D` | error; overdue; urgent priority |
| `--orange` | `#F2994A` | high priority |

### Project gradients

| Token | Value |
|---|---|
| `--accent-nrb-a` / `-b` | `#5C6BF5` / `#8E5CF7` |
| `--accent-p1-a` / `-b` | `#13B6A0` / `#1FA2C8` |
| `--accent-p2-a` / `-b` | `#F0526B` / `#F0883E` |
| `--grad-nrb` | `linear-gradient(120deg, var(--accent-nrb-a), var(--accent-nrb-b))` |
| `--grad-p1` | `linear-gradient(120deg, var(--accent-p1-a), var(--accent-p1-b))` |
| `--grad-p2` | `linear-gradient(120deg, var(--accent-p2-a), var(--accent-p2-b))` |

Gradients appear **only** as project identity inside a `GradientBadge`. Never as a page or card background.

### Color scheme — light (`:root`) and dark (`:root[data-theme="dark"]`)

| Token | Light | Dark |
|---|---|---|
| `--primary` | `#4C5FD5` | `#8E9BFF` |
| `--on-primary` | `#FFFFFF` | `#0A1240` |
| `--primary-container` | `#DDE1FF` | `#293178` |
| `--on-primary-container` | `#101A52` | `#DDE1FF` |
| `--secondary` | `#B97800` | `#FFB020` |
| `--on-secondary` | `#FFFFFF` | `#3A2600` |
| `--tertiary` | `#2BB673` | `#2BB673` |
| `--error` | `#E5484D` | `#E5484D` |
| `--background` | `#F7F8FC` | `#0F1117` |
| `--on-background` | `#15171E` | `#E7E9EE` |
| `--surface` | `#FFFFFF` | `#171A22` |
| `--on-surface` | `#15171E` | `#E7E9EE` |
| `--surface-variant` | `#EEF0F6` | `#1F2430` |
| `--on-surface-variant` | `#565C68` | `#9AA3B2` |
| `--outline` | `#D3D7E0` | `#2C3340` |
| `--outline-variant` | `#E4E7EE` | `#2C3340` |

**`--background` is the page. `--surface` is a card.** Cards must use `--surface` or they vanish into
the page. `--surface-variant` is the sunken/tonal fill (search pill, inputs, subtask rows).

### Semantic aliases — prefer these in components

`--text-primary: var(--on-background)` · `--text-secondary: var(--on-surface-variant)` ·
`--text-on-accent: #FFFFFF` · `--surface-card: var(--surface)` ·
`--surface-sunken: var(--surface-variant)` · `--border-card: var(--outline)`

### Tints

| Token | Light | Dark |
|---|---|---|
| `--primary-tint` | `rgba(76,95,213,0.15)` | `rgba(142,155,255,0.20)` |
| `--green-tint` | `rgba(43,182,115,0.15)` | `rgba(43,182,115,0.20)` |
| `--red-tint` | `rgba(229,72,77,0.12)` | `rgba(229,72,77,0.18)` |
| `--amber-tint` | `rgba(255,176,32,0.15)` | `rgba(255,176,32,0.20)` |
| `--orange-tint` | `rgba(242,153,74,0.15)` | `rgba(242,153,74,0.20)` |

`--amber-tint` / `--orange-tint` are app additions (DS-1); the other three ship with the DS.

### Spacing — 4px grid

`--space-1:4px` · `--space-2:8px` · `--space-3:12px` · `--space-4:14px` (default card padding) ·
`--space-5:16px` (screen gutter) · `--space-6:18px` · `--space-7:20px` · `--space-8:24px` ·
`--space-10:32px` · `--screen-gutter:16px` · `--list-gap:14px`

### Radii — memorize these

| Token | Value | Applies to |
|---|---|---|
| `--radius-card` | `22px` | cards, modals |
| `--radius-tile` | `20px` | action tiles |
| `--radius-badge` | `14px` | gradient badge (but badge computes `size/3`) |
| `--radius-chip` | `12px` | chips, option rows, nav rows |
| `--radius-pill` | `999px` | pills, search bar, buttons, count chips |
| `--radius-bar` | `8px` | progress bars |

### Shadows

| Token | Value |
|---|---|
| `--shadow-card` | `0 1px 3px rgba(21,23,30,0.06), 0 1px 2px rgba(21,23,30,0.04)` |
| `--shadow-raised` | `0 4px 16px rgba(21,23,30,0.10)` |
| `--shadow-hero` | `0 8px 28px rgba(76,95,213,0.28)` |
| `--shadow-nav` | `0 -1px 0 var(--outline)` |

### Typography

`--font-sans: "Roboto", system-ui, -apple-system, "Segoe UI", sans-serif` · `--font-number: var(--font-sans)`

Weights: `--fw-normal:400` `--fw-medium:500` `--fw-semibold:600` `--fw-bold:700` `--fw-extra:800`
`--fw-black:900`

| Scale | Size / line / weight / tracking |
|---|---|
| display | 36 / 44 / 900 / -0.5px |
| headline-lg | 32 / 40 / 800 / -0.5px |
| headline-md | 26 / 32 / 800 / -0.4px |
| headline-sm | 24 / 32 / 700 / -0.3px |
| title-lg | 22 / 28 / 700 / -0.2px |
| title-md | 18 / 24 / 600 / 0 |
| title-sm | 15 / 20 / 600 / 0 |
| body-lg / md / sm | 16/24 · 14/21 · 12/18 |
| label-lg / md / sm | 14/600/0.1px · 12/500 · 11/500/0.4px uppercase |

Helper classes in `base.css`: `.t-display` `.t-headline-{lg,md,sm}` `.t-title-{lg,md,sm}`
`.t-body-{lg,md,sm}` `.t-label-{lg,md,sm}` `.t-number` `.t-muted`.

---

## 2. Components

All nine live in `src/ds/` and are styled with **inline style objects** referencing `var(--token)`.
Hover/press use imperative `onMouseEnter`/`onMouseDown` handlers. Import from the barrel:

```tsx
import { Button, Card, Chip, GradientBadge, Pill, ProgressBar, SectionLabel, StatBlock, Switch } from "../ds";
```

**Only the props listed are allowed** (enforced by `_adherence.oxlintrc.json`). `key`, `ref`,
`className`, `style`, `children` are always allowed.

### Button

| Prop | Type | Default |
|---|---|---|
| `variant` | `filled \| tonal \| outlined \| text \| destructive` | `filled` |
| `size` | `sm \| md \| lg` | `md` |
| `fullWidth` | `boolean` | `false` |
| `disabled` | `boolean` | `false` |
| `icon` | `ReactNode` | `null` |
| `onClick` | `() => void` | — |

Sizes: `sm` `padding:8px 16px; fontSize:13; minHeight:36` · `md` `padding:11px 24px; fontSize:14;
minHeight:44` · `lg` `padding:14px 28px; fontSize:15; minHeight:52`

| Variant | background | color | border |
|---|---|---|---|
| `filled` | `var(--primary)` | `var(--on-primary)` | none |
| `tonal` | `var(--primary-container)` | `var(--on-primary-container)` | none |
| `outlined` | transparent | `var(--primary)` | `1.5px solid var(--outline)` |
| `text` | transparent | `var(--primary)` | none |
| `destructive` | `var(--error)` | `#fff` | none |

Base: `display:inline-flex; align-items:center; justify-content:center; gap:8;
font-family:var(--font-sans); font-weight:600; letter-spacing:0.1px; border-radius:var(--radius-pill);
transition:filter .15s ease, transform .05s ease`.
States: hover `filter:brightness(0.95)`; press `transform:scale(0.98)`; disabled `opacity:0.38` +
`cursor:not-allowed` and no hover/press.

### Card

| Prop | Type | Default |
|---|---|---|
| `variant` | `surface \| sunken \| primary` | `surface` |
| `padding` | `number` | `16` |
| `onClick` | `() => void` | — |

| Variant | background | boxShadow |
|---|---|---|
| `surface` | `var(--surface-card)` | `var(--shadow-card)` |
| `sunken` | `var(--surface-variant)` | **none** |
| `primary` | `var(--primary-container)` | none |

`border-radius:var(--radius-card)`. Hover (only when `onClick` given) `filter:brightness(0.98)`.
**Exactly two registers exist: surface-with-shadow, or sunken-without.** Never a shadow on sunken.

### GradientBadge

| Prop | Type | Default |
|---|---|---|
| `icon` | `string` (glyph name) or `ReactNode` | — |
| `gradient` | `string` | `var(--grad-nrb)` |
| `size` | `number` | `44` |

Outer: `width/height:size; border-radius:Math.round(size/3); background:gradient;
display:inline-flex; align-items:center; justify-content:center; flex:none`.
Glyph (when `icon` is a string): `font-size:Math.round(size*0.55); color:#fff;
font-variation-settings:'FILL' 1; line-height:1`.

App sizes: **36** in the sidebar header, **28** for project rows.

### Pill

| Prop | Type | Default |
|---|---|---|
| `tone` | `neutral \| primary \| success \| error` | `neutral` |

| Tone | background | color |
|---|---|---|
| `neutral` | `var(--surface-variant)` | `var(--on-surface-variant)` |
| `primary` | `var(--primary-tint)` | `var(--primary)` |
| `success` | `var(--green-tint)` | `var(--green)` |
| `error` | `var(--red-tint)` | `var(--red)` |

`display:inline-flex; align-items:center; gap:5; padding:4px 10px;
border-radius:var(--radius-pill); font-size:12; font-weight:500; line-height:1.3`. No interactive states.

### Chip

| Prop | Type | Default |
|---|---|---|
| `selected` | `boolean` | `false` |
| `onClick` | `() => void` | — |
| `fullWidth` | `boolean` | `false` |

`display:inline-flex; align-items:center; gap:8; padding:9px 14px;
border-radius:var(--radius-chip); font-size:14; font-weight:500;
transition:background .15s ease, border-color .15s ease`.

| | unselected | selected |
|---|---|---|
| background | `var(--surface-variant)` | `var(--primary-container)` |
| color | `var(--on-surface-variant)` | `var(--on-primary-container)` |
| border | `1.5px solid transparent` | `1.5px solid var(--primary)` |

Selected also renders a leading `check` glyph at `font-size:18`, `'FILL' 1`.
The unselected border is **`transparent`, never `none`** — otherwise the chip shifts 3px when selected.

### Switch

| Prop | Type | Default |
|---|---|---|
| `checked` | `boolean` | `false` |
| `onChange` | `(next: boolean) => void` | — |
| `disabled` | `boolean` | `false` |

Track `width:52; height:32; border-radius:999`; unchecked `background:var(--surface-variant)` +
`2px solid var(--outline)`; checked `background:var(--primary)` + `2px solid var(--primary)`.
Thumb absolute, `top:50%; transform:translateY(-50%)`; unchecked `left:6; 14×14;
background:var(--on-surface-variant)`; checked `left:26; 20×20; background:var(--on-primary)`.
Transitions `left/width/height .18s ease`. Has `role="switch"` + `aria-checked`.

### SectionLabel

Only prop is `children`. `font-size:11; font-weight:500; letter-spacing:0.4px;
text-transform:uppercase; color:var(--on-surface-variant); padding:4px 0 2px 4px`.

**The only uppercase text in the app.** Used for "Projects" and "Tags".

### ProgressBar

| Prop | Type | Default |
|---|---|---|
| `value` | `number` **0..1** (clamped) | `0` |
| `label` | `string` | — |
| `color` | `string` | — |
| `height` | `number` | `8` |

`value` is a **fraction, not a percentage** — pass `0.42`, not `42`.

Fill color: `color` if given; else if `label` is set, the readiness ramp
(`>=0.7` → `--green`, `>=0.4` → `--amber`, else `--red`); else `--primary`.
**The ramp only applies in labelled mode.**

With `label`: a header row (`justify-content:space-between; margin-bottom:4`) with the label
(12/500 `--text-primary`) and `Math.round(v*100)%` (12/500 `--text-secondary`).
Track `height; border-radius:var(--radius-bar); background:var(--outline-variant); overflow:hidden`.
Fill `width:${v*100}%; transition:width .3s ease`.

### StatBlock

| Prop | Type | Default |
|---|---|---|
| `value` | `string \| number` | — |
| `label` | `string` | — |
| `color` | `string` | `var(--text-primary)` |

Column, centered. Value `font-size:24; font-weight:700; letter-spacing:-0.3px; color`.
Label `font-size:12; font-weight:500; color:var(--text-secondary); margin-top:2`.

> The local `src/ds/StatBlock.tsx` also supports a `tone` (`neutral|success|warning|error`) and `icon`
> prop beyond the bundle's API. `tone="warning"` consumes `var(--amber-tint)`.

---

## 3. Usage rules

From `project/_ds/…/readme.md` and `_adherence.oxlintrc.json`.

**Voice & casing.** Sentence case for all titles and buttons. The only uppercase is `SectionLabel`.
Buttons are verbs — "Add task", "Save", "Delete", not "OK"/"Submit". Tone is warm, plain, second-person.

**Emoji.** Only `👋` `🔥` `🎉`, never decorative, never in body copy. In this app the only emoji is the
`🔥` prefix on a non-zero day streak. No emoji-as-icon.

**Icons.** Material Symbols Rounded, filled (`'FILL' 1`). Almost always white inside a `GradientBadge`
or tinted inside a tonal chip — rarely bare. Never Unicode glyphs as icons.

**Cards.** Two registers only (see `Card`). Explicit don't: **no colored left-border accent cards.**

**Backgrounds.** Flat and tonal. No imagery, texture, or decorative gradients behind content.

**Selection & state.** Selection = 2px colored outline + tinted fill, *never* a shadow.
Press = slight scale-down. Hover = gentle brightness shift. Disabled = 38% opacity.

**Motion.** Subtle and functional — fades, expands, the switch thumb slide. No bounces, no looping
decoration, no parallax. The app's three keyframes live in `src/styles/global.css`:
`taskIn` (opacity + `translateY(-6px)`), `toastIn` (opacity + `translate(-50%,14px)`),
`modalIn` (opacity + `scale(0.96)`).

**Numbers are heroes** — big and heavy (`.t-number`, -1px tracking).

**Allowed props (lint-enforced):**

| Component | Props |
|---|---|
| Button | `children, variant, size, fullWidth, disabled, icon, onClick, style` |
| Card | `children, variant, onClick, padding, style` |
| Chip | `children, selected, onClick, fullWidth, style` |
| GradientBadge | `icon, gradient, size, style` |
| Pill | `children, tone, style` |
| SectionLabel | `children, style` |
| Switch | `checked, onChange, disabled` |
| ProgressBar | `value, label, color, height, style` |
| StatBlock | `value, label, color, style` |

Lint also bans, globally: raw hex colors, raw `px` literals in JS/JSX, and any `font-family` other than
Roboto / Roboto Mono. Import DS components from the barrel, never from a component file directly.

---

## 4. App-level patterns

These are **not** in the DS bundle — they come from `Todo App.dc.html` and are the most common source of
visual drift. Match them exactly.

### Layout shell

Root `min-height:100vh; display:flex; background:var(--background); color:var(--text-primary);
font-family:var(--font-sans); overflow:hidden`.
`<main>` `flex:1; min-width:0; display:flex; flex-direction:column; height:100vh; overflow:hidden`.
Scroll region `flex:1; overflow-y:auto; padding:20px 24px 100px`.

### Sidebar

Desktop: `position:relative; width:268px; flex:none; background:var(--surface);
border-right:1px solid var(--outline)`.
Mobile (<860px): `position:fixed; inset 0 auto 0 0; width:280px; z-index:40;
transform:translateX(-100%)` → `translateX(0)` when open, `transition:transform .22s ease`,
`box-shadow:0 0 0 1px var(--outline)`.
Scrim: `position:fixed; inset:0; background:rgba(0,0,0,0.4); z-index:30`.
Inner: `flex-direction:column; height:100%; padding:18px 14px; gap:2px; overflow-y:auto`.

Header: `GradientBadge icon="checklist" gradient="var(--grad-nrb)" size={36}` + "Tasks"
(`19px/800/-0.3px`), row `padding:4px 8px 16px; gap:10px`.

Nav row (smart views, Progress): `display:flex; align-items:center; gap:12px; padding:10px 12px;
border-radius:12px; cursor:pointer; font-size:14; font-weight:600`. Selected →
`background:var(--primary-container); color:var(--on-primary-container)`. Icon `font-size:20`.
Counts use a neutral `Pill`.

Smart views, in order: `all`/`inventory_2`/"All" · `today`/`today`/"Today" ·
`upcoming`/`date_range`/"Upcoming" · `overdue`/`warning`/"Overdue" · `completed`/`task_alt`/"Completed".

Project row: same but `padding:8px 12px`, a `GradientBadge size={28}`, name (`flex:1`, ellipsis),
count (`12px --text-secondary`), and a `close` delete button (`16px --text-secondary`).

Footer, above a `border-top:1px solid var(--outline); padding-top:10px`: Progress row (`insights`),
Dark-mode row (`dark_mode` + `Switch`), Export/Import buttons (`flex:1;
background:var(--surface-variant); border-radius:10px; padding:8px; font-size:12; font-weight:600`
with `download`/`upload` glyphs at 16px), a hidden `<input type="file" accept="application/json">`,
and a Shortcuts button (`keyboard`, `12px --text-secondary`).

### Topbar

`display:flex; align-items:center; gap:12px; padding:16px 24px;
border-bottom:1px solid var(--outline); flex-wrap:wrap`.
Title `22px/800/-0.3px`; beneath it the count label `12px var(--text-secondary); margin-top:2px`
("3 tasks" / "1 task").
Then a spacer (`flex:1`) and the right cluster (`gap:8px; flex-wrap:wrap`):

- Search pill: `background:var(--surface-variant); border-radius:999px; padding:9px 14px;
  min-width:200px; gap:8px`, an 18px `search` glyph in `--on-surface-variant`, and a borderless
  transparent input (`font-size:13`). Placeholder "Search tasks, notes, tags…".
- Sort `<select>`: `padding:9px 12px; border-radius:999px; border:1.5px solid var(--outline);
  background:var(--surface); font-size:13; font-weight:600`. Options: Manual order, Due date,
  Priority, Created date, Alphabetical.
- Filter and Select toggles: `padding:9px 14px; border-radius:999px; font-size:13; font-weight:600`,
  inactive `1.5px solid var(--outline)` on `--surface`, active `1.5px solid var(--primary)` on
  `--primary-container` with `--on-primary-container`. Glyphs `tune` and `checklist` at 18px.
- `<Button variant="filled">` with an 18px `add` glyph — label "Add task". **No FAB.**

### Filter panel (visible only when open)

`padding:14px 24px; background:var(--surface); border-bottom:1px solid var(--outline);
display:flex; flex-direction:column; gap:12px`.
Each group: a label `font-size:11; font-weight:600; color:var(--text-secondary);
text-transform:uppercase; letter-spacing:0.4px; margin-bottom:6px`, then a `Chip` row (`gap:6px; wrap`).
Groups: **Priority** (Low/Medium/High/Urgent — re-click clears), **Due** (Any date/Today/This
week/Overdue/No date), **Status** (Active/Completed/All — only for project views and smart `all`).
"Clear filters" is a `--primary` text button, `13px/600`, shown only when a filter is active.

### Task card

`display:flex; align-items:flex-start; gap:14px`, padding **12** compact / **16** comfortable.
Border `2px solid transparent` → selected `2px solid var(--primary)` → drag-over
`2px dashed var(--primary)`. Completed → `opacity:0.7`. List gap **8** compact / **14** comfortable.

- Toggle: `radio_button_unchecked` → `check_circle` at 24px. Unchecked uses the **priority color**;
  checked `--green` with `'FILL' 1`.
- In bulk mode the toggle is replaced by `check_box_outline_blank`/`check_box` at 22px
  (`--on-surface-variant` / `--primary`).
- Title `15px/600`; completed → `--text-secondary` + `line-through`.
- Notes preview `12px --text-secondary`, single line ellipsis, truncated at 90 chars + `…`.
- Meta row `gap:8px; wrap; margin-top:8px`: due label (12/600 + 14px `schedule` glyph), a 14px
  `repeat` glyph when recurring, priority pill (`11px/700; padding:2px 8px;
  border-radius:999px; background:var(--surface-variant)`, text in the priority color), project
  (8×8 dot `border-radius:3px` filled with the project gradient + name, `11px --text-secondary`),
  and tags (`11px/600 --primary` on `--primary-tint`, `padding:2px 8px; border-radius:999px`, `#tag`).
- Subtasks: `max-width:260px; margin-top:10px`, an 8px `ProgressBar`, then "{done} / {total} subtasks"
  at `11px --text-secondary`.
- Trailing `delete` button, 18px `--text-secondary`.

**Priority colors** — low `--on-surface-variant` · medium `--primary` · high `--orange` · urgent `--red`.
**Due colors** — overdue `--red` · today `--amber-deep` · otherwise `--text-secondary`; completed always
`--text-secondary`.

### Bulk actions bar

`display:flex; align-items:center; gap:10px; padding:10px 24px;
background:var(--primary-container); border-bottom:1px solid var(--outline); flex-wrap:wrap`.
"{n} selected" at `13px/700 var(--on-primary-container)`, spacer, then action buttons
(`background:var(--surface); border-radius:999px; padding:8px 14px; font-size:12; font-weight:700;
color:var(--on-primary-container)`): Complete · Move to… · Add tag · Delete
(`background:var(--error); color:#fff`) · Cancel (bare text in `--on-primary-container`).
Popovers: `position:absolute; top:calc(100% + 6px); background:var(--surface); border-radius:12px;
box-shadow:var(--shadow-raised); padding:6px; z-index:10`.

### Modal

Overlay `position:fixed; inset:0; background:rgba(15,17,23,0.45); z-index:50; display:flex;
align-items:center; justify-content:center; padding:20px`. Click the overlay to close; stop propagation
on the panel.
Panel `background:var(--surface); border-radius:22px; width:min(560px,100%); max-height:88vh;
overflow-y:auto; padding:24px; animation:modalIn .18s ease; box-shadow:var(--shadow-raised)`.
Header title `18px/800` + a 22px `close` button.
Title input `padding:12px 14px; border-radius:14px; border:1.5px solid var(--outline);
background:var(--surface-variant); font-size:16; font-weight:600`.
Notes textarea same but `font-size:14; resize:vertical; rows=3`.
Field labels `11px/600 uppercase --text-secondary; margin-bottom:5px`.
Selects/date/time inputs `padding:10px 12px; border-radius:12px; border:1.5px solid var(--outline);
background:var(--surface); font-size:13`.
Subtask rows `padding:6px 8px; border-radius:10px; background:var(--surface-variant); gap:8px` with an
18px checkbox glyph and a 16px `close`.
Footer: destructive Delete (edit mode only), spacer, `text` Cancel, `filled` Save (disabled when the
title is blank).

Smaller dialogs (confirm, shortcuts) use `width:min(380px,100%)` / `min(360px,100%)`, `padding:22px`,
`z-index:60`, title `17px/800`.

### Toast

`position:fixed; bottom:24px; left:50%; transform:translateX(-50%);
background:var(--on-background); color:var(--background); border-radius:14px; padding:12px 16px;
display:flex; align-items:center; gap:14px; box-shadow:var(--shadow-raised); z-index:70;
animation:toastIn .2s ease`.
Message `13px/600`. Action button `--indigo-light`, `13px/700`. Dismiss `close` at 16px, `opacity:0.6`.
**Auto-dismiss at 5500ms**; clear any pending timer when a new toast replaces it.

### Empty state

Centered column, `padding:60px 20px; gap:10px; color:var(--text-secondary)`: a 48px glyph in
`var(--outline)`, a title `16px/700 var(--text-primary)`, and a `13px` subtitle capped at
`max-width:320px`.

| View | Icon | Title | Subtitle |
|---|---|---|---|
| default | `inventory_2` | No tasks yet | Add your first task to get moving. |
| today | `today` | Nothing due today | Enjoy the clear schedule, or add something for today. |
| upcoming | `date_range` | Nothing coming up | Tasks due in the next 7 days will show up here. |
| overdue | `task_alt` | You're all caught up | No overdue tasks. Nice work. |
| completed | `task_alt` | No completed tasks yet | Finished tasks will appear here. |
| project | `folder_open` | This project is empty | Add a task to this project. |

### Breakpoint

**860px.** Below it: sidebar becomes a drawer, the topbar shows a hamburger. One breakpoint only.

---

## 5. Known pitfalls

1. **`--color-*` does not exist.** An earlier pass wrote all component CSS against `--color-bg`,
   `--color-text-primary`, `--color-primary`… — 13 variables, 129 references, **zero definitions**.
   CSS custom properties fail silently, so those rules did nothing and dark mode didn't work in the
   class layer. If you see `var(--color-` anywhere, it's a bug. Mapping:

   | Wrong | Right |
   |---|---|
   | `--color-bg` | `--background` |
   | `--color-bg-secondary`, `--color-bg-hover` | `--surface-variant` |
   | `--color-border` | `--outline` |
   | `--color-primary` | `--primary` |
   | `--color-primary-light` | `--primary-container` |
   | `--color-primary-dark` | `--on-primary-container` |
   | `--color-text-primary` | `--text-primary` |
   | `--color-text-secondary` | `--text-secondary` |
   | `--color-text-tertiary` | `--on-surface-variant` |
   | `--color-success` | `--green` |
   | `--color-warning` | `--amber-deep` |
   | `--color-error` | `--red` |

   Gate: `grep -rn 'var(--color-' src/` must return nothing.

2. **Don't double-wrap gradient tokens.** `Project.gradient` stores the **bare** key (`"nrb"`); resolve
   it at render as `` `var(--grad-${project.gradient})` ``. Storing `"var(--grad-nrb)"` *and* wrapping
   produces `var(--grad-var(--grad-nrb))`, which is invalid and silently renders nothing.

3. **Icon spans need `className="material-symbols-rounded"`.** Without it you get the literal word.
   Inside `GradientBadge`, pass the glyph name via the `icon` prop and let it handle this.

4. **`ProgressBar value` is 0..1**, not 0..100.

5. **A card on `--background` is invisible.** Cards are `--surface`.

6. **Verify in a browser.** Every value here compiles whether or not it's correct;
   `RB5_VERIFICATION_REPORT.md` marked the app "production ready" on compile-only evidence while the
   entire class-based style layer was inert. Render both themes before believing it works.
