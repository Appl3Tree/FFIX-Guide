import assert from "node:assert/strict";
import test from "node:test";
import { androidAchievements, iosAchievements, ps4Trophies, steamAchievements, xboxAchievements } from "../src/data/achievements.ts";
import { objectives } from "../src/data/guide.ts";
import { itemAcquisitionPaths } from "../src/data/items.ts";
import { sources } from "../src/data/sources.ts";

const catalogs = [
  ["Steam", steamAchievements],
  ["iOS", iosAchievements],
  ["Android", androidAchievements],
  ["PS4", ps4Trophies],
  ["Xbox", xboxAchievements],
];

const achievementRoutes = {
  "the-ultimate-rod": ["disc-3.aerial-exploration.all-chocograph-treasures"],
  "the-ultimate-racket": ["disc-3.on-the-high-seas.dive-spots"],
  "the-ultimate-dual-blade": ["disc-3.on-the-high-seas.dive-spots"],
  "path-of-the-samurai": [
    "disc-3.aerial-exploration.all-chocograph-treasures",
    "disc-3.forgotten-continent.mountain-cracks",
    "disc-3.on-the-high-seas.dive-spots",
    "disc-4.memoria.maliris-steals",
    "disc-4.memoria.kraken-steals",
    "disc-4.memoria.lich-steals",
  ],
  "track-star": ["disc-3.the-home-front.hippaul-racing"],
};

test("equipment and Hippaul achievements map to their source-backed routes on every catalog", () => {
  const objectiveIds = new Set(objectives.map((objective) => objective.id));
  const sourceIds = new Set(sources.map((source) => source.id));

  for (const [platform, catalog] of catalogs) {
    for (const [achievementId, requiredObjectiveIds] of Object.entries(achievementRoutes)) {
      const achievement = catalog.find((entry) => entry.id === achievementId);
      assert.ok(achievement, `${platform} is missing ${achievementId}`);
      for (const objectiveId of requiredObjectiveIds) {
        assert.ok(objectiveIds.has(objectiveId), `${objectiveId} must exist`);
        assert.ok(achievement.guideObjectiveIds?.includes(objectiveId), `${platform} ${achievementId} must link ${objectiveId}`);
      }
      for (const sourceId of achievement.guideSourceIds ?? []) {
        assert.ok(sourceIds.has(sourceId), `${platform} ${achievementId} references missing source ${sourceId}`);
      }
    }
  }
});
test("every Steam-derived achievement has complete guide-level trigger and source coverage", () => {
  for (const achievement of steamAchievements) {
    assert.ok(achievement.guideNote?.trim(), `${achievement.id} missing guide note`);
    assert.ok(achievement.guideSourceIds?.includes("jegged-achievements"), `${achievement.id} omits Jegged guide`);
    assert.ok(achievement.guideSourceIds?.includes("steam-all-achievements-guide"), `${achievement.id} omits Steam all-achievements guide`);
  }
  for (const achievement of [...iosAchievements, ...androidAchievements]) {
    assert.ok(achievement.guideNote?.trim(), `${achievement.platform}:${achievement.id} missing inherited guide note`);
    assert.ok(achievement.guideSourceIds?.includes("jegged-achievements"));
    assert.ok(achievement.guideSourceIds?.includes("steam-all-achievements-guide"));
  }
  for (const achievement of [...ps4Trophies, ...xboxAchievements]) {
    assert.ok(achievement.guideNote?.trim(), `${achievement.platform}:${achievement.id} missing inherited guide note`);
    assert.ok(achievement.guideSourceIds?.includes("jegged-achievements"));
    if (achievement.id !== "heroes-of-gaia") {
      assert.ok(achievement.guideSourceIds?.includes("steam-all-achievements-guide"));
    }
  }
});

test("platform achievement catalogs preserve service sources and add Final Fantasy Wiki corroboration only where its tables agree", () => {
  for (const catalog of [steamAchievements, iosAchievements, ps4Trophies, xboxAchievements]) {
    assert.ok(catalog.every((record) => record.corroboratingSourceIds?.includes("ffwiki-achievements-trophies")));
  }
  const androidScopedConflicts = new Set(["backstabber", "movie-critic"]);
  assert.ok(androidAchievements.every((record) => androidScopedConflicts.has(record.id)
    ? !record.corroboratingSourceIds?.includes("ffwiki-achievements-trophies")
    : record.corroboratingSourceIds?.includes("ffwiki-achievements-trophies")));

  const achievementObjectives = objectives.filter((objective) => objective.category === "achievement" && objective.id.startsWith("achievement."));
  const singleSourceAchievementObjectives = achievementObjectives.filter((objective) => objective.sourceIds.length === 1);
  assert.deepEqual(singleSourceAchievementObjectives, []);
});
test("platform achievement progress objectives inherit direct and shared-objective chapter pointers", () => {
  const objectivesById = new Map(objectives.map((objective) => [objective.id, objective]));
  for (const [platform, catalog] of catalogs) {
    for (const achievement of catalog) {
      const expectedChapterIds = [...new Set([
        ...(achievement.guideChapterIds ?? []),
        ...(achievement.guideObjectiveIds ?? []).flatMap((objectiveId) => objectivesById.get(objectiveId)?.chapterIds ?? []),
      ])];
      assert.ok(expectedChapterIds.length > 0, `${platform} ${achievement.id} has no route chapters`);
      assert.deepEqual(objectivesById.get(achievement.objectiveId)?.chapterIds ?? [], expectedChapterIds, `${platform} ${achievement.id}`);
    }
  }
});


test("item routes point to the correct Chocobo, Mountain Crack, and Hippaul objectives", () => {
  const expectedPaths = [
    ["item-path.disc-3.aerial-exploration.whale-whisker-chocograph-ocean", "disc-3.aerial-exploration.all-chocograph-treasures", "disc-3.aerial-exploration"],
    ["item-path.disc-3.on-the-high-seas.tiger-racket-quan-dwelling-dive-spot", "disc-3.on-the-high-seas.dive-spots", "disc-3.on-the-high-seas"],
    ["item-path.disc-4.return-to-gaia.ultima-weapon-dive-spot-five", "disc-3.on-the-high-seas.dive-spots", "disc-4.return-to-gaia"],
    ["item-path.disc-3.aerial-exploration.genji-armor-chocograph-21", "disc-3.aerial-exploration.all-chocograph-treasures", "disc-3.aerial-exploration"],
    ["item-path.disc-3.aerial-exploration.genji-helmet-mountain-crack-3", "disc-3.forgotten-continent.mountain-cracks", "disc-3.forgotten-continent"],
    ["item-path.disc-3.aerial-exploration.genji-gloves-dive-spot-1", "disc-3.on-the-high-seas.dive-spots", "disc-3.on-the-high-seas"],
    ["item-path.disc-3.aerial-exploration.black-robe-dive-spot-1", "disc-3.on-the-high-seas.dive-spots", "disc-3.on-the-high-seas"],
    ["item-path.disc-3.the-home-front.athlete-queen-hippaul-level-80", "disc-3.the-home-front.hippaul-racing", "disc-3.the-home-front"],
  ];
  const pathsById = new Map(itemAcquisitionPaths.map((path) => [path.id, path]));
  const objectiveIds = new Set(objectives.map((objective) => objective.id));
  const sourceIds = new Set(sources.map((source) => source.id));

  for (const [pathId, objectiveId, chapterId] of expectedPaths) {
    const path = pathsById.get(pathId);
    assert.ok(path, `missing item path ${pathId}`);
    assert.equal(path.chapterId, chapterId, `${pathId} chapter`);
    assert.ok(objectiveIds.has(objectiveId), `${objectiveId} must exist`);
    assert.ok(path.walkthroughObjectiveIds?.includes(objectiveId), `${pathId} must link ${objectiveId}`);
    for (const sourceId of path.sourceIds) assert.ok(sourceIds.has(sourceId), `${pathId} references missing source ${sourceId}`);
  }

  for (const [itemId, objectiveId] of [
    ["game-item.genji-armor", "disc-4.memoria.maliris-steals"],
    ["game-item.genji-helmet", "disc-4.memoria.kraken-steals"],
    ["game-item.genji-gloves", "disc-4.memoria.lich-steals"],
  ]) {
    const guardianPath = itemAcquisitionPaths.find((path) => path.itemId === itemId && path.walkthroughObjectiveIds?.includes(objectiveId));
    assert.ok(guardianPath, `${itemId} must keep its one-time Memoria steal route`);
  }
});

test("Android Backstabber and Movie Critic retain platform-specific corroboration without borrowing the generic mobile table", () => {
  for (const id of ["backstabber", "movie-critic"]) {
    const achievement = androidAchievements.find((entry) => entry.id === id);
    assert.ok(achievement);
    assert.deepEqual(achievement.corroboratingSourceIds, ["gamefaqs-android-achievements"]);
    assert.ok(!achievement.corroboratingSourceIds.includes("ffwiki-achievements-trophies"));
  }
});
