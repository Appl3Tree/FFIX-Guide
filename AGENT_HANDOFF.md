# FFIX Guide — Agent Handoff

- **As of:** 2026-12-04
- **Repository:** `Appl3Tree/FFIX-Guide` (`main`; cloned locally)
- **Latest content/QA milestone:** B04 Early Disc II ordinary-enemy stat cross-check (10 enemies; 311/311 tests)

## Goal and constraints

Continue the full FFIX Interactive 100% Completion Guide described in the original pasted brief. This source-research and app project is still in progress; this handoff and the remote push do not complete the larger objective. Use `PROJECT_PLAN.md`, `TASK_BACKLOG.md`, `CONTENT_COVERAGE.md`, `RESEARCH_SOURCES.md`, and `USER_SETUP_CHECKLIST.md` as the detailed project record.

The last Codex goal-status check reported **blocked** without exposing a reason. The broader guide objective remains unfinished. Preserve that objective and its prior work; do not treat this handoff milestone as a replacement or completion.

The owner does not have FFIX installed on the Mac and explicitly does not want it installed. Do not install or launch FFIX or CrossOver, and do not ask for access to either. No game or CrossOver access occurred. Continue with repository work and published sources; label direct gameplay or current-release behavior unverified unless verified from an allowed source.

## Remote and local state

The public `origin` is configured at `https://github.com/appl3tree/FFIX-Guide.git`; remote `main` remains at handoff commit `3c9a5bb`. Local `main` includes milestones through `d10611f` plus this milestone commit. The expected Pages URL currently returns HTTP 404. Do not redo the remote merge, push, configure Pages, or run GitHub Actions unless requested.

## Latest completed content and verification work

1. **Early Disc II ordinary enemies:** Registered ten Final Fantasy Wiki pages (`ffwiki-trick-sparrow`, `ffwiki-crawler-ix`, `ffwiki-carrion-worm`, `ffwiki-dragonfly`, `ffwiki-core-ix`, `ffwiki-zuu`, `ffwiki-soldier-ix`, `ffwiki-type-b`, `ffwiki-abomination`, `ffwiki-feather-circle`; 723 sources). Cross-checked 53 displayed core-stat claims across Trick Sparrow, Crawler, Carrion Worm, Dragonfly, Sand Golem's Core profile, Zuu, Soldier [A], Type B, Abomination, and ordinary Feather Circle; 52 prior `single-source` claims were upgraded because Soldier [A] Level/HP were already cross-checked.
2. **Boundaries and scope correction:** Kept the Sand Golem body (`342 HP`, `677 EXP`, `2 AP`, `589 Gil`) distinct from the modeled Core (`1,091 HP`, zero individual rewards); AP remains `single-source` where inspected pages omit AP or print a range. The prior milestone completes **Disc I ordinary-enemy** agreeing-field cross-checks, not all friendly records: Friendly Mu intentionally retains single-source `78 HP` (Final Fantasy Wiki stat box) and `10 AP` (PAL Monster List/reward evidence), so the broad remainder query still correctly includes `disc-1:friendly`.
3. **Verification:** Regenerated references. Full verification passes: 311/311 tests, lint, typecheck, 0-error audit (191 warnings; 723 sources; 802/802 loot slots), build, and diff check.

### Previous milestone

1. **Grotto, Burmecia, and Friendly Yeti/Nymph:** Registered ten Final Fantasy Wiki pages (`ffwiki-hornet`, `ffwiki-lamia`, `ffwiki-type-a`, `ffwiki-basilisk`, `ffwiki-magic-vice`, `ffwiki-mimic`, `ffwiki-lizard-man`, `ffwiki-nymph`, `ffwiki-sand-scorpion`, `ffwiki-yeti`; 713 sources). Cross-checked 56 displayed core stats across 11 records and added Friendly Nymph's five single-source stat-box values.
2. **Conflicts and boundaries:** Preserved Magic Vice's EXP conflict (`212`/`213`), added Friendly Yeti's single-source `246 HP`, and kept omitted/ranged AP claims `single-source`. This completed independent agreeing-field cross-checks for all Disc I **ordinary** enemies; Friendly Mu remains an intentional friendly-record boundary.
3. **Verification:** Regenerated references. Full verification passes: 310/310 tests, lint, typecheck, 0-error audit (191 warnings; 713 sources; 802/802 loot slots), build, and diff check.

## Checks already run

- `npm run generate:reference-data` — passed (170 enemies, 245 encounters, 24 Blue Magic spells).
- `npm run audit:data` — passed (0 errors, 191 coverage warnings; 802/802 enemy item slots linked).
- `npm run typecheck` — passed.
- `npm run lint` — passed.
- `npm test` — passed (311/311 tests, 0 failures).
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
