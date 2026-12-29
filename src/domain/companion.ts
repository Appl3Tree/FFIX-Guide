import {
  androidAchievements,
  iosAchievements,
  ps4Trophies,
  steamAchievements,
  xboxAchievements,
} from "../data/achievements.ts";
import { activeTimeEvents, type ActiveTimeEvent } from "../data/ates.ts";
import type { ChapterInlineBundle, InlineRecoveryStatus } from "../data/chapterInlineTypes.ts";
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
import { objectiveAppliesToProfile, setMark, type PlaythroughProfile } from "./progress.ts";
import type { PlaystyleMode } from "../lib/companionStore.ts";
import { formatPlayerText } from "../lib/playerCopy.ts";
import { applyLinkedMarkToggle, objectiveCanonicalChapter } from "../lib/walkthroughChecklistSync.ts";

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
    description: "Full completionist denominator across all objectives, treasures, ATEs, shops, synthesis, and collections.",
  },
];

export type AchievementPlatformId = "steam" | "ps4" | "xbox" | "ios" | "android";

export function resolvePlatinumPlatform(platform: PlatformChoice): AchievementPlatformId {
  if (
    platform === "steam" ||
    platform === "ps4" ||
    platform === "xbox" ||
    platform === "ios" ||
    platform === "android"
  ) {
    return platform;
  }
  return "steam";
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
  /(?:stellazzio|friendly-|stiltzkin|coffee|mognet-central|ozma|hades|ultima-weapon|chocograph|excalibur(?!-ii))/i;

const chapterIndexById = new Map<string, number>(
  guideChapterSequence.map((chapterId, index) => [chapterId, index]),
);
const areaById = new Map(guideAreas.map((area) => [area.id, area]));
const arcLabelById = new Map(arcs.map((arc) => [arc.id, arc.label]));

const ateByObjectiveId = new Map<string, ActiveTimeEvent>(
  activeTimeEvents.map((event) => [event.objectiveId, event]),
);
const ateExclusiveSiblingsByGroupId = new Map<string, ActiveTimeEvent[]>();
for (const event of activeTimeEvents) {
  if (!event.exclusiveGroupId) continue;
  const list = ateExclusiveSiblingsByGroupId.get(event.exclusiveGroupId) ?? [];
  list.push(event);
  ateExclusiveSiblingsByGroupId.set(event.exclusiveGroupId, list);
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
  const groupedEvents = activeTimeEvents.filter((event) => {
    if (event.groupObjectiveId !== groupObjectiveId) return false;
    const objective = objectives.find((item) => item.id === event.objectiveId);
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
 * Atomically applies a batch of unchecked step marks onto `profile` (used by Focus Mode's
 * "Complete Step & Advance" and final-step chapter advancement so cutoff gate evaluation
 * sees the newly completed objectives synchronously).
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

    // Handle chapter ATE group rollup objectives without marking both mutually exclusive branches.
    const groupedEvents = activeTimeEvents.filter((event) => event.groupObjectiveId === id);
    if (groupedEvents.length > 0) {
      const handledExclusiveGroups = new Set<string>();
      for (const groupedEvent of groupedEvents) {
        if (groupedEvent.exclusiveGroupId) {
          if (handledExclusiveGroups.has(groupedEvent.exclusiveGroupId)) continue;
          handledExclusiveGroups.add(groupedEvent.exclusiveGroupId);
          const siblings = groupedEvents.filter((c) => c.exclusiveGroupId === groupedEvent.exclusiveGroupId);
          const existingChoice = siblings.find((c) => nextProfile.marks[c.objectiveId]?.complete === true);
          if (!existingChoice && siblings[0]) {
            nextProfile = setMark(nextProfile, siblings[0].objectiveId, true, deviceId, now);
          }
        } else if (nextProfile.marks[groupedEvent.objectiveId]?.complete !== true) {
          nextProfile = setMark(nextProfile, groupedEvent.objectiveId, true, deviceId, now);
        }
      }
      nextProfile = setMark(nextProfile, id, true, deviceId, now);
      continue;
    }

    const ateEvent = ateByObjectiveId.get(id);
    if (ateEvent) {
      if (ateEvent.exclusiveGroupId) {
        const siblings = ateExclusiveSiblingsByGroupId.get(ateEvent.exclusiveGroupId) ?? [];
        if (siblings.some((candidate) => nextProfile.marks[candidate.objectiveId]?.complete === true)) {
          continue;
        }
      }
      nextProfile = setMark(nextProfile, id, true, deviceId, now);
      const allGroupEventsComplete = isAteGroupSatisfied(nextProfile, ateEvent.groupObjectiveId);
      nextProfile = setMark(nextProfile, ateEvent.groupObjectiveId, allGroupEventsComplete, deviceId, now);
    } else {
      nextProfile = applyLinkedMarkToggle(nextProfile, id, deviceId, now);
    }
  }
  return nextProfile;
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
    if (platinumObjectiveIdsByPlatform[platform].has(objective.id)) return true;
    if (isProtectedMissable) {
      if (objective.category === "advanced" && profile.route !== "excalibur-ii") return false;
      return true;
    }
    return false;
  }

  // True 100%: full completionist denominator.
  // If user configured a custom goal, honor comprehensive + active platform achievements for True 100% mode
  // so Playstyle selector always reflects the full completionist denominator cleanly.
  if (profile.goal === "comprehensive") {
    if (objectiveAppliesToProfile(objective, profile)) return true;
    if (
      profile.platform === "steam" ||
      profile.platform === "ps4" ||
      profile.platform === "xbox" ||
      profile.platform === "ios" ||
      profile.platform === "android"
    ) {
      return objective.id.startsWith(`achievement.${profile.platform}.`);
    }
    return false;
  }
  const comprehensiveProfile: Pick<PlaythroughProfile, "goal" | "platform" | "customCategories"> = {
    goal: "comprehensive",
    platform: profile.platform,
    customCategories: profile.customCategories,
  };
  if (objectiveAppliesToProfile(objective, comprehensiveProfile)) return true;
  if (objectiveAppliesToProfile(objective, profile)) return true;
  return false;
}

export type PlaystyleProgressSummary = {
  playstyle: PlaystyleMode;
  completed: number;
  total: number;
  percent: number;
  permanentMissablesCompleted: number;
  permanentMissablesTotal: number;
  platinumPlatform: AchievementPlatformId;
};

export function computePlaystyleProgress(
  profile: PlaythroughProfile,
  playstyle: PlaystyleMode,
  isObjectiveComplete: (objectiveId: string) => boolean = (id) => defaultObjectiveComplete(profile, id),
): PlaystyleProgressSummary {
  const platinumPlatform = resolvePlatinumPlatform(profile.platform);
  const matching = objectives.filter((objective) => objectiveAppliesToPlaystyle(objective, playstyle, profile));
  const seenExclusiveGroups = new Set<string>();
  let total = 0;
  let completed = 0;
  for (const objective of matching) {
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
  const percent = total > 0 ? Math.round((completed / total) * 100) : 0;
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
  "disc-4.final-preparations": "Before approaching Kuja (Final Battle PONR)",
};


export function computeChapterCutoffGate({
  chapterId,
  profile,
  playstyle,
  inlineBundle,
  isObjectiveComplete = (id) => defaultObjectiveComplete(profile, id),
  isInlineMarked = (markId) => profile.marks[markId]?.complete === true,
}: {
  chapterId: string;
  profile: PlaythroughProfile;
  playstyle: PlaystyleMode;
  inlineBundle?: ChapterInlineBundle;
  isObjectiveComplete?: (objectiveId: string) => boolean;
  isInlineMarked?: (markId: string) => boolean;
}): ChapterCutoffGate {
  const area = areaById.get(chapterId);
  const discLabel = area ? (arcLabelById.get(area.arcId) ?? "Disc") : "Disc";
  const chapterTitle = area?.title ?? chapterId;
  const chapterIndex = chapterIndexById.get(chapterId) ?? -1;

  const items: CutoffGateItem[] = [];
  const seenIds = new Set<string>();
  const addItem = (item: CutoffGateItem) => {
    if (seenIds.has(item.id)) return;
    seenIds.add(item.id);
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
    addItem({
      id: record.objectiveId,
      label: formatPlayerText(record.title),
      kind: "cutoff",
      completed: isObjectiveComplete(record.objectiveId),
      recoveryStatus: missableRecoveryStatus(record),
      detail: formatPlayerText(record.deadline),
    });
  }

  // 2. Inline treasures / field pickups, trackable ATEs, and platform achievements in this chapter.
  // GATE RELEASE INVARIANT: In True 100% mode, EVERY unchecked field pickup / treasure / trackable ATE
  // in this chapter keeps the gate open until checked off!
  if (inlineBundle) {
    const platinumPlatform = resolvePlatinumPlatform(profile.platform);
    for (const [sectionId, sectionData] of Object.entries(inlineBundle.sections)) {
      for (const treasure of sectionData.treasures) {
        const isMissablePickup =
          treasure.availability === "one-time" || treasure.availability === "limited-window";
        if (playstyle !== "100%" && !isMissablePickup) continue;
        const qtySuffix = treasure.quantity && treasure.quantity > 1 ? ` ×${treasure.quantity}` : "";
        addItem({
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

      if (playstyle === "100%" || playstyle === "platinum") {
        for (const ate of sectionData.ates) {
          const isForcedTutorial = ate.triggerMode === "automatic" && !ate.countsTowardMovieCritic;
          if (isForcedTutorial) continue;
          const ateRecord = ateByObjectiveId.get(ate.markId);
          if (ateRecord?.exclusiveGroupId) {
            const siblings = ateExclusiveSiblingsByGroupId.get(ateRecord.exclusiveGroupId) ?? [ateRecord];
            if (siblings.some((sibling) => seenIds.has(sibling.objectiveId))) continue;
            const chosenSibling = siblings.find(
              (sibling) => isInlineMarked(sibling.objectiveId) || isObjectiveComplete(sibling.objectiveId),
            );
            const branchNames = siblings.map((sibling) => sibling.title).join(" or ");
            const targetId = chosenSibling?.objectiveId ?? ate.markId;
            addItem({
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
            });
            for (const sibling of siblings) seenIds.add(sibling.objectiveId);
            continue;
          }
          addItem({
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
      }

      if (playstyle === "platinum") {
        for (const ach of sectionData.achievements ?? []) {
          const info = ach.byPlatform[platinumPlatform];
          if (!info) continue;
          addItem({
            id: info.objectiveId,
            label: info.name,
            kind: "achievement",
            completed: isInlineMarked(info.objectiveId) || isObjectiveComplete(info.objectiveId),
            recoveryStatus: "permanent",
            sectionId,
            stepId: ach.stepId,
            detail: info.criteria,
          });
        }
      }
    }
  }

  // 3. Canonical chapter objectives for the active Playstyle Mode.
  for (const objective of objectives) {
    if (!objective.chapterIds?.includes(chapterId)) continue;
    if (objectiveCanonicalChapter[objective.id] && objectiveCanonicalChapter[objective.id] !== chapterId) {
      continue;
    }
    if (!objectiveAppliesToPlaystyle(objective, playstyle, profile)) continue;
    if (seenIds.has(objective.id)) continue;

    const ateRecord = ateByObjectiveId.get(objective.id);
    if (ateRecord?.exclusiveGroupId) {
      const siblings = ateExclusiveSiblingsByGroupId.get(ateRecord.exclusiveGroupId) ?? [ateRecord];
      if (siblings.some((sibling) => seenIds.has(sibling.objectiveId))) continue;
      const chosenSibling = siblings.find(
        (sibling) => isInlineMarked(sibling.objectiveId) || isObjectiveComplete(sibling.objectiveId),
      );
      addItem({
        id: chosenSibling?.objectiveId ?? objective.id,
        label: `ATE Branch (choose 1): ${siblings.map((sibling) => sibling.title).join(" or ")}`,
        kind: "ate",
        completed: Boolean(chosenSibling),
        recoveryStatus: "permanent",
        detail: chosenSibling
          ? `Recorded branch: ${chosenSibling.title}`
          : "Mutually exclusive single-save ATE branch — mark whichever scene you watch.",
      });
      for (const sibling of siblings) seenIds.add(sibling.objectiveId);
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
