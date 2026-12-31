import assert from "node:assert/strict";
import test from "node:test";
import { objectives } from "../src/data/guide.ts";
import { gameItems, itemAcquisitionPaths as itemAcquisitionPathsData } from "../src/data/items.ts";
import { sources } from "../src/data/sources.ts";
import { walkthroughChapters as walkthroughChaptersData } from "../src/data/walkthrough.ts";
import { withVerificationEvidence } from "../scripts/verification-evidence.mjs";

const itemAcquisitionPaths = withVerificationEvidence("itemAcquisitionPaths", itemAcquisitionPathsData);
const walkthroughChapters = withVerificationEvidence("walkthroughChapters", walkthroughChaptersData);

const allStoryProfiles = ["comprehensive", "achievements", "excalibur-ii", "custom", "perfect"];
const objectiveById = new Map(objectives.map((objective) => [objective.id, objective]));
const pathById = new Map(itemAcquisitionPaths.map((path) => [path.id, path]));
const sourceIds = new Set(sources.map((source) => source.id));
const stepsByChapter = new Map(walkthroughChapters.map((chapter) => [
  chapter.areaId,
  new Map(chapter.sections.flatMap((section) => section.steps).map((step) => [step.id, step])),
]));

const step = (chapterId, stepId) => stepsByChapter.get(chapterId)?.get(stepId);

test("story Key Item routes are tracked at their matching walkthrough checkpoints", () => {
  const ticketObjectiveId = "disc-1.alexandria.ticket-booth";
  const supersoftObjectiveId = "disc-2.treno.supersoft";
  const jewelsObjectiveId = "disc-3.trouble-on-the-home-front.alexander-jewels";

  for (const objectiveId of [ticketObjectiveId, supersoftObjectiveId, jewelsObjectiveId]) {
    assert.equal(objectiveById.get(objectiveId)?.category, "story");
    assert.deepEqual(objectiveById.get(objectiveId)?.profileIds, allStoryProfiles);
  }

  assert.ok(step("disc-1.alexandria", "ticket-booth")?.objectiveIds?.includes(ticketObjectiveId));
  assert.ok(pathById.get("item-path.disc-1.alexandria.ticket-starting-inventory")?.walkthroughObjectiveIds?.includes(ticketObjectiveId));

  const supersoftStep = step("disc-2.treno", "treno-mythril-dagger-supersoft");
  assert.ok(supersoftStep?.objectiveIds?.includes(supersoftObjectiveId));
  assert.ok(!supersoftStep?.objectiveIds?.includes("disc-2.treno.air-racket-purchase"));
  assert.ok(pathById.get("item-path.disc-2.treno.supersoft-doctor-tot")?.walkthroughObjectiveIds?.includes(supersoftObjectiveId));

  const alexanderStep = step("disc-3.trouble-on-the-home-front", "trouble-alexander-scenes");
  assert.ok(alexanderStep?.objectiveIds?.includes(jewelsObjectiveId));
  for (const itemId of ["game-item.desert-star", "game-item.falcon-claw"]) {
    const path = itemAcquisitionPaths.find((entry) => entry.itemId === itemId && entry.method === "quest-reward");
    assert.equal(path?.chapterId, "disc-3.trouble-on-the-home-front");
    assert.ok(path?.walkthroughObjectiveIds?.includes(jewelsObjectiveId));
    for (const sourceId of path?.sourceIds ?? []) assert.ok(sourceIds.has(sourceId), `${path.id} references missing source ${sourceId}`);
  }

  const falconClawPath = itemAcquisitionPaths.find((entry) => entry.id === "item-path.disc-3.the-home-front.falcon-claw");
  assert.match(falconClawPath?.conditions ?? "", /DrSlice says it is received from Cid at Lindblum/);
  assert.match(falconClawPath?.conditions ?? "", /sources do not reconcile the transfer scene/);
  assert.ok(gameItems.find((item) => item.id === "game-item.falcon-claw")?.sourceIds.includes("drslice-ff9-key-items"));

  const jumpRopeObjectiveId = "disc-1.alexandria.jump-rope-king";
  const jumpRopeRetry = step("disc-3.on-the-high-seas", "high-seas-alexandria-jump-rope-steeple");
  assert.equal(jumpRopeRetry?.kind, "optional");
  assert.ok(jumpRopeRetry?.objectiveIds?.includes(jumpRopeObjectiveId));
  assert.ok(objectiveById.get(jumpRopeObjectiveId)?.chapterIds?.includes("disc-3.on-the-high-seas"));
  assert.ok(objectiveById.get(jumpRopeObjectiveId)?.profileIds?.includes("achievements"));
  assert.ok(pathById.get("item-path.disc-3.the-home-front.king-of-jump-rope-return")?.walkthroughObjectiveIds?.includes(jumpRopeObjectiveId));

  const drsliceSource = sources.find((source) => source.id === "drslice-ff9-key-items");
  assert.equal(drsliceSource?.url, "https://drslice.com/games/ff9/keyitem");
});
