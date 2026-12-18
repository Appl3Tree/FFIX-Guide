import test from "node:test";
import assert from "node:assert/strict";
import { globalSearchPart1 } from "../src/data/globalSearchPart1.ts";
import { globalSearchPart2 } from "../src/data/globalSearchPart2.ts";
import { globalSearchPart3 } from "../src/data/globalSearchPart3.ts";
import { globalSearchPart4 } from "../src/data/globalSearchPart4.ts";
import { buildAchievementSearchEntries, searchGlobalEntries } from "../src/lib/globalSearch.ts";

const allBaseEntries = [
  ...globalSearchPart1,
  ...globalSearchPart2,
  ...globalSearchPart3,
  ...globalSearchPart4,
];

test("global search shards cover every guide category without empty titles", () => {
  const withAchievements = [...allBaseEntries, ...buildAchievementSearchEntries("steam")];
  const categories = new Set(withAchievements.map((entry) => entry.category));
  for (const required of [
    "walkthrough",
    "enemy",
    "item",
    "ability",
    "shop",
    "treasure",
    "missable",
    "ate",
    "achievement",
    "sidequest",
  ]) {
    assert.ok(categories.has(required), `Missing global search category: ${required}`);
  }
  assert.ok(withAchievements.length > 2600, `Expected >2600 searchable entries, got ${withAchievements.length}`);
  for (const entry of withAchievements) {
    assert.ok(entry.title.trim().length > 0, `Empty title on ${entry.id}`);
  }
});

test("global search ranks enemies, items, abilities, synthesis, Ragtime answers, cards, and step-linked treasures accurately", () => {
  const entries = [...allBaseEntries, ...buildAchievementSearchEntries("steam")];

  const ozma = searchGlobalEntries(entries, "Ozma");
  assert.equal(ozma.results[0]?.category, "enemy");
  assert.equal(ozma.results[0]?.title, "Ozma");
  assert.equal(ozma.results[0]?.target.view, "reference");

  const lv5Death = searchGlobalEntries(entries, "LV5 Death");
  assert.ok(lv5Death.results.slice(0, 3).some((r) => r.category === "ability" && r.badge === "Blue Magic" && r.title === "LV5 Death"));

  const autoRegen = searchGlobalEntries(entries, "Auto-Regen");
  assert.ok(autoRegen.results.slice(0, 3).some((r) => r.category === "ability" && r.title === "Auto-Regen"));

  const cottonRobe = searchGlobalEntries(entries, "Cotton Robe");
  assert.ok(cottonRobe.results.slice(0, 5).some((r) => r.category === "item" && r.title === "Cotton Robe"));
  assert.ok(cottonRobe.results.slice(0, 5).some((r) => r.category === "shop" && r.badge === "Synthesis" && r.title === "Cotton Robe"));

  const berkmea = searchGlobalEntries(entries, "Berkmea");
  assert.equal(berkmea.results[0]?.badge, "Ragtime Quiz");
  assert.match(berkmea.results[0]?.subtitle ?? "", /TRUE \(O\)/);

  const kainsLance = searchGlobalEntries(entries, "Kain's Lance", "treasure");
  assert.equal(kainsLance.results[0]?.target.view, "walkthrough");
  if (kainsLance.results[0]?.target.view === "walkthrough") {
    assert.equal(kainsLance.results[0].target.chapterId, "disc-4.memoria");
    assert.equal(kainsLance.results[0].target.stepId, "memoria-kains-lance-and-phantom");
  }

  const namingway = searchGlobalEntries(entries, "Namingway", "sidequest");
  assert.ok(namingway.results.some((r) => r.title === "Namingway Card"));

  const grandDragon = searchGlobalEntries(entries, "Grand Dragon");
  const grandDragonEnemy = grandDragon.results.find((entry) => entry.category === "enemy" && entry.title === "Grand Dragon");
  assert.match(grandDragonEnemy?.subtitle ?? "", /^Journey to Burmecia · Lv 60 · HP 13206/);
});
