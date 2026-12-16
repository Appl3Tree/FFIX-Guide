import type { ChapterInlineBundle } from "../data/chapterInlineTypes";

// Per-disc dynamic import keeps each Vite data shard under 360 kB and avoids loading later discs upfront.
export async function loadChapterInlineArc(arcId: string): Promise<Record<string, ChapterInlineBundle>> {
  if (arcId === "disc-1") return (await import("../data/chapterInlineDisc1")).chapterInlineDisc1;
  if (arcId === "disc-2") return (await import("../data/chapterInlineDisc2")).chapterInlineDisc2;
  if (arcId === "disc-3") return (await import("../data/chapterInlineDisc3")).chapterInlineDisc3;
  return (await import("../data/chapterInlineDisc4")).chapterInlineDisc4;
}
