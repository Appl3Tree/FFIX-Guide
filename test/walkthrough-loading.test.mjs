import assert from "node:assert/strict";
import test from "node:test";
import { loadAllWalkthroughChapters, loadWalkthroughArc } from "../src/data/walkthroughLoaders.ts";

test("walkthrough loader keeps chapter payloads divided by disc and preserves full route order", async () => {
  const expected = [
    ["disc-1", 9, "disc-1.alexandria", "disc-1.burmecia"],
    ["disc-2", 16, "disc-2.journey-to-treno", "disc-2.battle-of-iifa-tree"],
    ["disc-3", 14, "disc-3.the-home-front", "disc-3.portal-to-another-world"],
    ["disc-4", 5, "disc-4.return-to-gaia", "disc-4.the-final-battle"],
  ];
  const chaptersByDisc = [];

  for (const [arcId, expectedCount, firstChapter, lastChapter] of expected) {
    const chapters = await loadWalkthroughArc(arcId);
    assert.equal(chapters.length, expectedCount);
    assert.equal(chapters[0].areaId, firstChapter);
    assert.equal(chapters.at(-1).areaId, lastChapter);
    assert.ok(chapters.every((chapter) => chapter.areaId.startsWith(`${arcId}.`)));
    chaptersByDisc.push(...chapters);
  }

  const allChapters = await loadAllWalkthroughChapters();
  assert.deepEqual(allChapters.map((chapter) => chapter.areaId), chaptersByDisc.map((chapter) => chapter.areaId));
  assert.equal(new Set(allChapters.map((chapter) => chapter.areaId)).size, 44);
});
