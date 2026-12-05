import assert from "node:assert/strict";
import test from "node:test";
import { androidAchievements, iosAchievements, ps4Trophies, steamAchievements, xboxAchievements } from "../src/data/achievements.ts";
import { supportAbilityMastery } from "../src/data/abilityMastery.ts";
import { equipmentAbilityClaims } from "../src/data/items.ts";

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

test("every support ability has a source-backed equipment claim", () => {
  const supportAbilityNames = new Set(supportAbilityMastery.map((entry) => entry.abilityName));
  const claimedAbilityNames = new Set(equipmentAbilityClaims.map((claim) => claim.abilityName));

  assert.deepEqual([...supportAbilityNames].filter((name) => !claimedAbilityNames.has(name)), []);
  const runningShoesClaims = equipmentAbilityClaims.filter((claim) => claim.itemId === "game-item.running-shoes");
  assert.deepEqual(runningShoesClaims.map((claim) => claim.abilityName).sort(), ["Auto-Haste", "Auto-Potion", "Haste"]);
  assert.ok(runningShoesClaims.find((claim) => claim.abilityName === "Auto-Haste")?.sourceIds.includes("rpgclassics-abilities"));
  assert.ok(runningShoesClaims.find((claim) => claim.abilityName === "Auto-Potion")?.sourceIds.includes("ffwiki-running-shoes"));
});
