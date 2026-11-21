export type FrogCatchingReward = {
  catchCount: number;
  itemId: string;
  itemName: string;
  objectiveId: string;
  itemPathId: string;
  chapterId: string;
  detail: string;
  sourceIds: string[];
  profileIds: ("comprehensive" | "achievements" | "perfect" | "custom")[];
  achievementPlatforms?: ("steam" | "ps4" | "xbox" | "ios" | "android")[];
};

const sideQuestProfiles = ["comprehensive", "custom", "perfect"] as const;
const frogSources = ["gamefaqs-items-71891", "gamefaqs-frog-catching-71891", "jegged-catching-frogs"];

export const frogCatchingRewards: FrogCatchingReward[] = [
  {
    catchCount: 2,
    itemId: "game-item.ore",
    itemName: "Ore",
    objectiveId: "disc-1.exploring-lindblum-kingdom.frog-catching.reward-02-ore",
    itemPathId: "item-path.disc-1.exploring-lindblum-kingdom.frog-catching-ore",
    chapterId: "disc-1.exploring-lindblum-kingdom",
    detail: "Quale gives this cumulative reward after two frogs have been caught.",
    sourceIds: frogSources,
    profileIds: [...sideQuestProfiles],
  },
  {
    catchCount: 5,
    itemId: "game-item.ether",
    itemName: "Ether",
    objectiveId: "disc-1.exploring-lindblum-kingdom.frog-catching.reward-05-ether",
    itemPathId: "item-path.disc-1.exploring-lindblum-kingdom.frog-catching-ether",
    chapterId: "disc-1.exploring-lindblum-kingdom",
    detail: "Quale gives this cumulative reward after five frogs have been caught.",
    sourceIds: frogSources,
    profileIds: [...sideQuestProfiles],
  },
  {
    catchCount: 9,
    itemId: "game-item.silk-robe",
    itemName: "Silk Robe",
    objectiveId: "disc-1.exploring-lindblum-kingdom.frog-catching.reward-09-silk-robe",
    itemPathId: "item-path.disc-1.exploring-lindblum-kingdom.frog-catching-silk-robe",
    chapterId: "disc-1.exploring-lindblum-kingdom",
    detail: "Quale gives this cumulative reward after nine frogs have been caught.",
    sourceIds: frogSources,
    profileIds: [...sideQuestProfiles],
  },
  {
    catchCount: 15,
    itemId: "game-item.elixir",
    itemName: "Elixir",
    objectiveId: "disc-1.exploring-lindblum-kingdom.frog-catching.reward-15-elixir",
    itemPathId: "item-path.disc-1.exploring-lindblum-kingdom.frog-catching-elixir",
    chapterId: "disc-1.exploring-lindblum-kingdom",
    detail: "Quale gives this cumulative reward after fifteen frogs have been caught.",
    sourceIds: frogSources,
    profileIds: [...sideQuestProfiles],
  },
  {
    catchCount: 23,
    itemId: "game-item.silver-fork",
    itemName: "Silver Fork",
    objectiveId: "disc-2.journey-to-outer-continent.frog-catching.reward-23-silver-fork",
    itemPathId: "item-path.disc-2.frog-catching-silver-fork",
    chapterId: "disc-2.journey-to-outer-continent",
    detail: "Quale gives this cumulative reward after twenty-three frogs have been caught.",
    sourceIds: [...frogSources, "game8-frog-catching", "rapla-ff9-weapons"],
    profileIds: [...sideQuestProfiles],
  },
  {
    catchCount: 33,
    itemId: "game-item.bistro-fork",
    itemName: "Bistro Fork",
    objectiveId: "disc-2.journey-to-outer-continent.frog-catching.reward-33-bistro-fork",
    itemPathId: "item-path.disc-2.frog-catching-bistro-fork",
    chapterId: "disc-2.journey-to-outer-continent",
    detail: "Quale gives this cumulative reward after thirty-three frogs have been caught.",
    sourceIds: [...frogSources, "game8-frog-catching"],
    profileIds: [...sideQuestProfiles],
  },
  {
    catchCount: 45,
    itemId: "game-item.battle-boots",
    itemName: "Battle Boots",
    objectiveId: "disc-1.exploring-lindblum-kingdom.frog-catching.reward-45-battle-boots",
    itemPathId: "item-path.disc-1.exploring-lindblum-kingdom.frog-catching-battle-boots",
    chapterId: "disc-1.exploring-lindblum-kingdom",
    detail: "Quale gives this cumulative reward after forty-five frogs have been caught. It can be claimed at a Qu's Marsh after recruiting Quina.",
    sourceIds: frogSources,
    profileIds: [...sideQuestProfiles],
  },
  {
    catchCount: 99,
    itemId: "game-item.gastro-fork",
    itemName: "Gastro Fork",
    objectiveId: "disc-4.return-to-gaia.frog-catching.reward-99-gastro-fork",
    itemPathId: "item-path.disc-4.return-to-gaia.frog-catching-gastro-fork",
    chapterId: "disc-4.return-to-gaia",
    detail: "The 99th catch automatically starts Quale at that pond; this item is awarded only after defeating Quale. The Disc IV walkthrough stop is a planned checkpoint, not a game restriction.",
    sourceIds: [...frogSources, "jegged-forks"],
    profileIds: ["comprehensive", "achievements", "custom", "perfect"],
    achievementPlatforms: ["steam", "ps4", "xbox", "ios", "android"],
  },
];
