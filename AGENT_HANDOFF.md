# FFIX Guide — Agent Handoff

- **As of:** 2026-12-04
- **Repository:** `Appl3Tree/FFIX-Guide` (`main`; cloned locally)
- **Latest content/QA milestone:** B09 Tetra Master objective/catalog split (main chunk 1,042.31 kB / 254.53 kB gzip)

## Goal and constraints

Continue the full FFIX Interactive 100% Completion Guide described in the original pasted brief. This source-research and app project is still in progress; this handoff and the remote push do not complete the larger objective. Use `PROJECT_PLAN.md`, `TASK_BACKLOG.md`, `CONTENT_COVERAGE.md`, `RESEARCH_SOURCES.md`, and `USER_SETUP_CHECKLIST.md` as the detailed project record.

The last Codex goal-status check reported **blocked** without exposing a reason. The broader guide objective remains unfinished. Preserve that objective and its prior work; do not treat this handoff milestone as a replacement or completion.

The owner does not have FFIX installed on the Mac and explicitly does not want it installed. Do not install or launch FFIX or CrossOver, and do not ask for access to either. No game or CrossOver access occurred. Continue with repository work and published sources; label direct gameplay or current-release behavior unverified unless verified from an allowed source.

## Remote and local state

`origin/main` contains work through `3c9a5bb`; local `main` includes milestones through `31312c4` plus this milestone commit. Do not redo the remote merge, and do not push or run GitHub Actions unless requested.

## Latest completed content and verification work

1. **Tetra Master loading split:** Moved the 100 lightweight card names, source IDs, and progress-objective records into `src/data/tetraMasterObjectives.ts`. `guide.ts` no longer imports the 2,022-route `tetraMasterCards` catalog during initial app startup; the detailed catalog remains lazy behind the Reference disclosure.
2. **Bundle impact:** The main chunk fell from 1,237.44 kB / 265.41 kB gzip to 1,042.31 kB / 254.53 kB gzip. The deferred route catalog is 195.21 kB / 10.31 kB gzip. Existing `tetraMasterCards.ts` objective/source exports remain available for audit consumers.
3. **Verification:** Typecheck, lint, 75 focused enemy/Tetra tests, data audit (0 errors; 191 warnings), production build, and diff check pass. Browser/a11y verification was not run; no user-visible behavior was changed.

## Checks already run

- `npm run generate:reference-data` — passed (170 enemies, 245 encounters, 24 Blue Magic spells) before this behavior-preserving split.
- `npm run audit:data` — passed (0 errors, 191 coverage warnings; 802/802 enemy item slots linked).
- `npm run typecheck` — passed.
- `npm run lint` — passed.
- Focused `enemy-catalog` + `tetra-master-cards` tests — passed (75/75 tests, 0 failures).
- `npm run build` — passed (main 1,042.31 kB / 254.53 kB gzip; deferred `tetraMasterCards` 195.21 kB / 10.31 kB gzip; existing large-chunk advisory remains).
- `git diff --check` — passed.
- Browser/accessibility audit (`npm run test:a11y`; Playwright browsers not cached here), gameplay, and release checks were not run.

Note: Direct outbound HTTP fetches to external FFIX guide domains fail with `ECONNRESET` in the current Linux environment; new external source cross-checks require reachable web access.

## Immediate next work

Continue source-only B04/B05 enemy and loot reconciliation when a new source materially adds evidence. Continue B02/B05 seller-window work when new published evidence is available. Preserve unresolved live-menu and release behavior explicitly, and keep route claims tied to their platform/version sources.

## Larger work still open

The current audit reports 191 coverage warnings. All 44 walkthrough chapters have authored content but remain partial. The item catalog has 332 partial item records; the bestiary has 170 partial enemy records across 245 encounter groups. Route/prerequisite coverage, exact missable and cutoff research, achievement trigger/missability and version differences, complete inventories and enemy coverage, and source disputes remain unfinished.

Manual screen-reader and true-zoom review, physical-device checks, production Firebase configuration/authentication, repository and Pages deployment, and owner acceptance remain open in the project records. These are separate from the no-game-install constraint; do not treat it as permission to install anything.
