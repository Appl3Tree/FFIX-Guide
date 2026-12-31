import { actionAbilityMastery, supportAbilityMastery } from "../data/abilityMastery.ts";
import {
  androidAchievements,
  iosAchievements,
  ps4Trophies,
  steamAchievements,
  xboxAchievements,
} from "../data/achievements.ts";
import { activeTimeEvents, type ActiveTimeEvent } from "../data/ates.ts";
import { blueMagicMastery, type BlueMagicMastery } from "../data/blueMagicMastery.ts";
import type { ChapterInlineBundle, InlineChapterAchievement, InlineRecoveryStatus } from "../data/chapterInlineTypes.ts";
import {
  arcs,
  guideAreas,
  missables,
  objectives,
  type GameObjective,
  type MissableRecord,
  type PlatformChoice,
} from "../data/guide.ts";
import { guideChapterSequence } from "../data/progression.ts";
import { synthesisRecipes } from "../data/synthesis.ts";
import { objectiveToInlineMarks } from "../data/walkthroughObjectiveLinks.ts";
import { objectiveAppliesToProfile, setMark, type PlaythroughProfile } from "./progress.ts";
import type { PlaystyleMode } from "../lib/companionStore.ts";
import { formatPlayerText } from "../lib/playerCopy.ts";
import {
  applyLinkedMarkToggle,
  NERO_FAMILY_CHECKPOINT_IDS,
  NERO_FAMILY_GOAL_ID,
  NERO_FAMILY_REQUIRED_CHECKPOINTS,
  objectiveCanonicalChapter,
  objectiveToChildObjectives,
} from "../lib/walkthroughChecklistSync.ts";

export type PlaystyleOption = {
  id: PlaystyleMode;
  shortLabel: string;
  label: string;
  description: string;
};

export const PLAYSTYLE_OPTIONS: readonly PlaystyleOption[] = [
  {
    id: "story",
    shortLabel: "Story · Zero Missables",
    label: "Story / Casual · Zero Missables",
    description: "Main route plus every permanent missable, Point of No Return cutoff, and iconic sidequest.",
  },
  {
    id: "platinum",
    shortLabel: "Platinum",
    label: "Platinum / Achievements",
    description: "Platform achievements/trophies plus every linked missable, ATE, and sidequest.",
  },
  {
    id: "100%",
    shortLabel: "True 100%",
    label: "True 100%",
    description: "Single-save completionist checklist across all route objectives, ATEs, 24 Blue Magic spells, synthesis, ability masteries, and collections.",
  },
];

export type AchievementPlatformId = "steam" | "ps4" | "xbox" | "ios" | "android";

export function isOneTimeAvailability(availability?: string): boolean {
  return (
    availability === "one-time" ||
    availability === "single-use" ||
    availability === "one-time-encounter" ||
    availability === "limited-window"
  );
}

export function resolvePlatinumPlatform(platform: PlatformChoice): AchievementPlatformId | null {
  if (
    platform === "steam" ||
    platform === "ps4" ||
    platform === "xbox" ||
    platform === "ios" ||
    platform === "android"
  ) {
    return platform;
  }
  return null;
}

const achievementRecordsByPlatform: Record<AchievementPlatformId, readonly { objectiveId: string; guideObjectiveIds?: string[] }[]> = {
  steam: steamAchievements,
  ps4: ps4Trophies,
  xbox: xboxAchievements,
  ios: iosAchievements,
  android: androidAchievements,
};

const platinumObjectiveIdsByPlatform: Record<AchievementPlatformId, Set<string>> = {
  steam: buildPlatinumObjectiveSet("steam"),
  ps4: buildPlatinumObjectiveSet("ps4"),
  xbox: buildPlatinumObjectiveSet("xbox"),
  ios: buildPlatinumObjectiveSet("ios"),
  android: buildPlatinumObjectiveSet("android"),
};

function buildPlatinumObjectiveSet(platform: AchievementPlatformId): Set<string> {
  const ids = new Set<string>();
  for (const record of achievementRecordsByPlatform[platform]) {
    ids.add(record.objectiveId);
    for (const linkedId of record.guideObjectiveIds ?? []) {
      ids.add(linkedId);
    }
  }
  return ids;
}

const CUTOFF_CLASSIFICATIONS: Record<string, true> = {
  "permanently-missable": true,
  "missable-opportunity": true,
  "limited-quantity": true,
  "mutually-exclusive": true,
  "time-sensitive": true,
};

export function isProtectedCutoffRecord(record: MissableRecord): boolean {
  return (
    record.severity !== "info" ||
    record.classification.includes("permanently-missable")
  );
}

export function missableRecoveryStatus(record: MissableRecord): InlineRecoveryStatus {
  if (record.classification.includes("permanently-missable")) return "permanent";
  if (record.classification.includes("recoverable-later")) return "recoverable";
  if (record.nextAvailability === null || record.severity === "critical") return "permanent";
  return "recoverable";
}

const protectedMissableObjectiveIds = new Set<string>(
  missables.filter(isProtectedCutoffRecord).map((record) => record.objectiveId),
);

const missableRecordsByObjectiveId = new Map<string, MissableRecord[]>();
for (const record of missables) {
  const list = missableRecordsByObjectiveId.get(record.objectiveId) ?? [];
  list.push(record);
  missableRecordsByObjectiveId.set(record.objectiveId, list);
}

const ICONIC_STORY_SIDEQUEST_RE =
  /(?:stellazzio|friendly-|stiltzkin|coffee|mognet-central|ozma|hades|ultima-weapon|chocograph|nero|excalibur(?!-ii))/i;

const FESTIVAL_FREYA_WIN_ID = "disc-1.lindblum.festival-freya-win";
const FESTIVAL_VIVI_WIN_ID = "disc-1.lindblum.festival-vivi-win";
const FESTIVAL_WINNER_GROUP_ID = "disc-1.lindblum.festival-winner";
const FESTIVAL_WINNER_ANY_OF: readonly string[] = [
  FESTIVAL_FREYA_WIN_ID,
  FESTIVAL_VIVI_WIN_ID,
  "achievement.steam.a-hunting-we-will-go",
  "achievement.ps4.a-hunting-we-will-go",
  "achievement.xbox.a-hunting-we-will-go",
  "achievement.ios.a-hunting-we-will-go",
  "achievement.android.a-hunting-we-will-go",
];
const HAMMER_ENDING_ID = "disc-4.final-preparations.hammer-ending";
const HAMMER_CHOICE_GROUP_ID = "disc-4.final-preparations.hammer-choice";
const HAMMER_EXCLUSIVE_SYNTH_IDS = new Set<string>([
  "kit.synth:synthesis-recipe.tin-armor",
  "kit.synth:synthesis-recipe.pumice-piece",
]);
const HAMMER_CHOICE_ANY_OF: readonly string[] = [
  HAMMER_ENDING_ID,
  "kit.synth:synthesis-recipe.tin-armor",
  "kit.synth:synthesis-recipe.pumice-piece",
];
const NERO_CHECKPOINT_ID_SET = new Set<string>(NERO_FAMILY_CHECKPOINT_IDS);
const NON_DEFEAT_OPTIONAL_ENEMY_IDS: Record<string, true> = {
  "enemy.friendly-yan": true,
  "enemy.ragtime-mouse": true,
  "enemy.ragtime-true": true,
  "enemy.ragtime-false": true,
};

const chapterIndexById = new Map<string, number>(
  guideChapterSequence.map((chapterId, index) => [chapterId, index]),
);
const areaById = new Map(guideAreas.map((area) => [area.id, area]));
const arcLabelById = new Map(arcs.map((arc) => [arc.id, arc.label]));

const objectiveById = new Map<string, GameObjective>(objectives.map((objective) => [objective.id, objective]));
const ateByObjectiveId = new Map<string, ActiveTimeEvent>(
  activeTimeEvents.map((event) => [event.objectiveId, event]),
);
const ateEventsByGroupObjectiveId = new Map<string, ActiveTimeEvent[]>();
const ateExclusiveSiblingsByGroupId = new Map<string, ActiveTimeEvent[]>();
for (const event of activeTimeEvents) {
  const grouped = ateEventsByGroupObjectiveId.get(event.groupObjectiveId) ?? [];
  grouped.push(event);
  ateEventsByGroupObjectiveId.set(event.groupObjectiveId, grouped);
  if (!event.exclusiveGroupId) continue;
  const list = ateExclusiveSiblingsByGroupId.get(event.exclusiveGroupId) ?? [];
  list.push(event);
  ateExclusiveSiblingsByGroupId.set(event.exclusiveGroupId, list);
}
const activeTimeEventGroupIds = new Set<string>(ateEventsByGroupObjectiveId.keys());

const blueMagicByAbilityName = new Map<string, BlueMagicMastery>(
  blueMagicMastery.map((entry) => [entry.abilityName, entry]),
);
const blueMagicMasteryIds: readonly string[] = blueMagicMastery.map((entry) => entry.id);
const synthesisRecipeMarkIds: readonly string[] = synthesisRecipes
  .map((recipe) => `kit.synth:${recipe.id}`)
  .filter((markId) => !HAMMER_EXCLUSIVE_SYNTH_IDS.has(markId));
const supportMasteryIds: readonly string[] = supportAbilityMastery.map((entry) => entry.id);
const actionMasteryIds: readonly string[] = actionAbilityMastery.map((entry) => entry.id);

const coveredChildRollupObjectiveIds = new Set<string>(
  Object.entries(objectiveToChildObjectives)
    .filter(([, childIds]) =>
      childIds.length > 0 &&
      childIds.every((childId) => {
        const child = objectiveById.get(childId);
        return Boolean(
          child &&
          !child.mandatoryStory &&
          !child.proseOnly &&
          (!child.profileIds || child.profileIds.includes("comprehensive")),
        );
      }),
    )
    .map(([parentId]) => parentId),
);

function computeCompletionPercent(completed: number, total: number): number {
  if (total <= 0) return 0;
  if (completed >= total) return 100;
  return Math.min(99, Math.max(completed > 0 ? 1 : 0, Math.round((completed / total) * 100)));
}

/**
 * Returns true if `objectiveId` is marked complete directly, or if it belongs to a mutually
 * exclusive ATE branch (`exclusiveGroupId`) where any sibling branch is marked on this save.
 */
export function isObjectiveOrExclusiveAteSatisfied(
  objectiveId: string,
  isComplete: (id: string) => boolean,
): boolean {
  if (isComplete(objectiveId)) return true;
  const ate = ateByObjectiveId.get(objectiveId);
  if (!ate?.exclusiveGroupId) return false;
  const siblings = ateExclusiveSiblingsByGroupId.get(ate.exclusiveGroupId) ?? [];
  return siblings.some((sibling) => isComplete(sibling.objectiveId));
}

function isAteGroupSatisfied(
  profile: PlaythroughProfile,
  groupObjectiveId: string,
): boolean {
  const candidates = ateEventsByGroupObjectiveId.get(groupObjectiveId);
  if (!candidates || candidates.length === 0) return false;
  const groupedEvents = candidates.filter((event) => {
    const objective = objectiveById.get(event.objectiveId);
    return !objective || objectiveAppliesToProfile(objective, profile);
  });
  if (groupedEvents.length === 0) return false;
  const checkedExclusiveGroups = new Set<string>();
  return groupedEvents.every((event) => {
    if (!event.exclusiveGroupId) return profile.marks[event.objectiveId]?.complete === true;
    if (checkedExclusiveGroups.has(event.exclusiveGroupId)) return true;
    checkedExclusiveGroups.add(event.exclusiveGroupId);
    return groupedEvents.some(
      (candidate) =>
        candidate.exclusiveGroupId === event.exclusiveGroupId &&
        profile.marks[candidate.objectiveId]?.complete === true,
    );
  });
}

function defaultObjectiveComplete(profile: PlaythroughProfile, objectiveId: string): boolean {
  if (isAteGroupSatisfied(profile, objectiveId)) return true;
  return profile.marks[objectiveId]?.complete === true;
}

/**
 * Returns true if any ID in `objectiveIds` references a mutually exclusive ATE branch
 * (directly or via a chapter ATE group rollup) that has no recorded branch choice yet.
 */
export function hasUnresolvedExclusiveAte(
  profile: PlaythroughProfile,
  objectiveIds: readonly string[],
): boolean {
  for (const id of objectiveIds) {
    const groupedEvents = ateEventsByGroupObjectiveId.get(id);
    if (groupedEvents && groupedEvents.length > 0) {
      const checkedGroups = new Set<string>();
      for (const groupedEvent of groupedEvents) {
        if (!groupedEvent.exclusiveGroupId || checkedGroups.has(groupedEvent.exclusiveGroupId)) continue;
        checkedGroups.add(groupedEvent.exclusiveGroupId);
        const siblings = ateExclusiveSiblingsByGroupId.get(groupedEvent.exclusiveGroupId) ?? [];
        if (!siblings.some((sibling) => profile.marks[sibling.objectiveId]?.complete === true)) {
          return true;
        }
      }
      continue;
    }
    const ateEvent = ateByObjectiveId.get(id);
    if (ateEvent?.exclusiveGroupId) {
      const siblings = ateExclusiveSiblingsByGroupId.get(ateEvent.exclusiveGroupId) ?? [];
      if (!siblings.some((sibling) => profile.marks[sibling.objectiveId]?.complete === true)) {
        return true;
      }
    }
  }
  return false;
}

/**
 * Atomically applies a batch of unchecked step marks onto `profile` (used by Focus Mode's
 * "Complete Step & Advance" and final-step chapter advancement so cutoff gate evaluation
 * sees the newly completed objectives synchronously). Never auto-picks an unresolved
 * mutually exclusive ATE branch.
 */
export function applyStepMarksToProfile(
  profile: PlaythroughProfile,
  markIds: readonly string[],
  deviceId: string,
  now = Date.now(),
): PlaythroughProfile {
  const uniqueIds = [...new Set(markIds)];
  if (uniqueIds.length === 0) return profile;
  let nextProfile = profile;
  for (const id of uniqueIds) {
    const alreadyDone =
      nextProfile.marks[id]?.complete === true ||
      isAteGroupSatisfied(nextProfile, id) ||
      isObjectiveOrExclusiveAteSatisfied(id, (candidateId) => nextProfile.marks[candidateId]?.complete === true);
    if (alreadyDone) continue;

    // Handle chapter ATE group rollup objectives without auto-picking unresolved exclusive branches.
    const groupedEvents = ateEventsByGroupObjectiveId.get(id);
    if (groupedEvents && groupedEvents.length > 0) {
      for (const groupedEvent of groupedEvents) {
        if (groupedEvent.exclusiveGroupId) continue;
        if (nextProfile.marks[groupedEvent.objectiveId]?.complete !== true) {
          nextProfile = applyLinkedMarkToggle(nextProfile, groupedEvent.objectiveId, deviceId, now);
        }
      }
      if (isAteGroupSatisfied(nextProfile, id)) {
        nextProfile = setMark(nextProfile, id, true, deviceId, now);
      }
      continue;
    }

    const ateEvent = ateByObjectiveId.get(id);
    if (ateEvent) {
      if (ateEvent.exclusiveGroupId) {
        // Leave unresolved mutually exclusive ATE branches for AteBranchChoiceDialog.
        continue;
      }
      nextProfile = applyLinkedMarkToggle(nextProfile, id, deviceId, now);
      const allGroupEventsComplete = isAteGroupSatisfied(nextProfile, ateEvent.groupObjectiveId);
      nextProfile = setMark(nextProfile, ateEvent.groupObjectiveId, allGroupEventsComplete, deviceId, now);
    } else {
      nextProfile = applyLinkedMarkToggle(nextProfile, id, deviceId, now);
    }
  }
  return nextProfile;
}

export type True100ObjectiveGroup = {
  id: string;
  anyOf?: readonly string[];
  threshold?: {
    keys: readonly string[];
    minimum: number;
  };
};

export type True100TrackableGroups = {
  objectives: True100ObjectiveGroup[];
  blueMagic: string[];
  synthesis: string[];
  supportMastery: string[];
  actionMastery: string[];
};

export type CanonicalTrue100Counts = {
  objectives: number;
  blueMagic: number;
  synthesis: number;
  supportMastery: number;
  actionMastery: number;
  total: number;
};

export type CanonicalTrue100Keys = {
  keys: {
    objectives: string[];
    blueMagic: string[];
    synthesis: string[];
    supportMastery: string[];
    actionMastery: string[];
  };
  counts: CanonicalTrue100Counts;
};

/**
 * Evaluates a True 100% objective group: complete if its direct `id` mark is complete,
 * OR any `anyOf` alias/branch mark is complete, OR at least `threshold.minimum` keys
 * in `threshold.keys` are complete.
 */
export function isTrue100ObjectiveGroupComplete(
  group: True100ObjectiveGroup,
  isComplete: (id: string) => boolean,
): boolean {
  if (isComplete(group.id)) return true;
  if (group.anyOf?.some((candidate) => isComplete(candidate))) return true;
  if (group.threshold) {
    let completed = 0;
    for (const key of group.threshold.keys) {
      if (isComplete(key)) {
        completed += 1;
        if (completed >= group.threshold.minimum) return true;
      }
    }
  }
  return false;
}

/**
 * Canonical single-save True 100% trackable groups for a playthrough's route.
 * Excludes platform achievements (tracked in Platinum), deduplicates Blue Magic mastery
 * (`blue-magic-mastery.*`), chapter ATE rollups, and covered child-objective rollups,
 * collapses mutually exclusive branches (Festival of the Hunt, Vivi Treno ATE), and
 * models Nero Family as the in-game 9-checkpoint Protect Ring threshold.
 */
export function getTrue100TrackableGroups(
  profile: Pick<PlaythroughProfile, "route" | "platform"> = { route: "standard", platform: "unselected" },
): True100TrackableGroups {
  const objectiveGroups: True100ObjectiveGroup[] = [];
  const seenExclusiveAteGroups = new Set<string>();
  let seenFestival = false;
  let seenNero = false;

  for (const objective of objectives) {
    if (objective.mandatoryStory || objective.proseOnly) continue;
    if (objective.id.startsWith("achievement.")) continue;
    if (objective.id.startsWith("blue-magic-mastery.")) continue;
    if (objective.id === HAMMER_ENDING_ID) {
      objectiveGroups.push({ id: HAMMER_CHOICE_GROUP_ID, anyOf: HAMMER_CHOICE_ANY_OF });
      continue;
    }
    if (objective.category === "advanced" && profile.route !== "excalibur-ii") continue;
    if (objective.profileIds && !objective.profileIds.includes("comprehensive")) continue;
    if (activeTimeEventGroupIds.has(objective.id)) continue;
    if (coveredChildRollupObjectiveIds.has(objective.id)) continue;

    if (objective.id === FESTIVAL_FREYA_WIN_ID || objective.id === FESTIVAL_VIVI_WIN_ID) {
      if (seenFestival) continue;
      seenFestival = true;
      objectiveGroups.push({ id: FESTIVAL_WINNER_GROUP_ID, anyOf: FESTIVAL_WINNER_ANY_OF });
      continue;
    }

    if (NERO_CHECKPOINT_ID_SET.has(objective.id)) continue;
    if (objective.id === NERO_FAMILY_GOAL_ID) {
      if (seenNero) continue;
      seenNero = true;
      objectiveGroups.push({
        id: NERO_FAMILY_GOAL_ID,
        threshold: { keys: NERO_FAMILY_CHECKPOINT_IDS, minimum: NERO_FAMILY_REQUIRED_CHECKPOINTS },
      });
      continue;
    }

    const ate = ateByObjectiveId.get(objective.id);
    if (ate?.exclusiveGroupId) {
      if (seenExclusiveAteGroups.has(ate.exclusiveGroupId)) continue;
      seenExclusiveAteGroups.add(ate.exclusiveGroupId);
      const siblings = ateExclusiveSiblingsByGroupId.get(ate.exclusiveGroupId) ?? [ate];
      objectiveGroups.push({
        id: ate.exclusiveGroupId,
        anyOf: siblings.map((sibling) => sibling.objectiveId),
      });
      continue;
    }

    objectiveGroups.push({ id: objective.id });
  }

  return {
    objectives: objectiveGroups,
    blueMagic: [...blueMagicMasteryIds],
    synthesis: [...synthesisRecipeMarkIds],
    supportMastery: [...supportMasteryIds],
    actionMastery: [...actionMasteryIds],
  };
}

export function getCanonicalTrue100Keys(
  profile?: Pick<PlaythroughProfile, "route" | "platform">,
): CanonicalTrue100Keys {
  const groups = getTrue100TrackableGroups(profile);
  const keys = {
    objectives: groups.objectives.map((group) => group.id),
    blueMagic: groups.blueMagic,
    synthesis: groups.synthesis,
    supportMastery: groups.supportMastery,
    actionMastery: groups.actionMastery,
  };
  const counts: CanonicalTrue100Counts = {
    objectives: keys.objectives.length,
    blueMagic: keys.blueMagic.length,
    synthesis: keys.synthesis.length,
    supportMastery: keys.supportMastery.length,
    actionMastery: keys.actionMastery.length,
    total:
      keys.objectives.length +
      keys.blueMagic.length +
      keys.synthesis.length +
      keys.supportMastery.length +
      keys.actionMastery.length,
  };
  return { keys, counts };
}

export function objectiveAppliesToPlaystyle(
  objective: GameObjective,
  playstyle: PlaystyleMode,
  profile: Pick<PlaythroughProfile, "goal" | "platform" | "customCategories" | "route">,
): boolean {
  if (objective.mandatoryStory || objective.proseOnly) return false;

  // Non-negotiable guardrail: NEVER hide permanent missables or critical/high cutoffs in any mode.
  const isProtectedMissable = protectedMissableObjectiveIds.has(objective.id);

  if (playstyle === "story") {
    if (isProtectedMissable) {
      // Exclude Excalibur II speedrun-only warning unless player chose Excalibur II route.
      if (objective.category === "advanced" && profile.route !== "excalibur-ii") return false;
      return true;
    }
    if (objective.id.startsWith("achievement.") || objective.id.startsWith("tetra-master.card.")) return false;
    if (objective.category === "advanced") return false;
    if (objective.category === "exploration") return true;
    return ICONIC_STORY_SIDEQUEST_RE.test(objective.id);
  }

  if (playstyle === "platinum") {
    const platform = resolvePlatinumPlatform(profile.platform);
    if (platform && platinumObjectiveIdsByPlatform[platform].has(objective.id)) return true;
    if (isProtectedMissable) {
      if (objective.category === "advanced" && profile.route !== "excalibur-ii") return false;
      return true;
    }
    return false;
  }

  // True 100%: complete single-save in-game checklist for the chosen route (no platform achievements).
  if (objective.id.startsWith("achievement.")) return false;
  if (objective.category === "advanced" && profile.route !== "excalibur-ii") return false;
  return !objective.profileIds || objective.profileIds.includes("comprehensive");
}

export type PlaystyleProgressSummary = {
  playstyle: PlaystyleMode;
  completed: number;
  total: number;
  percent: number;
  permanentMissablesCompleted: number;
  permanentMissablesTotal: number;
  platinumPlatform: AchievementPlatformId | null;
};

export function computePlaystyleProgress(
  profile: PlaythroughProfile,
  playstyle: PlaystyleMode,
  isObjectiveComplete: (objectiveId: string) => boolean = (id) => defaultObjectiveComplete(profile, id),
): PlaystyleProgressSummary {
  const platinumPlatform = resolvePlatinumPlatform(profile.platform);
  const isMarkComplete = (id: string) => profile.marks[id]?.complete === true || isObjectiveComplete(id);
  let total = 0;
  let completed = 0;

  if (playstyle === "100%") {
    const groups = getTrue100TrackableGroups(profile);
    for (const group of groups.objectives) {
      total += 1;
      if (isTrue100ObjectiveGroupComplete(group, isObjectiveComplete)) completed += 1;
    }
    for (const id of groups.blueMagic) {
      total += 1;
      if (isMarkComplete(id)) completed += 1;
    }
    for (const id of groups.synthesis) {
      total += 1;
      if (profile.marks[id]?.complete === true) completed += 1;
    }
    for (const id of groups.supportMastery) {
      total += 1;
      if (profile.marks[id]?.complete === true) completed += 1;
    }
    for (const id of groups.actionMastery) {
      total += 1;
      if (profile.marks[id]?.complete === true) completed += 1;
    }
  } else {
    const matching = objectives.filter((objective) => objectiveAppliesToPlaystyle(objective, playstyle, profile));
    const seenExclusiveGroups = new Set<string>();
    let seenNero = false;
    for (const objective of matching) {
      if (NERO_CHECKPOINT_ID_SET.has(objective.id)) continue;
      if (objective.id === NERO_FAMILY_GOAL_ID) {
        if (seenNero) continue;
        seenNero = true;
        total += 1;
        if (
          isTrue100ObjectiveGroupComplete(
            {
              id: NERO_FAMILY_GOAL_ID,
              threshold: { keys: NERO_FAMILY_CHECKPOINT_IDS, minimum: NERO_FAMILY_REQUIRED_CHECKPOINTS },
            },
            isObjectiveComplete,
          )
        ) {
          completed += 1;
        }
        continue;
      }
      const ate = ateByObjectiveId.get(objective.id);
      if (ate?.exclusiveGroupId) {
        if (seenExclusiveGroups.has(ate.exclusiveGroupId)) continue;
        seenExclusiveGroups.add(ate.exclusiveGroupId);
        total += 1;
        const siblings = ateExclusiveSiblingsByGroupId.get(ate.exclusiveGroupId) ?? [ate];
        if (siblings.some((sibling) => isObjectiveComplete(sibling.objectiveId))) {
          completed += 1;
        }
        continue;
      }
      total += 1;
      if (isObjectiveComplete(objective.id)) completed += 1;
    }
  }

  const applicableProtectedIds = new Set<string>();
  for (const record of missables) {
    if (!isProtectedCutoffRecord(record)) continue;
    if (record.routeChoices && !record.routeChoices.includes(profile.route)) continue;
    applicableProtectedIds.add(record.objectiveId);
  }
  let permanentMissablesCompleted = 0;
  for (const objectiveId of applicableProtectedIds) {
    if (isObjectiveOrExclusiveAteSatisfied(objectiveId, isObjectiveComplete)) {
      permanentMissablesCompleted += 1;
    }
  }
  const percent = computeCompletionPercent(completed, total);
  return {
    playstyle,
    completed,
    total,
    percent,
    permanentMissablesCompleted,
    permanentMissablesTotal: applicableProtectedIds.size,
    platinumPlatform,
  };
}

export type NextMissableCutoffInfo = {
  record: MissableRecord;
  chapterId: string;
  chapterTitle: string;
  discLabel: string;
  deadlineSummary: string;
  telemetryLabel: string;
  recoveryStatus: InlineRecoveryStatus;
  isCurrentChapter: boolean;
};

export function findNextMissableCutoff(
  profile: PlaythroughProfile,
  referenceChapterId: string | null = profile.currentAreaId,
  isObjectiveComplete: (objectiveId: string) => boolean = (id) => defaultObjectiveComplete(profile, id),
): NextMissableCutoffInfo | null {
  const refIndex = referenceChapterId ? (chapterIndexById.get(referenceChapterId) ?? -1) : -1;

  const candidates = missables
    .filter((record) => {
      if (!isProtectedCutoffRecord(record)) return false;
      if (!record.classification.some((c) => CUTOFF_CLASSIFICATIONS[c])) return false;
      if (record.routeChoices && !record.routeChoices.includes(profile.route)) return false;
      if (isObjectiveComplete(record.objectiveId)) return false;
      return Boolean(record.warningChapterIds?.length);
    })
    .map((record) => {
      const warningIndexes = (record.warningChapterIds ?? [])
        .map((id) => chapterIndexById.get(id) ?? -1)
        .filter((index) => index >= 0);
      if (warningIndexes.length === 0) return null;
      const firstIndex = Math.min(...warningIndexes);
      const finalIndex = Math.max(...warningIndexes);
      return { record, firstIndex, finalIndex };
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  if (candidates.length === 0) return null;

  // Prefer warnings whose final cutoff window is at or after the reference chapter,
  // prioritizing critical severity inside the current chapter, then nearest final cutoff.
  const upcomingOrCurrent = refIndex >= 0
    ? candidates.filter((entry) => entry.finalIndex >= refIndex)
    : candidates;
  const pool = upcomingOrCurrent.length > 0 ? upcomingOrCurrent : candidates;

  pool.sort((left, right) => {
    const leftInCurrent = refIndex >= 0 && left.firstIndex <= refIndex && left.finalIndex >= refIndex;
    const rightInCurrent = refIndex >= 0 && right.firstIndex <= refIndex && right.finalIndex >= refIndex;
    if (leftInCurrent !== rightInCurrent) return leftInCurrent ? -1 : 1;
    if (left.finalIndex !== right.finalIndex) return left.finalIndex - right.finalIndex;
    const leftCritical = left.record.severity === "critical" ? 0 : 1;
    const rightCritical = right.record.severity === "critical" ? 0 : 1;
    if (leftCritical !== rightCritical) return leftCritical - rightCritical;
    return left.firstIndex - right.firstIndex;
  });

  const best = pool[0];
  const targetIndex =
    refIndex >= 0 && best.firstIndex <= refIndex && best.finalIndex >= refIndex
      ? refIndex
      : best.finalIndex;
  const chapterId = guideChapterSequence[targetIndex] ?? best.record.warningChapterIds![0];
  const area = areaById.get(chapterId);
  const discLabel = area ? (arcLabelById.get(area.arcId) ?? "Disc") : "Disc";
  const chapterTitle = area?.title ?? chapterId;
  const cleanTitle = formatPlayerText(best.record.title);
  const cleanDeadline = formatPlayerText(best.record.deadline);
  const telemetryLabel = `${cleanTitle} (${discLabel} · ${chapterTitle})`;

  return {
    record: best.record,
    chapterId,
    chapterTitle,
    discLabel,
    deadlineSummary: cleanDeadline,
    telemetryLabel,
    recoveryStatus: missableRecoveryStatus(best.record),
    isCurrentChapter: refIndex >= 0 && best.firstIndex <= refIndex && best.finalIndex >= refIndex,
  };
}

export function formatCompanionChapterLabel(chapterId: string | null, sectionTitle?: string): string | null {
  if (!chapterId) return null;
  const area = areaById.get(chapterId);
  if (!area) return null;
  const discLabel = arcLabelById.get(area.arcId) ?? "FFIX";
  const shortSection = sectionTitle ? sectionTitle.split(" — ")[0].trim() : "";
  return shortSection ? `${discLabel} · ${area.title} — ${shortSection}` : `${discLabel} · ${area.title}`;
}

export type CutoffGateItemKind = "cutoff" | "treasure" | "ate" | "objective" | "achievement";

export type CutoffGateItem = {
  id: string;
  label: string;
  kind: CutoffGateItemKind;
  completed: boolean;
  recoveryStatus: InlineRecoveryStatus;
  sectionId?: string;
  stepId?: string;
  detail?: string;
  reference?: "cards";
};

export type ChapterCutoffGate = {
  chapterId: string;
  chapterTitle: string;
  discLabel: string;
  hasHardCutoff: boolean;
  safeToAdvance: boolean;
  totalCount: number;
  remainingItems: CutoffGateItem[];
  completedItems: CutoffGateItem[];
};

export const CHAPTER_CUTOFF_HEADLINES: Record<string, string> = {
  "disc-1.alexandria": "Before crossing the rooftops",
  "disc-1.evil-forest": "Before escaping the Evil Forest",
  "disc-1.ice-cavern": "Before exiting the Ice Cavern",
  "disc-1.village-of-dali": "Before boarding the Cargo Ship",
  "disc-1.lindblum": "Before entering Gizamaluke's Grotto",
  "disc-1.burmecia": "Before confronting Beatrix in the Palace",
  "disc-2.journey-to-treno": "Before boarding the train from Summit Station",
  "disc-2.treno": "Before descending into Gargan Roo",
  "disc-2.cleyra": "Before Cleyra is permanently destroyed",
  "disc-2.return-to-alexandria": "Before finishing the Alexandria Castle escape",
  "disc-2.return-to-lindblum": "Before departing for the Outer Continent",
  "disc-2.journey-to-outer-continent": "Before taking Fossil Roo's final Gargant",
  "disc-2.iifa-tree": "Before Soulcage & leaving the Iifa Tree",
  "disc-3.the-home-front": "Before departing for the Treno Card Tournament",
  "disc-3.card-tournament": "Before the Final Match (Dali Burman Coffee Detour!)",
  "disc-3.trouble-on-the-home-front": "Before leaving Alexandria (Final Tantarian Window)",
  "disc-3.the-aftermath": "Before boarding the Blue Narciss (<50 Gil ATE!)",
  "disc-3.on-the-high-seas": "Before Desert Palace (Esto Gaza Mythril Sword!)",
  "disc-3.forgotten-continent": "Before collecting the Gulug Stone in Oeilvert",
  "disc-3.desert-palace": "Before finishing Desert Palace",
  "disc-3.lost-continent": "Before leaving Mount Gulug / Esto Gaza",
  "disc-3.preparing-to-leave": "HARD POINT OF NO RETURN — Shimmering Island (Disc III → IV)",
  "disc-3.portal-to-another-world": "Before leaving Terra / Pandemonium permanently",
  "disc-4.return-to-gaia": "Register Nero Family #1 at Tantalus Hideout BEFORE Memoria",
  "disc-4.memoria": "Before the Crystal World final ascent",
  "disc-4.final-preparations": "Finish your preparations before the final battle",
};


export function computeChapterCutoffGate({
  chapterId,
  profile,
  playstyle,
  inlineBundle,
  targetStepIdByObjective,
  isObjectiveComplete = (id) => defaultObjectiveComplete(profile, id),
  isInlineMarked = (markId) => profile.marks[markId]?.complete === true,
}: {
  chapterId: string;
  profile: PlaythroughProfile;
  playstyle: PlaystyleMode;
  inlineBundle?: ChapterInlineBundle;
  targetStepIdByObjective?: ReadonlyMap<string, string>;
  isObjectiveComplete?: (objectiveId: string) => boolean;
  isInlineMarked?: (markId: string) => boolean;
}): ChapterCutoffGate {
  const area = areaById.get(chapterId);
  const discLabel = area ? (arcLabelById.get(area.arcId) ?? "Disc") : "Disc";
  const chapterTitle = area?.title ?? chapterId;
  const chapterIndex = chapterIndexById.get(chapterId) ?? -1;
  const platinumPlatform = resolvePlatinumPlatform(profile.platform);

  const neroSatisfied = isTrue100ObjectiveGroupComplete(
    {
      id: NERO_FAMILY_GOAL_ID,
      threshold: { keys: NERO_FAMILY_CHECKPOINT_IDS, minimum: NERO_FAMILY_REQUIRED_CHECKPOINTS },
    },
    isObjectiveComplete,
  );
  const festivalSatisfied = FESTIVAL_WINNER_ANY_OF.some(
    (candidate) => isInlineMarked(candidate) || isObjectiveComplete(candidate),
  );

  // Pre-collect inline gate items so rollup objectives whose marks are already represented
  // individually in this chapter gate can be deduplicated cleanly.
  const inlineItems: CutoffGateItem[] = [];
  const gateInlineMarkIds = new Set<string>();
  const seenInlineIds = new Set<string>();
  const addInlineItem = (item: CutoffGateItem, extraRepresentedIds?: readonly string[]) => {
    if (seenInlineIds.has(item.id)) return;
    seenInlineIds.add(item.id);
    gateInlineMarkIds.add(item.id);
    for (const extraId of extraRepresentedIds ?? []) {
      seenInlineIds.add(extraId);
      gateInlineMarkIds.add(extraId);
    }
    inlineItems.push(item);
  };

  const addChapterAchievement = (ach: InlineChapterAchievement, sectionId?: string) => {
    if (!platinumPlatform) return;
    if (ach.parityId === "ps4-platinum") return;
    if (ach.parityId === "the-ultimate-sword" && profile.route !== "excalibur-ii") return;
    if (playstyle === "100%" && ach.parityId === "a-hunting-we-will-go" && festivalSatisfied) return;
    const info = ach.byPlatform[platinumPlatform];
    if (!info) return;
    const linkedMissables = missableRecordsByObjectiveId.get(info.objectiveId) ?? [];
    const recoveryStatus: InlineRecoveryStatus = linkedMissables.some(
      (record) => missableRecoveryStatus(record) === "permanent",
    )
      ? "permanent"
      : "recoverable";
    addInlineItem({
      id: info.objectiveId,
      label: info.name,
      kind: "achievement",
      completed: isInlineMarked(info.objectiveId) || isObjectiveComplete(info.objectiveId),
      recoveryStatus,
      sectionId,
      stepId: ach.stepId ?? targetStepIdByObjective?.get(info.objectiveId),
      detail: info.criteria,
    });
  };

  if (inlineBundle) {
    if (platinumPlatform && (playstyle === "platinum" || playstyle === "100%")) {
      for (const ach of inlineBundle.chapterAchievements ?? []) {
        addChapterAchievement(ach);
      }
    }

    for (const [sectionId, sectionData] of Object.entries(inlineBundle.sections)) {
      for (const treasure of sectionData.treasures) {
        const isMissablePickup =
          isOneTimeAvailability(treasure.availability) || treasure.recoveryStatus === "permanent";
        if (playstyle !== "100%" && !isMissablePickup) continue;
        const qtySuffix = treasure.quantity && treasure.quantity > 1 ? ` ×${treasure.quantity}` : "";
        addInlineItem({
          id: treasure.markId,
          label: `${treasure.itemName}${qtySuffix}`,
          kind: "treasure",
          completed: isInlineMarked(treasure.markId),
          recoveryStatus: treasure.recoveryStatus ?? (isMissablePickup ? "permanent" : "recoverable"),
          sectionId,
          stepId: treasure.stepId,
          detail: treasure.location ? formatPlayerText(treasure.location) : undefined,
        });
      }

      for (const shop of sectionData.shops) {
        for (const shopItem of shop.items) {
          if (!shopItem.isFinalShop) continue;
          const isPermanent = shopItem.recoveryStatus === "permanent" || isOneTimeAvailability(shopItem.availability);
          if (playstyle === "story" && !isPermanent) continue;
          addInlineItem({
            id: shopItem.markId,
            label: `${shopItem.itemName} (${shop.shopName})`,
            kind: "objective",
            completed: isInlineMarked(shopItem.markId),
            recoveryStatus: shopItem.recoveryStatus ?? (isPermanent ? "permanent" : "recoverable"),
            sectionId,
            stepId: shop.stepId,
            detail: shopItem.cutoffLabel ? `Final shop — ${shopItem.cutoffLabel}` : "Final shop window",
          });
        }
      }

      for (const synthGroup of sectionData.synthesis) {
        for (const recipe of synthGroup.recipes) {
          if (!recipe.isSynthLocked) continue;
          const isPermanent = recipe.recoveryStatus === "permanent";
          if (playstyle === "story" && !isPermanent) continue;
          addInlineItem({
            id: recipe.markId,
            label: `Synth: ${recipe.resultName} (${synthGroup.shopName})`,
            kind: "objective",
            completed: isInlineMarked(recipe.markId),
            recoveryStatus: recipe.recoveryStatus ?? "permanent",
            sectionId,
            stepId: synthGroup.stepId,
            detail: recipe.synthLockNote ? formatPlayerText(recipe.synthLockNote) : recipe.ingredients,
          });
        }
      }

      if (playstyle === "100%") {
        const addEnemyBlueMagic = (
          enemyName: string,
          spells: readonly { abilityName: string; markId: string }[],
          stepId?: string,
        ) => {
          for (const spell of spells) {
            const mastery = blueMagicByAbilityName.get(spell.abilityName);
            const markId = mastery?.id ?? spell.markId;
            const hasLaterTeacher = mastery
              ? mastery.teachers.some((teacher) => (chapterIndexById.get(teacher.chapterId) ?? -1) > chapterIndex)
              : false;
            addInlineItem({
              id: markId,
              label: `Blue Magic: ${spell.abilityName}`,
              kind: "objective",
              completed: isInlineMarked(markId) || isObjectiveComplete(markId),
              recoveryStatus: hasLaterTeacher ? "recoverable" : "permanent",
              sectionId,
              stepId,
              detail: `Quina Eat — ${enemyName}`,
            });
          }
        };

        for (const encounter of sectionData.bossEncounters) {
          for (const enemy of encounter.enemies) {
            if (encounter.optional && !NON_DEFEAT_OPTIONAL_ENEMY_IDS[enemy.enemyId]) {
              addInlineItem({
                id: enemy.markId,
                label: `Optional Boss: ${enemy.name}`,
                kind: "objective",
                completed: isInlineMarked(enemy.markId),
                recoveryStatus: "permanent",
                sectionId,
                stepId: encounter.stepId,
                detail: encounter.title,
              });
            }
            for (const steal of enemy.steals) {
              addInlineItem({
                id: steal.markId,
                label: `Steal ${steal.itemName} (${enemy.name})`,
                kind: "treasure",
                completed: isInlineMarked(steal.markId),
                recoveryStatus: "permanent",
                sectionId,
                stepId: encounter.stepId,
                detail: `${steal.slot} steal — ${encounter.title}`,
              });
            }
            addEnemyBlueMagic(enemy.name, enemy.blueMagic, encounter.stepId);
          }
        }

        for (const pool of sectionData.areaPools) {
          for (const enemy of pool.enemies) {
            addEnemyBlueMagic(enemy.name, enemy.blueMagic);
          }
        }
      }

      if (playstyle === "100%" || playstyle === "platinum") {
        for (const ate of sectionData.ates) {
          const isForcedTutorial = ate.triggerMode === "automatic" && !ate.countsTowardMovieCritic;
          if (isForcedTutorial) continue;
          const ateRecord = ateByObjectiveId.get(ate.markId);
          if (ateRecord?.exclusiveGroupId) {
            const siblings = ateExclusiveSiblingsByGroupId.get(ateRecord.exclusiveGroupId) ?? [ateRecord];
            if (siblings.some((sibling) => seenInlineIds.has(sibling.objectiveId))) continue;
            const chosenSibling = siblings.find(
              (sibling) => isInlineMarked(sibling.objectiveId) || isObjectiveComplete(sibling.objectiveId),
            );
            const branchNames = siblings.map((sibling) => sibling.title).join(" or ");
            const targetId = chosenSibling?.objectiveId ?? ate.markId;
            addInlineItem(
              {
                id: targetId,
                label: `ATE Branch (choose 1): ${branchNames}`,
                kind: "ate",
                completed: Boolean(chosenSibling),
                recoveryStatus: "permanent",
                sectionId,
                stepId: ate.stepId,
                detail: chosenSibling
                  ? `Recorded branch: ${chosenSibling.title}`
                  : "Mutually exclusive single-save ATE branch — mark whichever scene you watch.",
              },
              siblings.map((sibling) => sibling.objectiveId),
            );
            continue;
          }
          addInlineItem({
            id: ate.markId,
            label: `ATE: ${ate.title}`,
            kind: "ate",
            completed: isInlineMarked(ate.markId) || isObjectiveComplete(ate.markId),
            recoveryStatus: "permanent",
            sectionId,
            stepId: ate.stepId,
            detail: ate.location,
          });
        }

        if (platinumPlatform) {
          for (const ach of sectionData.achievements ?? []) {
            addChapterAchievement(ach, sectionId);
          }
        }
      }
    }
  }

  // Canonical chapter objectives eligible for this gate (used to deduplicate parent rollups
  // whose children are all present in the same chapter gate).
  const chapterObjectives = objectives.filter((objective) => {
    if (!objective.chapterIds?.includes(chapterId)) return false;
    if (objectiveCanonicalChapter[objective.id] && objectiveCanonicalChapter[objective.id] !== chapterId) {
      return false;
    }
    return objectiveAppliesToPlaystyle(objective, playstyle, profile);
  });
  const chapterObjectiveIds = new Set<string>(chapterObjectives.map((objective) => objective.id));

  const isRollupRepresentedInGate = (objectiveId: string): boolean => {
    if (Object.hasOwn(objectiveToInlineMarks, objectiveId)) {
      const marks = objectiveToInlineMarks[objectiveId];
      if (marks.length > 0 && marks.every((markId) => gateInlineMarkIds.has(markId))) return true;
    }
    if (Object.hasOwn(objectiveToChildObjectives, objectiveId)) {
      const childIds = objectiveToChildObjectives[objectiveId];
      if (childIds.length > 0 && childIds.every((childId) => chapterObjectiveIds.has(childId) || gateInlineMarkIds.has(childId))) {
        return true;
      }
    }
    const groupedEvents = ateEventsByGroupObjectiveId.get(objectiveId);
    if (groupedEvents && groupedEvents.length > 0 && groupedEvents.every((event) => gateInlineMarkIds.has(event.objectiveId))) {
      return true;
    }
    return false;
  };

  const items: CutoffGateItem[] = [];
  const seenIds = new Set<string>();
  const addItem = (item: CutoffGateItem, extraSeenIds?: readonly string[]) => {
    if (seenIds.has(item.id)) return;
    seenIds.add(item.id);
    for (const extraId of extraSeenIds ?? []) seenIds.add(extraId);
    items.push(item);
  };

  let hasHardCutoff = Boolean(CHAPTER_CUTOFF_HEADLINES[chapterId]);

  // 1. Cutoff warnings whose FINAL warning chapter is this chapter (always protected in all playstyles!)
  for (const record of missables) {
    if (!isProtectedCutoffRecord(record)) continue;
    if (!record.classification.some((c) => CUTOFF_CLASSIFICATIONS[c])) continue;
    if (record.routeChoices && !record.routeChoices.includes(profile.route)) continue;
    const warningIndexes = (record.warningChapterIds ?? [])
      .map((id) => chapterIndexById.get(id) ?? -1)
      .filter((index) => index >= 0);
    if (warningIndexes.length === 0) continue;
    const finalWarningIndex = Math.max(...warningIndexes);
    if (finalWarningIndex !== chapterIndex) continue;

    hasHardCutoff = true;
    if (NERO_CHECKPOINT_ID_SET.has(record.objectiveId) && record.objectiveId !== "disc-4.return-to-gaia.nero-family" && neroSatisfied) {
      continue;
    }
    if (isRollupRepresentedInGate(record.objectiveId)) continue;
    if (playstyle === "100%" && (record.objectiveId === FESTIVAL_VIVI_WIN_ID || record.objectiveId === FESTIVAL_FREYA_WIN_ID)) {
      addItem(
        {
          id: FESTIVAL_FREYA_WIN_ID,
          label: "Festival of the Hunt — win with Freya (Coral Ring) or Vivi",
          kind: "cutoff",
          completed: festivalSatisfied,
          recoveryStatus: "permanent",
          stepId: targetStepIdByObjective?.get(FESTIVAL_FREYA_WIN_ID) ?? targetStepIdByObjective?.get(FESTIVAL_VIVI_WIN_ID),
          detail: formatPlayerText(record.deadline),
        },
        [FESTIVAL_VIVI_WIN_ID],
      );
      continue;
    }
    addItem({
      id: record.objectiveId,
      label: formatPlayerText(record.title),
      kind: "cutoff",
      completed: isObjectiveComplete(record.objectiveId),
      recoveryStatus: missableRecoveryStatus(record),
      stepId: targetStepIdByObjective?.get(record.objectiveId),
      detail: formatPlayerText(record.deadline),
    });
  }

  // 2. Inline items collected from the chapter bundle (treasures, final shops, synth-locked recipes,
  // boss steals, optional bosses, chapter Blue Magic, ATEs, and active platform achievements).
  for (const inlineItem of inlineItems) {
    const ateRecord = ateByObjectiveId.get(inlineItem.id);
    const extraIds = ateRecord?.exclusiveGroupId
      ? (ateExclusiveSiblingsByGroupId.get(ateRecord.exclusiveGroupId) ?? []).map((sibling) => sibling.objectiveId)
      : undefined;
    addItem(inlineItem, extraIds);
  }

  // 3. Canonical chapter objectives for the active Playstyle Mode.
  let tetraMasterTotal = 0;
  let tetraMasterCompleted = 0;

  for (const objective of chapterObjectives) {
    if (objective.id.startsWith("tetra-master.card.")) {
      tetraMasterTotal += 1;
      if (isObjectiveComplete(objective.id)) tetraMasterCompleted += 1;
      continue;
    }
    if (objective.id === HAMMER_ENDING_ID && playstyle === "100%") continue;
    if (NERO_CHECKPOINT_ID_SET.has(objective.id) && objective.id !== "disc-4.return-to-gaia.nero-family") continue;
    if (seenIds.has(objective.id)) continue;
    if (isRollupRepresentedInGate(objective.id)) continue;

    if (playstyle === "100%" && (objective.id === FESTIVAL_FREYA_WIN_ID || objective.id === FESTIVAL_VIVI_WIN_ID)) {
      if (seenIds.has(FESTIVAL_FREYA_WIN_ID) || seenIds.has(FESTIVAL_VIVI_WIN_ID)) continue;
      addItem(
        {
          id: FESTIVAL_FREYA_WIN_ID,
          label: "Festival of the Hunt — win with Freya (Coral Ring) or Vivi",
          kind: "objective",
          completed: festivalSatisfied,
          recoveryStatus: "permanent",
          stepId: targetStepIdByObjective?.get(FESTIVAL_FREYA_WIN_ID) ?? targetStepIdByObjective?.get(FESTIVAL_VIVI_WIN_ID),
          detail: "Single-save mutually exclusive outcome — mark whichever winner you complete.",
        },
        [FESTIVAL_VIVI_WIN_ID],
      );
      continue;
    }

    if (objective.id === NERO_FAMILY_GOAL_ID) {
      addItem({
        id: NERO_FAMILY_GOAL_ID,
        label: formatPlayerText(objective.title),
        kind: "objective",
        completed: neroSatisfied,
        recoveryStatus: "permanent",
        stepId: targetStepIdByObjective?.get(NERO_FAMILY_GOAL_ID),
        detail: "Complete any 9 of 18 Nero Family checkpoints and claim the Protect Ring at Tantalus Hideout.",
      });
      continue;
    }

    const ateRecord = ateByObjectiveId.get(objective.id);
    if (ateRecord?.exclusiveGroupId) {
      const siblings = ateExclusiveSiblingsByGroupId.get(ateRecord.exclusiveGroupId) ?? [ateRecord];
      if (siblings.some((sibling) => seenIds.has(sibling.objectiveId))) continue;
      const chosenSibling = siblings.find(
        (sibling) => isInlineMarked(sibling.objectiveId) || isObjectiveComplete(sibling.objectiveId),
      );
      addItem(
        {
          id: chosenSibling?.objectiveId ?? objective.id,
          label: `ATE Branch (choose 1): ${siblings.map((sibling) => sibling.title).join(" or ")}`,
          kind: "ate",
          completed: Boolean(chosenSibling),
          recoveryStatus: "permanent",
          stepId: targetStepIdByObjective?.get(chosenSibling?.objectiveId ?? objective.id),
          detail: chosenSibling
            ? `Recorded branch: ${chosenSibling.title}`
            : "Mutually exclusive single-save ATE branch — mark whichever scene you watch.",
        },
        siblings.map((sibling) => sibling.objectiveId),
      );
      continue;
    }

    const linkedMissables = missableRecordsByObjectiveId.get(objective.id) ?? [];
    const recoveryStatus: InlineRecoveryStatus = linkedMissables.some(
      (record) => missableRecoveryStatus(record) === "permanent",
    )
      ? "permanent"
      : "recoverable";

    addItem({
      id: objective.id,
      label: formatPlayerText(objective.title),
      kind: objective.id.startsWith("achievement.") ? "achievement" : "objective",
      completed: isObjectiveComplete(objective.id),
      recoveryStatus,
      stepId: targetStepIdByObjective?.get(objective.id),
    });
  }

  if (tetraMasterTotal > 0) {
    const remainingCards = tetraMasterTotal - tetraMasterCompleted;
    addItem({
      id: "tetra-master.cards.summary",
      label: remainingCards === 0
        ? `Tetra Master — all ${tetraMasterTotal} cards collected`
        : `Tetra Master — ${remainingCards}/${tetraMasterTotal} cards remaining`,
      kind: "objective",
      completed: remainingCards === 0,
      recoveryStatus: "recoverable",
      detail: "Track all 100 Tetra Master cards in Reference → Cards.",
      reference: "cards",
    });
  }

  const remainingItems = items.filter((item) => !item.completed);
  const completedItems = items.filter((item) => item.completed);

  return {
    chapterId,
    chapterTitle,
    discLabel,
    hasHardCutoff,
    safeToAdvance: remainingItems.length === 0,
    totalCount: items.length,
    remainingItems,
    completedItems,
  };
}
