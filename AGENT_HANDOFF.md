# FFIX Guide — Agent Handoff

- **As of:** 2026-12-04
- **Repository:** `Appl3Tree/FFIX-Guide` (`main`; cloned locally)
- **Latest content/QA milestone:** B05 remaining item-path provenance reconciliation (15/30 paths independently corroborated; final 15 single-source paths are explicit starting/guest-equipment omissions or unsupported recovery claims; 779 sources; 323/323 tests)

## Goal and constraints

Continue the full FFIX Interactive 100% Completion Guide described in the original pasted brief. This source-research and app project is still in progress; this handoff and the remote push do not complete the larger objective. Use `PROJECT_PLAN.md`, `TASK_BACKLOG.md`, `CONTENT_COVERAGE.md`, `RESEARCH_SOURCES.md`, and `USER_SETUP_CHECKLIST.md` as the detailed project record.

The last Codex goal-status check reported **blocked** without exposing a reason. The broader guide objective remains unfinished. Preserve that objective and its prior work; do not treat this handoff milestone as a replacement or completion.

The owner does not have FFIX installed on the Mac and explicitly does not want it installed. Do not install or launch FFIX or CrossOver, and do not ask for access to either. No game or CrossOver access occurred. Continue with repository work and published sources; label direct gameplay or current-release behavior unverified unless verified from an allowed source.

## Remote and local state

The public `origin` is configured at `https://github.com/appl3tree/FFIX-Guide.git`; remote `main` remains at handoff commit `3c9a5bb`. Local `main` includes milestones through `4e0132f` plus this milestone commit. The expected Pages URL currently returns HTTP 404. Do not redo the remote merge, push, configure Pages, or run GitHub Actions unless requested.

## Latest completed content and verification work

1. **Remaining item-path reconciliation:** Registered 13 Final Fantasy Wiki equipment/synthesis pages (779 sources total) and independently corroborated 15 of the 30 remaining single-source acquisition paths: Cat's Claws, Rod, Bronze Armor, Blank/Marcus Iron Swords, Steiner Broadsword, Cinna Hammer, Beatrix Save the Queen, Butterfly Sword, The Ogre, Exploda, two Barette routes, Cachusha, and Coral Ring.
2. **Final 15 source boundaries:** Exhaustively reviewed the other paths and retained exactly 15 as single-source. Eight reviewed equipment pages omit or conflict with the modeled starting/guest copies (Bronze Helm, Garnet/Eiko Silk Shirts, Zidane Dagger, three Leather Hats, Leather Shirts, Beatrix Iron Helm/Mythril Gloves/Desert Boots); two first-hand recovery claims remain independently unsupported (Alexandria studio Ore and three Disc IV Burmecia pickups). A regression assertion fixes the exact boundary and prevents false provenance.
3. **Verification:** Regenerated references. Full verification passes: 323/323 tests, lint, typecheck, 0-error audit (191 warnings; 779 sources; 802/802 loot slots), build, and diff check.

### Previous milestone

1. **Complete platform achievement catalog (`4e0132f`):** Added independent provenance to 354/356 platform achievement records while preserving Android Backstabber/Movie Critic as source-scoped due the published 83-vs-85 mobile conflict.
2. **Verification:** Regenerated references. Full verification passes: 322/322 tests, lint, typecheck, 0-error audit (191 warnings; 766 sources; 802/802 loot slots), build, and diff check.

## Checks already run

- `npm run generate:reference-data` — passed (170 enemies, 245 encounters, 24 Blue Magic spells).
- `npm run audit:data` — passed (0 errors, 191 coverage warnings; 802/802 enemy item slots linked).
- `npm run typecheck` — passed.
- `npm run lint` — passed.
- `npm test` — passed (323/323 tests, 0 failures).
- `npm run build` — passed (main 1,043.91 kB / 255.17 kB gzip; existing large-chunk advisory remains).
- `git diff --check` — passed.
- Live Chromium accessibility review — keyboard-only primary navigation, skip link, Disc tab arrow navigation, 320px mobile drawer focus entry/trap/Escape/restoration, background inertness, and 200% root-text resize/reflow passed with no horizontal overflow across all seven primary views at 1280px and Overview/Walkthrough/Reference at 320px. No code defect found. CDP page scale confirmed 2× visual scaling but did not emulate browser layout zoom; true browser-UI zoom, screen-reader announcements, and physical-device behavior remain open.
- B10 cloud schema/reconciliation tests — passed (14/14). `npm run test:rules` did not start because Java is unavailable; prior 5/5 Firestore emulator evidence is historical and production Rules remain unverified.

Note: Direct outbound HTTP fetches to external FFIX guide domains fail with `ECONNRESET` in the current Linux environment; new external source cross-checks require reachable web access.

## Immediate next work

Continue source-only B04/B05 enemy and loot reconciliation when a new source materially adds evidence. Continue B02/B05 seller-window work when new published evidence is available. Preserve unresolved live-menu and release behavior explicitly, and keep route claims tied to their platform/version sources.

## Larger work still open

The current audit reports 191 coverage warnings. All 44 walkthrough chapters have authored content but remain partial. The item catalog has 332 partial item records; the bestiary has 170 partial enemy records across 245 encounter groups. Route/prerequisite coverage, exact missable and cutoff research, achievement trigger/missability and version differences, complete inventories and enemy coverage, and source disputes remain unfinished.

Manual screen-reader and true browser-UI zoom review, physical-device checks, production Firebase configuration/authentication, Pages enablement/deployment, publication of newer local commits, and owner acceptance remain open in the project records. Keyboard-only primary navigation/mobile drawer behavior and 200% text-resize reflow are now browser-verified; no defect was found. The public repository itself is verified. These are separate from the no-game-install constraint; do not treat it as permission to install anything.
