import assert from "node:assert/strict";
import test from "node:test";
import { androidAchievements, iosAchievements, ps4Trophies, steamAchievements, xboxAchievements } from "../src/data/achievements.ts";
import { supportAbilityMastery } from "../src/data/abilityMastery.ts";

test("A Pillar of Support points to the current source-linked Support Abilities tracker", () => {
  const catalogs = [steamAchievements, iosAchievements, androidAchievements];
  const uniqueAbilityNames = new Set(supportAbilityMastery.map((entry) => entry.abilityName));

  assert.equal(uniqueAbilityNames.size, 63);
  assert.equal(supportAbilityMastery.length, 252);
  for (const catalog of catalogs) {
    const achievement = catalog.find((entry) => entry.id === "a-pillar-of-support");
    assert.match(achievement?.guideNote ?? "", /Reference view's Support Abilities tracker/);
    assert.ok(achievement?.guideSourceIds?.includes("steam-all-achievements-guide"));
    assert.ok(achievement?.guideSourceIds?.includes("gamefaqs-abilities-71891"));
  }
  assert.equal(ps4Trophies.some((entry) => entry.id === "a-pillar-of-support"), false);
  assert.equal(xboxAchievements.some((entry) => entry.id === "a-pillar-of-support"), false);
});
