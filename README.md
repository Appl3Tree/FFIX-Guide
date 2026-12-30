# Final Fantasy IX — Interactive Companion & 100% Completion Guide

An offline-first, interactive companion and completion guide for *Final Fantasy IX* spanning all **44 chapters across Discs I–IV** — from the opening Prima Vista heist in Alexandria through Memoria, Ozma, Necron, and the ending.

Public URL: <https://appl3tree.github.io/FFIX-Guide/>

Project tracking: [task backlog](TASK_BACKLOG.md) · [coverage matrix](CONTENT_COVERAGE.md) · [project plan](PROJECT_PLAN.md) · [user setup checklist](USER_SETUP_CHECKLIST.md)

## Features & Checklist Coverage

- **Complete 44-Chapter Linear Walkthrough (Discs I–IV):** Nine Disc I chapters, sixteen Disc II chapters, fourteen Disc III chapters, and five Disc IV chapters authored room by room in chronological walking order, with inline treasures, field pickups, boss steal tables, area encounter rosters, merged shop & synthesis hubs, Active Time Events, and cutoff warnings placed directly on the steps where they occur.
- **Missables & Point-of-No-Return Guardrails:** Profile-aware cutoff tracking covering permanent one-time missables (including Magic Hammer on Terra, Namingway Card, Octagon Rod, Hamelin, Stiltzkin's 8-stop chain, Hippaul Racing, Morrid's Coffees, Nero Family Checkpoint #10, and the Hammer / Tin Armor ending choice), separate warning acknowledgements, and confirmation gates before advancing past open high/critical cutoffs.
- **Active Time Events & Movie Critic (83 Scenes):** Tracks all 83 ATEs across Discs I–III — 80 Movie Critic-eligible scenes (79 viewable on one save due to Treno's mutually exclusive Vivi branch) plus 3 automatic Mogster tutorial ATEs — with prerequisite chaining and inline step checkboxes.
- **Inline Ragtime Mouse Quiz Tracker:** Searchable True/False answer key covering all 16 Ragtime Mouse statements across its four story windows (Ice Cavern, Outer Continent, Aerial Exploration, and Final Preparations) synced directly with the shared progress store.
- **Sidequests, Minigames & Mastery Reference:** Dedicated trackers and searchable reference tables for all 24 Quina Blue Magic spells (with enemy teachers and party-availability accuracy), Support Ability mastery, Chocobo Hot & Cold (24 Chocographs, 6 Pieces, Mountain Cracks, Dive Spots, and 21 Beaches), Frog Catching (99-frog Quale route), 100 Tetra Master cards, Stellazzio, Mognet, Treno Auction resale chains, and Friendly Creatures.
- **Multi-Platform Achievement Catalogs:** Separate progress tracking for Steam (85 achievements), PS4 (51 gameplay trophies + Platinum), Xbox (51 achievements), iOS Game Center (83), and Android Google Play (85), linked directly to their corresponding walkthrough checkpoints.
- **Excalibur II Timer & Route Map:** Source-backed 12-hour Excalibur II checkpoint splits with manual save-clock countdown alongside a 44-chapter interactive Route Map covering story progression and optional detours.
- **Local Profiles & Optional Cloud Sync:** Versioned local storage (`FFIX-Guide.progress`), multiple playthrough profiles, JSON export/restore, and optional Firebase Authentication + Firestore sync (`users/{uid}/guides/ff9`) with offline-safe merging and three-way conflict review. (Emulator checks pass; production Firebase configuration depends on environment variables configured by the project owner.)

See [PROJECT_PLAN.md](PROJECT_PLAN.md) and [CONTENT_COVERAGE.md](CONTENT_COVERAGE.md) for the phased work and coverage state.
See [ROUTE_SIMULATION.md](ROUTE_SIMULATION.md) for the static chapter-by-chapter playthrough log, Movie Critic branch simulation, and remaining route checkpoints.
See [USER_SETUP_CHECKLIST.md](USER_SETUP_CHECKLIST.md) for the consolidated GitHub, Firebase, authentication, Firestore, and production acceptance actions that require the project owner's account.

## Local development

Requires Node.js 22 or later and npm.

```sh
npm ci
npm run dev
```

Before proposing a change, run:

```sh
npm run lint
npm run typecheck
npm test
npm run audit:data
npm run build
```

The Vite base path is set to `/FFIX-Guide/`. The build copies `index.html` to `404.html` for GitHub Pages route fallback.

## Progress and profiles

Progress is stored in the browser under `FFIX-Guide.progress`. A profile contains its goal, route, specific platform release, optional manually entered game clock, recorded Excalibur II checkpoint times, objective marks, and warning acknowledgements. Profile names are trimmed to 40 characters and must be unique ignoring case; older or restored duplicates remain intact and receive distinct labels in the profile switchers. Missable records show actionable, available-later, missed, recoverable, complete, unplaced, or excluded status. Before advancing the current area past known high/critical warning windows, the guide asks the player to review and acknowledge them. Acknowledgement is separate from objective completion. The timer shows time remaining to 12 hours and compares the entered clock with the selected source checkpoint; it warns when the clock is more than five minutes behind that target. The 45 checkpoint targets are source-reported for original PlayStation NTSC baseline paths A, B, and Level 1. The guide also shows the FAQ's cumulative Path C and Combined detours and remaining buffers; those variants have no published per-checkpoint offsets. None of these routes has been independently timed here, and PAL or modern-release timing remains unverified. The app does not read game save files. Older broad PlayStation/mobile profile values remain readable in restored backups. Export downloads all profiles as JSON; restore replaces the browser library with a validated backup.

Objective IDs are stable domain identifiers, not list positions or UI labels. An unchecked change is represented as a timestamped `false` mark, so sync can preserve removals instead of treating every checkbox as an add-only set. Local emulator checks cover conflict resolution and offline recovery; production authentication and physical-device sync still need owner acceptance.

## Firebase and security

Firebase initializes only when all four required public web-app values are present: `VITE_FIREBASE_API_KEY`, `VITE_FIREBASE_AUTH_DOMAIN`, `VITE_FIREBASE_PROJECT_ID`, and `VITE_FIREBASE_APP_ID`. The checked-in `.env.example` is intentionally blank, so a local build without `.env.local` stays local-only. The Auth/Firestore client, schema validation, per-user Rules, offline reconciliation, conflict handling, and Emulator checks are implemented.

For local development, copy the required values from your Firebase web app into an ignored `.env.local`; never commit that file. For deployment, add the same values as GitHub Actions **Variables**. These are public browser configuration, not passwords, service-account credentials, or OAuth secrets. Google Authentication, per-user Firestore Rules, authorized-domain restrictions, and API-key restrictions provide the access boundary. See [USER_SETUP_CHECKLIST.md](USER_SETUP_CHECKLIST.md) for the exact owner setup sequence. No production Firebase project or deployed sync configuration has been verified in this checkout.

## GitHub Pages deployment

`.github/workflows/deploy.yml` validates pull requests and deploys the `main` branch to GitHub Pages. It runs lint, unit tests, data audit, and production build before uploading `dist/`; the committed Vite base path is `/FFIX-Guide/` and `postbuild` creates the SPA fallback.

The public repository is at `https://github.com/Appl3Tree/FFIX-Guide` and the deployed guide is available at `https://appl3tree.github.io/FFIX-Guide/`. GitHub Actions is selected as the publishing source. Workflow run [#49714641268](https://github.com/Appl3Tree/FFIX-Guide/actions/runs/49714641268) passed checkout, `npm ci`, lint, all 341 unit tests, production build, artifact upload, and `deploy-pages`; the deployed URL returned the guide’s Playthrough Setup surface. Production Firebase values, sign-in, and multi-device behavior remain separately unverified.

## Architecture

- `src/data/guide.ts` — game scope, source records, missable records, objective records, and chapter inventory.
- `src/data/walkthrough.ts` (`walkthroughDisc1.ts`–`walkthroughDisc4.ts` + `walkthroughSectionMap.ts`) — complete 44-chapter walkthrough sections, chronological step-level inline placements, and source-linked steps across Discs I–IV through Necron and the ending.
- `src/domain/progress.ts` — versioned local library, stable profiles, checkpoint split persistence, and merge-ready objective marks.
- `src/domain/cloudProgress.ts`, `src/domain/sync.ts`, and `src/hooks/useCloudSync.ts` — optional Firebase persistence, three-way reconciliation, and sync state; `firestore.rules` enforces per-user access.
- `src/data/excalibur2.ts` — source-target checkpoint schedule and manual save-clock parsing/formatting.
- `src/data/ates.ts` — source-linked ATE scene records, individual progress IDs, prerequisites, and the Movie Critic target/branch data.
- `src/App.tsx` and `src/styles.css` — responsive guide workspace.
- `scripts/audit-data.ts` — duplicate-ID and source/objective/chapter relationship checks; incomplete research is reported as a warning, never as completion.
- Root-level project documents — research sources, audit strategy, current coverage, architecture, and testing records.

## Source use

Reference guides inform facts and scope, not copied walkthrough prose. Facts are represented as structured records with source IDs and a verification state. See [RESEARCH_SOURCES.md](RESEARCH_SOURCES.md) for the initial source register and unresolved claims.
