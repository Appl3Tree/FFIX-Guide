# FFIX Guide — Agent Handoff

**Handoff date:** 2026-12-04  
**Repository:** `/Users/forrest/Repos/FFIX-Guide`  
**Previous committed milestone:** `d185314 Cross-check Fossil Roo Remedy listing`  
**Milestone:** Hades source cross-check and this handoff; check Git status/log for its commit state.

## Goal and operating constraints

The objective is to complete the user's full FFIX Interactive 100% Completion Guide to the definition of done in the original pasted brief. Continue the route, missable/cutoff, ATE, achievement, item, bestiary, interface, accessibility, and production work recorded in `PROJECT_PLAN.md`, `TASK_BACKLOG.md`, `CONTENT_COVERAGE.md`, `RESEARCH_SOURCES.md`, and `USER_SETUP_CHECKLIST.md`. Keep local milestone commits. Do not push or run GitHub Actions without explicit need.

The Codex goal tool reported the goal as **blocked** on 2026-12-04; it did not expose a reason. The objective is not complete. Prior work recorded it as active. Do not replace or narrow the full guide objective.

The owner does not have FFIX installed on the Mac and explicitly does not want it installed. Do not install or launch FFIX or CrossOver, and do not ask for access to either. No game or CrossOver access occurred. Continue with repository work and published sources; leave any direct gameplay or current-release claims marked unverified.

## Work in progress

The current uncommitted change cross-checks Hades's source-reported statistics. GameFAQs and Final Fantasy Online report Level 92 and 55,535 HP; Caves of Narshe reports Level 92 and 65,535 HP. The three tables agree on MP 9,999, EXP 65,535, AP 30, and Gil 9,638. Both HP values are represented as disputed in the bestiary. Sources: [Caves of Narshe Hades profile](https://www.cavesofnarshe.com/ff9/w_enemy.php?enemy=Hades) and [Final Fantasy Online optional-boss table](https://ffonline.com/ff9/enemies/optional-bosses).

Files currently modified:

- `src/data/enemies.ts` — Hades stat claims, source lists, loot provenance, and dossier note.
- `src/data/items.ts` — Caves of Narshe linked to the Hades loot paths.
- `src/data/sources.ts` and `src/data/sourceLinks.ts` — registered direct Hades pages for Caves of Narshe and Final Fantasy Online.
- `src/data/itemEnemyIndex.ts` — regenerated reference index.
- `scripts/audit-data.ts` — guard for the Hades HP disagreement; Hades path provenance now requires encounter and loot-slot sources rather than every source attached to the overall enemy dossier.
- `RESEARCH_SOURCES.md` — source register and Hades stat cross-check notes.
- `TASK_BACKLOG.md`, `CONTENT_COVERAGE.md`, and `PROJECT_PLAN.md` — latest milestone and updated source-first next focus.
- `AGENT_HANDOFF.md` — this continuation state and the no-install constraint.

Source scope is explicit in the dossier: Caves of Narshe supports the ordered item identities from its numbered slots, GameFAQs supplies named rarity labels, and Opa-Til supplies source-reported rates. Final Fantasy Online is a stats source, not a steal-strategy source. Keep those distinctions intact in future edits.

## Checks already run

- `npm run generate:reference-data` — passed; generated indexes for 170 enemies and 245 encounters.
- `npm run audit:data` — passed with 0 errors and 191 coverage warnings; 647 source records, 332 partial item records, 2,404 acquisition paths, 170 partial enemy records, 245 encounters, and 802/802 modeled item-bearing enemy slots linked.
- `npm run typecheck` — passed.
- `npm run lint` — passed.
- `git diff --check` — passed.
- Unit tests, production build, gameplay, browser, and release checks were not run for this change.

The first audit run flagged the stale generated enemy index and overbroad Hades path provenance. Regenerating the index and requiring the encounter/loot-slot sources for those item paths resolved the errors; the latest audit passes.

## Immediate next steps

1. Review the final diff and verify the Hades source attribution remains source-scoped.
2. If this milestone is not committed yet, commit locally; do not push.
3. Continue source-only B04/B05 enemy and loot reconciliation where a new source materially adds evidence; continue B02/B05 seller-window work when new published evidence is available. Preserve unresolved live-menu and release behavior explicitly.

## Larger work still open

The current audit reports 191 coverage warnings. All 44 walkthrough chapters have authored content but remain partial. The item catalog has 332 partial item records; the bestiary has 170 partial enemy records across 245 encounter groups. Route/prerequisite coverage, exact missable and cutoff research, achievement trigger/missability and version differences, complete inventories and enemy coverage, and source disputes remain unfinished.

Manual screen-reader and true-zoom review, physical-device checks, production Firebase configuration/authentication, repository and Pages deployment, and owner acceptance remain open in the project records. These are separate from the user's no-game-install constraint; do not treat that constraint as permission to install anything.
