# FFIX Guide — Agent Handoff

- **As of:** 2026-12-04
- **Repository:** `Appl3Tree/FFIX-Guide` (`main`; cloned locally)
- **Latest content/QA milestone:** B04 Grotto/Burmecia/Friendly Yeti & Nymph stat cross-check — Disc I ordinary enemies complete (12 enemies; 310/310 tests)

## Goal and constraints

Continue the full FFIX Interactive 100% Completion Guide described in the original pasted brief. This source-research and app project is still in progress; this handoff and the remote push do not complete the larger objective. Use `PROJECT_PLAN.md`, `TASK_BACKLOG.md`, `CONTENT_COVERAGE.md`, `RESEARCH_SOURCES.md`, and `USER_SETUP_CHECKLIST.md` as the detailed project record.

The last Codex goal-status check reported **blocked** without exposing a reason. The broader guide objective remains unfinished. Preserve that objective and its prior work; do not treat this handoff milestone as a replacement or completion.

The owner does not have FFIX installed on the Mac and explicitly does not want it installed. Do not install or launch FFIX or CrossOver, and do not ask for access to either. No game or CrossOver access occurred. Continue with repository work and published sources; label direct gameplay or current-release behavior unverified unless verified from an allowed source.

## Remote and local state

The public `origin` is configured at `https://github.com/appl3tree/FFIX-Guide.git`; remote `main` remains at handoff commit `3c9a5bb`. Local `main` includes milestones through `d10611f` plus this milestone commit. The expected Pages URL currently returns HTTP 404. Do not redo the remote merge, push, configure Pages, or run GitHub Actions unless requested.

## Latest completed content and verification work

1. **Grotto, Burmecia, and Friendly Yeti/Nymph (Disc I ordinary-enemy completion):** Registered ten Final Fantasy Wiki pages (`ffwiki-hornet`, `ffwiki-lamia`, `ffwiki-type-a`, `ffwiki-basilisk`, `ffwiki-magic-vice`, `ffwiki-mimic`, `ffwiki-lizard-man`, `ffwiki-nymph`, `ffwiki-sand-scorpion`, `ffwiki-yeti`; 713 sources). Cross-checked 56 displayed core stats across 11 records (Hornet, Lamia, Type A, Basilisk, Magic Vice, Mimic, Lizard Man, Nymph, Sand Scorpion, Yeti, and Friendly Yeti) and added Friendly Nymph's five single-source stat-box values (`Level 9, 463 HP, 344 MP, 0 EXP, 0 Gil`).
2. **Conflicts and boundaries:** Preserved Magic Vice's EXP conflict (`212` GameFAQs vs `213` Final Fantasy Wiki) as `disputed`, added Friendly Yeti's single-source `246 HP` with a provenance guard, corroborated all six stats on Lamia, Type A, and Mimic, and kept AP `single-source` on the remaining nine records where tables omit AP or print a `1–2` range. Every Disc I ordinary enemy now has independent published stat cross-checks for all displayed agreeing fields.
3. **Verification:** Regenerated references. Full verification passes: 310/310 tests, lint, typecheck, 0-error audit (191 warnings; 713 sources; 802/802 loot slots), build, and diff check.

### Previous milestone

1. **Lindblum, Qu's Marsh, and Friendly Ladybird:** Registered ten Final Fantasy Wiki pages (`ffwiki-axe-beak`, `ffwiki-bomb-ix`, `ffwiki-clipper`, `ffwiki-hedgehog-pie`, `ffwiki-ironite`, `ffwiki-ladybug`, `ffwiki-mandragora`, `ffwiki-serpion`, `ffwiki-axolotl`, `ffwiki-gigan-toad`; 703 sources). Cross-checked 56 displayed core stats across 12 records (Axe Beak, Bomb, Clipper, Hedgehog Pie, Ironite, Ladybird/Ladybug, Friendly Ladybird, Mandragora, Serpion, Axolotl, Gigan Toad [A], and Gigan Toad [B]).
2. **Conflicts and boundaries:** Preserved Mandragora's MP conflict (`342` GameFAQs vs `344` Final Fantasy Wiki) and Gigan Toad [B]'s EXP (`0` vs `178`) and Gil (`0` vs `288`) conflicts as `disputed`. Added Friendly Ladybird's single-source `244 HP` figure. Bomb (`1 AP`) and Ironite (`2 AP`) are fully cross-checked; AP stays `single-source` on the ten records where tables omit AP or print a `1–2` range.
3. **Verification:** Regenerated references. Full verification passes: 309/309 tests, lint, typecheck, 0-error audit (191 warnings; 703 sources; 802/802 loot slots), build, and diff check.

## Checks already run

- `npm run generate:reference-data` — passed (170 enemies, 245 encounters, 24 Blue Magic spells).
- `npm run audit:data` — passed (0 errors, 191 coverage warnings; 802/802 enemy item slots linked).
- `npm run typecheck` — passed.
- `npm run lint` — passed.
- `npm test` — passed (310/310 tests, 0 failures).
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
