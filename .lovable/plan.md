# Three-Theme Architectural Rebuild

This is not a color swap. Each theme becomes its **own site** — different page architecture, navigation model, grid, type system, and motion language. Same underlying content (Mohammed Salah — Data Engineer & Analyst), three radically different premium experiences.

The current three themes (Swiss / Editorial / Craft) will be **replaced** by three sharper, more opinionated identities. Content stays; presentation is rebuilt per theme.

---

## Theme 1 — SWISS TERMINAL
*Institutional data-lab meets Bloomberg terminal*

- **Philosophy:** Information as infrastructure. Ruthless clarity, no ornament.
- **Layout:** Fixed left rail (contents index + live clock + status), main column is a strict 12-col hairline grid. No hero. Page opens on a **manifest sheet** (name, role, coordinates, index of works) like a technical document cover.
- **Navigation:** Vertical numbered index on the left (`01 MANIFEST / 02 PRACTICE / 03 SYSTEMS…`), current section highlighted by a filled square. No hamburger — the rail collapses to a numbered strip on mobile.
- **Grid:** 12 columns, 24px baseline, hairline dividers between every block.
- **Typography:** Neue Haas Grotesk / Inter Tight display, IBM Plex Mono for metadata. Massive numerals, small caps labels, tabular figures everywhere.
- **Motion:** None on scroll. Only cursor-driven crosshair, hover underline draw, and typewriter reveal on section titles.
- **Sections rebuilt as:**
  - Hero → **Manifest** sheet with document header
  - About → **Field notes** in two justified columns with drop cap
  - Skills → **Capability matrix** table (rows = domain, cols = proficiency bars)
  - Projects → **Ledger** — full-width rows with metric columns (year / stack / impact)
  - Experience → **Chronology** in a numbered vertical scale
  - Contact → **Dispatch** — form styled as a telex

## Theme 2 — EDITORIAL BROADSHEET
*Luxury print magazine, printed on cream*

- **Philosophy:** Slow reading. Confident whitespace. Every section is a **spread**, not a scroll block.
- **Layout:** Horizontal snap-scrolling **spreads** on desktop (one full viewport per spread, mouse-wheel translates X). Mobile falls back to vertical. Page numbers bottom-right, running header top.
- **Navigation:** Top rule with running head (`MOHAMMED SALAH — ISSUE 01`), page indicator bottom-right (`p. 03 / 07`), keyboard arrows + wheel + drag.
- **Grid:** Asymmetric magazine grid — 6-col with wide gutters, generous margins, pull quotes break the grid.
- **Typography:** Canela / Fraunces display for headlines (huge, tight leading), GT America / Inter for body, italic captions.
- **Motion:** Horizontal parallax between spreads, image mask reveals, a slow ken-burns on portrait, text arrives with slight blur-in.
- **Sections rebuilt as:**
  - Hero → **Cover spread** with masthead, issue number, oversized name set as a headline
  - About → **Feature article** with drop cap, marginalia, pull quote
  - Projects → each project = a **magazine spread** with full-bleed image left, article right
  - Skills → **Index page** listing capabilities editorially
  - Experience → **Timeline as a printed résumé column**
  - Contact → **Colophon** page

## Theme 3 — KINETIC OS
*An operating system disguised as a portfolio — modular, live, responsive*

- **Philosophy:** The portfolio behaves like an app surface. Draggable / focusable panels, keyboard shortcuts, live status.
- **Layout:** **Bento OS canvas.** A tiled grid of "windows" (About, Skills, Projects, Now Playing, Uptime, Contact). Clicking a tile **expands it into a full workspace** with a back chip. No traditional scroll story.
- **Navigation:** Top **command bar** (⌘K style) with `about / work / systems / contact / theme`, plus a persistent status strip along the bottom (time, location, uptime, current focus).
- **Grid:** Bento — mixed tile sizes (1x1, 2x1, 2x2, 3x2) responsive.
- **Typography:** Space Grotesk display, JetBrains Mono UI chrome, Inter body inside tiles.
- **Motion:** Tile hover lift + inner shimmer, expand/collapse morph (shared layout ID), typing caret in command bar, ambient metric ticking.
- **Sections rebuilt as:**
  - Hero → **Home dashboard** with tiles: identity, availability, latest project, skills radar, contact CTA
  - About → expands from an "About" tile into a workspace with tabs
  - Skills → **radar chart** tile + capability chips
  - Projects → **launcher grid** of app-icon-style tiles; click opens a full project workspace
  - Experience → **activity log** panel
  - Contact → **quick command** panel with inline form

---

## Technical structure

- New folder `src/themes/` with one module per theme, each exporting a full `<ThemeLayout>` that owns its own Nav + section renderers.
  - `src/themes/swiss/SwissLayout.tsx` (+ SwissNav, SwissHero, SwissAbout, SwissSkills, SwissProjects, SwissExperience, SwissContact)
  - `src/themes/editorial/EditorialLayout.tsx` (+ horizontal-snap spreads)
  - `src/themes/kinetic/KineticLayout.tsx` (+ bento tiles, command bar, workspace expansion)
- `src/pages/Index.tsx` becomes a router: reads `useTheme()` and renders the matching layout. The old shared `Hero/About/Skills/…` components are retired from Index (kept on disk for reference until removal).
- `ThemeProvider` themes become `swiss | editorial | kinetic`.
- `src/index.css` gets three isolated token blocks (`html.swiss {…}`, `html.editorial {…}`, `html.kinetic {…}`) — each defines its **own** font stack, spacing scale, radii, shadow language, and background treatment. No shared component style leaks across themes.
- Fonts loaded in `index.html`: Inter Tight + IBM Plex Mono (Swiss), Fraunces + Inter (Editorial), Space Grotesk + JetBrains Mono (Kinetic).
- Content extracted once into `src/content/portfolio.ts` (name, role, about paragraphs, skills groups, projects list, experience, contact) so each theme renders the same source.

## Build order

1. Extract content to `src/content/portfolio.ts`.
2. Rebuild `ThemeProvider` + tokens in `index.css` (three isolated systems).
3. Ship **Swiss Terminal** end-to-end (fixed rail, manifest, ledger, matrix, chronology, dispatch).
4. Ship **Editorial Broadsheet** end-to-end (horizontal snap spreads, cover, article, project spreads, colophon).
5. Ship **Kinetic OS** end-to-end (command bar, bento dashboard, tile → workspace expansion, status strip).
6. Update `Navigation`'s theme toggle to cycle the three, mounted only where appropriate (each layout owns its nav; the toggle is a small floating control).
7. Retire the current shared section components from the render path.

## Out of scope

- No content rewrite. Copy stays factually identical; only presentation changes.
- No backend / data changes.
- Existing project data & assets (photo, CV pdf, project screenshots) reused as-is.

## What I need from you before I build

Answered inline below — pick and I start with Theme 1 (Swiss Terminal) immediately, then Editorial, then Kinetic.
