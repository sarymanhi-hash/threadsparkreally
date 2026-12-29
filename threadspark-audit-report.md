# Threadspark Visual-Design & UX Audit Report

- **Target URL:** `https://threadspark.dpdns.org/`
- **Audit Date:** December 16, 2026
- **Scope:** Live rendered desktop (`1440x900`), tablet (`768x1024`), and mobile (`390x844`) inspection across all 7 discovered routes plus 404, interactive probing, and DOM/contrast/accessibility diagnostics.

---

## 1. Executive Assessment

**Overall Visual Readiness Rating: Needs work**

Threadspark’s desktop marketing pages (`1440px`) look deliberate, cohesive, and clearly explain the product within five seconds, avoiding generic template tropes. However, a reviewer inspecting the site across viewports or clicking into the interactive `/studio` demo will hit two credibility-breaking defects right away: primary navigation vanishes completely at `768px` tablet width across every marketing page, and `/studio` exposes broken `"The"` faction badges on character cards, internal presenter coaching notes inside the Guided Tour, and clipped top-banner text at all three widths. Fixing those responsive breakpoints, `/studio` UI bugs, modal `<select>` clipping, and primary violet button contrast will bring the site up to a **Solid** bar.

---

## 2. Findings

### F-01 — Primary navigation disappears completely at `768px` tablet width
- **Page URL:** `https://threadspark.dpdns.org/`, `/platform`, `/use-cases`, `/about`, `/privacy`, `/terms`, and 404
- **Viewport:** `768x1024`
- **Severity:** **Critical**
- **Category:** Responsiveness & Navigation
- **What was observed:** At `768px`, the desktop pill `<nav>` (`Home`, `How it works`, `Who it’s for`, `About`, `Demo`) is hidden (`display: none`), while the mobile `"Toggle Menu"` hamburger button is also hidden (`0x0`). Only the logo and the two CTA buttons (`Try the demo`, `Join the design partner program`) remain in the header.
- **Evidence:**
  - [home_768_top.png](file:///C:/Users/ezwow/.gemini/antigravity/brain/3ea1c04f-0055-4c1e-b553-bc86ecbf14fe/screenshots/home_768_top.png) (header bar between logo and CTA buttons)
  - [platform_768_top.png](file:///C:/Users/ezwow/.gemini/antigravity/brain/3ea1c04f-0055-4c1e-b553-bc86ecbf14fe/screenshots/platform_768_top.png)
  - [use-cases_768_top.png](file:///C:/Users/ezwow/.gemini/antigravity/brain/3ea1c04f-0055-4c1e-b553-bc86ecbf14fe/screenshots/use-cases_768_top.png)
  - [about_768_top.png](file:///C:/Users/ezwow/.gemini/antigravity/brain/3ea1c04f-0055-4c1e-b553-bc86ecbf14fe/screenshots/about_768_top.png)
- **Why it matters to a reviewer:** Anyone viewing on a tablet, split-screen laptop window, or DevTools tablet preset is locked out of top-level navigation to `How it works`, `Who it’s for`, and `About`, making the responsive layout look untested.
- **Suggested fix:** Align the show/hide breakpoint classes on the desktop `<nav>` and mobile menu trigger so there is zero gap at `768px` (`md`): e.g., keep the hamburger button visible up to `lg:hidden` (matching `hidden lg:flex` on the desktop `<nav>`), or switch the desktop `<nav>` to `hidden md:flex` alongside `md:hidden` on the hamburger button while tightening header spacing so all items fit cleanly on one row.

### F-02 — `/studio` Character Dossiers cards render broken single-word `"The"` faction badges
- **Page URL:** `https://threadspark.dpdns.org/studio` (Character Dossiers view)
- **Viewport:** `1440x900` (data-driven across viewports)
- **Severity:** **Critical**
- **Category:** Imagery / Data Rendering & Credibility Signals
- **What was observed:** In the left character list, each card’s top-right faction badge renders only the first word of the faction string—displaying `"The"` on multiple distinct characters (`Marcus Thorne`, `Archon Corvus Malakar`, `Lysandra Locke`) instead of their actual factions (`THE MERIDIAN SCHOLASTICATE`, etc.).
- **Evidence:** [studio_dossiers_1440.png](file:///C:/Users/ezwow/.gemini/antigravity/brain/3ea1c04f-0055-4c1e-b553-bc86ecbf14fe/screenshots/studio_dossiers_1440.png) (left character selector cards showing `"The"` badges in the top-right corner of Marcus Thorne, Archon Corvus Malakar, and Lysandra Locke).
- **Why it matters to a reviewer:** Clicking `Character Dossiers` in the product demo and seeing three consecutive cards labeled `"The"` looks like an uncaught string-splitting bug in a mock dataset, directly undermining trust that the prototype is real and maintained.
- **Suggested fix:** Replace the first-word split badge logic with an explicit `shortFaction` field on each character record (e.g., `"Scholasticate"`, `"Directorate"`, `"Siphon Guild"`, `"Independent"`) and apply `whitespace-nowrap` with `max-w-[120px] truncate` if needed.

### F-03 — `/studio` Guided Tour exposes internal presenter notes and contradicts its tooltip step count
- **Page URL:** `https://threadspark.dpdns.org/studio` (Guided Tour overlay)
- **Viewport:** `1440x900`
- **Severity:** **High**
- **Category:** Credibility Signals & UX
- **What was observed:** Clicking `"Guided Tour"` opens a bottom walkthrough card showing **`1/4`** (`PRODUCT FEATURE TOUR`, steps `1`–`4`), whereas the `"Guided Tour"` button tooltip announces `"Launch 6-Step Presenter Guided Walkthrough"`. Inside `"Feature Walkthrough Details:"`, the panel displays internal speaker directions (`"Point to the 8 staged passes. Notice that Threadspark doesn't just embed text..."`).
- **Evidence:** [studio_guided_tour_1440.png](file:///C:/Users/ezwow/.gemini/antigravity/brain/3ea1c04f-0055-4c1e-b553-bc86ecbf14fe/screenshots/studio_guided_tour_1440.png) (bottom floating tour card: `1/4` badge, `Feature Walkthrough Details:` text, and `"Hide Notes"` toggle).
- **Why it matters to a reviewer:** Showing presenter-cue scripts (`"Point to..."`) and mismatched step counts (`6-Step` vs `1/4`) makes the live demo feel like an internal pitch harness accidentally left in production rather than a self-serve product preview.
- **Suggested fix:** Rewrite `"Feature Walkthrough Details:"` into direct user-facing explanations (remove `"Point to..."` cues and the `"Hide Notes"` presenter toggle, or gate presenter mode behind a query parameter) and align the tooltip with the actual `4-Step` tour length.

### F-04 — `/studio` top announcement banner truncates or clips at every viewport, and `768px` header/pills crush into wraps
- **Page URL:** `https://threadspark.dpdns.org/studio`
- **Viewport:** `1440x900`, `768x1024`, `390x844`
- **Severity:** **High**
- **Category:** Responsiveness & Layout
- **What was observed:**
  - At `1440px`, the top banner text truncates mid-word (`"...8 character dossier..."`) before the CTA button.
  - At `768px`, the `256px` sidebar remains pinned open beside the main pane (`506px` remaining), cutting the banner off at `"Preview using a sample story w"`, truncating the breadcrumb to `"Overv..."`, and forcing `"Guided Tour"` and `"SAMPLE MANUSCRIPT"` into cramped two-line pills.
  - At `390px`, the banner text clips past the right edge of the viewport (`"...for this demo"` cut off at the edge), and `"Inspect Flags"` wraps onto two lines inside its button.
- **Evidence:**
  - [studio_1440_top.png](file:///C:/Users/ezwow/.gemini/antigravity/brain/3ea1c04f-0055-4c1e-b553-bc86ecbf14fe/screenshots/studio_1440_top.png)
  - [studio_768_top.png](file:///C:/Users/ezwow/.gemini/antigravity/brain/3ea1c04f-0055-4c1e-b553-bc86ecbf14fe/screenshots/studio_768_top.png)
  - [studio_390_top.png](file:///C:/Users/ezwow/.gemini/antigravity/brain/3ea1c04f-0055-4c1e-b553-bc86ecbf14fe/screenshots/studio_390_top.png)
- **Why it matters to a reviewer:** The `/studio` demo is the single most important proof that Threadspark is a working product. Immediate text clipping on the very first line of the demo—and crushed tablet controls—detracts from perceived engineering polish.
- **Suggested fix:**
  1. Allow the top banner text to wrap cleanly (`whitespace-normal break-words min-w-0`) or shorten the mobile/tablet label so nothing clips off-screen or mid-word.
  2. Collapse the `/studio` sidebar into a drawer below `lg` (`1024px`) instead of only below `md` (`768px`) so `768px` gets full width, and add `whitespace-nowrap` to `"SAMPLE MANUSCRIPT"`, `"Guided Tour"`, and `"Inspect Flags"`.

### F-05 — Design Partner modal `<select>` fields clip option labels, and modal lacks keyboard/ARIA dialog behavior
- **Page URL:** `https://threadspark.dpdns.org/` (Design Partner Application modal, triggered site-wide)
- **Viewport:** `1440x900`
- **Severity:** **High**
- **Category:** Responsiveness, Interaction States & Accessibility Basics
- **What was observed:**
  1. In the 3-column row (`Primary Genre`, `Series Scale`, `Manuscript Words`), all three `<select>` values clip against the native chevron (`"Epic / High Fantas"`, `"2-3 Books (Trilog"`, `"100k – 250k word"`).
  2. The modal container lacks `role="dialog"` and `aria-modal="true"`, does not move focus inside when opened, and does not close on `Escape`.
  3. Chrome DevTools flagged 6 inputs missing `<label for>` associations and `id`/`name` attributes.
  4. The `"I am willing to test Threadspark..."` checkbox (`#feedbackCommitment`) is pre-checked by default.
- **Evidence:** [home_modal_1440.png](file:///C:/Users/ezwow/.gemini/antigravity/brain/3ea1c04f-0055-4c1e-b553-bc86ecbf14fe/screenshots/home_modal_1440.png) (3-column select row and checkboxes).
- **Why it matters to a reviewer:** The Design Partner form is the primary conversion/onboarding flow; clipped dropdown text and broken `Escape`/focus handling feel unfinished to a technical reviewer.
- **Suggested fix:** Stack the 3 `<select>` fields into `grid-cols-1 sm:grid-cols-2` (or widen the modal from `max-w-lg` to `max-w-2xl`) with `pr-8 text-ellipsis`, add `role="dialog" aria-modal="true"` with focus trap + `Escape` close handler, link `<label htmlFor>` + `id`/`name` to all 6 fields, and leave `#feedbackCommitment` unchecked by default.

### F-06 — Primary violet buttons and active pills fail WCAG AA text contrast (`4.23:1`)
- **Page URL:** All pages (`/`, `/platform`, `/use-cases`, `/studio`, `/about`, `/privacy`, `/terms`, 404)
- **Viewport:** All viewports (`1440px`, `768px`, `390px`)
- **Severity:** **High**
- **Category:** Color & Contrast
- **What was observed:** White text (`#ffffff`, `11px`–`14px`, weight `500`–`600`) placed on the primary violet background (`rgb(139, 92, 246)` / `#8b5cf6`) measures **4.23:1**, falling below the WCAG AA minimum of **4.5:1** for normal text. Affected elements include `"Try the demo"`, `"Join the design partner program"` in the `/studio` banner, `"Apply"`, active sample/audience tabs, active `/studio` sidebar items, and the 404 `"Return home"` button.
- **Evidence:**
  - [home_1440_top.png](file:///C:/Users/ezwow/.gemini/antigravity/brain/3ea1c04f-0055-4c1e-b553-bc86ecbf14fe/screenshots/home_1440_top.png)
  - [use-cases_1440_full.png](file:///C:/Users/ezwow/.gemini/antigravity/brain/3ea1c04f-0055-4c1e-b553-bc86ecbf14fe/screenshots/use-cases_1440_full.png)
  - [studio_1440_top.png](file:///C:/Users/ezwow/.gemini/antigravity/brain/3ea1c04f-0055-4c1e-b553-bc86ecbf14fe/screenshots/studio_1440_top.png)
  - [404_1440_top.png](file:///C:/Users/ezwow/.gemini/antigravity/brain/3ea1c04f-0055-4c1e-b553-bc86ecbf14fe/screenshots/404_1440_top.png)
- **Why it matters to a reviewer:** It is the primary accent color across every CTA on the site; darkening the button fill slightly keeps the exact purple aesthetic while meeting accessibility compliance.
- **Suggested fix:** Shift the primary button/active-pill fill from `#8b5cf6` (`violet-500`, `4.23:1`) to `#7c3aed` (`violet-600`, `5.70:1`) or `#6d28d9` (`violet-700`, `7.96:1`) with white text.

### F-07 — `/studio` Knowledge Graph overlaps node labels on desktop and wastes vertical space on mobile
- **Page URL:** `https://threadspark.dpdns.org/studio` (Knowledge Graph view)
- **Viewport:** `1440x900` and `390x844`
- **Severity:** **Medium**
- **Category:** Hierarchy, Layout & Imagery
- **What was observed:**
  - At `1440px`, SVG text labels (`Marcus Thorne`, `Elena Vance`, `The Glass Meridian`, `Ch 1: The Fracture`, `Imperial Archives`) overlap the bottom borders of the circular node glyphs, and the `NODE INSPECTOR` edge list on the right slices off the bottom item (`Ancestral Signet`) with no visible scrollbar indicator.
  - At `390px`, `"Story Relationship Map"` collides with `"14 Visible Nodes"` in the card header, and a large blank vertical gap appears inside the SVG canvas above the top nodes.
- **Evidence:**
  - [studio_graph_1440.png](file:///C:/Users/ezwow/.gemini/antigravity/brain/3ea1c04f-0055-4c1e-b553-bc86ecbf14fe/screenshots/studio_graph_1440.png)
  - [studio_graph_390.png](file:///C:/Users/ezwow/.gemini/antigravity/brain/3ea1c04f-0055-4c1e-b553-bc86ecbf14fe/screenshots/studio_graph_390.png)
- **Why it matters to a reviewer:** A knowledge graph is a signature visual asset; overlapping labels and an empty top canvas on mobile make the visualization look uncalibrated.
- **Suggested fix:** Increase label `dy` offset by `+8px`–`10px` below node circles with a subtle dark halo (`paint-order: stroke; stroke: #0b0d12; stroke-width: 3px`), fit the SVG `viewBox` tightly around node bounds on mobile (`aspect-[4/3]` instead of tall fixed height), stack or wrap `"14 Visible Nodes"` cleanly on `<640px`, and add bottom fade/scroll padding in `NODE INSPECTOR`.

### F-08 — `/about` desktop layout leaves large empty right-hand space and uses inconsistent `H2` sizes
- **Page URL:** `https://threadspark.dpdns.org/about`
- **Viewport:** `1440x900`
- **Severity:** **Medium**
- **Category:** Hierarchy, Layout & Consistency
- **What was observed:** Unlike `/`, `/platform`, and `/use-cases` (which center their hero headings and fill wide sections with balanced grids), `/about` left-aligns a narrow `max-w-3xl` block inside the wide `1440px` container, and places `"Company facts"` as a lone card in the left column of a 2-column grid—leaving the entire right half empty across the upper half of the page. Additionally, `H2` headings vary between `20px` (`Company facts`), `30px` (`What works today...`), and `24px` (`What to know...`, `How I work`).
- **Evidence:** [about_1440_full.png](file:///C:/Users/ezwow/.gemini/antigravity/brain/3ea1c04f-0055-4c1e-b553-bc86ecbf14fe/screenshots/about_1440_full.png)
- **Why it matters to a reviewer:** The sudden switch from centered editorial layout to an asymmetrical half-empty grid makes `/about` look unaligned with the rest of the site.
- **Suggested fix:** Either place the `"Why I'm building Threadspark"` narrative in the left column (`lg:col-span-7`) with `"Company facts"` as a paired sidebar card (`lg:col-span-5`), or center the `max-w-3xl` column (`mx-auto`) consistently and standardize section `H2` sizing (`30px`–`36px`) across the page.

### F-09 — Mobile tap targets fall below `44x44px` across header, `/studio` controls, 404 CTAs, and footer
- **Page URL:** All pages (`/`, `/platform`, `/use-cases`, `/studio`, `/about`, `/privacy`, `/terms`, 404)
- **Viewport:** `390x844`
- **Severity:** **Medium**
- **Category:** Responsiveness
- **What was observed:** At `390px`, the majority of interactive controls measure under `44px` in height (and/or width):
  - Marketing header: `"Toggle Menu"` (`36x36px`), `"Demo"` pill (`57.9x24px`), logo link (`218.3x32px`).
  - `/studio` mobile header & drawer: `"Toggle Navigation"` (`36x36px`), drawer close `X` (`24x24px`), top icon buttons (`35–39px x 25–27px`), `"Join the design partner program"` (`246.6x24px`), and all 7 sidebar nav items (`32–37.3px` tall).
  - 404 page: `"Return home"` (`276.7x40px`) and `"Demo"` (`276.7x41.3px`).
  - Marketing footer: all 7 links (`16–20px` tall).
- **Evidence:**
  - [home_390_top.png](file:///C:/Users/ezwow/.gemini/antigravity/brain/3ea1c04f-0055-4c1e-b553-bc86ecbf14fe/screenshots/home_390_top.png)
  - [home_390_full.png](file:///C:/Users/ezwow/.gemini/antigravity/brain/3ea1c04f-0055-4c1e-b553-bc86ecbf14fe/screenshots/home_390_full.png)
  - [studio_390_top.png](file:///C:/Users/ezwow/.gemini/antigravity/brain/3ea1c04f-0055-4c1e-b553-bc86ecbf14fe/screenshots/studio_390_top.png)
  - [404_390_full.png](file:///C:/Users/ezwow/.gemini/antigravity/brain/3ea1c04f-0055-4c1e-b553-bc86ecbf14fe/screenshots/404_390_full.png)
- **Why it matters to a reviewer:** On mobile, tiny `24px`–`36px` icon buttons and `16px`-tall footer links cause mis-taps, especially in `/studio` where three action icons sit closely together.
- **Suggested fix:** Set `min-h-[44px] min-w-[44px]` on all icon buttons (`Toggle Menu`, drawer `X`, `/studio` header icons) and `min-h-[44px]` on `/studio` sidebar items, 404 CTAs, and mobile footer links (via vertical padding `py-3`).

### F-10 — Missing ARIA roles/accessible names on custom interactive controls and skipped headings in `/studio`
- **Page URL:** `/`, `/platform`, `/use-cases`, `/studio`
- **Viewport:** All viewports
- **Severity:** **Medium**
- **Category:** Accessibility Basics
- **What was observed:**
  - Icon-only buttons in `/studio` (`Guided Tour`, `Reset`, `Present` on `390px`, plus the `24x24` mobile drawer close `X` and the two Project Settings toggle switches) lack `aria-label` (or `role="switch"` / `aria-checked`). The drawer close button has no accessible name (`""`) at all.
  - `"Toggle Menu"` on marketing pages lacks `aria-expanded` and `aria-controls`.
  - Interactive tab groups on `/` (sample manuscript tabs), `/platform` (4-step selector), and `/use-cases` (audience toggle) use plain `<button>` elements without `role="tablist"`, `role="tab"`, or `aria-selected`.
  - `/studio` skips heading levels in multiple views (`Overview`: `H1`→`H3`; `Character Dossiers`: `H1`→`H2`→`H4`; `Continuity Flags`: `H1`→`H3`→`H2`→`H4`).
- **Evidence:**
  - [home_1440_top.png](file:///C:/Users/ezwow/.gemini/antigravity/brain/3ea1c04f-0055-4c1e-b553-bc86ecbf14fe/screenshots/home_1440_top.png)
  - [platform_1440_top.png](file:///C:/Users/ezwow/.gemini/antigravity/brain/3ea1c04f-0055-4c1e-b553-bc86ecbf14fe/screenshots/platform_1440_top.png)
  - [use-cases_1440_full.png](file:///C:/Users/ezwow/.gemini/antigravity/brain/3ea1c04f-0055-4c1e-b553-bc86ecbf14fe/screenshots/use-cases_1440_full.png)
  - [studio_1440_top.png](file:///C:/Users/ezwow/.gemini/antigravity/brain/3ea1c04f-0055-4c1e-b553-bc86ecbf14fe/screenshots/studio_1440_top.png)
  - [studio_settings_1440.png](file:///C:/Users/ezwow/.gemini/antigravity/brain/3ea1c04f-0055-4c1e-b553-bc86ecbf14fe/screenshots/studio_settings_1440.png)
  - [studio_flags_1440.png](file:///C:/Users/ezwow/.gemini/antigravity/brain/3ea1c04f-0055-4c1e-b553-bc86ecbf14fe/screenshots/studio_flags_1440.png)
- **Why it matters to a reviewer:** Automated accessibility checks or keyboard/screen-reader spot-checks will immediately flag unlabeled switches, icon buttons, and out-of-order headings in `/studio`.
- **Suggested fix:** Add `aria-label` to every icon-only button and drawer close button, `role="switch" aria-checked` to Settings toggles, `aria-expanded` to mobile menu triggers, `role="tablist"`/`role="tab"`/`aria-selected` to tab controls, and normalize `/studio` headings to strict `H1`→`H2`→`H3` order.

### F-11 — Minor UI formatting, label wrapping, and button-vs-subtitle mismatches
- **Page URL:** `/studio` (Ingestion, Settings), `/platform`, and marketing header/footer
- **Viewport:** `1440x900`, `768x1024`, `390x844`
- **Severity:** **Low**
- **Category:** Consistency & Polish
- **What was observed:**
  1. `/studio` Document Ingestion renders `Genre:High Fantasy / Political Intrigue` without a space after the colon, and the `Document Intelligence` breadcrumb touches the `SHOWCASE:` pill (`0px` gap).
  2. `/studio` Project Settings subtitle states `"JSON/Markdown story bible export"`, while the action button only reads `"Export Story Bible (.json)"`.
  3. `/platform` `"See in the demo →"` wraps onto two lines inside the Flag #1 header (`1440px` & `390px`), and `"4. Style metrics"` card subtitle truncates with `...` at `390px`.
  4. On `390px` when the mobile menu opens, `"Demo"` appears simultaneously in the top bar pill, inside the nav list, and as `"Try the demo"` CTA below.
  5. At `768px`, the footer’s `Privacy ·` and `Terms` links wrap onto two separate lines (`Privacy ·` / `Terms`).
  6. The 404 page keeps the root `<title>` (`"Threadspark | Continuity tracking for series authors"`) instead of a 404 title.
- **Evidence:**
  - [studio_ingestion_1440.png](file:///C:/Users/ezwow/.gemini/antigravity/brain/3ea1c04f-0055-4c1e-b553-bc86ecbf14fe/screenshots/studio_ingestion_1440.png)
  - [studio_settings_1440.png](file:///C:/Users/ezwow/.gemini/antigravity/brain/3ea1c04f-0055-4c1e-b553-bc86ecbf14fe/screenshots/studio_settings_1440.png)
  - [platform_1440_full.png](file:///C:/Users/ezwow/.gemini/antigravity/brain/3ea1c04f-0055-4c1e-b553-bc86ecbf14fe/screenshots/platform_1440_full.png)
  - [platform_390_full.png](file:///C:/Users/ezwow/.gemini/antigravity/brain/3ea1c04f-0055-4c1e-b553-bc86ecbf14fe/screenshots/platform_390_full.png)
  - [home_390_menu_open.png](file:///C:/Users/ezwow/.gemini/antigravity/brain/3ea1c04f-0055-4c1e-b553-bc86ecbf14fe/screenshots/home_390_menu_open.png)
  - [home_768_full.png](file:///C:/Users/ezwow/.gemini/antigravity/brain/3ea1c04f-0055-4c1e-b553-bc86ecbf14fe/screenshots/home_768_full.png)
  - [404_1440_top.png](file:///C:/Users/ezwow/.gemini/antigravity/brain/3ea1c04f-0055-4c1e-b553-bc86ecbf14fe/screenshots/404_1440_top.png)
- **Why it matters to a reviewer:** Individually small, these details add up when a reviewer scrutinizes whether the product has been carefully QA’d.
- **Suggested fix:** Add a space (`Genre: High Fantasy...`) and `gap-3` between the `/studio` breadcrumb and `SHOWCASE:` bar; add a `.md` export button or update the Project Settings subtitle; apply `whitespace-nowrap shrink-0` to `"See in the demo →"` and `Privacy · Terms`; remove `truncate` on the `/platform` Step 4 subtitle on mobile; hide the top-bar `Demo` pill when the mobile menu is open; and set a 404-specific `<title>`.

---

## 3. Cross-Site Patterns

1. **Responsive breakpoint mismatch at `768px` (All marketing pages + 404):** Desktop `<nav>` hides above `768px` while the mobile drawer trigger hides at `768px`, leaving no header navigation (`F-01`), and footer `Privacy · Terms` wraps onto two lines (`F-11`).
   - **Single fix:** Align header breakpoints (`hidden lg:flex` + `lg:hidden`, or `hidden md:flex` + `md:hidden`) and add `whitespace-nowrap` to the footer legal row.
2. **Primary violet accent `#8b5cf6` with white text fails WCAG AA (`4.23:1`) across every page (`F-06`):**
   - **Single fix:** Update the primary violet token from `#8b5cf6` to `#7c3aed` (`5.70:1` contrast with `#ffffff`).
3. **Sub-44px mobile tap targets and missing ARIA states on custom UI controls (`F-09`, `F-10`):**
   - **Single fix:** Apply `min-h-[44px] min-w-[44px]` to mobile controls and add semantic ARIA attributes (`aria-expanded`, `aria-label`, `role="tablist"`/`role="tab"`, `role="switch"`) in shared UI primitives.

---

## 4. What Is Working Well

- **Five-second clarity & visual restraint:** The hero sections on `/`, `/platform`, and `/use-cases` pair crisp `Newsreader` display headings with clear `Inter` body text and dark obsidian surfaces (`#07080a`), immediately communicating what Threadspark does and what to click next ([home_1440_top.png](file:///C:/Users/ezwow/.gemini/antigravity/brain/3ea1c04f-0055-4c1e-b553-bc86ecbf14fe/screenshots/home_1440_top.png), [platform_1440_top.png](file:///C:/Users/ezwow/.gemini/antigravity/brain/3ea1c04f-0055-4c1e-b553-bc86ecbf14fe/screenshots/platform_1440_top.png)).
- **Zero console/network errors & zero layout shift:** All 7 routes loaded cleanly with `0` console errors, `0` failed requests, `0` broken assets, `CLS = 0`, and `Newsreader`, `Inter`, and `JetBrains Mono` web fonts loaded consistently.
- **High-contrast body/muted typography & semantic status badges:** Body text (`12.09:1`–`15.31:1`), muted text (`6.91:1`–`7.81:1`), and `"Working"` / `"In development"` badges (`8.09:1`–`10.55:1`) are easy to read and clearly distinguish shipped features from roadmap items ([home_1440_full.png](file:///C:/Users/ezwow/.gemini/antigravity/brain/3ea1c04f-0055-4c1e-b553-bc86ecbf14fe/screenshots/home_1440_full.png), [platform_1440_full.png](file:///C:/Users/ezwow/.gemini/antigravity/brain/3ea1c04f-0055-4c1e-b553-bc86ecbf14fe/screenshots/platform_1440_full.png)).
- **Functional client-side demo mechanics & genuine 404:** All 7 views and interactive filters inside `/studio` (`Document Ingestion` 8-stage inspector, `Style Metrics`, `Character Dossiers` filters, `Knowledge Graph` category filters, `Continuity Flags` filters, `Reset`) work smoothly without errors, and unknown routes return a genuine HTTP `404` with helpful navigation ([404_1440_top.png](file:///C:/Users/ezwow/.gemini/antigravity/brain/3ea1c04f-0055-4c1e-b553-bc86ecbf14fe/screenshots/404_1440_top.png)).
- **Visible keyboard focus outlines:** Desktop `Tab` navigation renders distinct focus rings on nav pills and hero CTAs ([home_focus_nav_1440.png](file:///C:/Users/ezwow/.gemini/antigravity/brain/3ea1c04f-0055-4c1e-b553-bc86ecbf14fe/screenshots/home_focus_nav_1440.png), [home_focus_cta_1440.png](file:///C:/Users/ezwow/.gemini/antigravity/brain/3ea1c04f-0055-4c1e-b553-bc86ecbf14fe/screenshots/home_focus_cta_1440.png)).

---

## 5. Prioritized Action Plan

### Critical Issues (Fix before submission)
1. **Restore `768px` header navigation** (`F-01`) — *High impact / Very low effort (single CSS breakpoint fix in shared header).*
2. **Fix `/studio` Character Dossiers `"The"` faction badges** (`F-02`) — *High impact / Low effort (update data field / remove first-word split).*

### High-Impact Improvements
3. **Darken primary violet button fill `#8b5cf6` → `#7c3aed` for WCAG AA contrast** (`F-06`) — *High impact / Very low effort (1-line token/class update).*
4. **Fix `/studio` Guided Tour presenter notes & `6-Step` vs `1/4` mismatch** (`F-03`) — *High impact / Low effort (copy/tooltip cleanup in tour component).*
5. **Fix `/studio` top banner clipping & `768px` sidebar breakpoint** (`F-04`) — *High impact / Low-medium effort (banner wrapping + `lg` drawer breakpoint).*
6. **Fix Design Partner modal `<select>` clipping, `<label>`/`id` attributes, `Escape`/focus trap, and pre-checked box** (`F-05`) — *High impact / Low-medium effort (modal layout + dialog accessibility).*

### Optional Enhancements
7. **Refine `/studio` Knowledge Graph label offsets & `390px` canvas aspect ratio** (`F-07`) — *Medium impact / Medium effort.*
8. **Balance `/about` desktop 2-column grid and standardize `H2` sizing** (`F-08`) — *Medium impact / Low effort.*
9. **Add ARIA attributes (`role="tab"`, `role="switch"`, `aria-label`, `aria-expanded`) and fix `/studio` heading order** (`F-10`) — *Medium impact / Low-medium effort.*
10. **Increase mobile tap targets to `>= 44x44px`** (`F-09`) — *Medium impact / Low effort.*
11. **Clean up minor formatting/wrap slips** (`Genre: High`, `See in the demo →`, `Privacy · Terms` `nowrap`, Settings `.md` export alignment, mobile menu `"Demo"` deduplication, 404 `<title>`) (`F-11`) — *Low impact / Very low effort.*

---

## 6. Coverage Log

- **Pages & Viewports Checked (all captured and inspected at `1440x900`, `768x1024`, and `390x844`, first-screen + full-page):**
  - `/` (`home_1440_top.png`, `home_1440_full.png`, `home_768_top.png`, `home_768_full.png`, `home_390_top.png`, `home_390_full.png`, plus `home_focus_nav_1440.png`, `home_focus_cta_1440.png`, `home_modal_1440.png`, `home_390_menu_open.png`)
  - `/platform` (`platform_1440_top.png`, `platform_1440_full.png`, `platform_768_top.png`, `platform_768_full.png`, `platform_390_top.png`, `platform_390_full.png`)
  - `/use-cases` (`use-cases_1440_top.png`, `use-cases_1440_full.png`, `use-cases_768_top.png`, `use-cases_768_full.png`, `use-cases_390_top.png`, `use-cases_390_full.png`)
  - `/studio` (`studio_1440_top.png`, `studio_1440_full.png`, `studio_768_top.png`, `studio_768_full.png`, `studio_390_top.png`, `studio_390_full.png`, plus interactive views `studio_ingestion_1440.png`, `studio_dossiers_1440.png`, `studio_graph_1440.png`, `studio_flags_1440.png`, `studio_settings_1440.png`, `studio_guided_tour_1440.png`, `studio_graph_390.png`)
  - `/about` (`about_1440_top.png`, `about_1440_full.png`, `about_768_top.png`, `about_768_full.png`, `about_390_top.png`, `about_390_full.png`)
  - `/privacy` (`privacy_1440_top.png`, `privacy_1440_full.png`, `privacy_768_top.png`, `privacy_768_full.png`, `privacy_390_top.png`, `privacy_390_full.png`)
  - `/terms` (`terms_1440_top.png`, `terms_1440_full.png`, `terms_768_top.png`, `terms_768_full.png`, `terms_390_top.png`, `terms_390_full.png`)
  - `/nonexistent-page-404` (`404_1440_top.png`, `404_1440_full.png`, `404_768_top.png`, `404_768_full.png`, `404_390_top.png`, `404_390_full.png`)
  - `/sitemap.xml` and `/robots.txt`: both returned HTTP `200` and listed the 7 routes above (under a `.workers.dev` origin).
  - All 59 named screenshots are saved in `C:\Users\ezwow\.gemini\antigravity\brain\3ea1c04f-0055-4c1e-b553-bc86ecbf14fe\screenshots\`.
- **Could Not Access or Test / Tool Limitations:**
  - Design Partner Application form submission and backend error/success responses were not triggered per the read-only audit constraint (client-side validation and disabled/enabled states were inspected without submitting data).
  - Authenticated or real manuscript upload/processing flows are not publicly exposed on the site; `/studio` runs on preloaded sample data (*The Glass Meridian*).
  - Because `/studio` uses a fixed `100vh` app shell with an internally scrollable `<main>` container, browser `fullPage` captures on `/studio` render only the visible viewport height (`900px`/`1024px`/`844px`) rather than the scrolled interior height.
- **Assumptions (`[ASSUMPTION]`):**
  - `[ASSUMPTION]` Reviewers evaluating the startup’s product readiness will test across at least desktop (`1440px`) and either tablet (`768px`) or mobile (`390px`), and will click through `"Try the demo"` (`/studio`) and `"Join the design partner program"` to verify that a real working prototype exists.
