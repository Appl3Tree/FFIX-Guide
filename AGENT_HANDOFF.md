# FFIX Guide — Agent Handoff

- **As of:** 2026-12-04
- **Repository:** `Appl3Tree/FFIX-Guide` (`main`; cloned locally)
- **Latest content/QA milestone:** B05 source provenance deduplication and shared-array mutation fix (295/295 full test suite passing)

## Goal and constraints

Continue the full FFIX Interactive 100% Completion Guide described in the original pasted brief. This source-research and app project is still in progress; this handoff and the remote push do not complete the larger objective. Use `PROJECT_PLAN.md`, `TASK_BACKLOG.md`, `CONTENT_COVERAGE.md`, `RESEARCH_SOURCES.md`, and `USER_SETUP_CHECKLIST.md` as the detailed project record.

The last Codex goal-status check reported **blocked** without exposing a reason. The broader guide objective remains unfinished. Preserve that objective and its prior work; do not treat this handoff milestone as a replacement or completion.

The owner does not have FFIX installed on the Mac and explicitly does not want it installed. Do not install or launch FFIX or CrossOver, and do not ask for access to either. No game or CrossOver access occurred. Continue with repository work and published sources; label direct gameplay or current-release behavior unverified unless verified from an allowed source.

## Remote and local state

The public `origin` is configured at `https://github.com/appl3tree/FFIX-Guide.git`; remote `main` remains at handoff commit `3c9a5bb`. Local `main` includes milestones through `0d7ff47` plus this milestone commit. The expected Pages URL currently returns HTTP 404. Do not redo the remote merge, push, configure Pages, or run GitHub Actions unless requested.

## Latest completed content and verification work

1. **Source provenance integrity:** Fixed `moorockProductSources()` returning the shared mutable `moorockCommonShopSources` array for supplies. Building Bran Bal/Pandemonium Mogshop paths had repeatedly appended `gamefaqs-portal-to-another-world-71891` to that shared array. Supply paths now receive a copy; final catalog normalization preserves first-seen source order while removing pre-existing duplicates from all 332 game items and 2,404 acquisition paths.
2. **Permanent guards:** `scripts/audit-data.ts` and `test/item-paths.test.mjs` now reject duplicate source IDs in every game item and acquisition path. Before the fix, 17 item records and 39 acquisition paths had duplicates; current counts are 0/0.
3. **Verification:** Full `npm test` passes 295/295 (0 failures); `npm run generate:reference-data`, lint, typecheck, 0-error audit (191 warnings; 802/802 enemy loot slots), production build, and `git diff --check` pass. This changes citation deduplication only; no item availability, source role, gameplay, or release claim changed.

## Checks already run

- `npm run generate:reference-data` — passed (170 enemies, 245 encounters, 24 Blue Magic spells).
- `npm run audit:data` — passed (0 errors, 191 coverage warnings; 802/802 enemy item slots linked).
- `npm run typecheck` — passed.
- `npm run lint` — passed.
- `npm test` — passed (295/295 tests, 0 failures).
- `npm run build` — passed (main 1,042.93 kB / 254.83 kB gzip; items 1,792.96 kB / 244.80 kB gzip; existing large-chunk advisory remains).
- `git diff --check` — passed.
- Live Chromium accessibility & reflow audit (via local `vite preview` + repo `axe-core`) — passed: 35/35 route × viewport checks (`320/375/768/1024/1440` px) with zero horizontal overflow; 21/21 WCAG 2.0/2.1 A/AA `axe-core` runs (`320/768/1440` × 7 views) with zero violations; 7/7 expanded lazy Reference panels at 320 px with zero overflow/axe violations; `Tab` -> `Enter` skip-link verified on `#walkthrough` without changing hash/view; walkthrough objective reload persistence verified; zero console/page errors. `npm run test:a11y` remains blocked only on Playwright's uncached binary; manual screen-reader, true zoom, physical-device, and gameplay/release checks remain open.
- B10 cloud schema/reconciliation tests — passed (14/14). `npm run test:rules` did not start because Java is unavailable; prior 5/5 Firestore emulator evidence is historical and production Rules remain unverified.

Note: Direct outbound HTTP fetches to external FFIX guide domains fail with `ECONNRESET` in the current Linux environment; new external source cross-checks require reachable web access.

## Immediate next work

Continue source-only B04/B05 enemy and loot reconciliation when a new source materially adds evidence. Continue B02/B05 seller-window work when new published evidence is available. Preserve unresolved live-menu and release behavior explicitly, and keep route claims tied to their platform/version sources.

## Larger work still open

The current audit reports 191 coverage warnings. All 44 walkthrough chapters have authored content but remain partial. The item catalog has 332 partial item records; the bestiary has 170 partial enemy records across 245 encounter groups. Route/prerequisite coverage, exact missable and cutoff research, achievement trigger/missability and version differences, complete inventories and enemy coverage, and source disputes remain unfinished.

Manual screen-reader and true-zoom review, physical-device checks, production Firebase configuration/authentication, Pages enablement/deployment, publication of newer local commits, and owner acceptance remain open in the project records. The public repository itself is verified. These are separate from the no-game-install constraint; do not treat it as permission to install anything.
