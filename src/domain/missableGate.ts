import type { MissableRecord } from "../data/guide.ts";

const cutoffClassifications = new Set([
  "permanently-missable",
  "missable-opportunity",
  "limited-quantity",
  "mutually-exclusive",
  "time-sensitive",
]);

export function cutoffWarningsForAdvance(
  records: readonly MissableRecord[],
  currentChapterId: string | null,
  targetChapterId: string | null,
  chapterSequence: readonly string[],
  isObjectiveComplete: (objectiveId: string) => boolean,
  isWarningAcknowledged: (warningId: string) => boolean,
) {
  if (!currentChapterId || !targetChapterId) return [];

  const currentIndex = chapterSequence.indexOf(currentChapterId);
  const targetIndex = chapterSequence.indexOf(targetChapterId);
  if (currentIndex < 0 || targetIndex <= currentIndex) return [];

  return records.filter((record) => {
    if (record.severity === "info" || isObjectiveComplete(record.objectiveId) || isWarningAcknowledged(record.id)) return false;
    if (!record.classification.some((classification) => cutoffClassifications.has(classification))) return false;

    const warningIndexes = (record.warningChapterIds ?? [])
      .map((chapterId) => chapterSequence.indexOf(chapterId))
      .filter((index) => index >= 0);
    if (warningIndexes.length === 0) return false;

    const finalWarningIndex = Math.max(...warningIndexes);
    return finalWarningIndex >= currentIndex && finalWarningIndex < targetIndex;
  });
}
