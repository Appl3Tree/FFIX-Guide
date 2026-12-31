import assert from "node:assert/strict";
import test from "node:test";
import { enemyRecords } from "../src/data/enemies.ts";
import { aCleanBillStatusChecklist as aCleanBillStatusChecklistData } from "../src/data/statusAchievementChecklist.ts";
import { sources } from "../src/data/sources.ts";
import { withVerificationEvidence } from "../scripts/verification-evidence.mjs";

const aCleanBillStatusChecklist = withVerificationEvidence("aCleanBillStatusChecklist", aCleanBillStatusChecklistData);

test("A Clean Bill of Health gives the sourced early Freeze route and preserves its danger caveat", () => {
  const freeze = aCleanBillStatusChecklist.find((item) => item.status === "Freeze");
  const blackWaltz3 = enemyRecords.find((enemy) => enemy.id === "enemy.black-waltz-3-rematch");
  const freezeAttack = blackWaltz3?.facts.find((fact) => fact.category === "attack" && fact.label === "Freeze");

  assert.ok(freeze);
  assert.ok(freeze.method.includes("Steiner or Marcus"));
  assert.ok(freeze.method.includes("Disc II Summit Station rematch"));
  assert.ok(freeze.method.includes("Kraken, Chimera in Memoria, and Wraith in Mt. Gulug"));
  assert.match(freeze.note ?? "", /physical hit.*instantly KOs the frozen character/);
  assert.match(freeze.note ?? "", /not gameplay-verified/);
  assert.ok(freeze.sourceIds.includes("trueachievements-a-clean-bill-of-health"));
  assert.ok(freeze.sourceIds.includes("gamefaqs-journey-to-treno-71891"));
  assert.ok(freeze.sourceIds.includes("jegged-summit-station"));
  assert.ok(freezeAttack);
  assert.ok(["gamefaqs-journey-to-treno-71891", "jegged-summit-station"]
    .every((sourceId) => freezeAttack.sourceIds.includes(sourceId) && sources.some((source) => source.id === sourceId)));
});
