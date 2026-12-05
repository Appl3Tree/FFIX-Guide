# FFIX Guide — Agent Handoff

- **As of:** 2026-12-04
- **Repository:** `Appl3Tree/FFIX-Guide` (`main`; cloned locally)
- **Latest content/QA milestone:** B09 mobile keyboard drawer focus/order fix with persistent skip-link and drawer regression checks

## Goal and constraints

Continue the full FFIX Interactive 100% Completion Guide described in the original pasted brief. This source-research and app project is still in progress; this handoff and the remote push do not complete the larger objective. Use `PROJECT_PLAN.md`, `TASK_BACKLOG.md`, `CONTENT_COVERAGE.md`, `RESEARCH_SOURCES.md`, and `USER_SETUP_CHECKLIST.md` as the detailed project record.

The last Codex goal-status check reported **blocked** without exposing a reason. The broader guide objective remains unfinished. Preserve that objective and its prior work; do not treat this handoff milestone as a replacement or completion.

The owner does not have FFIX installed on the Mac and explicitly does not want it installed. Do not install or launch FFIX or CrossOver, and do not ask for access to either. No game or CrossOver access occurred. Continue with repository work and published sources; label direct gameplay or current-release behavior unverified unless verified from an allowed source.

## Remote and local state

The public `origin` is configured at `https://github.com/appl3tree/FFIX-Guide.git`; remote `main` remains at handoff commit `3c9a5bb`. Local `main` includes milestones through `a0426a8` plus this milestone commit. The expected Pages URL currently returns HTTP 404. Do not redo the remote merge, push, configure Pages, or run GitHub Actions unless requested.

## Latest completed content and verification work

1. **Mobile keyboard navigation:** Closed off-canvas navigation is now `visibility: hidden`, removing its visually hidden links/close button from sequential focus; opening the drawer focuses its Close navigation button, and closing via that button or the scrim restores focus to the mobile menu opener. The drawer's close button now precedes route links in DOM focus order.
2. **Persistent browser regression:** `scripts/accessibility-audit.mjs` now verifies at 320 px that `Tab`/`Enter` uses the skip link without changing `#walkthrough`, closed drawer focus reaches Open navigation rather than hidden links, opening focuses Close navigation with `aria-expanded=true`, and closing restores Open navigation with `aria-expanded=false`.
3. **Verification:** Live Chromium production-preview proof passed the skip-link and drawer open/close keyboard flows, zero WCAG A/AA `axe-core` violations, and no horizontal overflow at 320 px. Full `npm test` passes 295/295; lint, typecheck, 0-error audit (191 warnings), build, and `git diff --check` pass. Playwright's pinned browser remains uncached, so `npm run test:a11y` itself was not launched; manual screen-reader, true zoom, and physical-device review remain open.

## Checks already run

- `npm run generate:reference-data` — passed (170 enemies, 245 encounters, 24 Blue Magic spells).
- `npm run audit:data` — passed (0 errors, 191 coverage warnings; 802/802 enemy item slots linked).
- `npm run typecheck` — passed.
- `npm run lint` — passed.
- `npm test` — passed (295/295 tests, 0 failures).
- `npm run build` — passed (main 1,043.44 kB / 254.96 kB gzip; CSS 108.73 kB / 19.51 kB gzip; existing large-chunk advisory remains).
- `git diff --check` — passed.
- Live Chromium mobile keyboard audit — passed at 320 px: closed drawer hidden from Tab order; Open navigation -> Close navigation focus on Enter; Close navigation -> Open navigation focus restoration on Enter; skip link focuses `#main-content` while preserving `#walkthrough`; zero WCAG A/AA axe violations and zero horizontal overflow.
- B10 cloud schema/reconciliation tests — passed (14/14). `npm run test:rules` did not start because Java is unavailable; prior 5/5 Firestore emulator evidence is historical and production Rules remain unverified.

Note: Direct outbound HTTP fetches to external FFIX guide domains fail with `ECONNRESET` in the current Linux environment; new external source cross-checks require reachable web access.

## Immediate next work

Continue source-only B04/B05 enemy and loot reconciliation when a new source materially adds evidence. Continue B02/B05 seller-window work when new published evidence is available. Preserve unresolved live-menu and release behavior explicitly, and keep route claims tied to their platform/version sources.

## Larger work still open

The current audit reports 191 coverage warnings. All 44 walkthrough chapters have authored content but remain partial. The item catalog has 332 partial item records; the bestiary has 170 partial enemy records across 245 encounter groups. Route/prerequisite coverage, exact missable and cutoff research, achievement trigger/missability and version differences, complete inventories and enemy coverage, and source disputes remain unfinished.

Manual screen-reader and true-zoom review, physical-device checks, production Firebase configuration/authentication, Pages enablement/deployment, publication of newer local commits, and owner acceptance remain open in the project records. The public repository itself is verified. These are separate from the no-game-install constraint; do not treat it as permission to install anything.
