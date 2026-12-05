# FFIX Guide — Agent Handoff

- **As of:** 2026-12-04
- **Repository:** `Appl3Tree/FFIX-Guide` (`main`; cloned locally)
- **Latest content/QA milestone:** Hades preparation/walkthrough HP-conflict sync and unit test reconciliation (278/278 passing)

## Goal and constraints

Continue the full FFIX Interactive 100% Completion Guide described in the original pasted brief. This source-research and app project is still in progress; this handoff and the remote push do not complete the larger objective. Use `PROJECT_PLAN.md`, `TASK_BACKLOG.md`, `CONTENT_COVERAGE.md`, `RESEARCH_SOURCES.md`, and `USER_SETUP_CHECKLIST.md` as the detailed project record.

The last Codex goal-status check reported **blocked** without exposing a reason. The broader guide objective remains unfinished. Preserve that objective and its prior work; do not treat this handoff milestone as a replacement or completion.

The owner does not have FFIX installed on the Mac and explicitly does not want it installed. Do not install or launch FFIX or CrossOver, and do not ask for access to either. No game or CrossOver access occurred. Continue with repository work and published sources; label direct gameplay or current-release behavior unverified unless verified from an allowed source.

## Remote and local state

`origin/main` already contains the accumulated work through `3c9a5bb` (`Update FFIX guide remote handoff`). Do not redo that merge. Keep local milestone commits; do not push or run GitHub Actions unless requested.

## Latest completed content and verification work

1. **Hades HP source-conflict sync:** Propagated the 55,535 HP (GameFAQs, Final Fantasy Online) vs. 65,535 HP (Caves of Narshe) disagreement and corroborated Level 92 stat into `hadesPreparationGuidance` (`src/data/preparationGuidance.ts`), the Memoria Hades walkthrough section (`src/data/walkthroughDisc4.ts`), and the Hades preparation audit guard (`scripts/audit-data.ts`). Kept source roles distinct: Caves of Narshe supports ordered loot identities from numbered slots, GameFAQs supplies named rarity labels, Opa-Til supplies source-reported rates, and Final Fantasy Online remains stats-only (excluded from Hades steal/drop paths and steal strategy).
2. **Unit test reconciliation and regression coverage (`test/enemy-catalog.test.mjs`, `test/item-paths.test.mjs`):** Fixed all 7 unit tests left stale by prior source-only milestones (`267361b`, `41341a4`, `047d0c9`, `76a43cc`) and added regression coverage for:
   - Hades disputed HP, corroborated stats, source-scoped loot paths, and updated shared preparation/walkthrough guidance.
   - Treno arena Catoblepas, Amdusias, and Disc IV Behemoth profiles (EliteGrindLab single-source stats, Behemoth disputed EXP 53,168 vs. 0, Catoblepas four one-time Flactem steals, distinct from field/Memoria forms).
   - Iifa Tree Mistodon lower-route Kouryaku.red fixed triggers (`1–2` `quantityRange`, 4 Peridot drops, 2 Ore steals, separate from the disputed downhill pool).
   - FFUniverse page 41 Fossil Roo Remedy Treasure Hunter table linkage (`ffuniverse-ff9-guide`).

## Checks already run

- `npm run generate:reference-data` — passed (170 enemies, 245 encounters, 24 Blue Magic spells).
- `npm run audit:data` — passed with 0 errors and 191 coverage warnings (44 partial chapters, 144 missables, 1,038 objectives, 647 sources, 332 partial items, 2,404 acquisition paths, 170 partial enemies, 245 encounters, 802/802 item-bearing enemy slots linked).
- `npm run typecheck` — passed.
- `npm run lint` — passed.
- `npm test` — passed (278/278 tests, 0 failures).
- `npm run build` — passed (main JS 1,237.44 kB / 265.41 kB gzip; items 1,788.50 kB / 244.44 kB gzip; sources 564.92 kB / 161.01 kB gzip; enemies 525.17 kB / 108.44 kB gzip; Vite large-chunk advisory remains).
- `git diff --check` — passed.
- Browser/accessibility audit (`npm run test:a11y`; Playwright browsers not cached here), gameplay, and release checks were not run.

Note: Direct outbound HTTP fetches to external FFIX guide domains fail with `ECONNRESET` in the current Linux environment; new external source cross-checks require reachable web access.

## Immediate next work

Continue source-only B04/B05 enemy and loot reconciliation when a new source materially adds evidence. Continue B02/B05 seller-window work when new published evidence is available. Preserve unresolved live-menu and release behavior explicitly, and keep route claims tied to their platform/version sources.

## Larger work still open

The current audit reports 191 coverage warnings. All 44 walkthrough chapters have authored content but remain partial. The item catalog has 332 partial item records; the bestiary has 170 partial enemy records across 245 encounter groups. Route/prerequisite coverage, exact missable and cutoff research, achievement trigger/missability and version differences, complete inventories and enemy coverage, and source disputes remain unfinished.

Manual screen-reader and true-zoom review, physical-device checks, production Firebase configuration/authentication, repository and Pages deployment, and owner acceptance remain open in the project records. These are separate from the no-game-install constraint; do not treat it as permission to install anything.
