import assert from "node:assert/strict";
import test from "node:test";
import { androidAchievements, iosAchievements, ps4Trophies, steamAchievements, xboxAchievements } from "../src/data/achievements.ts";
import { objectives } from "../src/data/guide.ts";
import { sources } from "../src/data/sources.ts";
import { walkthroughChapters } from "../src/data/walkthrough.ts";

test("Wolf Insanity points to Eiko's source-backed Hilgigars summon route on supported achievement catalogs", () => {
  const objectiveId = "disc-2.conde-petie-mountain-path.fenrir-summon";
  const objective = objectives.find((entry) => entry.id === objectiveId);
  const chapter = walkthroughChapters.find((entry) => entry.areaId === "disc-2.conde-petie-mountain-path");
  const hilgigars = chapter?.sections.flatMap((section) => section.steps).find((step) => step.id === "mountain-path-hilgigars-boss");
  const supportedCatalogs = [steamAchievements, iosAchievements, androidAchievements];
  const unsupportedCatalogs = [ps4Trophies, xboxAchievements];

  assert.equal(objective?.category, "achievement");
  assert.deepEqual(objective?.achievementPlatforms, ["steam", "ios", "android"]);
  assert.ok(objective?.sourceIds.includes("steam-all-achievements-guide"));
  assert.ok(objective?.sourceIds.includes("gamefaqs-conde-petie-mountain-path-71891"));
  assert.ok(objective?.sourceIds.includes("gamefaqs-walkthrough-9801-eiko-fenrir"));
  assert.ok(hilgigars?.objectiveIds?.includes(objectiveId));
  assert.match(hilgigars?.text ?? "", /summon Fenrir with Eiko/);
  assert.match(hilgigars?.detail ?? "", /Eiko joins with the Sapphire Gem/);

  for (const catalog of supportedCatalogs) {
    const achievement = catalog.find((entry) => entry.id === "wolf-insanity");
    assert.ok(achievement?.guideObjectiveIds?.includes(objectiveId), `${achievement?.platform ?? "Steam"} route link`);
    assert.ok(achievement?.guideSourceIds?.includes("steam-all-achievements-guide"));
  }
  for (const catalog of unsupportedCatalogs) {
    assert.equal(catalog.some((entry) => entry.id === "wolf-insanity"), false);
  }

  assert.ok(sources.some((entry) => entry.id === "steam-all-achievements-guide"));
  assert.ok(sources.some((entry) => entry.id === "gamefaqs-walkthrough-9801-eiko-fenrir"));
});
