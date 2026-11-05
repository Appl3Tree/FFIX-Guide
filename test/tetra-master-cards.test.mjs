import assert from "node:assert/strict";
import test from "node:test";
import { sources } from "../src/data/guide.ts";
import { tetraMasterCards } from "../src/data/tetraMasterCards.ts";

test("Mythril Sword shows all five FAQ-listed opportunities across its first and additional routes", () => {
  const card = tetraMasterCards.find((entry) => entry.number === 80);
  assert.equal(card?.name, "Mythril Sword");
  assert.equal(card?.firstListedOpportunity.availability, "Disc 3");
  assert.match(card?.firstListedOpportunity.summary ?? "", /Mario.*Treno.*card tournament/);

  const weaponMaster = card?.additionalOpportunities?.find((entry) => entry.summary.includes("Weapon Master Hunt"));
  assert.ok(weaponMaster);
  assert.equal(weaponMaster.availability, "Disc 4");
  assert.ok(sources.some((source) => source.id === weaponMaster.sourceId));

  const enemyDrops = card?.additionalOpportunities?.filter((entry) => entry.summary.includes("32/256")) ?? [];
  assert.equal(enemyDrops.length, 3);
  assert.deepEqual(enemyDrops.map((entry) => entry.summary), [
    "32/256 source-reported card drop from Gizamaluke",
    "32/256 source-reported card drop from Soldier (A)",
    "32/256 source-reported card drop from Soldier (B)",
  ]);
  assert.deepEqual(enemyDrops.map((entry) => entry.availability), ["Disc 1", "Disc 2", "Disc 2"]);
  assert.ok(enemyDrops.every((entry) => sources.some((source) => source.id === entry.sourceId)));
  assert.equal(card?.additionalOpportunities?.length, 4);
});

test("transport-card FAQ routes remain separately searchable for cards 81–87", () => {
  const expected = [
    { number: 81, name: "Blue Narciss", summary: "Four-Armed Man", availability: "Disc 3-4" },
    { number: 82, name: "Hilda Garde 3", summary: "Four-Armed Man", availability: "Disc 3-4" },
    { number: 83, name: "Invincible", summary: "Four-Armed Man", availability: "Disc 3-4" },
    { number: 83, name: "Invincible", summary: "Master Phantom", availability: "Disc 4" },
    { number: 84, name: "Cargo Ship", summary: "Four-Armed Man", availability: "Disc 3-4" },
    { number: 85, name: "Hilda Garde 1", summary: "Four-Armed Man", availability: "Disc 3-4" },
    { number: 86, name: "Red Rose", summary: "Four-Armed Man", availability: "Disc 3-4" },
    { number: 87, name: "Theater Ship", summary: "Chocograph 6 Cold Field", availability: "Disc 3-4" },
    { number: 87, name: "Theater Ship", summary: "Four-Armed Man", availability: "Disc 3-4" },
  ];

  for (const route of expected) {
    const card = tetraMasterCards.find((entry) => entry.number === route.number);
    assert.equal(card?.name, route.name);
    assert.ok(card?.additionalOpportunities?.some((entry) =>
      entry.summary.includes(route.summary) && entry.availability === route.availability &&
      sources.some((source) => source.id === entry.sourceId)));
  }
  const invincible = tetraMasterCards.find((entry) => entry.number === 83);
  assert.deepEqual(invincible?.additionalOpportunities?.map((entry) => entry.summary), [
    "Win from Four-Armed Man at Daguerreo/Right Hall",
    "Win from Master Phantom at Memoria/Stairs of Time",
  ]);
});
