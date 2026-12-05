# FFIX Guide — Agent Handoff

- **As of:** 2026-12-04
- **Repository:** `Appl3Tree/FFIX-Guide` (`main`; cloned locally)
- **Latest content/QA milestone:** B04 registered-source stat reconciliation across 9 enemy dossiers (Valia Pira HP attribution fix, Kuja stale note cleanup, 279/279 tests passing)

## Goal and constraints

Continue the full FFIX Interactive 100% Completion Guide described in the original pasted brief. This source-research and app project is still in progress; this handoff and the remote push do not complete the larger objective. Use `PROJECT_PLAN.md`, `TASK_BACKLOG.md`, `CONTENT_COVERAGE.md`, `RESEARCH_SOURCES.md`, and `USER_SETUP_CHECKLIST.md` as the detailed project record.

The last Codex goal-status check reported **blocked** without exposing a reason. The broader guide objective remains unfinished. Preserve that objective and its prior work; do not treat this handoff milestone as a replacement or completion.

The owner does not have FFIX installed on the Mac and explicitly does not want it installed. Do not install or launch FFIX or CrossOver, and do not ask for access to either. No game or CrossOver access occurred. Continue with repository work and published sources; label direct gameplay or current-release behavior unverified unless verified from an allowed source.

## Remote and local state

`origin/main` contains work through `3c9a5bb`; local `main` includes `946d367` (`Sync Hades HP conflict and reconcile unit tests`) plus this milestone commit. Do not redo the remote merge, and do not push or run GitHub Actions unless requested.

## Latest completed content and verification work

1. **Valia Pira HP attribution fix (`src/data/enemies.ts`, `src/data/preparationGuidance.ts`):** `jegged-returning-desert-palace` reports Level 36 and 12,119 HP (not 12,120 HP); it had been erroneously attached to the `12120` HP claim while `12119` had no structured stat entry. Split `12120` (GameFAQs walkthrough + PAL Monster List) and `12119` (Jegged) into separate `disputed` HP claims, added Jegged to cross-checked Level 36, and surfaced the 12,120/12,119 HP split in `valiaPiraPreparationGuidance.levelRationale`.
2. **Registered-source stat cross-checks across 8 additional enemy records (`src/data/enemies.ts`):** Promoted already-documented registered sources from `src/data/sources.ts` into structured `stats` entries:
   - `enemy.masked-man-opening`: Level 1 `cross-checked` and 188 HP `disputed` now include `jegged-prima-vista` (alongside 160 HP from `gamefaqs-walkthrough-15690`).
   - `enemy.soldier-a`: Level 10 and 523 HP `cross-checked` with `cavesofnarshe-enemies`.
   - `enemy.blazer-beetle`: all 6 numeric stats (`19`/`1,468`/`603`/`1,548`/`1`/`740`) `cross-checked` with `rpgclassics-bestiary-a-c`.
   - `enemy.abadon-b`: Level 58 `cross-checked` (`rpgclassics-bestiary-a-c`, `elitegrindlab-pandemonium`) and 12,658 HP `cross-checked` (`elitegrindlab-pandemonium`).
   - `enemy.malboro-pandemonium`: Level 57 `cross-checked` (`rpgclassics-kraken-bestiary`).
   - `enemy.silver-dragon`, `enemy.garland`, `enemy.kuja`: Level 58/62/64 `cross-checked` with `jegged-pandemonium` (plus `elitegrindlab-pandemonium` on Garland/Kuja Level and published 40,728/42,382 HP alongside their 50,728/52,382 field reports); removed Kuja's obsolete `"Light Robe remains source text"` note now that `game-item.light-robe` is linked.
3. **Audit guards and regression tests (`scripts/audit-data.ts`, `test/enemy-catalog.test.mjs`):** Guarded Valia Pira's split 12,120/12,119 HP attribution, all 9 reconciled enemy stat records, and Kuja's cleaned note.

## Checks already run

- `npm run generate:reference-data` — passed (170 enemies, 245 encounters, 24 Blue Magic spells).
- `npm run audit:data` — passed with 0 errors and 191 coverage warnings (44 partial chapters, 144 missables, 1,038 objectives, 647 sources, 332 partial items, 2,404 acquisition paths, 170 partial enemies, 245 encounters, 802/802 item-bearing enemy slots linked).
- `npm run typecheck` — passed.
- `npm run lint` — passed.
- `npm test` — passed (279/279 tests, 0 failures).
- `npm run build` — passed (main JS 1,237.44 kB / 265.41 kB gzip; items 1,788.50 kB / 244.44 kB gzip; sources 564.92 kB / 161.01 kB gzip; enemies 526.18 kB / 108.56 kB gzip; Vite large-chunk advisory remains).
- `git diff --check` — passed.
- Browser/accessibility audit (`npm run test:a11y`; Playwright browsers not cached here), gameplay, and release checks were not run.

Note: Direct outbound HTTP fetches to external FFIX guide domains fail with `ECONNRESET` in the current Linux environment; new external source cross-checks require reachable web access.

## Immediate next work

Continue source-only B04/B05 enemy and loot reconciliation when a new source materially adds evidence. Continue B02/B05 seller-window work when new published evidence is available. Preserve unresolved live-menu and release behavior explicitly, and keep route claims tied to their platform/version sources.

## Larger work still open

The current audit reports 191 coverage warnings. All 44 walkthrough chapters have authored content but remain partial. The item catalog has 332 partial item records; the bestiary has 170 partial enemy records across 245 encounter groups. Route/prerequisite coverage, exact missable and cutoff research, achievement trigger/missability and version differences, complete inventories and enemy coverage, and source disputes remain unfinished.

Manual screen-reader and true-zoom review, physical-device checks, production Firebase configuration/authentication, repository and Pages deployment, and owner acceptance remain open in the project records. These are separate from the no-game-install constraint; do not treat it as permission to install anything.
