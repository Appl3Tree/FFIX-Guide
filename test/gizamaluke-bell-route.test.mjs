import assert from "node:assert/strict";
import test from "node:test";
import { objectives } from "../src/data/guide.ts";
import { itemAcquisitionPaths as itemAcquisitionPathsData } from "../src/data/items.ts";
import { sources } from "../src/data/sources.ts";
import { walkthroughChapters } from "../src/data/walkthrough.ts";
import { withVerificationEvidence } from "../scripts/verification-evidence.mjs";

const itemAcquisitionPaths = withVerificationEvidence("itemAcquisitionPaths", itemAcquisitionPathsData);

const objectiveId = "disc-1.journey-to-burmecia.gizamaluke-bell-route";

test("Gizamaluke's mandatory bell route is tracked and linked to all Bell acquisition paths", () => {
  const objective = objectives.find((entry) => entry.id === objectiveId);
  const chapter = walkthroughChapters.find((entry) => entry.areaId === "disc-1.journey-to-burmecia");
  const steps = chapter?.sections.flatMap((section) => section.steps) ?? [];
  const stepById = new Map(steps.map((step) => [step.id, step]));
  const bellPaths = itemAcquisitionPaths.filter((path) => path.itemId === "game-item.gizamalukes-bell");
  const sourceIds = new Set(sources.map((source) => source.id));

  assert.equal(objective?.category, "story");
  assert.deepEqual(objective?.profileIds, ["comprehensive", "achievements", "excalibur-ii", "custom", "perfect"]);
  assert.deepEqual(new Set(objective?.chapterIds), new Set(["disc-1.journey-to-burmecia"]));
  assert.equal(bellPaths.length, 5);
  assert.equal(bellPaths.filter((path) => path.availability === "single-use").length, 4);
  assert.equal(bellPaths.filter((path) => path.availability === "conditional").length, 1);
  assert.match(bellPaths.find((path) => path.availability === "conditional")?.conditions ?? "", /Sources disagree/);

  for (const path of bellPaths) {
    assert.ok(path.walkthroughObjectiveIds?.includes(objectiveId), `${path.id} should link to the bell-route objective`);
    for (const sourceId of path.sourceIds) assert.ok(sourceIds.has(sourceId), `${path.id} references missing source ${sourceId}`);
  }

  for (const stepId of [
    "journey-enter-grotto",
    "journey-grotto-type-a-and-bronze-vest",
    "journey-grotto-mythril-magus-hat",
    "journey-grotto-kupo-nut-and-holy-bell",
    "journey-gizamaluke-preparation",
  ]) {
    assert.ok(stepById.get(stepId)?.objectiveIds?.includes(objectiveId), `${stepId} should show bell-route progress`);
  }

  assert.ok(!stepById.get("journey-enter-grotto")?.objectiveIds?.includes("disc-1.journey-to-burmecia.vanish-blue-magic"));
  assert.ok(stepById.get("journey-grotto-vanish-blue-magic")?.objectiveIds?.includes("disc-1.journey-to-burmecia.vanish-blue-magic"));
});
