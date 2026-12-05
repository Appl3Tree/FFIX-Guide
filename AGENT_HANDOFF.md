# FFIX Guide — Agent Handoff

- **As of:** 2026-12-04
- **Repository:** `Appl3Tree/FFIX-Guide` (`main`; cloned locally)
- **Latest content/QA milestone:** B04/B05 Treno arena quartet & Pandemonium Amdusias/Abadon Final Fantasy Wiki cross-check (654 sources; 300/300 tests)

## Goal and constraints

Continue the full FFIX Interactive 100% Completion Guide described in the original pasted brief. This source-research and app project is still in progress; this handoff and the remote push do not complete the larger objective. Use `PROJECT_PLAN.md`, `TASK_BACKLOG.md`, `CONTENT_COVERAGE.md`, `RESEARCH_SOURCES.md`, and `USER_SETUP_CHECKLIST.md` as the detailed project record.

The last Codex goal-status check reported **blocked** without exposing a reason. The broader guide objective remains unfinished. Preserve that objective and its prior work; do not treat this handoff milestone as a replacement or completion.

The owner does not have FFIX installed on the Mac and explicitly does not want it installed. Do not install or launch FFIX or CrossOver, and do not ask for access to either. No game or CrossOver access occurred. Continue with repository work and published sources; label direct gameplay or current-release behavior unverified unless verified from an allowed source.

## Remote and local state

The public `origin` is configured at `https://github.com/appl3tree/FFIX-Guide.git`; remote `main` remains at handoff commit `3c9a5bb`. Local `main` includes milestones through `730c215` plus this milestone commit. The expected Pages URL currently returns HTTP 404. Do not redo the remote merge, push, configure Pages, or run GitHub Actions unless requested.

## Latest completed content and verification work

1. **Treno arena quartet (`ffwiki-griffin`, `ffwiki-catoblepas`, `ffwiki-amdusias`, `ffwiki-behemoth`):** Upgraded 19 single-source arena stats to `cross-checked` across all four Treno weapon-shop challenges (`Level`/`HP`/`EXP`/`AP`/`Gil` for Griffin, Catoblepas, and Amdusias; `Level`/`HP`/`AP`/`Gil` for Behemoth), added single-source `MP` claims (`602`, `1,069`, `1,568`, `3,338`), corroborated GameFAQs' `0 EXP` arena claim on Behemoth while preserving EliteGrindLab's conflicting `53,168 EXP` claim as `disputed`, and linked `ffwiki-*` provenance across arena drops, Catoblepas steals/paths, Behemoth's Circlet reward path, and preparation guidance.
2. **Pandemonium Amdusias & Abadon (`ffwiki-amdusias`, `ffwiki-abadon`):** Upgraded 8 single-source stats (`MP`/`EXP`/`AP`/`Gil` on both fixed encounters) to `cross-checked`, corroborated disputed `Level 54` / `20,926 HP` (Amdusias) and `Level 54` / `10,926 HP` (Abadon) claims without resolving the Jegged/EliteGrindLab/GameFAQs conflicts, and linked all fixed-boss steals, drops, encounters, and item paths.
3. **Verification:** Regenerated reference data (`itemEnemyIndex.ts`), updated audit/test guards and added regression coverage. Full verification passes: 300/300 tests, lint, typecheck, 0-error audit (191 warnings; 654 sources; 802/802 loot slots), build, and diff check.

## Checks already run

- `npm run generate:reference-data` — passed (170 enemies, 245 encounters, 24 Blue Magic spells).
- `npm run audit:data` — passed (0 errors, 191 coverage warnings; 802/802 enemy item slots linked).
- `npm run typecheck` — passed.
- `npm run lint` — passed.
- `npm test` — passed (300/300 tests, 0 failures).
- `npm run build` — passed (main 1,043.87 kB / 255.16 kB gzip; existing large-chunk advisory remains).
- `git diff --check` — passed.
- Live Chromium background-inertness proof — passed at 320 px: main column inert while drawer open; inert removed and opener focus restored after Escape and scrim close; zero axe violations/overflow.
- B10 cloud schema/reconciliation tests — passed (14/14). `npm run test:rules` did not start because Java is unavailable; prior 5/5 Firestore emulator evidence is historical and production Rules remain unverified.

Note: Direct outbound HTTP fetches to external FFIX guide domains fail with `ECONNRESET` in the current Linux environment; new external source cross-checks require reachable web access.

## Immediate next work

Continue source-only B04/B05 enemy and loot reconciliation when a new source materially adds evidence. Continue B02/B05 seller-window work when new published evidence is available. Preserve unresolved live-menu and release behavior explicitly, and keep route claims tied to their platform/version sources.

## Larger work still open

The current audit reports 191 coverage warnings. All 44 walkthrough chapters have authored content but remain partial. The item catalog has 332 partial item records; the bestiary has 170 partial enemy records across 245 encounter groups. Route/prerequisite coverage, exact missable and cutoff research, achievement trigger/missability and version differences, complete inventories and enemy coverage, and source disputes remain unfinished.

Manual screen-reader and true-zoom review, physical-device checks, production Firebase configuration/authentication, Pages enablement/deployment, publication of newer local commits, and owner acceptance remain open in the project records. The public repository itself is verified. These are separate from the no-game-install constraint; do not treat it as permission to install anything.
