# FFIX Guide — Agent Handoff

- **As of:** 2026-12-04
- **Repository:** `Appl3Tree/FFIX-Guide` (`main`; cloned locally)
- **Latest content/QA milestone:** B04/B05 registered RPGClassics loot/source-scope reconciliation (288/288 tests passing)

## Goal and constraints

Continue the full FFIX Interactive 100% Completion Guide described in the original pasted brief. This source-research and app project is still in progress; this handoff and the remote push do not complete the larger objective. Use `PROJECT_PLAN.md`, `TASK_BACKLOG.md`, `CONTENT_COVERAGE.md`, `RESEARCH_SOURCES.md`, and `USER_SETUP_CHECKLIST.md` as the detailed project record.

The last Codex goal-status check reported **blocked** without exposing a reason. The broader guide objective remains unfinished. Preserve that objective and its prior work; do not treat this handoff milestone as a replacement or completion.

The owner does not have FFIX installed on the Mac and explicitly does not want it installed. Do not install or launch FFIX or CrossOver, and do not ask for access to either. No game or CrossOver access occurred. Continue with repository work and published sources; label direct gameplay or current-release behavior unverified unless verified from an allowed source.

## Remote and local state

`origin/main` contains work through `3c9a5bb`; local `main` includes milestones through `68d86ef` plus this milestone commit. Do not redo the remote merge, and do not push or run GitHub Actions unless requested.

## Latest completed content and verification work

1. **Registered loot provenance (`src/data/enemies.ts`):** Linked RPGClassics identity evidence to 33 item-bearing slots across Bandersnatch, Cerberus, Hecteyes, Land Worm, Mistodon [B], and Abadon [B], plus Kraken Left Tentacle's Elixir slot. GameFAQs retains exact tier/side scope; Opa-Til retains reported-rate scope.
2. **Ipsen source correction:** Removed the shared T–Z bestiary source from Agares, Cerberus, and Gargoyle. Ipsen profiles now cite only their alphabetically matching RPGClassics pages; Taharka retains T–Z explicitly.
3. **Audit/test coverage:** Added source-role, exact-page, and Kraken normalization guards. Existing acquisition paths already carried the correct item-identity sources, so catalog counts, availability, and encounter scope are unchanged. No gameplay/current-release verification occurred.

## Checks already run

- `npm run generate:reference-data` — passed (170 enemies, 245 encounters, 24 Blue Magic spells).
- `npm run audit:data` — passed with 0 errors and 191 coverage warnings (44 partial chapters, 144 missables, 1,038 objectives, 647 sources, 332 partial items, 2,404 acquisition paths, 170 partial enemies, 245 encounters, 802/802 item-bearing enemy slots linked).
- `npm run typecheck` — passed.
- `npm run lint` — passed.
- `npm test` — passed (288/288 tests, 0 failures).
- `npm run build` — passed (`ReferenceView` 117.58 kB / 24.66 kB gzip; `TetraMasterReference` 7.32 kB / 2.74 kB gzip; main 1,237.44 kB / 265.41 kB gzip; items 1,789.02 kB / 244.49 kB gzip; Vite large-chunk advisory remains).
- `git diff --check` — passed.
- Browser/accessibility audit (`npm run test:a11y`; Playwright browsers not cached here), gameplay, and release checks were not run.

Note: Direct outbound HTTP fetches to external FFIX guide domains fail with `ECONNRESET` in the current Linux environment; new external source cross-checks require reachable web access.

## Immediate next work

Continue source-only B04/B05 enemy and loot reconciliation when a new source materially adds evidence. Continue B02/B05 seller-window work when new published evidence is available. Preserve unresolved live-menu and release behavior explicitly, and keep route claims tied to their platform/version sources.

## Larger work still open

The current audit reports 191 coverage warnings. All 44 walkthrough chapters have authored content but remain partial. The item catalog has 332 partial item records; the bestiary has 170 partial enemy records across 245 encounter groups. Route/prerequisite coverage, exact missable and cutoff research, achievement trigger/missability and version differences, complete inventories and enemy coverage, and source disputes remain unfinished.

Manual screen-reader and true-zoom review, physical-device checks, production Firebase configuration/authentication, repository and Pages deployment, and owner acceptance remain open in the project records. These are separate from the no-game-install constraint; do not treat it as permission to install anything.
