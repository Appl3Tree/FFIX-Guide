import {
  objectiveCanonicalChapter,
  objectiveToAchievementObjectiveIds,
  objectiveToAchievementParityId,
  objectiveToInlineMarks,
} from "../data/walkthroughObjectiveLinks.ts";
import type { InlineBossEncounter } from "../data/chapterInlineTypes.ts";
import { setMark, type PlaythroughProfile } from "../domain/progress.ts";

const RAGTIME_QUESTION_OBJECTIVE_IDS: readonly string[] = [
  "disc-1.ice-cavern.ragtime-fifteenth-war",
  "disc-1.ice-cavern.ragtime-chocobo-forest",
  "disc-1.ice-cavern.ragtime-canary-playwright",
  "disc-1.ice-cavern.ragtime-prima-vista-shipyard",
  "disc-2.outer-continent.ragtime-friendly-mus",
  "disc-2.outer-continent.ragtime-berkmea-cable-cars",
  "disc-2.outer-continent.ragtime-prima-vista-mist-power",
  "disc-2.outer-continent.ragtime-lindblum-castle-size",
  "disc-2.outer-continent.ragtime-lindblum-air-cabs",
  "disc-2.outer-continent.ragtime-fossil-roo-connection",
  "disc-3.aerial-exploration.ragtime-prima-vista-meaning",
  "disc-3.aerial-exploration.ragtime-bobo-bird-fortune",
  "disc-3.aerial-exploration.ragtime-world-deserts",
  "disc-3.aerial-exploration.ragtime-card-carta-membership",
  "disc-3.aerial-exploration.ragtime-conde-petie-residents",
  "disc-3.aerial-exploration.ragtime-defeat-ragtimer",
];

/**
 * Specific walkthrough steps where a cross-chapter objective reference exists for data traceability
 * (e.g. recovery notes or future-window hints) but should not render as an actionable checkbox on
 * that step because the objective belongs in another chapter or already has dedicated per-item steps.
 */
export const suppressedStepObjectives: Record<string, readonly string[]> = {
  // Cannot complete all 16 Ragtime questions on Disc I or Disc II; tracked on Disc III/IV final reward steps.
  "ice-ragtime-mouse-safety": ["disc-3.aerial-exploration.ragtime-mouse"],
  "outer-continent-ragtime-window": ["disc-3.aerial-exploration.ragtime-mouse"],
  // Mois's letter delivery happens in Dali, not inside Ice Cavern.
  "dali-letter-delivery": ["disc-1.village-of-dali.mois-letter-delivery"],
  // Quina is unavailable on Disc II Iifa Tree; Disc III Blue Magic belongs in On the High Seas.
  "iifa-tree-fixed-descent-battles": ["disc-3.on-the-high-seas.blue-magic"],
  // Lindblum Aftermath sweep belongs in The Aftermath; High Seas tracks the 3 Tantalus Gil chests.
  "high-seas-tantalus-gil": ["disc-3.the-aftermath.pickups"],
  // Disc III Card Tournament Rebirth Ring and White Robe belong in Disc III, not on Disc IV Trance Kuja.
  "final-battle-kuja-steals": ["disc-3.card-tournament.rebirth-ring", "disc-3.white-robe"],
  // Disc IV Final Preparations Ragtime step keeps the single 16/16 reward check rather than repeating all 16 rows.
  "final-preparations-ragtime-mouse": RAGTIME_QUESTION_OBJECTIVE_IDS,
  // Recovery and split-chapter steps that already render inline PICKUPS HERE checkboxes for the exact items.
  "high-seas-dive-spots": ["disc-3.on-the-high-seas.dive-spots"],
  "gaia-return-dive-spot-five": ["disc-3.on-the-high-seas.dive-spots"],
  "desert-palace-namingway-card": ["disc-3.card-tournament.namingway-card"],
  "gaia-return-dali-aries-stellazzio": ["disc-1.village-of-dali.aries-stellazzio"],
  "final-preparations-memoria-return": ["disc-4.memoria.fixed-weapons"],
  "gaia-return-stellazzio-recovery-sweep": [
    "disc-1.burmecia.cancer-stellazzio",
    "disc-2.journey-to-treno.scorpio-stellazzio",
    "disc-2.treno.gemini-stellazzio",
    "disc-2.treno.taurus-stellazzio",
    "disc-2.magdalene-forest.virgo-stellazzio",
    "disc-2.madain-sari.libra-stellazzio",
    "disc-3.the-home-front.leo-stellazzio",
    "disc-3.the-aftermath.sagittarius",
    "disc-3.aerial-exploration.capricorn-stellazzio",
    "disc-3.ipsens-castle.aquarius-stellazzio",
    "disc-4.return-to-gaia.pisces-stellazzio",
  ],
};

/**
 * Parent rollup objectives whose completion is derived 1:1 from child objectives already tracked
 * individually in the walkthrough and Reference views. Hidden as redundant parent checkboxes when
 * their children are present, while remaining two-way synced for Overview, Missables, and Achievements.
 */
export const objectiveToChildObjectives: Record<string, readonly string[]> = {
  "disc-1.exploring-lindblum-kingdom.first-chocographs": [
    "disc-3.aerial-exploration.chocograph-map-1",
    "disc-3.aerial-exploration.chocograph-map-2",
  ],
  "disc-1.journey-to-burmecia.chocograph-four": [
    "disc-3.aerial-exploration.chocograph-map-4",
  ],
  "disc-2.conde-petie-mountain-path.oglop-card-type": [
    "disc-2.conde-petie-mountain-path.oglop-card",
  ],
  "disc-3.on-the-high-seas.ocean-ability": [
    "disc-3.aerial-exploration.chocograph-map-14",
  ],
  "disc-3.forgotten-continent.chocographs-15-16": [
    "disc-3.aerial-exploration.chocograph-map-15",
    "disc-3.aerial-exploration.chocograph-map-16",
  ],
  "disc-3.aerial-exploration.sky-chocobo": [
    "disc-3.aerial-exploration.chocograph-map-20",
  ],
  "disc-3.aerial-exploration.all-chocograph-treasures": Array.from(
    { length: 24 },
    (_, idx) => `disc-3.aerial-exploration.chocograph-map-${idx + 1}`,
  ),
  "disc-3.aerial-exploration.air-garden-treasures": [
    "disc-3.aerial-exploration.chocograph-map-20",
    "disc-3.aerial-exploration.chocograph-map-21",
    "disc-3.aerial-exploration.chocograph-map-22",
    "disc-3.aerial-exploration.chocograph-map-23",
    "disc-3.aerial-exploration.chocograph-map-24",
  ],
  "disc-4.return-to-gaia.chocobo-beach": [
    "disc-4.return-to-gaia.chocobo-beach.makiki-beach",
    "disc-4.return-to-gaia.chocobo-beach.metalark-shores",
    "disc-4.return-to-gaia.chocobo-beach.nomarania-beach",
    "disc-4.return-to-gaia.chocobo-beach.tuhanda-shores",
    "disc-4.return-to-gaia.chocobo-beach.eesistern-coast",
    "disc-4.return-to-gaia.chocobo-beach.togull-beach",
    "disc-4.return-to-gaia.chocobo-beach.derek-beach",
    "disc-4.return-to-gaia.chocobo-beach.banyano-shores",
    "disc-4.return-to-gaia.chocobo-beach.kognish-shores",
    "disc-4.return-to-gaia.chocobo-beach.gegalrish-shores",
    "disc-4.return-to-gaia.chocobo-beach.falstead-coast",
    "disc-4.return-to-gaia.chocobo-beach.shengalasta-shores",
    "disc-4.return-to-gaia.chocobo-beach.dyshnose-shores",
    "disc-4.return-to-gaia.chocobo-beach.lost-continent-northwest",
    "disc-4.return-to-gaia.chocobo-beach.lost-continent-north",
    "disc-4.return-to-gaia.chocobo-beach.lanshake-island",
    "disc-4.return-to-gaia.chocobo-beach.commure-shores",
    "disc-4.return-to-gaia.chocobo-beach.everlang-island",
    "disc-4.return-to-gaia.chocobo-beach.lanar-island",
    "disc-4.return-to-gaia.chocobo-beach.salvage-archipelago",
    "disc-4.return-to-gaia.chocobo-beach.palmnell-island",
  ],
};

export { objectiveCanonicalChapter };

// Mutually exclusive ATE branches within a chapter ATE rollup (only one scene can be viewed per save).
const EXCLUSIVE_MARK_BRANCHES: Record<string, readonly (readonly string[])[]> = {
  "disc-3.card-tournament.ates": [["ate.treno-hippos-prize", "ate.treno-home-sweet-home"]],
};

const childObjectiveToParents = new Map<string, string[]>();
for (const [parentId, childIds] of Object.entries(objectiveToChildObjectives)) {
  for (const childId of childIds) {
    const list = childObjectiveToParents.get(childId) ?? [];
    list.push(parentId);
    childObjectiveToParents.set(childId, list);
  }
}

// Reverse indexes computed once at module load for O(1) two-way sync.
const inlineMarkToObjectives = new Map<string, string[]>();
for (const [objectiveId, marks] of Object.entries(objectiveToInlineMarks)) {
  for (const markId of marks) {
    const list = inlineMarkToObjectives.get(markId) ?? [];
    list.push(objectiveId);
    inlineMarkToObjectives.set(markId, list);
  }
}

const achievementObjectiveToWalkthroughObjectives = new Map<string, string[]>();
for (const [objectiveId, achIds] of Object.entries(objectiveToAchievementObjectiveIds)) {
  for (const achId of achIds) {
    const list = achievementObjectiveToWalkthroughObjectives.get(achId) ?? [];
    list.push(objectiveId);
    achievementObjectiveToWalkthroughObjectives.set(achId, list);
  }
}

export type StepInlineCoverage = {
  stepId: string;
  sectionBossMarkIds: ReadonlySet<string>;
  stepTreasureMarkIds: ReadonlySet<string>;
  stepAteMarkIds: ReadonlySet<string>;
  chapterBossMarkIds?: ReadonlySet<string>;
  chapterTreasureMarkIds?: ReadonlySet<string>;
  chapterAteMarkIds?: ReadonlySet<string>;
  stepActiveAchievementParityIds: ReadonlySet<string>;
};

/**
 * Returns true when `objectiveId` should be hidden as a standalone checkbox on `stepId` because
 * either (a) it is already represented 1:1 by inline checkboxes visible in this step/section, or
 * (b) it is an out-of-chapter/premature reference suppressed on this specific step.
 */
export function isObjectiveCoveredOnWalkthroughStep(
  objectiveId: string,
  coverage: StepInlineCoverage,
): boolean {
  const stepSuppressed = suppressedStepObjectives[coverage.stepId];
  if (stepSuppressed?.includes(objectiveId)) return true;

  // Parent rollups derived from individual child objectives already tracked in walkthrough/reference.
  if (objectiveToChildObjectives[objectiveId]) {
    return true;
  }

  const achParityId = objectiveToAchievementParityId[objectiveId];
  if (achParityId && coverage.stepActiveAchievementParityIds.has(achParityId)) {
    return true;
  }

  const inlineMarks = objectiveToInlineMarks[objectiveId];
  if (!inlineMarks || inlineMarks.length === 0) return false;

  // Boss steals / optional boss defeated: covered if every linked mark appears in this section or chapter's inline boss cards.
  const bossMarks = coverage.chapterBossMarkIds ?? coverage.sectionBossMarkIds;
  if (inlineMarks.every((markId) => coverage.sectionBossMarkIds.has(markId) || bossMarks.has(markId))) {
    return true;
  }
  // Step or same-chapter pickup rollups: covered if every linked treasure mark is rendered in this step or chapter.
  const treasureMarks = coverage.chapterTreasureMarkIds ?? coverage.stepTreasureMarkIds;
  if (inlineMarks.every((markId) => coverage.stepTreasureMarkIds.has(markId) || treasureMarks.has(markId))) {
    return true;
  }
  // Step or same-chapter ATE rollups: covered if every linked ATE mark is rendered in this step or chapter.
  const ateMarks = coverage.chapterAteMarkIds ?? coverage.stepAteMarkIds;
  if (inlineMarks.every((markId) => coverage.stepAteMarkIds.has(markId) || ateMarks.has(markId))) {
    return true;
  }
  return false;
}

/**
 * Applies a toggle for `id` (which may be a walkthrough objective, an inline boss/steal/treasure mark,
 * or a platform achievement objective) with two-way sync across all linked 1:1 checklist entries.
 */
export function applyLinkedMarkToggle(
  profile: PlaythroughProfile,
  id: string,
  deviceId: string,
  now: number,
): PlaythroughProfile {
  const nextComplete = profile.marks[id]?.complete !== true;
  let next = setMark(profile, id, nextComplete, deviceId, now);

  const platformAchPrefix =
    profile.platform === "steam" || profile.platform === "ps4" || profile.platform === "xbox" || profile.platform === "ios" || profile.platform === "android"
      ? `achievement.${profile.platform}.`
      : null;

  const syncWalkthroughObjectiveDownstream = (objectiveId: string, complete: boolean, excludeId: string) => {
    const marks = objectiveToInlineMarks[objectiveId];
    if (marks) {
      for (const markId of marks) {
        if (markId !== excludeId) {
          next = setMark(next, markId, complete, deviceId, now);
        }
      }
    }
    if (platformAchPrefix) {
      const achIds = objectiveToAchievementObjectiveIds[objectiveId];
      if (achIds) {
        for (const achId of achIds) {
          if (achId !== excludeId && achId.startsWith(platformAchPrefix)) {
            next = setMark(next, achId, complete, deviceId, now);
          }
        }
      }
    }
  };

  // Case 1: Toggled a walkthrough objective directly (e.g. from Missables or Overview)
  if (objectiveToInlineMarks[id] || objectiveToAchievementObjectiveIds[id]) {
    syncWalkthroughObjectiveDownstream(id, nextComplete, id);
  }
  const directChildren = objectiveToChildObjectives[id];
  if (directChildren) {
    for (const childId of directChildren) {
      if (childId !== id) {
        next = setMark(next, childId, nextComplete, deviceId, now);
      }
    }
  }

  // Case 2: Toggled an inline mark (boss steal, boss defeated, treasure, or ATE)
  const parentObjectives = inlineMarkToObjectives.get(id);
  if (parentObjectives) {
    for (const parentObjId of parentObjectives) {
      const requiredMarks = objectiveToInlineMarks[parentObjId] ?? [];
      const exclusiveGroups = EXCLUSIVE_MARK_BRANCHES[parentObjId] ?? [];
      const exclusiveMemberIds = new Set(exclusiveGroups.flat());
      const nonExclusiveComplete = requiredMarks
        .filter((markId) => !exclusiveMemberIds.has(markId))
        .every((markId) => next.marks[markId]?.complete === true);
      const exclusiveComplete = exclusiveGroups.every((group) => group.some((markId) => next.marks[markId]?.complete === true));
      const allComplete = requiredMarks.length > 0 && nonExclusiveComplete && exclusiveComplete;
      next = setMark(next, parentObjId, allComplete, deviceId, now);
      if (platformAchPrefix) {
        const achIds = objectiveToAchievementObjectiveIds[parentObjId];
        if (achIds) {
          for (const achId of achIds) {
            if (achId !== id && achId.startsWith(platformAchPrefix)) {
              next = setMark(next, achId, allComplete, deviceId, now);
            }
          }
        }
      }
    }
  }

  // Case 2b: Toggled a child objective that rolls up into one or more parent objectives (e.g. Chocographs, Beaches)
  const parentFromChild = childObjectiveToParents.get(id);
  if (parentFromChild) {
    for (const parentObjId of parentFromChild) {
      const childIds = objectiveToChildObjectives[parentObjId] ?? [];
      const allComplete = childIds.length > 0 && childIds.every((childId) => next.marks[childId]?.complete === true);
      next = setMark(next, parentObjId, allComplete, deviceId, now);
      if (platformAchPrefix) {
        const achIds = objectiveToAchievementObjectiveIds[parentObjId];
        if (achIds) {
          for (const achId of achIds) {
            if (achId !== id && achId.startsWith(platformAchPrefix)) {
              next = setMark(next, achId, allComplete, deviceId, now);
            }
          }
        }
      }
    }
  }

  // Case 3: Toggled a platform achievement directly (from Walkthrough inline card or Achievements tab)
  const linkedByAch = achievementObjectiveToWalkthroughObjectives.get(id);
  if (linkedByAch) {
    for (const wtObjId of linkedByAch) {
      next = setMark(next, wtObjId, nextComplete, deviceId, now);
      const marks = objectiveToInlineMarks[wtObjId];
      // Sync single-mark enemy/treasure targets (e.g. Maliris Defeated, Kain's Lance pickup)
      if (marks && marks.length === 1 && marks[0] !== id) {
        next = setMark(next, marks[0], nextComplete, deviceId, now);
      }
    }
  }

  return next;
}

const STOP_WORDS: Record<string, true> = {
  about: true, after: true, again: true, also: true, attack: true, attacks: true, available: true,
  battle: true, before: true, boss: true, both: true, character: true, characters: true, check: true,
  copy: true, copies: true, damage: true, defeat: true, defeating: true, during: true, early: true,
  each: true, either: true, encounter: true, ending: true, enemy: true, enemies: true, equip: true,
  fight: true, finish: true, finishing: true, first: true, from: true, have: true, heal: true,
  here: true, into: true, item: true, items: true, keep: true, later: true, make: true, more: true,
  need: true, needed: true, only: true, optional: true, other: true, party: true, rare: true,
  recovery: true, route: true, routes: true, same: true, slot: true, slots: true, some: true,
  steal: true, steals: true, stealing: true, table: true, take: true, target: true, that: true,
  their: true, them: true, then: true, there: true, these: true, they: true, this: true, three: true,
  time: true, type: true, types: true, until: true, useful: true, when: true, while: true, will: true,
  with: true, your: true, zidane: true,
};

function extractContentTokens(text: string): Set<string> {
  const tokens = new Set<string>();
  const words = text.toLowerCase().replace(/[^a-z0-9\s]/g, " ").split(/\s+/);
  for (const word of words) {
    if (word.length > 3 && !STOP_WORDS[word]) {
      tokens.add(word);
    }
  }
  return tokens;
}

const PURE_STEAL_TITLE_RE = /^(?:attempt|check|steal|take|treat)\b.*(?:steal|slot|tier|item|elixir|flute|sword|brand|dagger|hat|vest|helm|mail|fork|glove|ring|robe|attacking|upright|target)/i;

const TACTIC_MECHANIC_KEYWORDS: readonly string[] = [
  "tent", "slow", "sleep", "silence", "darkness", "blind", "back row", "counter",
  "coral ring", "silk shirt", "reflect", "shell", "float", "master thief", "soul blade",
  "antibody", "body temp", "locomotion", "insomniac", "clear headed", "snort", "doomsday",
  "flare star", "raining swords", "magic hammer", "osmose", "man eater", "bird killer",
  "devil killer", "dragon killer", "beast killer", "life ", "phoenix down", "jump", "60 hp",
  "%", "here i go", "resummon", "orb phases", "page count", "pages 150", "curl up", "compact",
  "flee", "detonate", "grow three times", "cannot be eaten", "mp reaches zero", "multiple of five",
  "multiples of five", "divisible by 4", "divisible by 5",
];

/**
 * Determines whether an enemy's Boss Card tactic paragraph is redundant with the walkthrough step
 * prose directly above it (or is a pure echo of the Boss Card's own Steals row). Keeps tactics
 * that add genuinely new combat mechanics (e.g., Tent trick, Fire Blades counter, Snort counter).
 */
export function isBossTacticRedundantWithStep(
  tacticTitle: string,
  tacticDetail: string,
  stepProse: string,
  stealNames: readonly string[],
): boolean {
  const cleanDetail = tacticDetail.trim();
  if (!cleanDetail) return true;

  // Drop bare steal-echo filler ("You can steal an Elixir from this enemy.")
  if (/^you can steal\b/i.test(cleanDetail) && cleanDetail.length < 110) {
    return true;
  }

  const proseLower = stepProse.toLowerCase();
  if (!proseLower.trim()) return false;

  const detailLower = `${tacticTitle} ${cleanDetail}`.toLowerCase();
  const hasNewMechanic = TACTIC_MECHANIC_KEYWORDS.some(
    (kw) => detailLower.includes(kw) && !proseLower.includes(kw),
  );

  // Stage-play SFX echo when step already explains SFX deals no damage.
  if (/\bsfx\b/i.test(detailLower) && /\bsfx\b/i.test(proseLower) && !hasNewMechanic) {
    return true;
  }

  const detailTokens = extractContentTokens(`${tacticTitle} ${cleanDetail}`);
  if (detailTokens.size === 0) return true;

  const proseTokens = extractContentTokens(stepProse);
  let matched = 0;
  for (const token of detailTokens) {
    if (proseTokens.has(token)) matched += 1;
  }
  const coverage = matched / detailTokens.size;

  // High token overlap with the step prose right above the Boss Card -> redundant.
  if (coverage >= 0.56 && !hasNewMechanic) return true;
  if (coverage >= 0.72) return true;

  // Steal-focused tactic when the step prose already talks about stealing AND the Boss Card shows steals.
  if (
    stealNames.length > 0 &&
    PURE_STEAL_TITLE_RE.test(tacticTitle) &&
    /\bsteal/i.test(proseLower) &&
    !hasNewMechanic &&
    coverage >= 0.18
  ) {
    return true;
  }

  return false;
}

export type ConsolidatedBossEncounter = InlineBossEncounter & {
  waveCount?: number;
  waveUnit?: "waves" | "battles" | "chests";
};

/**
 * Collapses stacked fixed-battle cards on the same step when multiple waves feature the same
 * enemy roster (e.g. Gizamaluke's Grotto 2x Type A, Cleyra 4x Soldier/Type B assault waves,
 * Iifa Tree 2x Mistodon waves, Disc IV Burmecia 3x Mimic chests) so players see one clean card.
 */
export function consolidateStepBossEncounters(
  encounters: readonly InlineBossEncounter[],
): ConsolidatedBossEncounter[] {
  if (encounters.length <= 1) return encounters.map((enc) => ({ ...enc }));

  const groups: InlineBossEncounter[][] = [];
  for (const encounter of encounters) {
    const enemyIds = new Set(encounter.enemies.map((e) => e.enemyId));
    const matchingIndexes: number[] = [];
    for (let i = 0; i < groups.length; i++) {
      const group = groups[i];
      if (
        group[0].kind === encounter.kind &&
        group.some((member) => member.enemies.some((e) => enemyIds.has(e.enemyId)))
      ) {
        matchingIndexes.push(i);
      }
    }
    if (matchingIndexes.length === 0) {
      groups.push([encounter]);
    } else {
      const primary = groups[matchingIndexes[0]];
      primary.push(encounter);
      for (let j = matchingIndexes.length - 1; j >= 1; j--) {
        primary.push(...groups[matchingIndexes[j]]);
        groups.splice(matchingIndexes[j], 1);
      }
    }
  }

  return groups.map((group) => {
    if (group.length === 1) return { ...group[0] };
    const uniqueEnemies = new Map<string, InlineBossEncounter["enemies"][number]>();
    for (const enc of group) {
      for (const enemy of enc.enemies) {
        if (!uniqueEnemies.has(enemy.enemyId)) uniqueEnemies.set(enemy.enemyId, enemy);
      }
    }
    const allMimics = [...uniqueEnemies.values()].every((e) => e.enemyId === "enemy.mimic");
    const firstTitle = group[0].title;
    const baseTitle = firstTitle.includes(" — ") ? firstTitle.split(" — ")[0] : firstTitle;
    return {
      ...group[0],
      title: allMimics ? "Burmecia optional Mimic chests" : baseTitle,
      enemies: [...uniqueEnemies.values()],
      waveCount: group.length,
      waveUnit: allMimics ? "chests" : group.length >= 3 ? "battles" : "waves",
    };
  });
}
