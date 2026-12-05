# FFIX Guide — Agent Handoff

- **As of:** 2026-12-04
- **Repository:** `Appl3Tree/FFIX-Guide` (`main`; cloned locally)
- **Latest content/QA milestone:** B04/B05 Chocograph, item-path, ability-conflict, and objective provenance cross-check (42 paths + all 5 remaining non-achievement objectives upgraded; 0 non-achievement single-source objectives; 765 sources; 321/321 tests)

## Goal and constraints

Continue the full FFIX Interactive 100% Completion Guide described in the original pasted brief. This source-research and app project is still in progress; this handoff and the remote push do not complete the larger objective. Use `PROJECT_PLAN.md`, `TASK_BACKLOG.md`, `CONTENT_COVERAGE.md`, `RESEARCH_SOURCES.md`, and `USER_SETUP_CHECKLIST.md` as the detailed project record.

The last Codex goal-status check reported **blocked** without exposing a reason. The broader guide objective remains unfinished. Preserve that objective and its prior work; do not treat this handoff milestone as a replacement or completion.

The owner does not have FFIX installed on the Mac and explicitly does not want it installed. Do not install or launch FFIX or CrossOver, and do not ask for access to either. No game or CrossOver access occurred. Continue with repository work and published sources; label direct gameplay or current-release behavior unverified unless verified from an allowed source.

## Remote and local state

The public `origin` is configured at `https://github.com/appl3tree/FFIX-Guide.git`; remote `main` remains at handoff commit `3c9a5bb`. Local `main` includes milestones through `b4bb072` plus this milestone commit. The expected Pages URL currently returns HTTP 404. Do not redo the remote merge, push, configure Pages, or run GitHub Actions unless requested.

## Latest completed content and verification work

1. **Chocograph, pickup, redemption, and ability-conflict provenance:** Registered seven Final Fantasy Wiki references (`ffwiki-chocograph`, `ffwiki-chocobo-hot-and-cold`, `ffwiki-venetia-shield`, `ffwiki-kupo-nut`, `ffwiki-level-grinding`, `ffwiki-trident`, `ffwiki-six-dragons`; 765 sources total). Corroborated all 39 formerly single-source Chocograph item reward paths (including Chocograph #10 Magician Robe), Hot & Cold 250-point Ore redemption, Desert Palace Shadow Chamber Venetia Shield chest, and Vivi's Shopping ATE Kupo Nut path (42 item acquisition paths upgraded; 30 single-source paths remain across starting-equipment, single-source synthesis disputes, studio Ore, and Disc IV Burmecia recovery). Corroborated Trident → Luna and Heavy Lance → Six Dragons while preserving Jegged's conflicting `item-ability.trident.six-dragons` as the sole single-source equipment-ability claim out of 413.
2. **Zero non-achievement single-source objectives:** Cross-checked all five remaining non-achievement single-source objectives (`disc-1.lindblum.kupo-nut`, `disc-4.final-preparations.level-ap-gil`, `disc-4.final-preparations.ozma-rewards`, `disc-4.the-final-battle.trance-kuja`, `disc-4.the-final-battle.necron`) against Final Fantasy Wiki and Jegged. All 682 non-achievement objectives across the guide now have multi-source provenance.
3. **Verification:** Regenerated references. Full verification passes: 321/321 tests, lint, typecheck, 0-error audit (191 warnings; 765 sources; 802/802 loot slots), build, and diff check.

### Previous milestone

1. **Complete Disc I–IV enemy loot cross-check (`b4bb072`):** Reused 33 Final Fantasy Wiki pages to upgrade 171 Disc I slots while preserving Serpion's Rare Steal conflict; 764/802 item-bearing enemy loot slots are multi-source and all 38 remaining single-source slots are explicit conflicts or form boundaries.
2. **Verification:** Regenerated references. Full verification passes: 320/320 tests, lint, typecheck, 0-error audit (191 warnings; 758 sources; 802/802 loot slots), build, and diff check.

## Checks already run

- `npm run generate:reference-data` — passed (170 enemies, 245 encounters, 24 Blue Magic spells).
- `npm run audit:data` — passed (0 errors, 191 coverage warnings; 802/802 enemy item slots linked).
- `npm run typecheck` — passed.
- `npm run lint` — passed.
- `npm test` — passed (321/321 tests, 0 failures).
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
