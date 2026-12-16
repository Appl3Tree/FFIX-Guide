# FFIX Guide — Agent Handoff

- **As of:** 2026-12-16
- **Repository:** `Appl3Tree/FFIX-Guide` (`main`; cloned locally)
- **Latest content/QA milestone:** Zero-Author-Leak Generated Shards, Dark Mode Full-App Audit, Phantom-Checkmark Fix & Platform-Aware Walkthrough Achievements (52 JS chunks, 0 static import cycles, 0 Vite >500 kB chunk warnings; 370/370 tests; 7×5 + Light & Dark + production `dist/` preview a11y pass with `totalDomLeaks: 0`; 5/5 Firestore Rules pass; 974 sources)

**Latest Zero-Author-Leak Shards, Dark Mode Full-App Fix, Phantom-Checkmark Fix & Walkthrough Achievements (2026-12-16):** Expanded `src/lib/playerCopy.ts` to cover 100% of all registered publishers, websites, author handles, domains, and meta-guide wording across `src/data/sources.ts`, sanitized all generated UI shards at generation time (`chapterInlineDisc1–4.ts`, `globalSearchPart1–4.ts`, `shopReferencePart1–2.ts`, `treasureReferenceIndex.ts`, `synthesisReferenceIndex.ts`, also fixing `Eat: [object Object]` in enemy search subtitles and formatting `ChocographReference`/`FrogCatchReference`), and added an exhaustive unit test over both canonical data and all 12 generated UI shards (`370/370` tests). Fixed unchecked custom checkboxes showing phantom checkmarks in Dark Mode (`.custom-check svg { opacity: 0 }` until `input:checked`, plus scoped `:root[data-theme="dark"] .objective-check > span:not(.custom-check)`). Audited and fixed every remaining light-background and low-contrast Dark Mode element across all 7 routes and all 14 Reference sub-tabs (`0/21` views with issues). Added platform-aware inline **Achievement / Trophy** checklists directly inside Walkthrough steps & chapter headers for Steam, PS4, Xbox, iOS, and Android (`86/86` parity achievements mapped, synced 1:1 with the Achievements tab, hidden on PS1/Switch/unset or when achievements are excluded).

**Prior Production Bundle Circular-Chunk Fix & Cycle Guard (2026-12-16):** Grouped `src/data/chocobo.ts` into the `progression-data` manual chunk in `vite.config.ts` to eliminate the Rollup static circular chunk import between `guide-data` and `progression-data` that threw `ReferenceError: Cannot access 'g' before initialization` at runtime in production `dist/`. Added `scripts/check-bundle-cycles.mjs` to `postbuild` (blocking any future static JS chunk cycle in local builds and GitHub Actions), added an isolated `vite preview` production `dist/` Chromium smoke check (`0` `pageerror`/`console.error`) to `npm run test:a11y`, and relabeled Walkthrough's advance control from `Complete & continue` to `Continue to <Next Chapter> →` so it accurately reflects advancing `currentAreaId` without falsely marking unfinished objectives complete.

**Prior Consumer-Readiness Suite milestone (2026-12-16):** Fixed Global Search category tab squishing on high-match queries (`flex-shrink: 0; flex-wrap: wrap` cleanly wrapping all 10 tabs into 2 rows with zero horizontal scrollbar). Deduplicated 156 repeated multi-step objective checkboxes across Walkthrough chapters (rendering each unique objective once on its final step) and collapsed `section.preparationGuidance` into 1-line `Prep & Level Tips` disclosures. Added FOUC-free Light / Dark / Auto theme switcher (`src/lib/theme.ts`, `index.html`, topbar toggle, WCAG AA dark palette verified by axe-core). Converted Reference from a 13-accordion stack into a 7-tab Reference Library (`Quests & Collections`, `Bestiary`, `Items & Gear`, `Abilities`, `Shops & Synth`, `Treasures`, `Minigames & Cards`) with full `⌘K` deep-link support. Added interactive `CollectionsTracker` (`src/components/CollectionsTracker.tsx`) covering Stellazzio Coins (17), Friendly Creatures (9), Stiltzkin Bundles (9), Morrid's Coffees (5), and Mognet Central (41) synced 1:1 with Walkthrough & Missables. Added sharded lazy `ItemQuickPeekModal` (`src/lib/itemQuickPeek.ts`, `src/components/ItemQuickPeekModal.tsx`) for inline item/ability/route quick-peeks directly inside Walkthrough Boss Steals/Drops, Area Enemies, Treasures, Shops, and Synthesis without losing scroll position. Reordered Overview so Active Save + Progress + `Start / Continue Walkthrough` + Next Missable Warning sit above the fold ahead of Run Profile Settings, and added one-click `Complete & continue to <Next Chapter> →` at the bottom of Walkthrough chapters (preserving the One-Way Gate Review cutoff guard).

**Latest Step-Level Walkthrough Interleaving, Global `⌘K` Command Palette & Consumer-Readiness Polish (2026-12-16):** Bound every walkthrough treasure (269), boss/fixed encounter (86), merged shop (65), synthesis hub (18), and ATE (83) to its exact canonical `stepId` in `src/data/walkthroughSectionMap.ts` so items appear directly beneath the step where you encounter them with zero backtracking. Reworked `⌘K` / `/` into a full Command Palette (`src/components/GlobalSearchModal.tsx` + 4 lazy shards `src/data/globalSearchPart1–4.ts`, 207–342 kB each) indexing 2,600+ entries across 10 categories (Walkthrough chapters/sections/steps, 199 Enemies, 341 Items, Abilities/Blue Magic/Summons, Synthesis, Shops, Treasures, Missables, ATEs, platform Achievements, Ragtime Mouse Quiz with instant `TRUE (O)`/`FALSE (X)` answers, 24 Chocographs, 100 Tetra Master Cards, 23 Sidequests, and 8 Characters) with deep-link jumps directly into pre-filtered Reference databases or scrolled & highlighted Walkthrough steps. Added Overview `Start/Continue Walkthrough →` CTA, Walkthrough `Hide completed steps` toggle, and floating `↑ Top` scroll button (`369/369` tests, 7×5 + global-search a11y 0 violations, `totalDomLeaks: 0`, 5/5 Firestore Rules, 0 Vite >500 kB chunk warnings). Firebase remains deferred until owner content review is complete.

**Latest Linear Single-Chapter Inline Walkthrough milestone (2026-12-16):** Removed the right-hand `ChapterFieldKitDrawer` and multi-chapter accordion clutter in favor of a single-column GameFAQs-style single-chapter Walkthrough page with Disc tabs, a clean Chapter Picker strip, a `Chapter at a Glance` header, an in-chapter `Jump to` Section TOC, and canonical section-indexed per-disc data shards (`src/data/walkthroughSectionMap.ts` + `src/data/chapterInlineDisc1–4.ts`, 156–335 kB raw / 21–38 kB gzip). Every section renders its exact chronological **Inline Boss Stat & Steal Cards** (open by default), **Walking-Order Treasures & Pickups Checklists** (open by default), **Inline ATE Callout Boxes** (open by default, synced 1:1 with ATE Tracker), plus 1-line click-to-expand **Area Enemies**, **Shop/Mogshop** (65 merged shops with deduplicated stock), and **Synthesis** (18 merged hubs) stock tables right where you encounter them (`366/366` tests including `test/walkthrough-inline.test.mjs`, 7×5 + inline chronology a11y pass with `totalDomLeaks: 0`, 5/5 Firestore Rules, 0 Vite >500 kB chunk warnings). Visually inspected Alexandria, Evil Forest, and Lindblum in Chromium. Firebase remains deferred until owner content review is complete.

**Prior Walkthrough Chapter Field Kit & Checklists milestone (2026-12-16):** Added per-disc lazy chapter checklists (`src/data/chapterFieldKitDisc1–4.ts`, 106–228 kB per shard, 0 Vite >500 kB warnings) covering all 44 walkthrough chapters with Treasures (`269` pickups with exact locations), Enemies (Bosses pinned first, `1-line expand` for HP/Lv/AP/Gil/EXP, weaknesses, Quina Blue Magic `Eat`, drops, tactics, and inline Steal checkboxes), Shops & Mogshops (`First shop` badges), Synthesis recipes (`New recipe` badges), and ATEs (synced 1:1 with ATE Tracker). Wired a slim sticky chapter checklist bar, earliest-section contextual chips (auto-expanding & scrolling to matched bosses), and a non-blocking right-hand companion drawer (`ChapterFieldKitDrawer.tsx`, desktop side-by-side reflow + mobile sheet) persisted in `PlaythroughProfile.marks` (CRDT merge, localStorage, JSON export/import, Firestore Rules v4 compatible). Also fixed `src/lib/playerCopy.ts` to preserve actionable clauses after semicolons / `, so ` when paired with provenance jargon, with regression assertions in `test/player-copy.test.mjs`. Verified `365/365` tests, 7×5 + Field Kit Playwright/axe 0-violation pass, `totalDomLeaks: 0`, 5/5 Firestore Rules pass, 0 audit errors, and visual desktop screenshots in Chromium. Firebase remains deferred until owner content review is complete.

**Latest Player-Facing UI Overhaul milestone (2026-12-16):** Separated internal research/source provenance (kept 100% intact in `src/data/`, `scripts/audit-data.ts`, and repo docs) from the rendered player-facing webapp per owner direction. Removed all external source citation links (`sourceLinks.ts` is now fully tree-shaken out of the production browser bundle), removed all internal coverage/status tables and banners (Overview `Guide coverage`, Walkthrough `Coverage is explicit`, Achievements 7-row platform status table, Reference 14-row `Reference coverage`, `Source-checked` / `Guide-complete` badges, `Evidence status`, `Provenance`, `Research coverage and verification limits`, `Sequence source`, and `Source status` footnotes), fixed ATE Tracker's unselected-platform prompt, cleaned all 23 walkthrough `detailSummary` toggles and 4 source-heavy step texts, and added `src/lib/playerCopy.ts` + `test/player-copy.test.mjs` + a permanent Playwright zero-meta-leak gate across all 7 routes and 12 expanded Reference databases (`totalDomLeaks: 0`). Visually inspected all 7 routes in Chromium; verified `363/363` unit tests, 7×5 Playwright/axe 0-violation pass, 5/5 Firestore Rules pass, 0 audit errors, and 0 Vite >500 kB chunk warnings. Firebase remains deferred until owner content review is complete.

**Latest B09/B11 Stale-Copy Cleanup & Shops / Treasures / Ragtime Mouse Reference milestone (2026-12-16):** Eliminated every remaining stale `"partial"` / `"incomplete"` / `"still being expanded"` / `"in progress"` / `"Outline only"` / `"WARNING TIMING NEEDS RESEARCH"` UI label across `App.tsx`, `AbilityReference.tsx`, `EnemyReference.tsx`, `ItemAbilityReference.tsx`, `TetraMasterReference.tsx`, `enemies.ts`, `achievements.ts`, `missables.ts`, `synthesis.ts`, and `walkthroughDisc1/2.ts`, and separated `missableProgressState()`'s `"area-unset"` state (`SET CURRENT AREA TO PLACE`) from `"unplaced"` so new saves never mislabel 144 linked missables as needing research. Generated standalone `src/data/shopReferenceIndex.ts` (all 682 shop/Mogshop/Moogle-shop/Treno Auction paths) and `src/data/treasureReferenceIndex.ts` (all 269 chests/fixed/hidden field pickups) and added three lazy-loaded Reference modules (`ShopReference.tsx`, `TreasureReference.tsx`, `RagtimeReference.tsx` with all 16 True/False answers and live shared profile checkboxes). Updated `USER_SETUP_CHECKLIST.md` to reflect the owner's existing Firebase project (deferred until content is finalized). Verified `362/362` unit tests, 7×5 Playwright/axe 0-violation pass, 5/5 Firestore Rules pass, 0 audit errors, and 0 Vite >500 kB chunk warnings.

**Latest B09/B11 Webapp UX, Synthesis Reference & Navigation Completion milestone (2026-12-16):** Fixed `openChapter(chapterId)` navigation so jumping from Route Map, Missables, ATE Tracker, Achievements, Reference, or `⌘K` opens the exact chapter ID and disc tab without polluting the global search bar or mismatching shared chapter-title prefixes. Added live active-save playthrough progress summary on Overview (total objectives `%` bar + Missables / ATEs / Achievements counters), per-chapter `X / Y marked` badges and Previous/Next chapter navigation in Walkthrough, search + status/severity filters + direct walkthrough chapter jumps on Missables, search + status/missable filters on Achievements (with iOS/Android rows aligned to `Guide-complete`), ATE scene matching and outside-click closing in `⌘K` global search, and a lazy-loaded, searchable 64-recipe `SynthesisReference` (`src/data/synthesisReferenceIndex.ts`, `src/components/SynthesisReference.tsx`) on ReferenceView. Replaced stale `Phase 3` / `will point` / `PARTIAL COVERAGE` UI labels while keeping all honest gameplay and release-parity disclosures intact. Added unit test coverage (`361/361` tests) and Playwright 320px UX/a11y checks (`0` axe violations, `0` overflow across all 7×5 routes/widths, `5/5` Firestore Rules pass, `0` Vite >500 kB warnings). Verified Firebase client/Rules/Actions workflow wiring is turnkey pending only the owner's existing Firebase project variables (`VITE_FIREBASE_*`) and deployed `firestore.rules`.

**Latest B04 Jegged Bestiary / Caves of Narshe / Final Fantasy Wiki / Cour89 cross-check (2026-12-16):** Directly read Jegged's per-enemy Bestiary and walkthrough pages, Caves of Narshe's full 8-page enemy/boss/friendly/hunt database (`cavesofnarshe-enemies`, `cavesofnarshe-hunt-enemies`), Final Fantasy Wiki's MediaWiki wikitext/AI scripts, and Cour89's monster/boss guides, registering **18** new sources (`956` → **974** total). Cross-checked Feather Circle's exact scalar **2 AP** (`jegged-bestiary-feather-circle`; baseline single-source AP claims `18` → **17**, with the remaining 17 confirmed as formation ranges or scalar conflicts across Jegged/Cour89/FFWiki), corroborated **4** disputed boss/arena stat outliers (`enemy.behemoth-treno-arena` 53,168 EXP, `enemy.scarlet-hair` 18,985 HP, `enemy.garland` 50,728 HP, `enemy.kuja` 52,382 HP via `cavesofnarshe-enemies`; single-source disputed stat outliers `65` → **61**), corroborated **51** more single-source enemy `facts` (`135` → **84** remaining; `gamefaqs-enemy-list-71891`-only `56` → **32**, including all 8 Oeilvert Mirrors, Type C, Epitaph + Soft instant-kill, Yan, Ring Leader, Trance Kuja, Ozma Flare Star `50×Lv`/Meteor, Hades Freeze/Mustard Bomb, Garland Flare/Stop, Earth Guardian single-target `-ga`, Kraken [B] Trouble Counter, Lich [B], Grand Dragon, Mover trio, Veteran, Agares, Feather Circle, Dendrobium, Sealion, Lamia, Magic Vice, Mimic, Yeti, Dragonfly, Black Waltz 2/3, Hunt Trick Sparrow/Zaghnol, Serpion, Sahagin, Zemzelett, Jabberwock, Zombie, Scarlet Hair, Plant Brain, Masked Man), and corroborated **14** more single-source enemy `strategies` (`34` → **20** remaining; `gamefaqs-enemy-list-71891`-only `14` → **8**, including Ozma instant-ATB/Slow, Grand Dragon LV5 Death, Mover trio, Gimme Cat non-elemental & stance cue, Serpion Mighty Guard, King Leo/Zenero/Benero/Haagen/Weimar/Steiner Pole Room stage tactics). Remaining single-source facts/strategies are strictly source-specific damage/tip quotes, FFOnline/FFWiki-unique labels (e.g. `Healing is absorbed` / `Heavy`), or genuine publisher conflicts (e.g. Mimic Eat physical vs. magical, Vepal Fire/Ice halved vs. immune, Chimera/Lich [B] status splits, Maliris [B] Trouble Counter). Verified `360/360` unit tests, 0 lint/typecheck/audit errors, and 0 >500 kB Vite chunk warnings.

**Latest B04 complete A–Z enemy-fact, strategy & semantic loot-provenance milestone (2026-12-16):** Replaced blanket `!id.startsWith("ffsky-monster-encyclopedia-")` prefix filters in `scripts/audit-data.ts` and `test/item-paths.test.mjs` with the semantic loot-provenance rule (`slot.sourceIds` + `encounter.sourceIds`), removed aggregate `enemy.sourceIds` spreading from all 12 loot-path builders in `src/data/items.ts` (eliminating 53 pre-existing leaked FFSKY loot-path citations), and added a universal audit guard + unit test. Directly read the remaining 16 FFSKY monster-encyclopedia letter pages (`mon_a/b/c/d/e/f/g/l/m/p/q/r/s/v/y/z.htm`; registering `b/e/f/q`) plus Caves of Narshe's Hades guide (`cavesofnarshe-hades-guide`), OpaTil Enemies List 2 (`opatil-enemies-list-2`), and eight Final Fantasy Online bestiary pages (`ffonline-enemies-a-b/c-f/g-j/k-o/p-s/t-z`, `ffonline-bosses`, `ffonline-final-battle`), bringing total registered sources from 942 → **956**. Corroborated **464** previously single-source enemy `facts` (599 → **135** remaining; `gamefaqs-enemy-list-71891`-only 404 → **56**), **21** previously single-source enemy `strategies` (55 → **34** remaining, including Hades, Trance Kuja, Ozma, and 18 ordinary enemies; `gamefaqs-enemy-list-71891`-only 32 → **14**), and **1** disputed stat outlier (Ragtime Mouse 60,000 HP; 66 → **65**), while preserving every publisher conflict boundary (Agares Demon vs. Humanoid, Armstrong/Grenade Cannon current vs. max HP, Gimme Cat Magic vs. Physical Meow! I'm Mad!, Gargoyle KO vs. Heat/Freeze, Grand Dragon single vs. party Venom Breath, Mimic Doom/Magic Eat, Mover Middle/Right Earth-null omission, Meltigemini Venom Breath vs. Venom Powder, Sealion Aerial vs. None, Sand Golem status vulnerability, Black Waltz 3 Cargo Ship Fira/None vs. Wind, Chimera/Dragonfly/Lich [B]/Yeti/Zaghnol-Hunt status conflicts, Dendrobium Fire+Wind vs. Wind, Zemzelett Rainbow Wind Earth-resistance, Zombie party vs. single Melt, Plant Brain Pollen damage, Veteran/Vepal [Green] Ice-null conflicts). Confirmed all 18 remaining baseline AP claims print as formation ranges across FFOnline/OpaTil/Cour89, and confirmed the remaining 108 single-source encounters, 2 `window-unverified` stocks, 2 Disc IV Burmecia recovery pickups, and 1 Trident/Six Dragons conflict are bounded by published-source evidence.

**Latest B04 FFSKY H/IJ/K/N/O/T/W enemy-fact cross-check (2026-12-16):** Directly read `mon_h/ij/k/n/o/t/w.htm` and registered `ffsky-monster-encyclopedia-ij` (total sources: **942**). Corroborated **168** previously single-source enemy `facts` across 37 bosses and ordinary enemies (including Hades, Ozma, Necron, Trance Kuja, Kuja, Nova Dragon, Taharka, Tantarian, Thorn, Hilgigars, Kraken Tentacles, Crystal World Tiamat [B], Kraken [B], Memoria Iron Man, Ironite, Jabberwock, Tonberry, Torama, Whale Zombie, Worm Hydra, Wraith Blue/Red, Wyerd, Hecteyes, Hornet, Hedgehog Pie, Nymph, Ochu, Ogre, Trick Sparrow, Troll, Ragtime True, King Leo, Type A/B/C), reducing single-source enemy facts from 767 → **599** (and `gamefaqs-enemy-list-71891`-only facts from 516 → **404**). Preserved non-matching publisher boundaries explicitly: Trance Kuja elemental `None` vs. FFSKY Earth-null/Wind-weak, Tonberry RPGClassics `Ice`, Kraken [B] boss-`Leg` swap, Kraken Tentacle `Slow`, Hades GameFAQs-only tips/9,999-HP note, Jabberwock `Float` vs. `Light`/`Heavy`, Nova Dragon unblockable `Psychokinesis`, and Ozma `Flare Star` miss / `Meteor` unblockable notes.

**Latest B04 FFSKY Disc IV continent-roster cross-check (2026-12-16):** Registered FFSKY's directly read 25-zone world-map distribution table (`ffsky-world-map-monsters`, total sources: **941**) to corroborate the three previously single-source Disc IV continent-level world-map rosters (`outer-continent-world-map` via zones 12–15/22–23, `lost-continent-world-map` exact 8-hostile match via zones 20–21, and `forgotten-continent-world-map` via zones 16–19), reducing single-source encounters from 111 → **108** without extrapolating numbered zones onto sub-region terrain tiles.

**Latest B06 achievement trigger/missability & B04 strategy milestone (2026-12-16):** Completed source-linked trigger, route, and missability notes plus >=2 directly read guide-level citations (`jegged-achievements` + `steam-all-achievements-guide`, plus `playstationtrophies-FFIX-list`/`gamefaqs-achievements-71891` for PS4 Platinum) for all **356/356** platform achievement records (eliminating 228 missing `guideNote` rows and 69 zero-source Steam rows, plus stale synthesis prose on `Coming Together I/II`). Registered `steamcommunity-boosters-665785611` and `ffsky-monster-encyclopedia-r` (total sources: **940**), linked the PC booster disclosure in `AchievementsView.tsx`, added audit invariants in `scripts/audit-data.ts` and regression coverage in `test/achievement-item-routes.test.mjs`, and corroborated 4 single-source B04 tactical strategies (Ozma Friendly Creatures, Ring Leader Virus Powder/Wind, Ragtime True/False quiz controls).

**Latest B09/B10/B11 performance, accessibility, and sync-hardening milestone (2026-12-16):** Eliminated all Vite oversized-chunk warnings (>500 kB) and circular-chunk warnings: switched `AchievementsView` from full `sources.ts` to compact `sourceLinks` (`719.46 → 14.23 kB`), generated dedicated `chocographRewardsIndex` and `summonReferenceIndex` modules, split the monolithic `items` (`1,834.91 kB`) and `enemies` (`632.59 kB`) runtime bundles into `item-catalog` (`422.65 kB`) + six on-demand `itemPathsShard0..5` chunks (`~354 kB` each) and `enemy-encounters` (`267.25 kB`) + three `enemy-records` shards (`~287 kB` each), extracted `src/data/missables.ts` (re-exported from `guide.ts`), and split `vendor` + `progression-data` (`index` `1,045.69 → 113.13 kB`). Fixed a `requestAnimationFrame` focus race in `App.tsx`'s mobile drawer open/close transitions so keyboard focus moves deterministically on React commit (`test:a11y` passes 7 routes × 5 widths with zero WCAG violations). Hardened `normalizeMark`, `normalizeLibrary`, and `parseProgressBackup` in `src/domain/progress.ts` to strip non-finite timestamps/playtime, negative revisions, duplicate/oversized IDs, and >100-profile inputs so local data always satisfies `validateProgressLibrary` and `firestore.rules`. Reconciled stale GitHub Pages blocked notes in `TASK_BACKLOG.md` and `USER_SETUP_CHECKLIST.md`.

**Latest B04 FFSKY exact baseline AP & disputed-stat cross-check (2026-12-16):** Directly read eleven more FFSKY monster-encyclopedia letter pages (`mon_c/g/h/l/n/o/p/s/v/w/y.htm`, plus previously read `a/d/m/t`). Cross-checked 23 of the 41 remaining baseline single-source AP claims (dropping baseline single-source stats from 41 → 18): Axe Beak, Axolotl, Carve Spider, Cave Imp, Clipper, Crawler, Dragonfly, Gnoll, Hedgehog Pie, Hornet, Ladybird, Lizard Man, Mistodon [B], Mu, Myconid, Nymph, Ogre, Python, Troll, Type B, Veteran, Vice, and Yeti. Also corroborated 6 previously single-source disputed claims: Haagen 34 HP/0 Gil, Sand Golem 343 HP, Steiner stage rematch 168 HP (and 0 Gil), Veteran 1,672 MP, and Weimar 0 Gil (and 38 HP). The remaining 18 baseline AP claims stay single-source where FFSKY prints formation ranges or conflicting values. No loot or release boundary changed. Total sources: 938.

**Latest B04 Caves of Narshe/FFSKY disputed-stat cross-check (2026-12-16):** Registered Caves of Narshe's form-specific Friendly Monsters database plus six directly read FFSKY monster-encyclopedia letter pages. They corroborate 16 previously single-source disputed claims: Friendly Yan 13,486 HP; Anemone 2 AP; Drakan 2 AP; Kraken Left/Right Tentacle 4,386/4,362 Gil; Magic Vice 212 EXP; Mover Left 23,801 EXP/2,300 Gil; Mover Right 3,268 HP/23,801 EXP/2,300 Gil; Festival Trick Sparrow 0 EXP/AP/Gil; Zaghnol [B] 3 AP; and Zombie 1 AP. FFSKY's unrelated Drakan 5,674 EXP/1,018 Gil and Kraken-tentacle 10 AP counterevidence remain unmodeled; no loot or release boundary changed. Total sources: 927.

**Latest B04 Drslice disputed-stat cross-check (2026-12-16):** Directly read five Drslice enemy pages (`enemy/102`, `enemy/146`, `enemy/164`, `enemy/93`, `enemy/128`) and attached them strictly as stat-only corroboration for five previously single-source disputed claims: opening Masked Man 805 Gil, Steiner stage rematch 0 Gil (plus 167 HP), Valia Pira 12,119 HP, Kraken Left Tentacle 18,169 HP (plus 0 Gil), and Kraken Right Tentacle 18,168 HP (plus 0 Gil). Directly read `enemy/24` (Behemoth) explicitly notes Treno's arena Behemoth awards no EXP/AP/Gil/items/cards, so it was not attached to EliteGrindLab's 53,168-EXP arena claim. Drslice prints no AP field; loot and release boundaries are unchanged. Total sources: 920.

**Latest B04 OpaTil Enemies Lists 1/3/5 conflict cross-check (2026-12-16):** Directly read OpaTil's Enemies Lists 1–5 (`mons01.html`–`mons05.html`) and registered Lists 1, 3, and 5 strictly for 11 previously single-source disputed claims (plus Armodullahan 818 HP): Steiner stage rematch 167 HP/355 Gil, Haagen 33 HP/72 Gil, Weimar 38 HP/73 Gil, Prison Cage (Vivi) 513 HP, Sand Golem 342 HP, Armodullahan 809 EXP (and 818 HP), Tonberry 7,886 HP, and Middle Mover 7,352 HP (uniquely matched via 2,064 MP). OpaTil's printed Prison Cage 2nd AP 0 / EXP 3 values (not imported into modeled AP/EXP provenance), stage-rematch/Armodullahan 0 AP against blank wiki fields, formation AP ranges (1–2/2–3/3–4), and Left/Right Mover records remain untouched. Loot tiers and release boundaries are unchanged. Total sources: 915.

**Latest B04 OpaTil Bosses List 2 conflict cross-check (2026-12-16):** Directly read the late-boss table and attached it only to matching disputed alternatives: Silver Dragon 34,055 HP, Kraken 59,496 HP, and Kraken 8,628 Gil. OpaTil's separate Valia Pira 22,119 HP matches neither modeled 12,120 nor 12,119 and remains documented but unmodeled without independent corroboration. Loot tiers and release boundaries are unchanged. Total sources: 912.

**Latest B04 OpaTil Ice Cavern lower-conflict cross-check (2026-12-16):** Extended the already registered OpaTil Bosses List 1 page to its Black Waltz 1 and Sealion rows. It independently corroborates Black Waltz 1's 134 Gil and Sealion's 5 AP/205 Gil alternatives while Cour89 retains 339 Gil and 0 AP/Gil support. Every conflict stays disputed; OpaTil's numeric loot rows do not replace GameFAQs rarity labels. Source count remains 911.

**Latest B04 OpaTil Prima Vista stage Bomb scalar cross-check (2026-12-16):** OpaTil's directly read Bosses List 1 independently corroborates the scripted Bomb's Level 1, 38 HP, 823 MP, 0 EXP/Gil, weaknesses, and empty loot table. All five modeled scalars are now cross-checked, eliminating the final five FFWiki-only single-source stat claims. OpaTil's 0 AP stays unmodeled because Final Fantasy Wiki leaves AP blank; Cour89 remains behavior-only evidence for untargetability/three Grow actions. No ordinary Bomb or release claim was inferred. Total sources: 911.

**Latest B04 Cour89 second ordinary-enemy stat cross-check (2026-12-16):** Directly read six more Cour89 pages (`042.php`, `087.php`, `111.php`, `144.php`, `143.php`, `152.php`), corroborating Mandragora 344 MP, Cactuar Level 30, Ogre 996 MP, Cerberus 1,625 MP, Veteran/Ahriman 1,627 MP, and component-specific Mover alternatives. Cour89's Mover menu rows crosswalk by MP: Left (2,062) supports 0 EXP/Gil, Middle (2,064) supports 7,353 HP, and Right (2,065) supports 3,677 HP and 0 EXP/Gil. AP ranges and Ahriman/Veteran labels remain source-specific; loot and release boundaries are unchanged. Total sources: 910.

**Latest B04 Cour89 ordinary-enemy disputed stat cross-check (2026-12-16):** Directly read six Cour89 pages (`027.php`, `044.php`, `056.php`, `113.php`, `129.php`, `185.php`) and linked them strictly as stat-only corroboration for Carve Spider 123 HP, later Qu's Marsh Gigan Toad 178 EXP/288 Gil, Magic Vice 213 EXP, Jabberwock 4,675 EXP, Drakan 5,675 EXP/1,118 Gil, and Stilva 2,780 Gil. Cour89 calls the matching Gigan Toad form A while the catalog's source lineage calls it B; labels remain source-specific. Formation AP ranges remain uncollapsed, loot provenance is unchanged, and no release parity was inferred. Total sources: 904.

**Latest B04 OpaTil Ragtime Mouse/True/False reconciliation (2026-12-16):** The already registered OpaTil Enemies List 6 directly reports 60,000 HP for Ragtime Mouse, True, and False; True 0 MP; and False 0 EXP. Added these as disputed alternatives beside 3,584/589/594 and Jinsoku's 0 HP, True's 377 MP, and False's 23,852 EXP. Matching Mouse and False core fields gain OpaTil provenance; AP remains unmodeled and Protect Ring/template drops remain outside ordinary loot. No release parity or gameplay was inferred.

**Latest B04 Cour89 six-boss disputed stat cross-check (2026-12-16):** Directly read six Cour89 boss pages (`001.php`, `076.php`, `101.php`, `153.php`, `183.php`, `186.php`) and linked them strictly as stat-only corroboration for previously single-source disputed boss alternatives: Masked Man 0 Gil (and 188 HP), Alexandria Beatrix 5,709 HP, Scarlet Hair 8,986 HP (and 5,865 MP), Pandemonium Amdusias 10,926 HP (and Level 54), Memoria Tiamat 8,820 Gil (and 59,494 HP), and Memoria Kraken 17,376 Gil (and 55,536 HP). Competing alternatives stay disputed; Cour89's ordered numeric loot tables do not replace GameFAQs' named rarity labels and no release parity or gameplay was inferred. Total sources: 898.

**Latest B04 Friendly Mu, Garuda, and Yan Drslice/MP reconciliation (2026-12-16):** Directly read Drslice's final three friendly-form pages (`enemy/108`, `enemy/60`, `enemy/177`): Drslice corroborates Friendly Mu's 78 HP and 186 MP plus Friendly Garuda's 6,583 HP, and adds a disputed 13,486-HP alternative for Friendly Yan (beside 65,535 and 0). Modeled Friendly Mu's already-registered Jinsoku 265-MP conflict beside 186 MP. All template Win rows remain outside ordinary loot and no hostile data or release parity was inferred. Total sources: 892.

**Latest B04 Friendly Jabberwock and Friendly Feather Circle stat reconciliation (2026-12-16):** Completed core stats for the last two AP-only Friendly Creatures using five directly read form-specific tables (Final Fantasy Wiki, Drslice, Cour89, Jinsoku, OpaTil). Cross-checked Level/MP/EXP/Gil (31/1,042/0/0 and 29/994/0/0) and preserved all three disputed HP reports for each (3,582/0/65,535 and 3,298/0/65,535; Cour89 leaves HP blank). Quest-reward AP and Moonstone/Lapis Lazuli exchanges remain separate from ordinary loot; no hostile-form data or release parity was inferred. Total sources: 889.

**Latest B04 Friendly Yan HP reconciliation (2026-12-16):** Modeled Friendly Yan's direct 65,535 HP (Final Fantasy Wiki/OpaTil) versus 0 HP (Jinsoku) form-specific conflict while preserving Cour89's blank-HP note. Both values remain disputed, leaving 0 non-AP baseline single-source stats; no Rosetta Ring loot provenance, hostile Yan data, or release claim was added.

**Latest B04 Friendly Yeti MP reconciliation (2026-12-16):** Modeled the already direct Drslice 65 MP versus GameFAQs/Final Fantasy Wiki/OpaTil 265 MP form-specific conflict. Both values remain disputed; no hostile data, reward provenance, or release claim was added.

**Latest B04 Friendly Mu/Garuda HP reconciliation (2026-12-16):** OpaTil’s previously registered Friendly Creature list adds 65,535-HP alternatives to Friendly Mu and Garuda. Mu now preserves 78/0/65,535 and Garuda 6,583/65,535 published claims; no template loot, hostile-form data, or release behavior was added.

**Latest B04 Friendly Creature HP reconciliation (2026-12-16):** Drslice independently corroborates the Friendly Ladybug/Yeti/Nymph/Ghost 244/246/463/347 HP alternatives, while OpaTil reports 65,535 HP for each distinct friendly form. All eight values remain disputed; no hostile-form stats or template reward rows were imported. Drslice’s Friendly Yeti 65 MP is recorded as an unmodeled source conflict. Total sources: 883.

**Latest B04 Cour89 Crash Site Baku cross-check (2026-12-16):** Cour89’s distinct post-crash Baku table corroborates 2/202/1,285/0/0/0 for its modern-platform guide, while independent tables also report 202. No independently inspected source corroborates the older GameFAQs walkthrough’s approximate 160 HP for either Crash Site Baku or opening Masked Man; both source-scoped alternatives remain disputed. Cour89’s numeric loot ordering does not replace GameFAQs labels. Total sources: 879.

**Latest B04 Ragtime Mouse/True/False HP reconciliation (2026-12-16):** Caves of Narshe corroborates the distinct 3,584/589/594 HP values and False's 23,852 EXP; direct Jinsoku tables report 0 HP for each quiz entity (and 0 False EXP). Every alternative is now disputed and source-scoped. Protect Ring template rows remain excluded from ordinary loot, so no quiz reward or gameplay behavior was widened. Total sources: 878.

**Latest B04 Cour89 Prima Vista stage Bomb behavior cross-check (2026-12-16):** Cour89 independently identifies the third Steiner battle's concurrent Bomb as untargetable, confirms its three Grow actions end the sequence, and places the resulting Prima Vista crash in the Evil Forest. Final Fantasy Wiki remains the only source for the stage component's Level/HP/MP/EXP/Gil, no-AP, loot, and reward fields; no ordinary-Bomb, gameplay, or release claim was inferred. Total sources: 874.


**Latest B04/B08 Etoh-21 Prison Cage HP conflict boundary (2026-12-16):** The archived route's first/second Prison Cage figures (512/532 HP) are now attached only to the matching Garnet/Vivi forms as disputed source reports. The established 513 first-form and 533/513 second-form claims remain intact; no loot, captive, release, or gameplay behavior was inferred.

**Latest B08 Etoh-21 Excalibur II ATE-policy boundary (2026-12-16):** Added an archived FFSKY publication of Etoh-21's PlayStation-era route. It explicitly targets only the under-12-hour sword and directs players to skip optional ATEs. The challenge view now identifies this as that source's policy—not proof every Excalibur II route must skip ATEs or a compatible Movie Critic/stat-path schedule. PAL/remaster timer behavior remains unverified.









## Goal and constraints

Continue the full FFIX Interactive 100% Completion Guide described in the original pasted brief. This source-research and app project is still in progress; this handoff and the remote push do not complete the larger objective. Use `PROJECT_PLAN.md`, `TASK_BACKLOG.md`, `CONTENT_COVERAGE.md`, `RESEARCH_SOURCES.md`, and `USER_SETUP_CHECKLIST.md` as the detailed project record.

The last Codex goal-status check reported **blocked** without exposing a reason. The broader guide objective remains unfinished. Preserve that objective and its prior work; do not treat this handoff milestone as a replacement or completion.

The owner does not have FFIX installed on the Mac and explicitly does not want it installed. Do not install or launch FFIX or CrossOver, and do not ask for access to either. No game or CrossOver access occurred. Continue with repository work and published sources; label direct gameplay or current-release behavior unverified unless verified from an allowed source.

## Remote and local state

The public `origin` is configured at `https://github.com/Appl3Tree/FFIX-Guide.git`; local `main` tracks remote `main`. GitHub Pages is configured for Actions and serves the guide at `https://appl3tree.github.io/FFIX-Guide/`. Workflow run `49715114855` passed checkout, install, lint, tests, production build, artifact upload, and `deploy-pages`. Do not redo the remote merge, Pages configuration, or deployment unless a later change needs publishing.

## Latest B09 automated profile workflow accessibility coverage

Extended `scripts/accessibility-audit.mjs` with an isolated browser context that creates a second profile, verifies duplicate create/rename rejection after trimming and case-folding (`aria-invalid`, `aria-describedby`, visible status copy, disabled submission), dismisses deletion and verifies the polite cancellation announcement, confirms deletion and selection of the remaining profile, and verifies final-profile deletion protection. The context has independent storage and does not alter user browser state. `npm run test:a11y` passes all seven routes at 320/375/768/1024/1440 px with zero audited axe violations or horizontal overflow, plus the new 1024px profile workflow and existing keyboard/mobile drawer checks. Manual screen-reader, true browser zoom/reflow, physical-device review, and assistive-technology warning semantics remain open.

## Latest B02/B05 Disc III Lindblum studio Ore recovery conflict

Cour89's visit-indexed Lindblum page lists the studio Ore on Disc I and Disc II, then lists Lapis Lazuli—but no Ore—in the Disc III–IV pickup table. Linked this timing-specific omission as counterevidence to GameFAQs' positive claim that a missed earlier studio Ore can be recovered during the Disc III return. The candidate remains `conditional`: table omission does not prove live pickup absence and release/build behavior remains unverified. Single-source item paths drop from 9 to 8; the remaining paths are five guest-equipment references and three Disc IV Burmecia recovery claims.

## Latest B05 party starting-equipment cross-check

Directly read Cour89's Zidane, Vivi, Garnet, Eiko, and Steiner character pages and linked only their explicit initial-equipment lists to five existing item paths: Steiner's Bronze Helm; Garnet's Silk Shirt; Eiko's Silk Shirt; Zidane/Vivi's two Leather Hats; and Zidane/Vivi's two Leather Shirts. These are party-owned copies, not evidence about Cinna/Blank/Beatrix guest-copy transferability. Remaining single-source item paths drop from 14 to 9 (three Beatrix guest equipment references, Cinna/Blank Leather Hats, Disc III studio Ore recovery, and three Disc IV Burmecia recovery paths).

## Latest B02/B05 Disc IV Black Cat Cachusha and Coral Ring table cross-check

Cour89's directly read Black Mage Village synthesis page lists Cachusha (Magus Hat + Rubber Helm, 1,000 Gil) and Coral Ring (Lightning Staff + Rod, 1,200 Gil) in its Disc II–III table, but omits both from its separately labeled Disc IV table. Linked that exact formula/price corroboration and Disc IV table-only counterevidence to the two FFMASTER-positive Disc IV candidate paths. Both routes remain `conditional`: table omission is not proof of live-menu absence, and no release/build menu was tested. The single-source item-path boundary drops from 16 to 14; Cour89's Burmecia page lists the relevant pickups but dates only the Disc I visit, so it was not used to widen Disc IV recovery provenance.

## Latest B04 Type C, Epitaph, Yan, and Ring Leader cross-check

Directly read four Cour89 Japanese monster pages (`078`, `117`, `141`, `150`) to eliminate the final 20 FFWiki-only new-enemy single-source loot slots and item paths:
- Corroborated all five modeled core stats, AP ranges (`1–3`, `2–4`, `2–3`; Epitaph's 2 AP vs. FFWiki blank stays unmodeled), all 32 ordered steal/drop slots (20 item-bearing slots + linked paths upgraded to multi-source), and three Blue Magic Eat teachers (`Angel's Snack`, `Auto-Life`, `Magic Hammer`).
- Across the entire 2,495-path item catalog, **0 enemy-loot item paths remain single-source** (only the 16 explicit starting-equipment/FFMASTER/recovery paths stay single-source); across the 199-enemy bestiary, only the 38 baseline documented conflict/table-difference slots remain single-source.

## Latest B04 Oeilvert character mirrors cross-check

Directly read all eight Cour89 Japanese Oeilvert doppelganger pages (`118`–`125`) to cross-check `enemy.zidane-mirror`, `enemy.vivi-mirror`, `enemy.dagger-mirror`, `enemy.steiner-mirror`, `enemy.freya-mirror`, `enemy.quina-mirror`, `enemy.eiko-mirror`, and `enemy.amarant-mirror`:
- Corroborated all 40 modeled core stats (`Level 32`, `1,867 HP`, `1,066 MP`, `9,913 EXP`, `2,218 Gil` across all eight forms; AP stays unmodeled because FFWiki leaves it blank) and all 64 ordered steal/drop slots (45 previously single-source item-bearing slots and linked conditional item paths upgraded to multi-source).
- Corroborated Dagger's Hilda Garde III return-only availability. FFWiki-only new-enemy single-source stats dropped from 48 to 8 (`enemy.bomb-prima-vista-stage` plus the three Ragtime HPs left blank on Cour89); FFWiki-only new-enemy single-source loot slots/paths dropped from 65 to 20 (`type-c`, `epitaph`, `yan`, `ring-leader`).

## Latest B04 Armodullahan and Ragtime Mouse/True/False cross-check

Directly read four Cour89 Japanese monster pages (`082`, `163`, `164`, `165`) to eliminate all remaining single-source boss loot slots across the entire catalog and resolve 13 more single-source stats:
- `enemy.armodullahan` (`082`): cross-checked Level 13, 4,598 MP, 474 Gil, and all three steals (Ore/Hi-Potion/Ether + linked item paths), leaving **0 single-source item-bearing boss loot slots** catalog-wide; recorded disputed HP (`818` FFWiki/IGN vs. `819` Cour89) and disputed EXP (`809` FFWiki vs. `0` IGN/Cour89).
- `enemy.ragtime-mouse` (`163`), `enemy.ragtime-true` (`164`), `enemy.ragtime-false` (`165`): cross-checked Level, MP, Gil, and Mouse/True EXP; recorded False's disputed EXP (`23,852` FFWiki vs. `0` Cour89); kept all three HPs single-source because Cour89 displays `-`.

## Latest B04 opening-stage and Prison Cage captive cross-check

Directly read nine Cour89 Japanese monster pages (`002`, `004`, `005`, `006`, `007`, `008`, `009`, `013`, `015`) to cross-check nine opening-stage and captive records, eliminating 38 single-source stats and both remaining Steiner Pole Room single-source boss steals:
- `enemy.king-leo-stage` (`002`), `enemy.benero-stage` (`004`), `enemy.garnet-prison-cage-captive` (`013`), `enemy.vivi-prison-cage-captive` (`015`): all modeled core stats cross-checked (King Leo's 186 vs. 188 HP conflict stays disputed with Cour89 backing 186; blank-AP boundaries kept).
- `enemy.steiner-pole-room` (`005`): EXP/Gil and both Leather Hat/Silk Shirt steals (plus linked item paths) are now multi-source.
- `enemy.steiner-final-stage` (`009`): Level/MP/EXP/Gil corroborated; 162 HP remains scoped to FFWiki/IGN because Cour89 displays `-`.
- `enemy.steiner-stage-rematch` (`006`), `enemy.haagen-stage` (`007`), `enemy.weimar-stage` (`008`): Level/MP/EXP cross-checked and six published HP/Gil conflicts exposed (`167/168 HP` & `355/0 Gil`, `33/34 HP` & `72/0 Gil`, `38/39 HP` & `73/0 Gil`, all disputed).

## Latest B04 Sand Golem, Maliris [B], and Treno arena cross-check

Directly read six Cour89 Japanese bestiary pages (`064`, `084`, `115`, `142`, `175`, `191`) to resolve single-source core stats across six enemy records:
- `enemy.sand-golem`: cross-checked Level 11, 376 MP, 677 EXP, 2 AP, 589 Gil, and all six body loot slots against Final Fantasy Wiki, and exposed a published HP conflict (342 vs. 343, both disputed).
- `enemy.memoria-maliris-b`: cross-checked Level 69 alongside GameFAQs Enemy List (Final Fantasy Wiki prints `**`) plus HP/MP/EXP/AP/Gil and all eight loot slots; GameFAQs' Memoria no-loot prose conflict stays explicit.
- All four Treno arena forms (`enemy.griffin-treno-arena`, `enemy.catoblepas-treno-arena`, `enemy.amdusias-treno-arena`, `enemy.behemoth-treno-arena`): cross-checked MP (`602`, `1,069`, `1,568`, `3,338`), Level, and HP; arena-isolated Cour89 pages (`142`, `175`) also corroborate 0 EXP/AP/Gil (reinforcing Behemoth's 0 vs. 53,168 EXP dispute), while shared field+arena pages (`084`, `115`) are excluded from 0 EXP/AP/Gil arena reward claims.

## Latest B04 Prison Cage captive components

Added distinct Garnet and Vivi captive components to their respective Prison Cage formations. Final Fantasy Wiki supplies the table-only Level/HP/MP/EXP/Gil values and the no-AP/no-loot/Game Over boundaries; the existing cage forms retain their own stats and steal/drop provenance. Captive citations are deliberately excluded from the Vivi equipment-steal path invariant.

## Latest B04 published enemy-list identity coverage

Compared the 197 modeled records against Final Fantasy Wiki’s named main FFIX enemy/boss list after completing the opening stage forms. The normalized 51-name comparison reports no absent identity. This closes only that publication-list boundary; encounter completeness, source corroboration, loot tiers, and release behavior remain partial.

## Latest B04 remaining Steiner forms and stage Bomb

Completed Steiner’s remaining two opening forms: the Pole Room (Leather Hat and Silk Shirt steals) and Bomb-assisted final escape. Added the distinct 38-HP Prima Vista Bomb component rather than reusing the regular field Bomb. IGN corroborates Level/HP/MP across all three Steiner forms; EXP/Gil, ordered loot, and every blank AP boundary retain their narrower source roles.

## Latest B04 Steiner stage-rematch trio

Added the missing second Prima Vista stage encounter and all three sourced components: Steiner’s stage form (#6), Haagen, and Weimar. Each has a separate no-loot record and no inferred AP; Haagen/Weimar are source-described one-hit flee components. This is distinct from Steiner’s Pole Room and final escape forms.

## Latest B04 Prima Vista stage-trio completion

Completed the fixed King Leo/Zenero/Benero Prima Vista stage encounter as three separate boss records. FFWiki supplies all three no-loot/no-reward tables; OpaTil independently corroborates Zenero’s five modeled core fields. King Leo’s 186 versus 188 HP publication conflict remains explicit, while Benero’s five fields remain single-source. No scalar AP is inferred from Wiki’s blank fields.

## Latest B04 King Leo stage-boss slice

Added the missing King Leo Prima Vista stage-boss profile and its fixed encounter. Final Fantasy Wiki supplies Level 1, 186 HP, 373 MP, 0 EXP/Gil, no AP, no loot, no rewards, and the SFX/Taste steel!/Poly boundary; a PlayStation walkthrough reports 188 HP. Both HP values remain disputed. Benero and Zenero are named formation companions but remain unmodeled pending independently inspected combat tables.

## Latest B04 Friendly Mu stat conflicts

Registered Cour89 and Jinsoku’s form-specific Friendly Mu tables. Cour89 confirms Level 2, 186 MP, 0 EXP, and 0 Gil but omits HP; Jinsoku instead reports 0 HP and 265 MP. The guide retains FFWiki’s 78 HP as disputed single-source and keeps the independently corroborated 186 MP model without merging incompatible claims.

## Latest B04 Friendly Ghost HP conflict

Registered OpaTil's form-specific Friendly Ghost row as counterevidence: it reports 65,535 HP versus Final Fantasy Wiki's modeled 347. The guide retains 347 as a disputed single-source value, keeps matching Level/MP/EXP/Gil provenance unchanged, and does not conflate the friendly creature with normal Ghost.

## Latest B04 Friendly Nymph stat cross-check

Registered Cour89's form-specific Friendly Nymph table and cross-checked Level 9, 344 MP, 0 EXP, and 0 Gil. Cour89 leaves HP blank, so the 463 HP model remains FFWiki-only. Friendly Nymph stays a separate non-hostile three-Ore/30-AP quest form.

## Latest B04 Friendly Yan stat cross-check

Registered Cour89 and Jinsoku's form-specific Friendly Yan tables and cross-checked Level 61, 2,588 MP, 0 EXP, and 0 Gil. HP remains disputed: Final Fantasy Wiki reports 65,535, Jinsoku prints 0, and Cour89 leaves it blank. The model preserves 65,535 as a disputed single-source value; the non-hostile quest form and 50-AP exchange remain separate from hostile Yan.

## Latest B04 Type C core-stat completion

Registered Game8's Type C profile and cross-checked 629 EXP and 336 Gil. Together with GameFAQs' Level/HP/MP row, all five modeled core fields now have second-source support. The 1–3 AP range remains non-scalar; facts and ordered loot remain FFWiki-only.

## Latest B04 Ring Leader core-stat completion

Registered IGN's published Ring Leader row and cross-checked 2,030 MP, 18,816 EXP, and 1,868 Gil. Together with Jegged's Level/HP corroboration, all five modeled core fields now have exact second-source support. AP range, ordered loot, and Magic Hammer retain their narrower provenance.

## Latest B04 Type C core-stat cross-check

GameFAQs' Return to Alexandria enemy row independently corroborates Type C Level 13, 623 HP, and 447 MP. EXP/Gil, the 1–3 AP range, elemental/status data, and ordered loot remain FFWiki-only; no formation count or rate was inferred.

## Latest B04 normal Yan core-stat cross-check

Registered Jegged's dedicated hostile Yan page and cross-checked Level 72, 19,465 HP, 3,378 MP, 42,673 EXP, and 2,218 Gil. Formation-dependent AP remains unmodeled; Eat and ordered loot remain FFWiki-only. Friendly Yan remains a separate quest-form record.

## Latest B04 Armodullahan stat cross-check

Registered IGN's Armodullahan profile and cross-checked Level 13, 818 HP, 4,598 MP, and 474 Gil. IGN reports 0 EXP/0 AP while Final Fantasy Wiki prints 809 EXP, omits AP, and separately says no rewards are given. The guide retains 809 EXP as a disputed single-source stat, records the conflict, and keeps ordered steal provenance FFWiki-only.

## Latest B04 Epitaph core-stat cross-check

Registered Jegged's dedicated Oeilvert Epitaph bestiary page and cross-checked all five modeled core values: Level 32, 3,732 HP, 300 MP, 0 EXP, and 0 Gil. Ordered loot and Angel's Snack remain FFWiki-only. Jegged lists 2 AP while the inspected FFWiki stat box is blank; the guide preserves that discrepancy and does not add a scalar AP claim.

## Latest B04 Ring Leader core-stat cross-check

Registered Jegged's dedicated Terra Ring Leader bestiary page and cross-checked exactly Level 51 and 9,569 HP against Final Fantasy Wiki. MP, EXP, Gil, the AP range, ordered loot, facts, and Magic Hammer remain Wiki-only because the available Jegged publication evidence does not expose those fields. Encounter and loot semantics are unchanged.

## Latest B09 compact route-citation payload

Extended the canonical generated `sourceLinks.ts` index with publisher labels and switched Route Map, Walkthrough, ATE, and Missables citation loading from the full 634.09-kB source register to the 141.95-kB raw / 24.33-kB gzip compact citation chunk. The full research notes remain available to data audits and are no longer a route-view runtime cost. Build and browser network evidence confirm Route Map requests `sourceLinks` but not `sources`, preserves publisher/title links, and has no overflow. The generator and audit now enforce exact ID/title/publisher/URL parity.

## Latest B04 Friendly Creature AP completion

Registered RPGClassics' original PlayStation Friendly Monsters request/reward table and cross-checked the remaining exact AP rewards: Friendly Mu 10, Ghost 10, Ladybird 20, Yeti 20, and Garuda 40. The source is used only for non-hostile item/AP exchanges; Wiki stat-box AP omissions and all single-source friendly HP fields remain unchanged. Together with Nymph, Jabberwock, Feather Circle, and Yan, all nine modeled Friendly Creature AP rewards are now structured and multi-source.

## Latest B04 Friendly Feather Circle AP modeling

Added Friendly Feather Circle's exact 30 AP quest reward as a cross-checked structured stat using the GameFAQs Friendly Creatures table and Jegged Friendly Monsters guide. The record still has no HP, steals, drops, or combat strategy; the hostile Feather Circle and LV4 Holy teacher remain separate. The existing Moonstone request/Lapis Lazuli reward route is unchanged.

## Latest B04 Friendly Jabberwock AP cross-check

Upgraded Friendly Jabberwock's exact 40 AP quest reward to `cross-checked` using the dedicated GameFAQs Friendly Creatures table and Jegged Friendly Monsters guide. The older Monster List remains form/location evidence only; no HP, combat loot, or normal-battle fields were added. The Emerald-for-Moonstone quest path and hostile Jabberwock remain separate.

## Latest B04 Friendly Nymph AP cross-check

Upgraded Friendly Nymph's exact 30 AP quest reward from a nominal single-source claim to `cross-checked`. The Journey to the Iifa Tree route, GameFAQs Friendly Creatures table, and Jegged Friendly Monsters guide all explicitly give the 3-Ore → 30 AP + Emerald exchange. Final Fantasy Wiki remains excluded from numeric AP provenance because its stat box omits AP, though its prose notes the exchange. No item path or gameplay behavior changed.

## Latest B03 Android achievement provenance completion

Registered GameFAQs' Android-specific achievement catalog as independent criterion evidence for Backstabber and Movie Critic. Those two Android rows now cite Exophase for the Google Play service catalog and GameFAQs for matching Android criteria; the disagreeing Final Fantasy Wiki generic-mobile source remains excluded. All 356 platform progress objectives now have multi-source provenance. Focused achievement tests, typecheck, and the 0-error audit pass; direct Android sign-in/unlock behavior remains unverified.

## Latest B03 Steam native-identifier boundary review

Rechecked the public Steam Community achievements page, SteamDB's indexed FFIX stats surface, GameFAQs/Gamer Guides catalogs, and the registered Steamworks documentation. The public pages expose the 85 displayed names/descriptions but no retrievable per-achievement Steamworks API names. Valve's schema endpoint requires an authenticated Web API key; the community translation-library index identifies an 85-entry schema snapshot but its catalog/binary remains unavailable and is not authoritative. Keep the 85 stable local checklist IDs distinct from unverified native IDs. No catalog data changed.

## Latest B05/B06 Running Shoes ability milestone

Added the missing Auto-Haste and Auto-Potion equipment claims to Running Shoes alongside Haste. GameFAQs/Xenomic and Final Fantasy Wiki list all three; RPGClassics independently names Running Shoes for Auto-Haste. A repository-wide audit and regression test now require every one of the 63 modeled Support Ability names to have at least one source-backed equipment claim. The generated compact Ability index now carries 422 claims; focused tests, typecheck, audit, and whitespace checks pass. No gameplay or current-release verification occurred.

## Latest B04/B05 Epitaph-mirror Peridot provenance

Cross-checked the four Peridot slots on Vivi and Quina's Oeilvert Epitaph mirror forms using existing registered GameFAQs Enemy List and Caves of Narshe Peridot lists. Those sources now corroborate item identity for the two uncommon steals and two common drops; Final Fantasy Wiki remains the exact slot-tier and mirror-stat source. The other 45 mirror item-bearing slots remain FFWiki-only boundaries. Generated references, typecheck, and focused mirror/Peridot regression tests pass. No gameplay or external source access occurred.

## Latest B10 Firestore Rules emulator verification

Installed a user-local Temurin 21 runtime at `~/.local/lib/temurin-21` solely to satisfy the Firebase emulator prerequisite; no owner setup or FFIX access changed. With `JAVA_HOME`/`PATH` set for that runtime, `npm run test:rules` passed all 5 checks: owner create/read/revision advancement, unauthenticated/other-user denial, malformed-envelope/revision/profile-count rejection, and wrong-writer/schema/timestamp/guide-ID denial. Production Firebase credentials, authentication, deployed Rules, and multi-device behavior remain unverified.

## Latest B09 automated accessibility repair

Installed the project-pinned Playwright Chromium and ran the full seven-route/five-width accessibility matrix. It exposed 42 320-px WCAG 2.2 `target-size` violations on Route Map source disclosures; summaries now have a 24-px minimum target height. The audit now follows lazy Ability and two-stage Tetra Master loading, current Amdusias wording, and the mobile drawer's focus behavior. The mobile drawer captures Tab/Escape within the sidebar and explicitly focuses its close control when opened; its backward/forward wrapping, Escape restoration, inert background, and route focus handoff pass. The full matrix passes with zero Axe violations and zero horizontal overflow. Direct browser smoke also verified the deferred Ability Reference boundary. Generation, typecheck, full unit suite (332/332), data audit (0 errors, 191 coverage warnings), production build, and whitespace checks pass.

## Latest B09 compact Ability Reference index

Generated `abilityEquipmentIndex.ts` from canonical item, mastery, and chapter data (420 claims, 228 minimal item records, 228 chapter mappings, and 639 action-route summaries), then split Item and Ability Reference components. Ability Reference now requests a 212.69-kB raw / 22.48-kB gzip chunk instead of the 1.82-MB raw item-data chunk; Items still requests the complete catalog. Browser smoke confirmed ability search and next-route content without the item chunk, while item search still resolves Coronet without the Ability chunk or horizontal overflow. Generation, typecheck, focused index/reference tests, data audit (0 errors, 191 coverage warnings), production build, and whitespace checks pass. The automated Playwright accessibility matrix remains unrun because its pinned browser is unavailable.

## Latest B09 item-reference dependency review

Both Items and equipment and Ability reference request the same deferred `ItemAbilityReference`, `abilityMastery`, and `items` chunks. This is intentional: ability equipment sources and next-learning-route suggestions require the complete item catalog plus acquisition paths. Splitting the component alone would duplicate or retain the 1.82-MB data dependency, so no safe behavior-preserving split exists at the current data boundary. A future optimization must first derive a compact ability-equipment/route index; no UI defect was found.

## Latest B09 deferred-item bundle check

Built-preview network evidence: the Overview requested only the main JS/CSS bundle; opening Reference added `ReferenceView`; opening Items and equipment then added `ItemAbilityReference`, `abilityMastery`, and the `items` data chunk. The 1.82-MB raw item chunk remains large once requested, but it is not part of the initial Overview load. No loading-boundary defect was found; granular item-data splitting remains an optional performance improvement.

## Latest B09 true-browser-zoom capability check

Tried Chromium's `Control++` shortcut five times against the built local preview. `innerWidth`, `outerWidth`, `devicePixelRatio`, and `visualViewport.scale` remained `1365`, `1365`, `1.25`, and `1`; the headless browser does not expose browser-UI zoom. This is not a true 200% browser-zoom result and no layout defect was observed. The existing 200% root-text-resize/reflow review remains the available local evidence; manual browser-UI zoom, screen-reader, and physical-device verification still require an interactive environment.

## Latest Disc III Ipsen Coronet timing milestone

Reclassified the 4,400-Gil Kumool's Mogshop Coronet route from `window-unverified` to `limited-window`. GameFAQs Shops and Final Fantasy Online list the seller/price, and DrSlice directly classifies Kumool's shop as Disc III. The guide preserves GameFAQs Items/RPGClassics and other Disc III/IV shop-table omissions, the cross-language TozAnarkand mapping caveat, the displayed-stock check, and Moorock's Bran Bal/Pandemonium recovery. Active stock and Disc IV continuation remain unverified. FFIX remains uninstalled with no CrossOver or gameplay access.

## Latest Disc II Mistodon downhill timing milestone

Reclassified five GameFAQs-reported Disc II Iifa Tree downhill Mistodon [A] steal/drop paths from `window-unverified` to `limited-window`. GameFAQs describes random downhill encounters and re-entry; Final Fantasy Wiki calls the lower Tree Path encounters fixed, Kouryaku.red specifies two separate 1–2 enemy story triggers, and EliteGrindLab says scripted waves cannot be farmed. The guide models the published downhill opportunity without claiming a repeatable pool, reset behavior, exact total, or missed-steal recovery. FFIX remains uninstalled with no CrossOver or gameplay access.

## Latest Disc III South Gate equipment timing milestone

Reclassified Caves of Narshe's directly dated Disc III South Gate Silver Gloves (720 Gil) and Iron Helm (450 Gil) listings from `window-unverified` to `limited-window`. The exact counter remains unresolved: the product/price table matches Summit Station's Disc II inventory, while many Japanese/English sources identify Summit as a one-visit Disc II equipment shop and the other South Gate stations as consumables counters. The guide preserves Summit as the safe purchase checkpoint, does not count these routes as confirmed recovery, and requires a displayed-stock check. Active stock and release/build parity remain unverified. FFIX remains uninstalled with no CrossOver or gameplay access.

## Latest Disc IV Cotton Robe timing milestone

Reclassified Icksmehl's directly labeled 1,000-Gil Disc IV Black Cat Cotton Robe route from `window-unverified` to `limited-window`. Its German row explicitly lists Baumwollkleid from Armreif + Zipfelmütze; the English item and ingredient mappings remain cross-source inferences. The guide preserves Icksmehl's own CD 2 robe-page conflict plus extensive English/Japanese Disc IV table omissions, the displayed-stock check, alternate Disc IV Daguerreo/Lindblum/Treno synthesis, and Burmecia's Steepled Hat ingredient route. Active stock and release/build parity remain unverified. FFIX remains uninstalled with no CrossOver or gameplay access.

## Latest Side-Content Reference and Reference-status milestone

Replaced the static 23-heading "Side-content inventory seed" placeholder in Reference with a lazy-loaded, searchable, profile-aware Side-content index (`src/data/sideContent.ts`, `src/components/SideContentReference.tsx`) linking all 23 sidequests, minigames, collections, and optional bosses to their shared objective IDs, walkthrough chapter jumps, missable-warning links, and registered citations. Updated `ReferenceView.tsx` so `"Tetra Master cards"` and `"Recommended levels and preparation"` accurately report `Partial` instead of `Planned`, and aligned the Character commands note to point to the modeled Ability reference above. Added audit invariants (`scripts/audit-data.ts`) and regression tests (`test/side-content-reference.test.mjs`). FFIX remains uninstalled with no CrossOver or gameplay access.

## Latest Glass Armlet Disc III timing and prose alignment milestone

Reclassified both disputed 250-Gil Disc III Glass Armlet routes—Treno (`Jegged`, `_ATadeo_`) and Lindblum (`Jegged`, Xenomic)—from `window-unverified` to `limited-window`, preserving all detailed seller-table omissions, displayed-stock checks, and Alexandria Discs III–IV recovery. Aligned remaining stale `window-unverified` prose in Disc III/IV walkthrough details and synthesis recipe notes for already-resolved routes (Alexandria Linen Cuirass, Daguerreo Gold Choker, Disc IV Zorlin Shape, and the five Disc IV Black Cat robes). Active stock and release/build parity remain unverified. FFIX remains uninstalled with no CrossOver or gameplay access.

## Latest post-Cleyra Linen Cuirass timing milestone

Reclassified GameFAQs' 800-Gil Disc II post-Cleyra Lindblum Linen Cuirass route from `window-unverified` to `limited-window`. Its directly labeled shop table supports a published seller window before leaving Middle Lindblum, while many detailed item and shop tables omit the row or date Lindblum to Disc I. The guide preserves the seller conflict, displayed-stock check, and later item-type recovery at Atla, South Gate, and Treno. Active stock and release/build parity remain unverified. FFIX remains uninstalled with no CrossOver or gameplay access.

## Latest Alexandria Linen Cuirass timing milestone

Reclassified the source-conflicted 800-Gil Disc III Alexandria Linen Cuirass route from `window-unverified` to `limited-window`. DrSlice directly lists the Disc III stock and Seven Heavens supplies indexed PAL corroboration; many detailed item/shop tables omit Alexandria while listing other sellers. The guide preserves that seller conflict, requires displayed-stock confirmation, and retains Treno as documented later recovery. Active stock and release/build parity remain unverified. FFIX remains uninstalled with no CrossOver or gameplay access.

## Latest Disc IV Black Cat robe timing milestone

Reclassified five Icksmehl-listed Disc IV Black Cat robe routes—Silk, Magician, Glutton's, White, and Black Robes—from `window-unverified` to `limited-window`. Icksmehl's directly labeled table supports the opportunities, but English item/ingredient mappings are cross-source and numerous detailed tables omit these rows or list alternate sellers. Displayed stock and release/build parity remain unverified. Cotton Robe stays `window-unverified` because its evidence has different timing and ingredient-scope conflicts. FFIX remains uninstalled with no CrossOver or gameplay access.

## Latest Disc IV Tiger Fangs timing milestone

Reclassified Caves of Narshe's 13,500-Gil Disc IV Daguerreo Tiger Fangs route from `window-unverified` to `limited-window`. Its directly labeled map supports a published Disc IV opportunity, while numerous sources date the sale to Disc III or omit it from changed Disc IV stock. GameFAQs also reports 8,000 Gil against the 13,500-Gil item/weapon-table price. The guide preserves seller and price conflicts, keeps Disc III as the safe purchase checkpoint, and requires a displayed-stock check. FFIX remains uninstalled with no CrossOver or gameplay access.

## Latest Disc IV Zorlin Shape timing milestone

Reclassified Caves of Narshe's 6,000-Gil Disc IV Daguerreo Zorlin Shape route from `window-unverified` to `limited-window`. Its item page and directly labeled Disc IV map table agree but share one publisher. Numerous other published tables date the sale to Disc III or omit it from changed Disc IV stock, and GameFAQs has a 2,300/6,000-Gil price conflict. The guide preserves those seller and price conflicts and requires a displayed-stock check; active stock and release/build parity remain unverified. FFIX remains uninstalled with no CrossOver or gameplay access.

## Latest Daguerreo Gold Choker timing milestone

Reclassified the disputed 1,300-Gil Gold Choker synthesis route from `window-unverified` to `limited-window`. Jegged, Final Fantasy Wiki, VGKAMI, and Vriske explicitly date the positive Daguerreo claim to Disc III; FF9Guide.info is derivative of the Wiki row. Numerous detailed tables omit Daguerreo while listing other sellers, so active stock remains disputed and the walkthrough retains a displayed-menu check. Release/build parity remains unverified. FFIX remains uninstalled with no CrossOver or gameplay access.

## Latest Fossil Roo Remedy timing milestone

Reclassified the disputed 300-Gil Treasure Hunter Remedy route from `window-unverified` to `limited-window`. BradyGames, RPGClassics, FFUniverse, and Neoseeker place the row in Treasure Hunter's Disc II inventory, while GameFAQs omits Remedy from all three Fossil Roo seller tables. The seller identity therefore remains disputed, but the opportunity shares the existing source-reported pre-final-Gargant cutoff for the inner shop. Active stock and newer-release parity remain unverified. FFIX remains uninstalled with no CrossOver or gameplay access.

## Latest North Gate Potion window milestone

Reclassified the Disc I North Gate/Melda Arch 50-Gil Potion route from `window-unverified` to `limited-window`. Kouryaku.red directly places the attendant interaction before Ice Cavern, while GameFAQs Shops and Icksmehl's Disc I table support the item and price. This resolves the modeled Disc I opportunity only: Disc II table coverage conflicts, exact final access remains unknown, and newer-release parity is unverified. No item-loss warning is added because Potion has later repeatable sources. FFIX remains uninstalled with no CrossOver or gameplay access.

## Latest Sand Golem body/Core milestone

Split the prior combined Sand Golem record into the body and its targetable Core component. The body now retains its own 342 HP, 677 EXP, 2 AP, 589 Gil, six item-bearing slots, and battle rewards; the Core retains 1,091 HP, zero individual rewards, five item-bearing slots, and the battle-ending target semantics. Every modeled Sand Golem formation includes both linked records without presenting the Core as an independent random spawn. Added six Cleyra Trunk routes and exact source provenance. Current totals: 188 partial enemies, 252 encounters, 880/880 linked item slots, 2,493 item paths, and 803 sources. FFIX remains uninstalled with no CrossOver or gameplay access.

## Latest Ragtime Mouse bestiary milestone

Added Ragtime Mouse, True, and False as distinct source-scoped records in one fixed world-map forest quiz encounter. The answer symbols are modeled as quiz controls, not ordinary loot-bearing enemies; the existing Protect Ring path remains the quest reward instead of becoming three apparent KO drops. Exact source-table stats remain single-source, with notes preventing the False target's 23,852 EXP field from being promised per answer. The encounter links both all-correct cutoffs and preserves the published attack/timeout disagreement. Current totals: 187 partial enemies, 252 encounters, 874/874 linked item slots, 2,487 item paths, and 802 sources.

## Latest Oeilvert mirror-form milestone

Added Zidane, Dagger, Vivi, Steiner, Freya, Quina, Eiko, and Amarant mirror forms as distinct source-scoped enemy records tied conditionally to Epitaph's Oeilvert pool. Added 49 exact steal/drop paths and replaced the four earlier aggregate Peridot routes. All shared mirror stats and ordered loot slots remain single-source to their exact Final Fantasy Wiki pages; no unsupported AP scalar is modeled. Dagger's form is explicitly later-return-only after her haircut, and the encounter does not claim all forms appear together. Current totals: 184 partial enemies, 251 encounters, 874/874 linked item slots, 2,487 item paths, and 799 sources. Regenerated references; 327/327 tests, lint, typecheck, 0-error audit (191 warnings), build, and diff check pass.

## Latest strict-provenance correction

Corrected the first missing-enemy slice against the exact Final Fantasy Wiki wikitext tables. The 23 new loot paths now cite only each loot slot's actual source instead of inheriting every enemy/encounter citation; route-only walkthrough evidence remains on encounters/records. Type C, Epitaph, normal Yan, Ring Leader, and Armodullahan stats/loot are explicitly single-source until an independent table is inspected. Fixed Armodullahan's stat-box EXP from 0 to 809 while preserving the source's separate “No rewards given” chase behavior, removed unsupported Earth-absorption claims from Yan and Armodullahan, and expanded elemental/status facts to match the source templates. Friendly Yan's 50 AP is cross-checked while its other combat stats remain single-source. Regenerated references; 326/326 tests, lint, typecheck, 0-error audit (191 warnings; 825/825 loot slots), build, and diff check pass.

## Latest missing-enemy milestone

Added distinct published-source-backed profiles and encounters for Type C, Epitaph, normal Yan, Friendly Yan, Ring Leader, and Armodullahan. Registered five Final Fantasy Wiki references, added 23 exact item-bearing loot paths, and preserved Friendly Yan's Rosetta Ring as a non-hostile quest gift rather than a KO drop. AP ranges were not collapsed into unsupported scalar claims; Epitaph, Type C, and Ring Leader therefore omit scalar AP. Current totals: 176 partial enemy records, 251 encounters, 825/825 linked loot slots, 2,442 item paths, and 791 sources. Regenerated references; 326/326 tests, lint, typecheck, 0-error audit (191 warnings), build, and diff check pass. No gameplay or CrossOver access occurred.

## Latest complete-equipment milestone

Added the nine equipment identities that were genuinely absent from the catalog: Straw Hat, Mantra Band, Dark Hat, Pearl Armlet, Aloha T-shirt, Maximillian, Ancient Aroma, Maiden Prayer, and Sandals. Added 15 published-source-backed acquisition routes, seven positive ability claims, explicit no-ability dispositions for the four Southern Tropical Outfit pieces, six independent Final Fantasy Wiki source registrations, and regression/audit guards. The catalog now contains 341 partial items, 2,419 acquisition paths, and 420 equipment ability claims. Regenerated references; 325/325 tests, lint, typecheck, 0-error audit (191 warnings; 786 sources; 802/802 enemy loot slots), build, and diff check pass. No gameplay or CrossOver access occurred.

## Latest completed content and verification work

1. **Strict Disc IV seller-window provenance & Dagger corroboration:** Removed `ffwiki-cachusha` and `ffwiki-coral-ring` from the two `disc-4.return-to-gaia` Black Mage Village candidate synthesis paths because those wiki pages explicitly scope Black Mage Village to Discs II–III (before Shimmering Island), retaining them strictly on recipe/item records while restoring both Disc IV paths to `["ffmaster-synthesis"]`. Registered `ffwiki-dagger-weapon` (780 sources total) to corroborate Zidane's starting Dagger (`item-path.disc-1.alexandria.dagger-zidane-starting-equipment`).
2. **Exact 16-path single-source boundary:** Across all 2,404 acquisition paths, exactly 16 remain single-source and are regression-guarded: 10 starting/guest-equipment routes omitted or contradicted by reviewed item pages (Bronze Helm, Garnet/Eiko Silk Shirts, three Leather Hats, Leather Shirts, Beatrix Iron Helm/Mythril Gloves/Desert Boots), 2 Disc IV Black Mage Village candidate synthesis paths supported only by FFMASTER (Cachusha and Coral Ring), and 4 recovery claims with no second independent source (Alexandria studio Ore and three Disc IV Burmecia pickups).
3. **Verification:** Regenerated references. Full verification passes: 324/324 tests, lint, typecheck, 0-error audit (191 warnings; 780 sources; 802/802 loot slots), build, and diff check.

### Previous milestone

1. **Complete platform achievement catalog (`4e0132f`):** Added independent provenance to 354/356 platform achievement records while preserving Android Backstabber/Movie Critic as source-scoped due the published 83-vs-85 mobile conflict.
2. **Verification:** Regenerated references. Full verification passes: 322/322 tests, lint, typecheck, 0-error audit (191 warnings; 766 sources; 802/802 loot slots), build, and diff check.

## Checks already run

- `npm run generate:reference-data` — passed (199 enemies, 256 encounters, 24 Blue Magic spells, 422 ability claims).
- `npm run audit:data` — passed (0 errors, 191 coverage warnings).
- `npm run typecheck` — passed.
- `npm run lint` — passed.
- `npm test` — passed (354/354 tests, including new split-shard parity and normalization hardening tests).
- `npm run build` — passed with zero Vite oversized-chunk or circular-chunk warnings (`index` 113.13 kB / 32.96 kB gzip, `vendor` 148.61 kB, `guide-data` 224.34 kB, `missables-data` 335.11 kB, `progression-data` 224.30 kB, `AchievementsView` 14.23 kB, `item-catalog` 422.65 kB + 6 on-demand shards ~354 kB each, `enemy-encounters` 267.25 kB + 3 `enemy-records` shards ~287 kB each).
- `npm run test:a11y` — passed all 7 routes × 5 widths (`320/375/768/1024/1440` px) with zero axe-core WCAG violations, zero overflow, verified payload isolation, and deterministic mobile drawer keyboard trap/restoration.
- `npm run test:rules` — passed (5/5 Firestore Rules emulator checks using user-local Temurin 21).
- `git diff --check` — passed.
- GitHub Pages Actions run `49715114855` — passed checkout, `npm ci`, lint, 341 tests, build, `upload-pages-artifact`, and `deploy-pages`; the deployed URL returned Playthrough Setup.
- Live Chromium accessibility review — keyboard-only primary navigation, skip link, Disc tab arrow navigation, 320px mobile drawer focus entry/trap/Escape/restoration, background inertness, and 200% root-text resize/reflow passed with no horizontal overflow across all seven primary views at 1280px and Overview/Walkthrough/Reference at 320px. No code defect found. CDP page scale confirmed 2× visual scaling but did not emulate browser layout zoom; true browser-UI zoom, screen-reader announcements, and physical-device behavior remain open.
- B10 cloud schema/reconciliation tests — passed (14/14); Firestore Rules emulator checks passed (5/5) with a user-local Temurin 21 runtime. Production Firebase authentication, deployed Rules, account isolation, and physical multi-device acceptance remain unverified.

## Immediate next work

Continue source-only B04/B05 enemy and loot reconciliation when a new source materially adds evidence. Continue B02/B05 seller-window work when new published evidence is available. Preserve unresolved live-menu and release behavior explicitly, and keep route claims tied to their platform/version sources.

## Larger work still open (classified: locally actionable vs. owner-gated)

### Source-bounded single-source / disputed records (exhausted across inspected published sources)
- **B04 bestiary boundaries:** 108 single-source encounter records (103 `gamefaqs-monster-list-20490` sub-region world-map terrain pools with no independent tile-level equivalent, 3 `megane-kangaroo-disc4-burmecia-recovery` Disc IV Burmecia Mimic chests, and 2 `ff9-kouryaku-disc2-iifa-tree` Disc II Iifa Tree Mistodon fixed positions), 135 single-source enemy `facts` (56 from `gamefaqs-enemy-list-71891`; all remaining are genuine publisher conflicts, wiki-only Heavy/Healing-absorbed schema rows, or GameFAQs-only damage estimates/tips), 34 single-source enemy `strategies` (14 from `gamefaqs-enemy-list-71891`; GameFAQs/FFWiki/Jegged/RPGClassics-specific tactical advice), 18 baseline single-source AP claims (printed as formation ranges or conflicting across Cour89/OpaTil/FFSKY/FFOnline/Kamigame/Game8.jp), and 65 single-source disputed stat outliers.
- **B05 / B06 isolated source-scoped items:** 2 `window-unverified` live-stock seller paths (Disc I Dragon's Gate Hi-Potion candidate with 21 citations; Disc IV Kumool Remedy with 15 citations), 2 single-source Disc IV Burmecia recovery pickups (bedroom Ether, Uptown Tent), and 1 single-source Jegged ability conflict (`Trident` / `Six Dragons`). (The 337 single-source `sourceInventoryTargets` are intentionally author-attributed route recommendations, not unverified game facts.)
- **Already multi-source across the repo:** All 44 walkthrough chapters (0 single-source sections, 0 unlinked steps), all 144 missables (0 single-source), all 1,038 objectives (0 single-source), all 356/356 platform achievements (all carry trigger/missability `guideNote` + >=2 guide sources), all ATEs, all 23 side-content entries, all 341 items, and all 64 synthesis recipes.

### Owner-gated external acceptance (cannot be completed locally)
- **Direct gameplay & current-build verification (drives the 191 `audit:data` warnings once local source work is complete):** 44 walkthrough chapters (`state: "verified"` requires manual gameplay audit), 141 missables (`verification: "verified"` requires release-build cutoff verification), and 6 platform achievement catalogs (live service sign-in, unlock triggers, booster interaction, and Switch absence). FFIX and CrossOver remain uninstalled per owner preference.
- **Manual accessibility & physical hardware:** Assistive-technology screen-reader pass, true interactive 200% browser-UI zoom review, and physical mobile/tablet checks. (Automated 7×5 Playwright/axe WCAG checks, keyboard/mobile-drawer behavior, and 200% root-text reflow pass.)
- **Production Firebase & release sign-off (`USER_SETUP_CHECKLIST.md` Tasks 3–8):** Firebase project provisioning, Google Auth/authorized domains, Firestore Rules deployment, GitHub Actions `VITE_FIREBASE_*` Variables, live multi-device sync acceptance, optional App Check, and final owner approval.
