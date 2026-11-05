import assert from "node:assert/strict";
import test from "node:test";
import { sources } from "../src/data/guide.ts";
import { tetraMasterCards } from "../src/data/tetraMasterCards.ts";

test("Mythril Sword shows its earlier enemy-card drops as well as the first FAQ listing", () => {
  const card = tetraMasterCards.find((entry) => entry.number === 80);
  assert.equal(card?.name, "Mythril Sword");
  assert.equal(card?.firstListedOpportunity.availability, "Disc 3");
  assert.match(card?.firstListedOpportunity.summary ?? "", /Mario.*Treno.*card tournament/);

  const earlierDrop = card?.additionalOpportunities?.find((entry) => entry.summary.includes("Gizamaluke"));
  assert.ok(earlierDrop);
  assert.match(earlierDrop.summary, /32\/256/);
  assert.match(earlierDrop.summary, /Soldier \[A\]\/\[B\]/);
  assert.match(earlierDrop.availability, /Disc I.*Disc II/);
  assert.ok(sources.some((source) => source.id === earlierDrop.sourceId));
});
