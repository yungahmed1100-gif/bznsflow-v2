# Green release 2026-12-04: landing redesign (Block Valley), day/night theme, smooth scrolling

**Authorization:** Ahmed, 4 December 2026. He reviewed each stage on the local dev server (hero, theme switch, blur and motion polish, whole-page theme, smoothness), then: "great now refactor all then push live for production use".

| | |
|---|---|
| Source | `812b8eb` (verified, deployed), tag `green-landing`. Contains the release commit `5a7efe2` and the dependency patches `812b8eb`. |
| Convex | Not deployed: no change under `convex/` or `api/`. |
| Website | `dpl_2xU27S6c6EbrAEJvt8xdf6d1RhFT`, staged with `--skip-domain` from a clean `git archive`, promoted to www.bznsflowai.com at 12:08:56Z |
| Rollback | `npx vercel promote dpl_6rr71QPV2NoNEyyYC1Hu2kdhQWW7 --yes` (served production before this release; built 2026-11-23 17:07 +04, 26 minutes after `5a5e27f`). No backend change, so nothing else to undo. |

## What changed for people (`/` and `/en` only)

- **Hero:** a three.js valley of BznsFlow's coloured blocks behind the page. The camera drifts forward and follows scroll; the mouse pushes blocks aside; hovering or focusing "Get my free audit" files the blocks in view into ledger stacks. Skipped for reduced motion, Save-Data, low-power devices and browsers without WebGL2 (plain ground colour instead); paused offscreen and in hidden tabs.
- **Day/night switch** in the navbar (sun over sky, moon over ink). Dark is the default and turns the whole landing page to warm ink; light is the paper Ledger. The choice is saved in the browser and applied before first paint. The change opens as a feathered circle from the switch where the browser supports view transitions.
- **Motion:** Lenis smooth wheel scrolling (touch keeps native scrolling), hero copy and sections come into focus as they appear, frosted glass where text sits over the valley, softer transitions and a navbar that cross-fades.
- **Removed from the home page:** the five-step "How Catalyst handles an inquiry" walkthrough, the Answers/Asks/Hands-you list, the "Made for businesses like" line and the "Selected work" client-logo strip. The planned replacements (inquiry walkthrough with product screens, MyBizBay evidence, testimonials) are not in this release.
- Every other page is unchanged (visual diff below). The dark theme is scoped to pages that carry the landing (`body:has(.lp-page)`).

## Found while checking, and fixed

- **The home page re-rendered on every scroll frame:** the progress bar's value was React state. The scroll handler now runs once a frame (`src/hooks/useLandingScroll.js`) and writes the bar directly.
- **Text on accent fills went paper in the dark theme** (axe: the sticky WhatsApp button failed contrast). Seven rules used `--text-primary` on a WhatsApp/orange/green/yellow fill; they now use the new constant `--ink-on-accent`. Guard: `tests/ink-on-accent.test.mjs`.
- **Lenis applies the root's `scroll-padding-top` itself:** passing the navbar offset as well stopped nav links 144 px short. The offset is now only used for native scrolling.
- **npm audit:** 11 advisories against the live lockfile (1 critical, 8 high, 2 moderate), all published after the 2026-11-23 release. Patched in `812b8eb`: react-router family 7.18.4 → 7.18.7, cross-spawn, dompurify, minimatch and glob within range, and `ws` 8.23.1 through `overrides` (convex 1.45 pins ws 8.21.0; a convex bump does not belong here).
- Retired with the old hero: `hero.css` (the Meta badge rules moved to `meta-verified.css` at the same cascade position), the client tape, dead selectors in five stylesheets, 32 unused copy keys and the unused `gsap` dependency.

## Evidence

- **Release check on a clean archive of `812b8eb`:** format, lint (baseline updated: one finding fewer), 1,269 unit tests passed with 0 failed and 1 to-do, Convex typecheck, build, `npm audit` 0 vulnerabilities, and every browser suite, among them home 372 (hero, theme default/switch/reload/reduced motion, axe in both themes), navigation crawl 4,710 checks on 54 public pages and 11 dashboards with 0 known problems, and Ascend end-to-end 107.
- **Visual diff against `green-billing-check`:** 172 screens, 8 differences, all expected (`tests/fixtures/visual-landing.json`): `/` and `/en`, desktop and phone, pixels and accessibility tree.
- **Staged:** eight key pages returned 200 through `vercel curl`; the prerendered `/en` carries the new hero, the switch and the pre-paint theme script.
- **Production:** all 56 prerendered pages returned 200; health 16 of 16. In Chromium on www.bznsflowai.com (Meta pixel and PostHog ingestion blocked): `/en` at 1440 and `/` at 390 render dark by default, the valley starts, Lenis runs, the switch turns the page light, no page errors. Layout shift 0.024 (`/en`, 1440) and 0.002 (`/`, 390), against 0.57 measured on 14 November.

## Open

- The removed proof (client logos, verticals line, five-step walkthrough) returns only with the planned sections.
- Dark is the default for first-time visitors; following the device setting is a one-line change if wanted.
- Firefox and Safari were not tested (their Playwright browsers are not installed here). View transitions are missing in older Firefox, which falls back to the eased change.
- Runtime logs were not watched for 15 minutes after promotion; no API code changed.
- DESIGN.md still describes the paper-only Ledger and the no-blur rule; it needs the dark theme, the depth and glass tokens and the block motif.
