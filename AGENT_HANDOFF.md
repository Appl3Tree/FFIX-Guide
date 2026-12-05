# FFIX Guide — Agent Handoff

- **As of:** 2026-12-04
- **Repository:** `/Users/forrest/Repos/FFIX-Guide`
- **Latest content milestone:** `76a43cc Record Hades HP source conflict and handoff`

## Goal and constraints

Continue the full FFIX Interactive 100% Completion Guide described in the original pasted brief. This source-research and app project is still in progress; this handoff and the remote push do not complete the larger objective. Use `PROJECT_PLAN.md`, `TASK_BACKLOG.md`, `CONTENT_COVERAGE.md`, `RESEARCH_SOURCES.md`, and `USER_SETUP_CHECKLIST.md` as the detailed project record.

The last Codex goal-status check reported **blocked** without exposing a reason. The broader guide objective remains unfinished. Preserve that objective and its prior work; do not treat this handoff milestone as a replacement or completion.

The owner does not have FFIX installed on the Mac and explicitly does not want it installed. Do not install or launch FFIX or CrossOver, and do not ask for access to either. No game or CrossOver access occurred. Continue with repository work and published sources; label direct gameplay or current-release behavior unverified unless verified from an allowed source.

## Remote and local state

The user asked to merge the accumulated work into the GitHub remote. The current branch was pushed to `Appl3Tree/FFIX-Guide` `main` as a fast-forward from `b36ac40` to `76a43cc`; the push succeeded and GitHub returned the handoff file from `main`. The push included the accumulated guide/app work (616 commits and 94 changed paths relative to that remote base). This handoff revision records the push and supersedes the stale pre-push handoff text. No force push, pull request, or GitHub Actions run was used.

The working branch is `codex/ffextreme-kupo-nut-rejoin`. The local `origin/main` tracking ref had not been refreshed after the successful push, so fetch before relying on local remote-tracking status. The latest content milestone is committed; the handoff correction is included with this continuation record.

## Latest completed content work

Hades's published stat tables disagree on HP: GameFAQs and Final Fantasy Online report 55,535 HP; Caves of Narshe reports 65,535 HP. All three report Level 92, MP 9,999, EXP 65,535, AP 30, and Gil 9,638. The bestiary preserves both HP claims as a source dispute rather than choosing one.

Loot attribution remains source-scoped: Caves of Narshe supports the ordered item identities from its numbered slots; GameFAQs supplies named rarity labels; Opa-Til supplies source-reported rates. Final Fantasy Online supports the stat comparison, not steal strategy. Keep those distinctions intact.

The milestone touched `src/data/enemies.ts`, `src/data/items.ts`, `src/data/sources.ts`, `src/data/sourceLinks.ts`, generated `src/data/itemEnemyIndex.ts`, `scripts/audit-data.ts`, `RESEARCH_SOURCES.md`, `TASK_BACKLOG.md`, `CONTENT_COVERAGE.md`, `PROJECT_PLAN.md`, and this handoff. The audit guard checks the Hades HP disagreement and requires encounter plus loot-slot provenance for those item paths.

## Checks already run

- `npm run generate:reference-data` — passed; generated indexes for 170 enemies and 245 encounters.
- `npm run audit:data` — passed with 0 errors and 191 coverage warnings; 647 source records, 332 partial item records, 2,404 acquisition paths, 170 partial enemy records, 245 encounters, and 802/802 modeled item-bearing enemy slots linked.
- `npm run typecheck` — passed.
- `npm run lint` — passed.
- `git diff --check` — passed.
- Unit tests, production build, gameplay, browser, and release checks were not run for this milestone.

The first audit run flagged a stale generated enemy index and overbroad Hades path provenance. Regenerating the index and narrowing path provenance to encounter/loot-slot sources resolved the errors.

## Immediate next work

Continue source-only B04/B05 enemy and loot reconciliation when a new source materially adds evidence. Continue B02/B05 seller-window work when new published evidence is available. Preserve unresolved live-menu and release behavior explicitly, and keep route claims tied to their platform/version sources.

## Larger work still open

The current audit reports 191 coverage warnings. All 44 walkthrough chapters have authored content but remain partial. The item catalog has 332 partial item records; the bestiary has 170 partial enemy records across 245 encounter groups. Route/prerequisite coverage, exact missable and cutoff research, achievement trigger/missability and version differences, complete inventories and enemy coverage, and source disputes remain unfinished.

Manual screen-reader and true-zoom review, physical-device checks, production Firebase configuration/authentication, repository and Pages deployment, and owner acceptance remain open in the project records. These are separate from the no-game-install constraint; do not treat it as permission to install anything.
