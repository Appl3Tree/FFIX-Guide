import type { ArcId, WalkthroughChapter } from "./guide.ts";

const walkthroughDiscIds: readonly ArcId[] = ["disc-1", "disc-2", "disc-3", "disc-4"];

export function loadWalkthroughArc(arcId: ArcId): Promise<WalkthroughChapter[]> {
  switch (arcId) {
    case "disc-1":
      return import("./walkthroughDisc1.ts").then((module) => module.walkthroughChapters);
    case "disc-2":
      return import("./walkthroughDisc2.ts").then((module) => module.walkthroughChapters);
    case "disc-3":
      return import("./walkthroughDisc3.ts").then((module) => module.walkthroughChapters);
    case "disc-4":
      return import("./walkthroughDisc4.ts").then((module) => module.walkthroughChapters);
  }
}

export async function loadAllWalkthroughChapters(): Promise<WalkthroughChapter[]> {
  const chaptersByDisc = await Promise.all(walkthroughDiscIds.map(loadWalkthroughArc));
  return chaptersByDisc.flat();
}
