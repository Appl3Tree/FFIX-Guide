import assert from "node:assert/strict";
import test from "node:test";
import { missables, objectives } from "../src/data/guide.ts";
import { gameRouteCutoffs, guideChapterSequence } from "../src/data/progression.ts";
import { walkthroughChapters } from "../src/data/walkthrough.ts";
import { createDefaultLibrary, objectiveAppliesToProfile, setWarningAcknowledgement } from "../src/domain/progress.ts";
import { cutoffWarningsForAdvance } from "../src/domain/missableGate.ts";

const cutoffClassifications = new Set([
  "permanently-missable",
  "missable-opportunity",
  "limited-quantity",
  "mutually-exclusive",
  "time-sensitive",
]);

function applicableWarnings(profile) {
  const objectivesById = new Map(objectives.map((objective) => [objective.id, objective]));
  return missables.filter((record) => {
    const objective = objectivesById.get(record.objectiveId);
    const objectiveApplies = !objective || objectiveAppliesToProfile(objective, profile);
    const routeApplies = !record.routeChoices || record.routeChoices.includes(profile.route);
    return objectiveApplies && routeApplies;
  });
}

test("a guide-order simulation exposes every open cutoff warning before its final warning chapter is passed", () => {
  const library = createDefaultLibrary(100);
  let profile = { ...library.profiles[0], route: "standard" };
  const records = applicableWarnings(profile);
  const chapterIds = new Set(walkthroughChapters.map((chapter) => chapter.areaId));
  const visitedWarnings = new Set();
  const gateWarnings = new Set();

  assert.deepEqual(guideChapterSequence.filter((chapterId) => !chapterIds.has(chapterId)), []);
  assert.equal(guideChapterSequence.length, 44);
  assert.equal(guideChapterSequence[0], "disc-1.alexandria");
  assert.equal(guideChapterSequence.at(-1), "disc-4.the-final-battle");

  for (let index = 0; index < guideChapterSequence.length; index += 1) {
    const currentChapterId = guideChapterSequence[index];
    for (const record of records) {
      if (record.severity !== "info" && record.warningChapterIds?.includes(currentChapterId)) {
        visitedWarnings.add(record.id);
      }
    }

    const targetChapterId = guideChapterSequence[index + 1];
    if (!targetChapterId) continue;
    const pendingGate = cutoffWarningsForAdvance(
      records,
      currentChapterId,
      targetChapterId,
      guideChapterSequence,
      (objectiveId) => profile.marks[objectiveId]?.complete === true,
      (warningId) => profile.acknowledgedWarnings[warningId]?.complete === true,
    );

    for (const record of pendingGate) {
      gateWarnings.add(record.id);
      profile = setWarningAcknowledgement(profile, record.id, true, library.deviceId, 200 + index);
      assert.notEqual(profile.marks[record.objectiveId]?.complete, true, `${record.id} acknowledgement must not complete its objective`);
    }
    profile = { ...profile, currentAreaId: targetChapterId };
  }

  const applicableOpenWarnings = records.filter((record) => record.severity !== "info" && record.warningChapterIds?.length);
  assert.deepEqual(
    [...applicableOpenWarnings.filter((record) => !visitedWarnings.has(record.id)).map((record) => record.id)],
    [],
    "every applicable warning should appear in at least one chapter before its cutoff",
  );

  for (const warningId of gateWarnings) {
    assert.ok(
      gameRouteCutoffs.some((cutoff) => cutoff.missableIds.includes(warningId)),
      `${warningId} is shown at a cutoff gate but has no linked route cutoff record`,
    );
  }

  const lastRiskChapterId = guideChapterSequence.at(-2);
  const finalPreparationWarnings = records.filter((record) =>
    record.severity !== "info"
    && record.warningChapterIds?.includes(lastRiskChapterId),
  );
  assert.ok(finalPreparationWarnings.length > 0, "the final return-window warning is visible before the ending chapter");
  assert.ok(finalPreparationWarnings.every((record) => visitedWarnings.has(record.id)));
});

test("a jump across the guide order reviews all eligible earlier cutoffs and skips resolved warnings", () => {
  const library = createDefaultLibrary(100);
  const profile = { ...library.profiles[0], route: "standard" };
  const records = applicableWarnings(profile);
  const firstChapterId = guideChapterSequence[0];
  const lastChapterId = guideChapterSequence.at(-1);
  const gateWarnings = cutoffWarningsForAdvance(
    records,
    firstChapterId,
    lastChapterId,
    guideChapterSequence,
    (objectiveId) => objectiveId === records[0]?.objectiveId,
    (warningId) => warningId === records[1]?.id,
  );
  const gateIds = new Set(gateWarnings.map((record) => record.id));

  for (const record of records) {
    if (record.severity === "info" || !record.classification.some((classification) => cutoffClassifications.has(classification))) continue;
    const warningIndexes = (record.warningChapterIds ?? []).map((chapterId) => guideChapterSequence.indexOf(chapterId)).filter((index) => index >= 0);
    if (warningIndexes.length === 0) continue;
    const finalWarningIndex = Math.max(...warningIndexes);
    const shouldReview = finalWarningIndex >= 0 && finalWarningIndex < guideChapterSequence.length - 1;
    const isResolved = record.objectiveId === records[0]?.objectiveId || record.id === records[1]?.id;
    assert.equal(gateIds.has(record.id), shouldReview && !isResolved, `${record.id} should match the simulated gate decision`);
  }
});
