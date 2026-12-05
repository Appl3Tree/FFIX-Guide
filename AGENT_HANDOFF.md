# FFIX Guide — Agent Handoff

- **As of:** 2026-12-04
- **Repository:** `Appl3Tree/FFIX-Guide` (`main`; cloned locally)
- **Latest content/QA milestone:** B04 Disc IV Memoria, Crystal World, and Kraken Tentacle stat cross-check (11 enemies; catalog-wide Final Fantasy Wiki stat sweep complete; 315/315 tests)

## Goal and constraints

Continue the full FFIX Interactive 100% Completion Guide described in the original pasted brief. This source-research and app project is still in progress; this handoff and the remote push do not complete the larger objective. Use `PROJECT_PLAN.md`, `TASK_BACKLOG.md`, `CONTENT_COVERAGE.md`, `RESEARCH_SOURCES.md`, and `USER_SETUP_CHECKLIST.md` as the detailed project record.

The last Codex goal-status check reported **blocked** without exposing a reason. The broader guide objective remains unfinished. Preserve that objective and its prior work; do not treat this handoff milestone as a replacement or completion.

The owner does not have FFIX installed on the Mac and explicitly does not want it installed. Do not install or launch FFIX or CrossOver, and do not ask for access to either. No game or CrossOver access occurred. Continue with repository work and published sources; label direct gameplay or current-release behavior unverified unless verified from an allowed source.

## Remote and local state

The public `origin` is configured at `https://github.com/appl3tree/FFIX-Guide.git`; remote `main` remains at handoff commit `3c9a5bb`. Local `main` includes milestones through `e9ed9f4` plus this milestone commit. The expected Pages URL currently returns HTTP 404. Do not redo the remote merge, push, configure Pages, or run GitHub Actions unless requested.

## Latest completed content and verification work

1. **Disc IV Memoria, Crystal World, and Kraken Tentacles:** Registered six Final Fantasy Wiki pages (`ffwiki-ash`, `ffwiki-chimera`, `ffwiki-iron-man`, `ffwiki-stilva`, `ffwiki-kraken-left-tentacle`, `ffwiki-kraken-right-tentacle`; 754 sources), linked existing `ffwiki-behemoth` to Memoria Behemoth [B], and expanded existing `ffwiki-maliris`/`ffwiki-tiamat`/`ffwiki-kraken`/`ffwiki-lich` notes for Crystal World forms. Cross-checked all agreeing exact stats across all 11 remaining Disc IV ordinary and component records.
2. **Conflicts and catalog-wide boundary summary:** Preserved Stilva's `2,785`/`2,780 Gil` conflict and Kraken Left/Right Tentacle `10,001`/`18,169` & `18,168 HP` plus `0`/`4,386` & `4,362 Gil` conflicts; retained Maliris [B] Level 69 (`**` on wiki) and tentacle `0 AP` (omitted on wiki) as `single-source`. Across all 170 enemies (1,090 displayed stat claims), 852 are now `cross-checked`, 156 are `disputed`, and all 82 remaining `single-source` claims are explicit table-omission/ranged-AP/shared-page boundaries (68 AP, 5 MP, 5 HP, 2 level, 1 EXP, 1 Gil).
3. **Verification:** Regenerated references. Full verification passes: 315/315 tests, lint, typecheck, 0-error audit (191 warnings; 754 sources; 802/802 loot slots), build, and diff check.

### Previous milestone

1. **Late Disc III and Friendly Garuda:** Registered six Final Fantasy Wiki pages (748 sources) and expanded existing Abadon/Shell Dragon form notes. Cross-checked agreeing exact fields across 11 records.
2. **Conflicts and boundaries:** Preserved Worm Hydra HP and Mover HP/reward conflicts plus Friendly Garuda's omitted-AP boundary.
3. **Verification:** Regenerated references. Full verification passes: 314/314 tests, lint, typecheck, 0-error audit (191 warnings; 748 sources; 802/802 loot slots), build, and diff check.

## Checks already run

- `npm run generate:reference-data` — passed (170 enemies, 245 encounters, 24 Blue Magic spells).
- `npm run audit:data` — passed (0 errors, 191 coverage warnings; 802/802 enemy item slots linked).
- `npm run typecheck` — passed.
- `npm run lint` — passed.
- `npm test` — passed (315/315 tests, 0 failures).
- `npm run build` — passed (main 1,043.91 kB / 255.17 kB gzip; existing large-chunk advisory remains).
- `git diff --check` — passed.
- Live Chromium background-inertness proof — passed at 320 px: main column inert while drawer open; inert removed and opener focus restored after Escape and scrim close; zero axe violations/overflow.
- B10 cloud schema/reconciliation tests — passed (14/14). `npm run test:rules` did not start because Java is unavailable; prior 5/5 Firestore emulator evidence is historical and production Rules remain unverified.

Note: Direct outbound HTTP fetches to external FFIX guide domains fail with `ECONNRESET` in the current Linux environment; new external source cross-checks require reachable web access.

## Immediate next work

Continue source-only B04/B05 enemy and loot reconciliation when a new source materially adds evidence. Continue B02/B05 seller-window work when new published evidence is available. Preserve unresolved live-menu and release behavior explicitly, and keep route claims tied to their platform/version sources.

## Larger work still open

The current audit reports 191 coverage warnings. All 44 walkthrough chapters have authored content but remain partial. The item catalog has 332 partial item records; the bestiary has 170 partial enemy records across 245 encounter groups. Route/prerequisite coverage, exact missable and cutoff research, achievement trigger/missability and version differences, complete inventories and enemy coverage, and source disputes remain unfinished.

Manual screen-reader and true-zoom review, physical-device checks, production Firebase configuration/authentication, Pages enablement/deployment, publication of newer local commits, and owner acceptance remain open in the project records. The public repository itself is verified. These are separate from the no-game-install constraint; do not treat it as permission to install anything.
