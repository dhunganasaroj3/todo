# Sprint: "Indigo Parity" — make the app look like the design

**Duration:** 1 week
**Baseline:** the React + Vite + TypeScript app in `app/`, ported from `project/Todo App.dc.html`.
**Read first:** [`app/DESIGN_SYSTEM.md`](app/DESIGN_SYSTEM.md) — it holds every token, component
contract and layout value referenced below. Do not guess a value that document specifies.

## Why this sprint exists

The port's **logic is complete and faithful** — store, filtering, recurrence, stats, persistence all
match the prototype — and the app **builds clean** (`tsc -b` zero errors, `vite build` ~420ms).

But it was never rendered in a browser. `app/RB5_VERIFICATION_REPORT.md` marks everything
"PRODUCTION READY" while admitting every check was a code-read or compile check. Three defects survived:

1. **The styling layer is inert.** All 10 component CSS files + `App.css` were written against a
   `--color-*` variable namespace that **is not defined anywhere in the project** — 13 variables, 129
   references, zero definitions. CSS custom properties fail silently, so those rules do nothing:
   transparent backgrounds, fallback-black text, and **no dark-mode response in the class layer at all.**
2. **Structural divergence.** `Sidebar`, `Topbar` and `FilterBar` were reinvented — native `<select>`s
   where the prototype uses `Chip` rows, a floating FAB where it has an "Add task" button in the topbar,
   and a sidebar missing its Progress row, Dark-mode switch, Export/Import and Tags section.
3. **Dead features.** Seven store actions have zero UI callers. `ConfirmDialog` is exported but never
   imported. The toast array can never be filled — `setToasts` is only ever called with a *filter*.

**Goal:** the app renders exactly like the prototype, in both themes, with every prototype feature reachable.

This sprint is **UI wiring and CSS only.** No new business logic — the store already has everything.

---

## Tasks

| ID | Task | Size | Done when |
|----|------|------|-----------|
| **DS-1** | Add missing color tokens | S | `--amber-tint` + `--orange-tint` exist light+dark |
| **DS-2** | Kill the `--color-*` namespace | L | `grep -rn 'var(--color-' src/` returns nothing |
| **DS-3** | Write `app/DESIGN_SYSTEM.md` | M | ✅ **done** — token ref, 9 contracts, rules, patterns |
| **DS-4** | Rebuild `Sidebar` | M | Pill counts, gradient badges, Tags, Progress, Switch, Export/Import |
| **DS-5** | Rebuild `Topbar` | M | Count label, search pill, sort select, Filter/Select toggles, Add task button; FAB gone |
| **DS-6** | Rebuild `FilterBar` as chip rows | M | Priority/Due/Status `Chip` rows, collapsible, Clear filters |
| **DS-7** | Extract `BulkActionsBar` | S | Own file, on `--primary-container`, 5 actions |
| **DS-8** | Wire toasts + undo | M | Complete/delete/bulk/import all toast with working Undo |
| **DS-9** | Wire export / import / sort / density | M | Export downloads, import validates, sort reorders |
| **DS-10** | Drag-reorder | S | Draggable only when `sort==='manual'`; order persists |
| **DS-11** | Use `ConfirmDialog` | S | Bulk + project delete route through it |
| **DS-12** | Mobile drawer | S | <860px drawer + scrim; hamburger toggles |
| **DS-13** | Verify in browser | M | Both themes; checklist passes |

**Order matters: do DS-1 and DS-2 first.** Everything visual depends on them.

---

## Task detail

### DS-1 — Add missing color tokens · S

`src/styles/colors.css`. `src/ds/StatBlock.tsx:30` already consumes `--amber-tint`, which doesn't exist.

Append an **app-additions block** (keep it clearly marked — the rest of the file must stay byte-identical
to the DS source so a future DS update is a clean copy):

- light `:root` → `--amber-tint: rgba(255,176,32,0.15)`, `--orange-tint: rgba(242,153,74,0.15)`
- `:root[data-theme="dark"]` → the same two at `0.20` alpha

**Done when:** both tokens resolve in both themes; `StatBlock tone="warning"` shows an amber wash.

### DS-2 — Kill the `--color-*` namespace · L

**The load-bearing task.** 11 files: the 10 in `src/styles/components/` and `src/App.css`.

Apply this mapping, then confirm no `--color-*` survives:

| Old (undefined) | New (real token) |
|---|---|
| `--color-bg` | `--background` |
| `--color-bg-secondary` | `--surface-variant` |
| `--color-bg-hover` | `--surface-variant` |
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

Reference counts (for checking you got them all): `TaskModal.css` 23 · `TaskCard.css` 21 ·
`Topbar.css` 14 · `FilterBar.css` 14 · `Toast.css` 13 · `Sidebar.css` 13 · `StatsView.css` 9 ·
`ConfirmDialog.css` 8 · `TaskList.css` 5 · `ShortcutsDialog.css` 5 · `App.css` 4.

**Watch for:** a mechanical replace is not enough. Any **card** surface that ended up as `--background`
must become `--surface`, or cards stay invisible against the page. Check each rule reads sensibly.

**Done when:** `grep -rn 'var(--color-' src/` prints nothing, and every screen has visible surfaces,
borders and text in both themes.

### DS-4 — Rebuild `Sidebar` · M

`src/components/Sidebar.tsx` + `src/styles/components/Sidebar.css`. Prototype lines 37–115; values in
DESIGN_SYSTEM.md §4 → *Sidebar*. **Rewrite, don't patch** — the current structure is too different.

Top to bottom: header badge + "Tasks" · five smart views with neutral `Pill` counts ·
`SectionLabel` "Projects" + project rows (`GradientBadge size={28}`, name, count, delete) ·
inline add-project input (Enter commits) · `SectionLabel` "Tags" + `Chip`s (only when tags exist) ·
spacer · footer: Progress row, Dark-mode row + `Switch`, Export/Import, hidden file input, Shortcuts.

**Fix two live rendering bugs while here:**

- **Gradient double-wrap.** `Sidebar.tsx:68` renders `` `var(--grad-${project.gradient})` `` but
  `seedProjects()` already stores the full `"var(--grad-nrb)"` → `var(--grad-var(--grad-nrb))`, invalid,
  so **seeded project badges have no gradient**. Meanwhile `addProject` stores the bare `"nrb"`, which
  works — the two paths disagree. **Normalize on the bare form** (`"nrb"`, `"p1"`, `"p2"`) in
  `src/lib/todo.ts` `seedProjects()`, and resolve to `var(--grad-…)` only at render.
- **Missing glyph class.** `:69` prints `{project.icon}` bare, so it renders the literal text "work".
  Pass the glyph through `GradientBadge`'s `icon` prop.

Also accept `isOpen` / `onClose` props — `App.tsx` tracks `sidebarOpen` but the sidebar ignores it (DS-12).

**Done when:** counts sit in pills, project badges show gradients **and glyphs**, tags appear when
present, the Switch flips the theme, and Export/Import/Shortcuts are all reachable.

### DS-5 — Rebuild `Topbar` · M

`src/components/Topbar.tsx` + CSS. Prototype lines 118–151; §4 → *Topbar*.

Hamburger (mobile only) · title block (`viewTitle` 22/800 + count label "3 tasks"/"1 task") · spacer ·
search pill · sort `<select>` (Manual order / Due date / Priority / Created date / Alphabetical) ·
Filter toggle (`tune`) · Select toggle (`checklist`) · `<Button variant="filled">` + `add` → "Add task".

Toggles flip to `--primary-container` + `1.5px solid var(--primary)` when active. The Filter toggle also
reads active when any filter is set, not just when the panel is open.

**Remove the FAB** — delete `.fab-create-task` from `App.tsx` and `App.css`. The prototype has no FAB.
Drop the placeholder `more_vert` button; it does nothing.

Title text: smart views → All tasks / Today / Upcoming / Overdue / Completed; project → its name;
stats → "Progress".

**Done when:** the header matches the prototype, sort visibly reorders, and no FAB remains.

### DS-6 — Rebuild `FilterBar` as chip rows · M

`src/components/FilterBar.tsx` + CSS. Prototype lines 153–185; §4 → *Filter panel*.

Replace all four native `<select>`s with `Chip` rows. Three groups — Priority (re-click clears), Due,
Status (only for project views and smart `all`) — plus a `--primary` text "Clear filters" when a filter
is active. The panel renders **only when `filterOpen`** (state lives in `App.tsx`, toggled from the
topbar); it is not always-visible as it is today.

**Done when:** chips toggle and filter, Status hides on the views that don't use it, Clear filters resets
priority/tag/due but leaves status.

### DS-7 — Extract `BulkActionsBar` · S

Create `src/components/BulkActionsBar.tsx`, move the inline bulk markup out of `TaskList.tsx`
(~lines 68–95, plus `toggleSelectAll` / `handleDeleteSelected` / `handleCompleteSelected`), export from
`src/components/index.ts`, render from `App.tsx` above the content when a selection exists.
Styling in §4 → *Bulk actions bar*. Actions: Complete · Move to… (project dropdown) · Add tag (popover
input, Enter commits) · Delete (`--error`) · Cancel.

**Done when:** the bar sits on `--primary-container`, all five actions work, and `TaskList` no longer
owns bulk UI.

### DS-8 — Wire toasts + undo · M

Nothing can currently show a toast. In `App.tsx` add:

```
showToast(message: string, actionLabel?: string, onAction?: () => void)
```

Set state, auto-clear after **5500ms**, clear any prior timer when replacing, clear on unmount.

Wire: complete → `"{title} completed"` + Undo · delete → `"{title} deleted"` + Undo · bulk complete →
`"{n} tasks completed"` · bulk delete → `"{n} tasks deleted"` + Undo · bulk move → `"{n} tasks moved"` ·
bulk tag → `"Tag added to {n} tasks"` · import → `"Data imported"` / `"Import failed — invalid file"`.

Undo semantics from the prototype — prefer these over the store's global `undo()`:
- **delete** restores the task at its **original index**, not appended
- **completing a recurring task** spawns the next instance; Undo must remove that spawned task too

**Done when:** each action above raises a toast, Undo restores exactly the prior state, and toasts
self-dismiss at 5.5s.

### DS-9 — Wire export / import / sort / density · M

All four already exist in the store with zero UI callers.

- **Export** — `JSON.stringify({tasks, projects}, null, 2)` → Blob → temporary anchor with
  `download="todo-export.json"` → click → `revokeObjectURL`.
- **Import** — `FileReader` → `JSON.parse` → require `Array.isArray(parsed.tasks)` or throw → keep
  existing projects if absent → toast on both paths → **reset `e.target.value`** so re-importing the
  same file fires again.
- **Sort** — topbar `<select>` → `actions.setSort`, persisted.
- **Density** — `comfortable | compact` drives card padding 16/12 and list gap 14/8.

**Done when:** export downloads valid JSON, re-import round-trips, a junk file toasts the failure without
corrupting state, and sort/density visibly change the list.

### DS-10 — Drag-reorder · S

Task cards get `draggable={sort === 'manual'}` plus `onDragStart` / `onDragOver` (must
`preventDefault`) / `onDrop` / `onDragEnd`. On drop: splice from→to, reassign `order = index`, persist.
Drag-over row shows `2px dashed var(--primary)`. **Disabled under every other sort** — reordering a
sorted list is meaningless.

**Done when:** reordering works under Manual order, survives reload, and cards aren't draggable under
other sorts.

### DS-11 — Use `ConfirmDialog` · S

`src/components/ConfirmDialog.tsx` is complete but never imported. Route through it:

- bulk delete → "Delete {n} tasks?" / "This can be undone right after with the Undo toast."
- project delete → "Delete project "{name}"?" / "Its tasks will move to no project."

**Done when:** both destructive paths show the styled dialog and `grep -rn 'window.confirm' src/` is empty.

### DS-12 — Mobile drawer · S

Breakpoint **860px**. Below it the sidebar is `position:fixed; width:280px; z-index:40`, sliding
`translateX(-100%)` → `0` with `transition:transform .22s ease`, over a
`rgba(0,0,0,0.4)` scrim at `z-index:30`. Close on scrim click **and** on navigation. Hamburger shows only
below the breakpoint. `App.tsx` already holds `sidebarOpen` — pass it down (DS-4).

**Done when:** the drawer opens/closes from the hamburger and scrim, and the desktop layout is unchanged
above 860px.

### DS-13 — Verify in browser · M

The real gate. See **Verification** below. No task counts as done on a compile alone.

---

## Behaviors that must survive

Regression list — check these after DS-2 and again at DS-13:

recurrence spawn-on-complete · undo for complete / delete / bulk-delete · drag only when
`sort==='manual'` · overdue (red) and due-today (amber) coloring · streak calculation ·
search across title + notes + tags · persist on every mutation · shortcuts `N` `/` `?` `Esc` ·
mobile drawer under 860px · import validation + failure toast.

---

## Files

**Create** — `app/DESIGN_SYSTEM.md` ✅ · `app/src/components/BulkActionsBar.tsx`

**Rewrite** — `src/components/{Sidebar,Topbar,FilterBar}.tsx` · all 10
`src/styles/components/*.css` · `src/App.css`

**Edit** — `src/styles/colors.css` (DS-1) · `src/App.tsx` (toasts, ConfirmDialog, drawer, remove FAB) ·
`src/components/{TaskList,TaskCard,TaskModal,StatsView}.tsx` · `src/lib/todo.ts` (gradient normalization only)

**Do not touch** — `src/ds/*` (all 9 match the bundle) · `src/hooks/useTodoStore.ts` ·
`src/lib/storage.ts` · `src/types.ts` · `src/styles/{colors,typography,spacing,fonts,base}.css` beyond
the DS-1 additions block

## Reuse — do not rewrite these

`src/lib/todo.ts` already provides `uid`, `todayStr`, `addDaysStr`, `addMonthsStr`, `computeNextDue`,
`formatDueLabel`, `PRIORITY_META` / `_ORDER` / `_KEYS`, `seedProjects`, `seedTasks`, `sortTasks`,
`getFilteredTasks`, `getStats` — all ported verbatim and correct.
`useTodoStore` already exposes every action this sprint needs, including the seven currently unwired.
All nine `src/ds/` components already match `_ds_bundle.js`.

---

## Verification

**Gates (must pass before DS-13):**

```bash
cd app
npm run build                    # tsc -b clean, vite build succeeds
grep -rn 'var(--color-' src/     # must print NOTHING            (DS-2)
grep -rn 'window.confirm' src/   # must print NOTHING            (DS-11)
grep -rn 'fab-create-task' src/  # must print NOTHING            (DS-5)
```

**Browser pass** — `npm run dev`, then in **both light and dark**:

- [ ] No transparent or unstyled regions; cards visibly separate from the page
- [ ] Dark-mode `Switch` flips every surface, border and text color
- [ ] Sidebar: counts in pills; project badges show **gradients and glyphs** (not the words "work"/"person")
- [ ] Topbar: "Add task" button present, no FAB; sort select reorders
- [ ] Filter panel: chip rows toggle and filter; "Clear filters" appears and clears
- [ ] Complete a task → toast + Undo restores it
- [ ] Delete a task → Undo restores it **at the same position**
- [ ] Complete a recurring task → next instance at the right date; Undo removes the spawned one
- [ ] Select mode → bulk bar → Delete → ConfirmDialog → toast + Undo
- [ ] Export downloads valid JSON; re-import round-trips; a junk file toasts "Import failed"
- [ ] Manual order: drag to reorder; reload preserves it
- [ ] Below 860px: drawer + scrim; above: static sidebar
- [ ] Shortcuts: `N` new task, `/` focus search, `?` shortcuts panel, `Esc` closes

Screenshot light + dark at desktop and mobile widths and compare against DESIGN_SYSTEM.md §4 values.

## Risks

- **DS-2 is highest-value and highest-risk** — 129 substitutions across 11 files, and a wrong mapping
  fails *silently* (it renders, it just looks wrong). Do it in one pass, then read every changed rule.
- **DS-4/5/6 are rewrites, not tweaks.** Editing in place will fight the existing markup. Rewrite each
  component together with its CSS file.
- Keep the five token CSS files byte-identical to the DS source; confine additions to the DS-1 block.
- **`RB5_VERIFICATION_REPORT.md` is unreliable on UI claims** (its own caveat: no browser testing). It
  lists `BulkActionsBar` as complete though the file doesn't exist, and `ConfirmDialog`/`Toast` as
  working though neither is reachable. Don't cite it as evidence anything renders.

---
---

# Backlog — next sprint: "Beyond the Board"

*Preserved from the previous SPRINT.md. These add capability the prototype does **not** have and assume
Indigo Parity has landed. Sequence **TB-2 / TB-3 / TB-6 first** — they introduce a server and auth, the
largest risk.*

| ID | Task | Size | Done when |
|----|------|------|-----------|
| **TB-1** | PWA + offline install | M | App installs to home screen and launches offline with data intact |
| **TB-2** | Cloud sync backend | L | Two browsers converge on the same task list after independent edits |
| **TB-3** | Accounts & auth | M | Signing in on device B shows device A's tasks |
| **TB-4** | Due-date reminders / notifications | M | A task due in 1 minute fires a notification |
| **TB-5** | Recurring-task engine upgrade | S | "Every 2 weeks" spawns the next instance correctly |
| **TB-6** | Shared projects / collaboration | L | An invited collaborator sees and edits a shared project |
| **TB-7** | Command palette + NL quick-add | M | "Pay rent tomorrow 5pm #home !high" creates a correct task |
| **TB-8** | Insights dashboard v2 | S | 30-day completion-trend chart renders in light + dark |

- **TB-1** — Manifest + service worker (`vite-plugin-pwa`), icon from the `--grad-nrb` badge, offline
  asset caching. Keep `localStorage` as the offline store. Note: the app currently pulls Roboto and
  Material Symbols from the Google Fonts CDN — **self-host both** or offline mode renders unstyled.
- **TB-2** — Supabase or a small Node/Express + SQLite service exposing `tasks` / `projects`. Client
  `syncEngine` reconciling local ↔ remote, last-write-wins on a new `updatedAt` per record.
- **TB-3** — Email magic-link or OAuth. Anonymous local mode keeps working and migrates local data into
  the account on first sign-in.
- **TB-4** — Web Notifications + service-worker scheduled reminders for `dueDate`/`dueTime`. Per-task
  "remind me" toggle; respects recurrence.
- **TB-5** — Beyond daily/weekly/monthly: "every N days", weekday-only, custom RRULE-lite. Surface the
  next 3 occurrences in the task editor.
- **TB-6** — Invite a collaborator by email; shared list (real-time or polled); per-task assignee chip.
- **TB-7** — `Cmd/Ctrl-K` palette. Quick-add parses date, time, `#tag`, `!priority`.
  (Note: `ShortcutsDialog` already advertises a Cmd+K palette that doesn't exist — either build it here
  or remove that line during Indigo Parity.)
- **TB-8** — Completion trend (30 days), per-tag breakdown, overdue rate. Reuse `ProgressBar` /
  `StatBlock`; follow the `dataviz` skill for charts.

**Stretch:** calendar view · iCal export · email digest of today's tasks.

**Constraints:** everything must degrade gracefully to offline-only — the app keeps working with no
network and no account. All new UI uses Indigo Scholar tokens and components.

## Engineering backlog

Not blocking parity, worth doing before the app grows:

- **No test or lint infrastructure at all** — no vitest, jest, playwright, ESLint or Prettier, and zero
  test files. Greenfield. At minimum: vitest + `@testing-library/react`, and unit tests over the pure
  helpers in `src/lib/todo.ts` (`computeNextDue`, `sortTasks`, `getFilteredTasks`, `getStats`), which are
  the highest-value, easiest-to-cover logic in the codebase.
- **Re-render cost** — the whole `store` object is passed to every component and `actions` is a fresh
  object each render, so `useMemo`/`useCallback` deps on it never hold and the tree re-renders on every
  keystroke. Harmless at six seed tasks; split state/actions into contexts or memoize `actions` before
  the list gets long.
- `tsconfig.json` is a single flat config but `build` runs `tsc -b`; `vite.config.ts` is excluded from
  typechecking via `include: ["src"]`.
- `src/components/index.ts` exports `ConfirmDialog`, which nothing imports (DS-11 fixes the cause).
