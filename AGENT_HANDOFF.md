# FFIX Guide — Agent Handoff

- **As of:** 2026-12-04
- **Repository:** `Appl3Tree/FFIX-Guide` (`main`; cloned locally)
- **Latest content/QA milestone:** B04/B05 registered-source loot provenance and B07 disputed-stat preparation reconciliation (280/280 tests passing)

## Goal and constraints

Continue the full FFIX Interactive 100% Completion Guide described in the original pasted brief. This source-research and app project is still in progress; this handoff and the remote push do not complete the larger objective. Use `PROJECT_PLAN.md`, `TASK_BACKLOG.md`, `CONTENT_COVERAGE.md`, `RESEARCH_SOURCES.md`, and `USER_SETUP_CHECKLIST.md` as the detailed project record.

The last Codex goal-status check reported **blocked** without exposing a reason. The broader guide objective remains unfinished. Preserve that objective and its prior work; do not treat this handoff milestone as a replacement or completion.

The owner does not have FFIX installed on the Mac and explicitly does not want it installed. Do not install or launch FFIX or CrossOver, and do not ask for access to either. No game or CrossOver access occurred. Continue with repository work and published sources; label direct gameplay or current-release behavior unverified unless verified from an allowed source.

## Remote and local state

`origin/main` contains work through `3c9a5bb`; local `main` includes `946d367` (`Sync Hades HP conflict and reconcile unit tests`) and `660265b` (`Reconcile registered-source enemy stats across 9 dossiers`) plus this milestone commit. Do not redo the remote merge, and do not push or run GitHub Actions unless requested.

## Latest completed content and verification work

1. **Registered-source loot provenance (`src/data/enemies.ts`):** Added item-identity provenance from `rpgclassics-bestiary-a-c` to Blazer Beetle's five item-bearing slots and Agares's six item-bearing slots; from `rpgclassics-bestiary-c-g` to Gargoyle's six item-bearing slots; and from `rpgclassics-kraken-bestiary` to Malboro's four item-bearing slots. GameFAQs remains the source for exact slot-tier labels. Existing `src/data/items.ts` paths already carried these source IDs, so no path counts changed.
2. **Disputed boss stats in preparation guidance (`src/data/preparationGuidance.ts`, inline records in `src/data/enemies.ts`):** Surfaced every structured HP/MP/EXP dispute in ten preparation rationales: Burmecia Beatrix (Level 14/16, HP 3,630/3,360, MP 3,467/3,367), Cleyra Beatrix (MP 3,964/3,694), Ralvurahva (HP 2,296/2,200/2,500), Zorn (HP 4,897/4,896), Thorn (HP 2,985/2,984), Ralvuimago (HP 3,352/5,709), Treno Behemoth (EXP 53,168/0), Lani (HP 5,709/5,708), Scarlet Hair (HP 8,985/8,986/18,985/6,800; MP 5,865/5,685), and Pandemonium Amdusias (Level 54/42; HP 10,926/20,926). These remain enemy stat claims, not party-level targets.
3. **Audit/test coverage (`scripts/audit-data.ts`, `test/enemy-catalog.test.mjs`):** Added guards for 21 loot-source links and all ten preparation conflicts. The suite now passes 280/280.

## Checks already run

- `npm run generate:reference-data` — passed (170 enemies, 245 encounters, 24 Blue Magic spells).
- `npm run audit:data` — passed with 0 errors and 191 coverage warnings (44 partial chapters, 144 missables, 1,038 objectives, 647 sources, 332 partial items, 2,404 acquisition paths, 170 partial enemies, 245 encounters, 802/802 item-bearing enemy slots linked).
- `npm run typecheck` — passed.
- `npm run lint` — passed.
- `npm test` — passed (280/280 tests, 0 failures).
- `npm run build` — passed (main JS 1,237.44 kB / 265.41 kB gzip; items 1,789.02 kB / 244.49 kB gzip; sources 564.92 kB / 161.01 kB gzip; enemies 527.32 kB / 108.75 kB gzip; Vite large-chunk advisory remains).
- `git diff --check` — passed.
- Browser/accessibility audit (`npm run test:a11y`; Playwright browsers not cached here), gameplay, and release checks were not run.

Note: Direct outbound HTTP fetches to external FFIX guide domains fail with `ECONNRESET` in the current Linux environment; new external source cross-checks require reachable web access.

## Immediate next work

Continue source-only B04/B05 enemy and loot reconciliation when a new source materially adds evidence. Continue B02/B05 seller-window work when new published evidence is available. Preserve unresolved live-menu and release behavior explicitly, and keep route claims tied to their platform/version sources.

## Larger work still open

The current audit reports 191 coverage warnings. All 44 walkthrough chapters have authored content but remain partial. The item catalog has 332 partial item records; the bestiary has 170 partial enemy records across 245 encounter groups. Route/prerequisite coverage, exact missable and cutoff research, achievement trigger/missability and version differences, complete inventories and enemy coverage, and source disputes remain unfinished.

Manual screen-reader and true-zoom review, physical-device checks, production Firebase configuration/authentication, repository and Pages deployment, and owner acceptance remain open in the project records. These are separate from the no-game-install constraint; do not treat it as permission to install anything.
