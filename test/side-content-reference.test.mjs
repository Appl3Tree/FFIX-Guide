import test from "node:test";
import assert from "node:assert/strict";
import { guideAreas, missables, objectives, sideContentInventory } from "../src/data/guide.ts";
import { sideContentRecords } from "../src/data/sideContent.ts";
import { sources } from "../src/data/sources.ts";

const areaIds = new Set(guideAreas.map((area) => area.id));
const objectiveIds = new Set(objectives.map((objective) => objective.id));
const missableIds = new Set(missables.map((missable) => missable.id));
const sourceIds = new Set(sources.map((source) => source.id));

test("sideContentRecords covers every heading in sideContentInventory in order with unique IDs", () => {
  assert.deepEqual(
    sideContentRecords.map((record) => record.name),
    sideContentInventory,
  );
  assert.equal(new Set(sideContentRecords.map((record) => record.id)).size, sideContentRecords.length);
});

test("every side-content record links valid chapters, objectives, missables, and sources without duplicates", () => {
  for (const record of sideContentRecords) {
    assert.ok(record.window.trim().length > 0, `${record.id} needs a published availability window`);
    assert.ok(record.summary.trim().length > 0, `${record.id} needs a factual summary`);
    assert.ok(record.chapterIds.length > 0, `${record.id} needs at least one chapter link`);
    assert.ok(record.objectiveIds.length > 0, `${record.id} needs at least one shared objective link`);
    assert.ok(record.sourceIds.length > 0, `${record.id} needs at least one source citation`);

    assert.equal(new Set(record.chapterIds).size, record.chapterIds.length, `${record.id} has duplicate chapterIds`);
    assert.equal(new Set(record.objectiveIds).size, record.objectiveIds.length, `${record.id} has duplicate objectiveIds`);
    assert.equal(new Set(record.missableIds).size, record.missableIds.length, `${record.id} has duplicate missableIds`);
    assert.equal(new Set(record.sourceIds).size, record.sourceIds.length, `${record.id} has duplicate sourceIds`);

    for (const chapterId of record.chapterIds) {
      assert.ok(areaIds.has(chapterId), `${record.id} references unknown chapter ${chapterId}`);
    }
    for (const objectiveId of record.objectiveIds) {
      assert.ok(objectiveIds.has(objectiveId), `${record.id} references unknown objective ${objectiveId}`);
    }
    for (const missableId of record.missableIds) {
      assert.ok(missableIds.has(missableId), `${record.id} references unknown missable ${missableId}`);
    }
    for (const sourceId of record.sourceIds) {
      assert.ok(sourceIds.has(sourceId), `${record.id} references unknown source ${sourceId}`);
    }
  }
});

test("multi-step side-content activities link their full shared objective sets", () => {
  const byId = new Map(sideContentRecords.map((record) => [record.id, record]));
  assert.equal(byId.get("side-content.friendly-creatures")?.objectiveIds.length, 9);
  assert.equal(byId.get("side-content.ragtime-mouse")?.objectiveIds.length, 17);
  assert.equal(byId.get("side-content.stiltzkin-shopping")?.objectiveIds.length, 9);
  assert.equal(byId.get("side-content.nero-brothers")?.objectiveIds.length, 19);
  assert.ok((byId.get("side-content.tetra-master")?.objectiveIds.length ?? 0) >= 100);
  assert.ok((byId.get("side-content.chocobo-hot-and-cold")?.objectiveIds.length ?? 0) >= 45);
});
