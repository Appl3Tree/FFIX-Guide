export const chocoboBeachLocations = [
  { id: "makiki-beach", name: "Makiki Beach", region: "Mist Continent" },
  { id: "metalark-shores", name: "Metalark Shores", region: "Mist Continent" },
  { id: "nomarania-beach", name: "Nomarania Beach", region: "Mist Continent" },
  { id: "tuhanda-shores", name: "Tuhanda Shores", region: "Mist Continent" },
  { id: "eesistern-coast", name: "Eesistern Coast", region: "Mist Continent" },
  { id: "togull-beach", name: "Togull Beach", region: "Mist Continent" },
  { id: "derek-beach", name: "Derek Beach", region: "Mist Continent" },
  { id: "banyano-shores", name: "Banyano Shores", region: "Outer Continent" },
  { id: "kognish-shores", name: "Kognish Shores", region: "Outer Continent" },
  { id: "gegalrish-shores", name: "Gegalrish Shores", region: "Outer Continent" },
  { id: "falstead-coast", name: "Falstead Coast", region: "Outer Continent" },
  { id: "shengalasta-shores", name: "Shengalasta Shores", region: "Outer Continent" },
  { id: "dyshnose-shores", name: "Dyshnose Shores", region: "Outer Continent" },
  { id: "lost-continent-northwest", name: "Quelmiera Shores", region: "Lost Continent", location: "Southwestern Lost Continent beach" },
  { id: "lost-continent-north", name: "Northern Lost Continent coastline", region: "Lost Continent" },
  { id: "lanshake-island", name: "Lanshake Island beach", region: "Island beaches", location: "Island south of the Mist Continent" },
  { id: "commure-shores", name: "Commure Shores", region: "Island beaches", location: "Beach on the island where you find Mognet Central" },
  { id: "everlang-island", name: "Everlang Island beach", region: "Island beaches", location: "West side of the Forgotten Continent" },
  { id: "lanar-island", name: "Lanar Island beach", region: "Island beaches", location: "South of Everlang Island" },
  { id: "salvage-archipelago", name: "Salvage Archipelago beach", region: "Island beaches", location: "Southwest of Lanar Island, near Chocobo's Lagoon" },
  { id: "palmnell-island", name: "Palmnell Island beach", region: "Island beaches", location: "Island that contains Chocobo's Lagoon" },
] as const;

export const chocoboBeachObjectivePrefix = "disc-4.return-to-gaia.chocobo-beach";

export const chocoboBeachObjectiveId = (locationId: string) => `${chocoboBeachObjectivePrefix}.${locationId}`;

export const chocoboBeachObjectiveIds = chocoboBeachLocations.map(({ id }) => chocoboBeachObjectiveId(id));

export const chocographCatalogSourceIds = [
  "gamefaqs-chocobo-hot-cold-71891",
  "jegged-chocographs",
  "gamerguides-chocograph-locations",
  "rpgsite-ffix-chocograph-pieces",
] as const;

export const chocographMapObjectivePrefix = "disc-3.aerial-exploration.chocograph-map";
export const chocographMapObjectiveId = (number: number) => number === 5
  ? "disc-2.journey-to-outer-continent.chocograph-five"
  : `${chocographMapObjectivePrefix}-${number}`;
export const chocographPieceObjectiveId = "disc-3.aerial-exploration.chocograph-pieces";

export const chocographMaps = [
  { number: 1, slug: "streamside", name: "Streamside", digSite: "Chocobo's Forest", digAbility: "None", chapterId: "disc-1.exploring-lindblum-kingdom", treasureLocation: "King Ed Plains, on the shore where the stream meets the ocean, across the stream from Chocobo's Forest", treasureAbility: "None", mapClue: "Look for the river's mouth where it reaches the ocean.", meneHint: "Mene considers this one easy to spot.", rewardAbility: null },
  { number: 2, slug: "between-mountains", name: "Between Mountains", digSite: "Chocobo's Forest", digAbility: "None", chapterId: "disc-1.exploring-lindblum-kingdom", treasureLocation: "Eunorus Plains, northwest of Lindblum, between two mountains", treasureAbility: "None", mapClue: "Check the ocean-facing mountains on the Mist Continent's southwest side.", meneHint: "Try exploring a place you do not usually visit.", rewardAbility: null },
  { number: 3, slug: "uncultivated-land", name: "Uncultivated Land", digSite: "Chocobo's Forest", digAbility: "None", chapterId: "disc-1.exploring-lindblum-kingdom", treasureLocation: "Gunitas Basin near Evil Forest", treasureAbility: "Field (default Choco only — no Reef, Mountain, Ocean, or Sky upgrade required; reach Gunitas Basin on foot or once transport reaches the shore)", mapClue: "The treasure lies near a river, though the search may take work.", meneHint: "Mene suggests returning to this one later.", rewardAbility: null },
  { number: 4, slug: "healing-shore", name: "Healing Shore", digSite: "Chocobo's Forest", digAbility: "None", chapterId: "disc-1.exploring-lindblum-kingdom", treasureLocation: "Metalark Shores, along the shoreline west of Cleyra", treasureAbility: "None", mapClue: "Find the beach near the windy city.", meneHint: "Mene reminds you to call Choco before searching.", rewardAbility: "Reef" },
  { number: 5, slug: "abandoned-beach", name: "Abandoned Beach", digSite: "Chocobo's Forest", digAbility: "None", chapterId: "disc-1.exploring-lindblum-kingdom", treasureLocation: "Gegalrish Shores near the large forest on the Outer Continent", treasureAbility: "None", mapClue: "Look for a broad beach near a dying forest.", meneHint: "Mene says other continents hold treasure too.", rewardAbility: null },
  { number: 6, slug: "cold-field", name: "Cold Field", digSite: "Chocobo's Forest", digAbility: "None", chapterId: "disc-1.exploring-lindblum-kingdom", treasureLocation: "Quelmiera Shores on the Lost Continent, near the southwestern beach", treasureAbility: "Field (default Choco only — no Reef, Mountain, Ocean, or Sky upgrade required once you land on the Lost Continent)", mapClue: "Search the cold region of the Lost Continent.", meneHint: "Mene hints that a different mount can reach it.", rewardAbility: null },
  { number: 7, slug: "forgotten-lagoon", name: "Forgotten Lagoon", digSite: "Chocobo's Lagoon", digAbility: "Reef", chapterId: "disc-1.journey-to-burmecia", treasureLocation: "From the Lost Continent, travel south past Shimmering Island to the island near the treasure", treasureAbility: "Reef", mapClue: "Explore the icy water south of the Lost Continent.", meneHint: "Mene points toward treasure in shallow water.", rewardAbility: null },
  { number: 8, slug: "faraway-lagoon", name: "Faraway Lagoon", digSite: "Chocobo's Forest", digAbility: "None", chapterId: "disc-1.exploring-lindblum-kingdom", treasureLocation: "Western waters of the Forgotten Continent, reached by following the reef past the peninsula near Ipsen's Castle", treasureAbility: "Reef", mapClue: "Follow the long reef toward the far side of the Forgotten Continent.", meneHint: "Mene says a more developed Choco can travel farther.", rewardAbility: null },
  { number: 9, slug: "abandoned-lagoon", name: "Abandoned Lagoon", digSite: "Chocobo's Lagoon", digAbility: "None", chapterId: "disc-1.journey-to-burmecia", treasureLocation: "Land on the south-central Outer Continent beach, go north to the Chocobo tracks, then follow the nearby reef west; available on Disc III or later", treasureAbility: "Reef", mapClue: "A submerged cache lies near a peninsula on the Outer Continent's south side.", meneHint: "Start from a small beach, then search the reef.", rewardAbility: null },
  { number: 10, slug: "birds-eye-lagoon", name: "Bird's-Eye Lagoon", digSite: "Chocobo's Forest", digAbility: "None", chapterId: "disc-1.exploring-lindblum-kingdom", treasureLocation: "Tuhanda Shores, north-northeast of Lindblum and west of Qu's Marsh", treasureAbility: "Reef", mapClue: "Check the small islands around the Mist Continent.", meneHint: "Mene suggests changing the camera view with R2.", rewardAbility: null },
  { number: 11, slug: "small-beach", name: "Small Beach", digSite: "Chocobo's Forest", digAbility: "None", chapterId: "disc-1.exploring-lindblum-kingdom", treasureLocation: "Lanshake Island, south of the Mist Continent and southwest of Lindblum Plateau; approach at sea level", treasureAbility: "Reef", mapClue: "Look for a beach on a small island.", meneHint: "Mene says this quiet island is a favorite place.", rewardAbility: null },
  { number: 12, slug: "dawn-lagoon", name: "Dawn Lagoon", digSite: "Chocobo's Lagoon", digAbility: "Reef", chapterId: "disc-1.journey-to-burmecia", treasureLocation: "Bay south of Treno", treasureAbility: "Reef", mapClue: "Search near the city where night never ends.", meneHint: "Mene points toward the city of wealthy residents.", rewardAbility: "Mountain" },
  { number: 13, slug: "forbidden-forest", name: "Forbidden Forest", digSite: "Chocobo's Forest", digAbility: "Mountain", chapterId: "disc-1.journey-to-burmecia", treasureLocation: "Steep circular valley near Dali on the Mist Continent", treasureAbility: "Mountain", mapClue: "Find the forest where several mountain ranges meet.", meneHint: "Cross a high mountain to reach it.", rewardAbility: null },
  { number: 14, slug: "green-plains", name: "Green Plains", digSite: "Chocobo's Forest", digAbility: "Mountain", chapterId: "disc-1.journey-to-burmecia", treasureLocation: "Togull Beach in the northern Mist Continent mountains", treasureAbility: "Mountain", mapClue: "Look for treasure on the Mist Continent's high plains.", meneHint: "High plains are grasslands at a higher elevation.", rewardAbility: "Ocean" },
  { number: 15, slug: "dusk-plains", name: "Dusk Plains", digSite: "Chocobo's Lagoon", digAbility: "Reef", chapterId: "disc-1.journey-to-burmecia", treasureLocation: "Seaways Canyon on the Forgotten Continent, southwest of Oeilvert", treasureAbility: "Mountain", mapClue: "Find the place on the Forgotten Continent where dusk lingers.", meneHint: "Mene says this part of the continent stays at dusk.", rewardAbility: null },
  { number: 16, slug: "forgotten-plains", name: "Forgotten Plains", digSite: "Chocobo's Forest", digAbility: "Mountain", chapterId: "disc-1.journey-to-burmecia", treasureLocation: "Yuanshao Peninsula on the Forgotten Continent, on the tiered plateau near Ipsen's Castle", treasureAbility: "Mountain", mapClue: "A long peninsula points toward the treasure.", meneHint: "Look for a weathered plateau.", rewardAbility: null },
  { number: 17, slug: "sea-at-dusk", name: "Sea at Dusk", digSite: "Chocobo's Lagoon", digAbility: "Ocean", chapterId: "disc-1.journey-to-burmecia", treasureLocation: "Eastern Forgotten Continent coastline, near the peninsula northeast of Oeilvert", treasureAbility: "Ocean", mapClue: "Search deeper water along the Forgotten Continent.", meneHint: "Mene points you toward the open ocean.", rewardAbility: null },
  { number: 18, slug: "ocean", name: "Ocean", digSite: "Chocobo's Lagoon", digAbility: "Ocean", chapterId: "disc-1.journey-to-burmecia", treasureLocation: "Off the coast of the long island west of the Forgotten Continent", treasureAbility: "Ocean", mapClue: "Look carefully for a small reef.", meneHint: "Call Choco near the reef to search.", rewardAbility: null },
  { number: 19, slug: "cold-lagoon", name: "Cold Lagoon", digSite: "Chocobo's Forest", digAbility: "Mountain", chapterId: "disc-1.journey-to-burmecia", treasureLocation: "Inlet on the northwestern side of the Lost Continent", treasureAbility: "Ocean", mapClue: "Check the intricate cove in the cold Lost Continent waters.", meneHint: "Mene questions why anyone hid treasure there.", rewardAbility: null },
  { number: 20, slug: "mist-ocean", name: "Mist Ocean", digSite: "Unlocked by collecting all six Chocograph Pieces", digAbility: "All six Chocograph Pieces", chapterId: "disc-3.aerial-exploration", treasureLocation: "Northeastern Mist Continent coast near Edgecry Coast", treasureAbility: "Ocean", mapClue: "Search the small islands off the Mist Continent's northeast coast.", meneHint: "Mene recommends persistence at the digging sites.", rewardAbility: "Sky" },
  { number: 21, slug: "outer-island", name: "Outer Island", digSite: "Chocobo's Air Garden", digAbility: "Sky", chapterId: "disc-3.aerial-exploration", treasureLocation: "Korua Island, east of the Outer Continent", treasureAbility: "Sky", mapClue: "Find the small island east of the Outer Continent.", meneHint: "Mene warns that the treasure is high above the ground.", rewardAbility: null },
  { number: 22, slug: "outer-island-2", name: "Outer Island 2", digSite: "Chocobo's Lagoon", digAbility: "Ocean", chapterId: "disc-1.journey-to-burmecia", treasureLocation: "Likanmak Island, north of the east-central Outer Continent", treasureAbility: "Sky", mapClue: "Look for an island with a desert nearby.", meneHint: "Mene hints that the island is hard to approach from open water.", rewardAbility: null },
  { number: 23, slug: "fairy-island", name: "Fairy Island", digSite: "Chocobo's Air Garden", digAbility: "Sky", chapterId: "disc-3.aerial-exploration", treasureLocation: "Vile Island, southwest of the Outer Continent", treasureAbility: "Sky", mapClue: "Search the island with a mountain in its center.", meneHint: "Mene says Choco can now reach places that were out of bounds.", rewardAbility: null },
  { number: 24, slug: "forgotten-island", name: "Forgotten Island", digSite: "Chocobo's Air Garden", digAbility: "Sky", chapterId: "disc-3.aerial-exploration", treasureLocation: "Pilkiras Island, north of the northeastern corner of the Forgotten Continent", treasureAbility: "Sky", mapClue: "Find the strangely shaped island north of the Forgotten Continent.", meneHint: "Mene says the island should be recognizable by now.", rewardAbility: null },
] as const;

export const chocographPieceAcquisitionWindows = [
  { id: "first-two", quantity: 2, chapterId: "disc-1.exploring-lindblum-kingdom", location: "Chocobo's Forest", condition: "After digging up the first Chocograph, Stone With Patterns (Streamside), the first two pieces can appear in the Forest." },
  { id: "third", quantity: 1, chapterId: "disc-3.aerial-exploration", location: "Chocobo's Forest or Chocobo's Lagoon", condition: "Available on Disc III or later; this piece can be excavated at either site, but only once." },
  { id: "fourth", quantity: 1, chapterId: "disc-3.aerial-exploration", location: "Chocobo's Lagoon", condition: "Available on Disc III or later; this piece is exclusive to the Lagoon." },
  { id: "last-two", quantity: 2, chapterId: "disc-3.aerial-exploration", location: "Chocobo's Lagoon", condition: "Both remaining pieces appear only after Mount Gulug is completed." },
] as const;
