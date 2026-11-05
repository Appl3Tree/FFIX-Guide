import type { GameObjective } from "./guide.ts";

export type TetraMasterCard = {
  id: string;
  number: number;
  name: string;
  objectiveId: string;
  sourceIds: string[];
  firstListedOpportunity: {
    summary: string;
    availability: string;
    sourceId: string;
  };
  additionalOpportunities?: Array<{
    summary: string;
    availability: string;
    sourceId: string;
  }>;
  sourceAliases?: Array<{ name: string; sourceId: string }>;
  missableIds?: string[];
};

export const tetraMasterCardSourceIds = [
  "gamefaqs-card-locations-24067",
  "rpgclassics-tetra-master",
  "gamefaqs-tetra-master-71891",
] as const;

const cardNames = [
  "Goblin",
  "Fang",
  "Skeleton",
  "Flan",
  "Zaghnol",
  "Lizard Man",
  "Zombie",
  "Bomb",
  "Ironite",
  "Sahagin",
  "Yeti",
  "Mimic",
  "Wyerd",
  "Mandragora",
  "Crawler",
  "Sand Scorpion",
  "Nymph",
  "Sand Golem",
  "Zuu",
  "Dragonfly",
  "Carrion Worm",
  "Cerberus",
  "Antlion",
  "Cactuar",
  "Gimme Cat",
  "Ragtimer",
  "Hedgehog Pie",
  "Ralvuimahgo",
  "Ochu",
  "Troll",
  "Blazer Beetle",
  "Abomination",
  "Zemzelett",
  "Stroper",
  "Tantarian",
  "Grand Dragon",
  "Feather Circle",
  "Hecteyes",
  "Ogre",
  "Armstrong",
  "Ash",
  "Wraith",
  "Gargoyle",
  "Vepal",
  "Grimlock",
  "Tonberry",
  "Veteran",
  "Garuda",
  "Malboro",
  "Mover",
  "Abadon",
  "Behemoth",
  "Iron Man",
  "Nova Dragon",
  "Ozma",
  "Hades",
  "Holy",
  "Meteor",
  "Flare",
  "Shiva",
  "Ifrit",
  "Ramuh",
  "Atomos",
  "Odin",
  "Leviathan",
  "Bahamut",
  "Ark",
  "Fenrir",
  "Madeen",
  "Alexander",
  "Excalibur II",
  "Ultima Weapon",
  "Masamune",
  "Elixir",
  "Dark Matter",
  "Ribbon",
  "Tiger Racket",
  "Save the Queen",
  "Genji",
  "Mythril Sword",
  "Blue Narciss",
  "Hilda Garde 3",
  "Invincible",
  "Cargo Ship",
  "Hilda Garde 1",
  "Red Rose",
  "Theater Ship",
  "Viltgance",
  "Chocobo",
  "Fat Chocobo",
  "Mog",
  "Frog",
  "Oglop",
  "Alexandria",
  "Lindblum",
  "Two Moons",
  "Gargant",
  "Namingway",
  "Boco",
  "Airship",
] as const;

// This is the first entry in each card section of the linked PlayStation FAQ.
// It preserves source order; some entries are source notes rather than acquisition routes.
// The crosswalk is not a complete list or a live availability check outside covered card sections.
const firstListedOpportunities: Array<{ summary: string; availability: string }> = [
  { summary: "Floor pickup at Alexandria/Main Street", availability: "Disc 1" },
  { summary: "Win from Man at Alexandria/Main Street", availability: "Disc 1" },
  { summary: "Win from Noble Lady at Alexandria/Main Street", availability: "Disc 1" },
  { summary: "Win from Noble Lady at Alexandria/Main Street", availability: "Disc 1" },
  { summary: "Win from Noble Lady at Alexandria/Main Street", availability: "Disc 1" },
  { summary: "Floor pickup at Alexandria/Main Street", availability: "Disc 1" },
  { summary: "Floor pickup at Alexandria/Main Street", availability: "Disc 1" },
  { summary: "Win from Man at Alexandria/Main Street", availability: "Disc 1" },
  { summary: "Win from Male Red Mage at Alexandria/Pub", availability: "Disc 1" },
  { summary: "Floor pickup at Alexandria/Main Street", availability: "Disc 1" },
  { summary: "Win from Alleyway Jack at Alexandria/Pub", availability: "Disc 1" },
  { summary: "Win from Marsha at Lindblum/Main Street", availability: "Disc 1" },
  { summary: "Win from Wimpy Guy at Lindblum/Shopping Area", availability: "Disc 1" },
  { summary: "Win from Marian at Lindblum/T.D Station", availability: "Disc 1" },
  { summary: "Win from Worker at Summit Station/Rest Stop", availability: "Disc 2" },
  { summary: "Win from Man at Alexandria/Main Street", availability: "Disc 1" },
  { summary: "Win from Male Red Mage at Alexandria/Pub", availability: "Disc 1" },
  { summary: "Win from Noble Lady at Alexandria/Main Street", availability: "Disc 1" },
  { summary: "Win from Alleyway Jack at Alexandria/Pub", availability: "Disc 1" },
  { summary: "Win from Marsha at Lindblum/Main Street", availability: "Disc 1" },
  { summary: "Win from Man at Alexandria/Main Street", availability: "Disc 1" },
  { summary: "Win from Male Red Mage at Alexandria/Pub", availability: "Disc 1" },
  { summary: "Win from Noble Lady at Alexandria/Main Street", availability: "Disc 1" },
  { summary: "Reach 50 skips at Alexandria/Square or Steeple", availability: "Disc 1/3/4" },
  { summary: "Win from Marsha at Lindblum/Main Street", availability: "Disc 1" },
  { summary: "Win from Wimpy Guy at Lindblum/Shopping Area", availability: "Disc 1" },
  { summary: "Win from Marian at Lindblum/T.D Station", availability: "Disc 1" },
  { summary: "Win from Worker at Summit Station/Rest Stop", availability: "Disc 2" },
  { summary: "Win from Carpenter at Treno/Slums", availability: "Disc 2-4" },
  { summary: "Win from Mario at Treno/Slums", availability: "Disc 2" },
  { summary: "Win from Man at Alexandria/Main Street", availability: "Disc 1" },
  { summary: "Win from Male Red Mage at Alexandria/Pub", availability: "Disc 1" },
  { summary: "Win from Noble Lady at Alexandria/Main Street", availability: "Disc 1" },
  { summary: "Win from Alleyway Jack at Alexandria/Pub", availability: "Disc 1" },
  { summary: "Win from Marsha at Lindblum/Main Street", availability: "Disc 1" },
  { summary: "Win from Wimpy Guy at Lindblum/Shopping Area", availability: "Disc 1" },
  { summary: "Win from Marian at Lindblum/T.D Station", availability: "Disc 1" },
  { summary: "Win from Worker at Summit Station/Rest Stop", availability: "Disc 2" },
  { summary: "Win from Carpenter at Treno/Slums", availability: "Disc 2-4" },
  { summary: "Win from Mario at Treno/Slums", availability: "Disc 2" },
  { summary: "Win from Thug at Treno/Gate", availability: "Disc 2-4" },
  { summary: "Win from Thug+ at Treno/Gate", availability: "Disc 2-4" },
  { summary: "Win from Noblewoman at Treno/Gate", availability: "Disc 2-4" },
  { summary: "Win from Treasure Hunter at Fossil Roo/Cavern", availability: "Disc 2" },
  { summary: "Win from Wendy Grocer at Conde Petie/Item Shop", availability: "Disc 2-3" },
  { summary: "Defeat the Griffin at Treno/Weapon Shop", availability: "Disc 2" },
  { summary: "Win from Barbara Gibgab at Conde Petie/Inn", availability: "Disc 2-3" },
  { summary: "Win from Nikolai at Alexandria/Main Street", availability: "Disc 3" },
  { summary: "Win from Ovenmeister at Alexandria/Main Street", availability: "Disc 3-4" },
  { summary: "Win from Black Mage No.33 at Mage Village/Water Mill", availability: "Disc 4" },
  { summary: "Win from Lucious Ellie at Treno/Card Stadium", availability: "Disc 3" },
  { summary: "Win from Card Freak Cil at Treno/Card Stadium", availability: "Disc 3" },
  { summary: "Chocograph 15 treasure at Dusk Plains", availability: "Disc 3-4" },
  { summary: "Race Hippaul to level 60 at Alexandria/Main Street", availability: "Disc 3" },
  { summary: "Receive from Mene after defeating Ozma at Chocobo's Air Garden", availability: "Disc 3-4" },
  { summary: "Win from Master Phantom at Memoria/Stairs of Time", availability: "Disc 4" },
  { summary: "Win from I.D Engineer at Lindblum/B.D Station", availability: "Disc 3-4" },
  { summary: "Given by the Sales Clerk at Daguerreo/2nd Floor", availability: "Disc 3-4" },
  { summary: "Win from Card Freak at Lindblum/Station Area", availability: "Disc 3-4" },
  { summary: "Ring the bell at Alexandria/Steeple before going to Treno", availability: "Disc 3" },
  { summary: "Win from Card Freak Cil at Treno/Card Stadium", availability: "Disc 3" },
  { summary: "Ring the bell at Alexandria/Steeple before going to Treno", availability: "Disc 3" },
  { summary: "Win from Lucious Ellie at Treno/Card Stadium", availability: "Disc 3" },
  { summary: "Mountain Crack near Oeilvert", availability: "Disc 3-4" },
  { summary: "Win from Genome at Mage Village/Inn", availability: "Disc 4" },
  { summary: "Win from Eidolon Master Leyra at Treno/Card Stadium", availability: "Disc 4" },
  { summary: "Chocograph 24 treasure at Forgotten Island", availability: "Disc 3-4" },
  { summary: "Win from Olivier at Lindblum/Shopping Area", availability: "Disc 3-4" },
  { summary: "Win from Weaponsmith at Daguerreo/Left Hall", availability: "Disc 3-4" },
  { summary: "Chocograph 18 treasure at Ocean", availability: "Disc 3-4" },
  { summary: "Win from Weapon Master Hunt at Treno/Card Stadium", availability: "Disc 4" },
  { summary: "Win from Black Mage No.44 at Mage Village/Pond", availability: "Disc 4" },
  { summary: "Chocograph 17 treasure at Sea at Dusk", availability: "Disc 3-4" },
  { summary: "Chest at South Gate/Bohden Gate", availability: "Disc 3" },
  { summary: "Chocograph 23 treasure at Fairy Island", availability: "Disc 3-4" },
  { summary: "Race Hippaul to level 50 at Alexandria/Main Street", availability: "Disc 3" },
  { summary: "Reach 300 skips at Alexandria/Square or Steeple", availability: "Disc 1/3/4" },
  { summary: "Listed by the FAQ at Tot's Treno residence (tagged '[no cards]')", availability: "Disc 3" },
  { summary: "Reach 100 skips at Alexandria/Square or Steeple", availability: "Disc 1/3/4" },
  { summary: "Win from Mario during Treno's card tournament", availability: "Disc 3" },
  { summary: "Dive Spot south of the Forgotten Continent", availability: "Disc 3-4" },
  { summary: "Chocograph 22 treasure at Outer Island 2", availability: "Disc 3-4" },
  { summary: "Dive Spot at Shimmering Island", availability: "Disc 4" },
  { summary: "Chocograph 3 treasure at Uncultivated Land", availability: "Disc 3-4" },
  { summary: "Mountain Crack north of Oeilvert", availability: "Disc 3-4" },
  { summary: "Dive Spot below Quan's Dwelling", availability: "Disc 3-4" },
  { summary: "Let Vivi win the Festival of the Hunt at Lindblum", availability: "Disc 1" },
  { summary: "Exchange 1,800 Hot & Cold points", availability: "Disc 1-4" },
  { summary: "Win from Fat Chocobo at Chocobo's Paradise", availability: "Disc 3-4" },
  { summary: "Win from Fat Chocobo at Chocobo's Paradise", availability: "Disc 3-4" },
  { summary: "Win from Rare Phantom at Memoria/Time Warp", availability: "Disc 4" },
  { summary: "Win from Robert Dogherder at Conde Petie/Pathway", availability: "Disc 2-3" },
  { summary: "Give Brian Rootrunner an Oglop at Conde Petie/Corridor", availability: "Disc 2-3" },
  { summary: "Reach 200 skips at Alexandria/Square or Steeple", availability: "Disc 1/3/4" },
  { summary: "Check the rubble at the back of Lindblum/Shopping Area", availability: "Disc 2" },
  { summary: "Win from Lucious Ellie at Treno/Card Stadium", availability: "Disc 3" },
  { summary: "Win from the Immigrant from Lindblum at Alexandria/Main Street", availability: "Disc 3-4" },
  { summary: "Win from Mario during Treno's card tournament", availability: "Disc 3" },
  { summary: "Win from Fat Chocobo at Chocobo's Paradise", availability: "Disc 3-4" },
  { summary: "Mountain Crack on the Lost Continent", availability: "Disc 3-4" },
];

const cardSourceAliases: Record<number, Array<{ name: string; sourceId: string }>> = {
  26: [{ name: "Ragtime Mouse", sourceId: "gamefaqs-card-locations-24067" }],
  28: [
    { name: "Ralvuimago", sourceId: "gamefaqs-card-locations-24067" },
    { name: "Raluimahgo", sourceId: "gamefaqs-tetra-master-71891" },
  ],
};

const cardFaqRoutes = (routeText: string): NonNullable<TetraMasterCard["additionalOpportunities"]> =>
  routeText.trim().split("\n").map((line) => {
    const separator = line.lastIndexOf(" :: ");
    return {
      summary: line.slice(0, separator),
      availability: line.slice(separator + 4),
      sourceId: "gamefaqs-card-locations-24067",
    };
  });

const additionalCardOpportunities: Record<number, NonNullable<TetraMasterCard["additionalOpportunities"]>> = {
  1: cardFaqRoutes(`
Win from Noble Lady at Alexandria/Main Street :: Disc 1
Win from Noble Lord at Alexandria/Main Street :: Disc 1
Win from Nikolai at Alexandria/Main Street :: Disc 1
Win from Man at Alexandria/Main Street :: Disc 1
Win from Old Man at Alexandria/Residence :: Disc 1
Win from Alleyway Jack at Alexandria/Pub :: Disc 1
Win from Male Red Mage at Alexandria/Pub :: Disc 1
Win from Maggie at Alexandria/Pub :: Disc 1
Win from Dante the Signmaker at Alexandria/Pub :: Disc 1
Win from Ashley at Alexandria/Pub :: Disc 1
Win from Mick at Alexandria/Main Street :: Disc 1
Win from Doug at Alexandria/Item Shop :: Disc 1
Given by Ticketmaster at Alexandria/Square :: Disc 1
Win from Honourable Lord at Alexandria/Square :: Disc 1
Win from Honourable Lady at Alexandria/Square :: Disc 1
Win from Florist at Alexandria/Square :: Disc 1
Win from Synthesist at Alexandria/Synthesist :: Disc 1
Win from Synthesist Wife at Alexandria/Synthesist :: Disc 1
Win from Shopkeeper at Alexandria/Wpn. Shop :: Disc 1
Win from Ryan at Alexandria/Wpn. Shop :: Disc 1
Win from Fishman at Alexandria/Inn :: Disc 1
Win from Hippolady at Alexandria/Inn :: Disc 1
Win from Hippaul at Alexandria/Inn :: Disc 1
Win from Iila at Alexandria/Residence :: Disc 1
Win from Boatman at Alexandria/By the Steeple :: Disc 1
Win from Retired Boatman at Alexandria/By the Steeple :: Disc 1
Win from Tom at Alexandria/By the Steeple :: Disc 1
Receive by ringing the bell at Alexandria/Steeple :: Disc 1/3
Win from Shopkeeper Eve at Dali/Wpn. Shop :: Disc 1-3
Win from Morrid at Observatory/Shack :: Disc 1-2
Win from Gus at Lindblum/Square :: Disc 1
Win from Lilian at Lindblum/The Doom Pub :: Disc 1
Win from Tim at Lindblum/Station Area :: Disc 1
Win from Thomas at Lindblum/Station Area :: Disc 1
Win from Rita at Lindblum/Station Area :: Disc 1
Win from Member No.56 at Lindblum/Theatre Ave :: Disc 1
Win from Member No.29 at Lindblum/Theatre Ave :: Disc 1
Win from Adventurer at Treno/Bishop's House :: Disc 2-4
Win from Nobleman at Treno/Bishop's House :: Disc 2-4
Win from Young Nobleman at Treno/Bishop's House :: Disc 2-4
Win from Noblewoman at Treno/Bishop's House :: Disc 2-4
Win from Old Man at Treno/Knight's House :: Disc 2-4
Win from Female Adventurer at Treno/Queen's House :: Disc 2-4
Win from Bandit at Treno/Queen's House :: Disc 2-4
Win from Father at Treno/Card Stadium :: Disc 2-4
Buy from Card Sellar at Treno/Card Stadium :: Disc 2-4
Win from Michelle at Alexandria/Main Street :: Disc 3
Win from Old Lady at Alexandria/Main Street :: Disc 3
Win from Benero at Alexandria/Wpn. Shop :: Disc 3
Win from Zenero at Alexandria/Wpn. Shop :: Disc 3
Win from Trude at Dali/Windmill 1F :: Disc 4
32/256 source-reported card drop from Goblin :: Disc 1/3/4
32/256 source-reported card drop from Prison Cage :: Disc 1
32/256 source-reported card drop from Python :: Disc 1-4
32/256 source-reported card drop from Vice :: Disc 1-4
`),
  2: cardFaqRoutes(`
Found in a draw at Alexandria/Residence :: Disc 1
Win from Male Red Mage at Alexandria/Pub :: Disc 1
Win from Maggie at Alexandria/Pub :: Disc 1
Win from Dante the Signmaker at Alexandria/Pub :: Disc 1
Win from Ashley at Alexandria/Pub :: Disc 1
Win from Mick at Alexandria/Main Street :: Disc 1
Given by Ticketmaster at Alexandria/Square :: Disc 1
Win from Honourable Lord at Alexandria/Square :: Disc 1
Win from Honourable Lady at Alexandria/Square :: Disc 1
Win from Florist at Alexandria/Square :: Disc 1
Win from Synthesist at Alexandria/Synthesist :: Disc 1
Win from Synthesist Wife at Alexandria/Synthesist :: Disc 1
Win from Fishman at Alexandria/Inn :: Disc 1
Win from Hippolady at Alexandria/Inn :: Disc 1
Win from Boatman at Alexandria/By the Steeple :: Disc 1
Win from Retired Boatman at Alexandria/By the Steeple :: Disc 1
Win from Tom at Alexandria/By the Steeple :: Disc 1
Receive by ringing the bell at Alexandria/Steeple :: Disc 1/3
Win from Marsha at Lindblum/Main Street :: Disc 1
Win from Wimpy Guy at Lindblum/Shopping Area :: Disc 1
Win from Female Red Mage at Lindblum/Shopping Area :: Disc 1
Win from Card Freak Gon at Lindblum/Residence :: Disc 1-4
Win from Lady with an Apron at Lindblum/Church Street :: Disc 1
Win from Yaup at Lindblum/Church :: Disc 1
Win from Old Margaret at Lindblum/B.D Station :: Disc 1
Win from Tim at Lindblum/Station Area :: Disc 1
Win from Thomas at Lindblum/Station Area :: Disc 1
Win from Rita at Lindblum/Station Area :: Disc 1
Win from Member No.56 at Lindblum/Theatre Ave :: Disc 1
Win from Member No.29 at Lindblum/Theatre Ave :: Disc 1
Win from Adventurer at Treno/Bishop's House :: Disc 2-4
Win from Nobleman at Treno/Bishop's House :: Disc 2-4
Win from Young Nobleman at Treno/Bishop's House :: Disc 2-4
Win from Noblewoman at Treno/Bishop's House :: Disc 2-4
Win from Drunk at Treno/Knight's House :: Disc 2-4
Win from Old Man at Treno/Knight's House :: Disc 2-4
Win from Nobleman at Treno/King's House :: Disc 2-4
Buy from Card Sellar at Treno/Card Stadium :: Disc 2-4
Win from Michelle at Alexandria/Main Street :: Disc 3
Win from Hippolady at Alexandria/Main Street :: Disc 3
Win from Man at Alexandria/Main Street :: Disc 3
Win from Genero at Alexandria/Wpn. Shop :: Disc 3
Win from Boatman at Alexandria/By the Steeple :: Disc 3
Win from Part-Time Worker Mary at Dali/Wpn. Shop :: Disc 4
Win from Trude at Dali/Windmill 1F :: Disc 4
32/256 source-reported card drop from Dendrobium :: Disc 1
32/256 source-reported card drop from Fang :: Disc 1
32/256 source-reported card drop from Plant Spider :: Disc 1
32/256 source-reported card drop from Sealion :: Disc 1
`),
  3: cardFaqRoutes(`
Win from Noble Lord at Alexandria/Main Street :: Disc 1
Win from Nikolai at Alexandria/Main Street :: Disc 1
Win from Man at Alexandria/Main Street :: Disc 1
Win from Old Man at Alexandria/Residence :: Disc 1
Win from Male Red Mage at Alexandria/Pub :: Disc 1
Win from Maggie at Alexandria/Pub :: Disc 1
Win from Dante the Signmaker at Alexandria/Pub :: Disc 1
Win from Ashley at Alexandria/Pub :: Disc 1
Win from Mick at Alexandria/Main Street :: Disc 1
Win from Doug at Alexandria/Item Shop :: Disc 1
Given by Ticketmaster at Alexandria/Square :: Disc 1
Win from Honourable Lord at Alexandria/Square :: Disc 1
Win from Honourable Lady at Alexandria/Square :: Disc 1
Win from Florist at Alexandria/Square :: Disc 1
Win from Synthesist at Alexandria/Synthesist :: Disc 1
Win from Synthesist Wife at Alexandria/Synthesist :: Disc 1
Win from Fishman at Alexandria/Inn :: Disc 1
Win from Hippolady at Alexandria/Inn :: Disc 1
Win from Iila at Alexandria/Residence :: Disc 1
Win from Boatman at Alexandria/By the Steeple :: Disc 1
Win from Retired Boatman at Alexandria/By the Steeple :: Disc 1
Win from Tom at Alexandria/By the Steeple :: Disc 1
Win from Morrid at Observatory/Shack :: Disc 1-2
Win from Tim at Lindblum/Station Area :: Disc 1
Win from Thomas at Lindblum/Station Area :: Disc 1
Win from Rita at Lindblum/Station Area :: Disc 1
Win from Member No.56 at Lindblum/Theatre Ave :: Disc 1
Win from Member No.29 at Lindblum/Theatre Ave :: Disc 1
Win from Adventurer at Treno/Bishop's House :: Disc 2-4
Win from Nobleman at Treno/Bishop's House :: Disc 2-4
Win from Young Nobleman at Treno/Bishop's House :: Disc 2-4
Win from Noblewoman at Treno/Bishop's House :: Disc 2-4
Win from Old Man at Treno/Knight's House :: Disc 2-4
Win from Female Adventurer at Treno/Queen's House :: Disc 2-4
Win from Bandit at Treno/Queen's House :: Disc 2-4
Buy from Card Sellar at Treno/Card Stadium :: Disc 2-4
Win from Michelle at Alexandria/Main Street :: Disc 3
Win from Zenero at Alexandria/Wpn. Shop :: Disc 3
Win from Trude at Dali/Windmill 1F :: Disc 4
32/256 source-reported card drop from Black Waltz 1 :: Disc 1
32/256 source-reported card drop from Ghost :: Disc 1/2/4
32/256 source-reported card drop from Mu :: Disc 1/4
32/256 source-reported card drop from Mu (Friendly) :: Disc 1-4
32/256 source-reported card drop from Skeleton :: Disc 1-4
32/256 source-reported card drop from Type A :: Disc 1
`),
  4: cardFaqRoutes(`
Win from Noble Lord at Alexandria/Main Street :: Disc 1
Win from Nikolai at Alexandria/Main Street :: Disc 1
Win from Man at Alexandria/Main Street :: Disc 1
Win from Old Man at Alexandria/Residence :: Disc 1
Found on the floor at Alexandria/Pub :: Disc 1
Win from Alleyway Jack at Alexandria/Pub :: Disc 1
Win from Male Red Mage at Alexandria/Pub :: Disc 1
Win from Maggie at Alexandria/Pub :: Disc 1
Win from Dante the Signmaker at Alexandria/Pub :: Disc 1
Win from Ashley at Alexandria/Pub :: Disc 1
Win from Mick at Alexandria/Main Street :: Disc 1
Win from Doug at Alexandria/Item Shop :: Disc 1
Win from Honourable Lord at Alexandria/Square :: Disc 1
Win from Honourable Lady at Alexandria/Square :: Disc 1
Win from Florist at Alexandria/Square :: Disc 1
Win from Synthesist at Alexandria/Synthesist :: Disc 1
Win from Synthesist Wife at Alexandria/Synthesist :: Disc 1
Win from Shopkeeper at Alexandria/Wpn. Shop :: Disc 1
Win from Ryan at Alexandria/Wpn. Shop :: Disc 1
Win from Fishman at Alexandria/Inn :: Disc 1
Win from Hippolady at Alexandria/Inn :: Disc 1
Win from Hippaul at Alexandria/Inn :: Disc 1
Win from Iila at Alexandria/Residence :: Disc 1
Win from Boatman at Alexandria/By the Steeple :: Disc 1
Win from Retired Boatman at Alexandria/By the Steeple :: Disc 1
Win from Tom at Alexandria/By the Steeple :: Disc 1
Win from Shopkeeper Eve at Dali/Wpn. Shop :: Disc 1-3
Win from Morrid at Observatory/Shack :: Disc 1-2
Win from Gus at Lindblum/Square :: Disc 1
Win from Lilian at Lindblum/The Doom Pub :: Disc 1
Win from Tim at Lindblum/Station Area :: Disc 1
Win from Thomas at Lindblum/Station Area :: Disc 1
Win from Rita at Lindblum/Station Area :: Disc 1
Win from Member No.56 at Lindblum/Theatre Ave :: Disc 1
Win from Member No.29 at Lindblum/Theatre Ave :: Disc 1
Win from Adventurer at Treno/Bishop's House :: Disc 2-4
Win from Nobleman at Treno/Bishop's House :: Disc 2-4
Win from Young Nobleman at Treno/Bishop's House :: Disc 2-4
Win from Noblewoman at Treno/Bishop's House :: Disc 2-4
Win from Old Man at Treno/Knight's House :: Disc 2-4
Win from Female Adventurer at Treno/Queen's House :: Disc 2-4
Win from Bandit at Treno/Queen's House :: Disc 2-4
Win from Father at Treno/Card Stadium :: Disc 2-4
Buy from Card Sellar at Treno/Card Stadium :: Disc 2-4
Win from Michelle at Alexandria/Main Street :: Disc 3
Win from Old Lady at Alexandria/Main Street :: Disc 3
Win from Benero at Alexandria/Wpn. Shop :: Disc 3
Win from Zenero at Alexandria/Wpn. Shop :: Disc 3
Win from Trude at Dali/Windmill 1F :: Disc 4
32/256 source-reported card drop from Cave Imp :: Disc 1
32/256 source-reported card drop from Flan :: Disc 1
32/256 source-reported card drop from Hornet :: Disc 1-4
32/256 source-reported card drop from Serpion :: Disc 1-4
32/256 source-reported card drop from Trick Sparrow :: Disc 2-4
32/256 source-reported card drop from Wyerd :: Disc 1
`),
  5: cardFaqRoutes(`
Win from Noble Lord at Alexandria/Main Street :: Disc 1
Win from Nikolai at Alexandria/Main Street :: Disc 1
Win from Old Man at Alexandria/Residence :: Disc 1
Win from Alleyway Jack at Alexandria/Pub :: Disc 1
Win from Male Red Mage at Alexandria/Pub :: Disc 1
Win from Maggie at Alexandria/Pub :: Disc 1
Win from Dante the Signmaker at Alexandria/Pub :: Disc 1
Win from Ashley at Alexandria/Pub :: Disc 1
Win from Doug at Alexandria/Item Shop :: Disc 1
Win from Florist at Alexandria/Square :: Disc 1
Win from Shopkeeper at Alexandria/Wpn. Shop :: Disc 1
Win from Ryan at Alexandria/Wpn. Shop :: Disc 1
Win from Hippaul at Alexandria/Inn :: Disc 1
Win from Iila at Alexandria/Residence :: Disc 1
Win from Boatman at Alexandria/By the Steeple :: Disc 1
Win from Retired Boatman at Alexandria/By the Steeple :: Disc 1
Win from Tom at Alexandria/By the Steeple :: Disc 1
Win from Shopkeeper Eve at Dali/Wpn. Shop :: Disc 1-3
Win from Morrid at Observatory/Shack :: Disc 1-2
Win from Marsha at Lindblum/Main Street :: Disc 1
Win from Female Red Mage at Lindblum/Shopping Area :: Disc 1
Win from Card Freak Gon at Lindblum/Residence :: Disc 1-4
Win from Old Margaret at Lindblum/B.D Station :: Disc 1
Win from Gus at Lindblum/Square :: Disc 1
Win from Lilian at Lindblum/The Doom Pub :: Disc 1
Win from Thomas at Lindblum/Station Area :: Disc 1
Win from Rita at Lindblum/Station Area :: Disc 1
Win from Member No.56 at Lindblum/Theatre Ave :: Disc 1
Win from Member No.29 at Lindblum/Theatre Ave :: Disc 1
Win from Adventurer at Treno/Bishop's House :: Disc 2-4
Win from Nobleman at Treno/Bishop's House :: Disc 2-4
Win from Drunk at Treno/Knight's House :: Disc 2-4
Win from Female Adventurer at Treno/Queen's House :: Disc 2-4
Win from Bandit at Treno/Queen's House :: Disc 2-4
Win from Father at Treno/Card Stadium :: Disc 2-4
Win from Old Lady at Alexandria/Main Street :: Disc 3
Win from Hippolady at Alexandria/Main Street :: Disc 3
Win from Genero at Alexandria/Wpn. Shop :: Disc 3
Win from Benero at Alexandria/Wpn. Shop :: Disc 3
Win from Zenero at Alexandria/Wpn. Shop :: Disc 3
Win from Part-Time Worker Mary at Dali/Wpn. Shop :: Disc 4
32/256 source-reported card drop from Black Waltz 2 :: Disc 3
32/256 source-reported card drop from Carve Spider :: Disc 1-4
32/256 source-reported card drop from Hedgehog Pie :: Disc 1-4
32/256 source-reported card drop from Ladybird (Friendly) :: Disc 2-4
32/256 source-reported card drop from Zaghnol :: Disc 2-4
`),
  6: cardFaqRoutes(`
Win from Noble Lady at Alexandria/Main Street :: Disc 1
Win from Noble Lord at Alexandria/Main Street :: Disc 1
Win from Nikolai at Alexandria/Main Street :: Disc 1
Win from Old Man at Alexandria/Residence :: Disc 1
Win from Alleyway Jack at Alexandria/Pub :: Disc 1
Win from Doug at Alexandria/Item Shop :: Disc 1
Win from Shopkeeper at Alexandria/Wpn. Shop :: Disc 1
Win from Ryan at Alexandria/Wpn. Shop :: Disc 1
Win from Hippaul at Alexandria/Inn :: Disc 1
Win from Iila at Alexandria/Residence :: Disc 1
Win from Shopkeeper Eve at Dali/Wpn. Shop :: Disc 1-3
Win from Morrid at Observatory/Shack :: Disc 1-2
Win from Marsha at Lindblum/Main Street :: Disc 1
Win from Wimpy Guy at Lindblum/Shopping Area :: Disc 1
Win from Female Red Mage at Lindblum/Shopping Area :: Disc 1
Win from Card Freak Gon at Lindblum/Residence :: Disc 1-4
Win from Lady with an Apron at Lindblum/Church Street :: Disc 1
Win from Yaup at Lindblum/Church :: Disc 1
Win from Old Margaret at Lindblum/B.D Station :: Disc 1
Win from Gus at Lindblum/Square :: Disc 1
Win from Lilian at Lindblum/The Doom Pub :: Disc 1
Win from Drunk at Treno/Knight's House :: Disc 2-4
Win from Female Adventurer at Treno/Queen's House :: Disc 2-4
Win from Bandit at Treno/Queen's House :: Disc 2-4
Win from Nobleman at Treno/King's House :: Disc 2-4
Win from Father at Treno/Card Stadium :: Disc 2-4
Win from Old Lady at Alexandria/Main Street :: Disc 3
Win from Hippolady at Alexandria/Main Street :: Disc 3
Win from Man at Alexandria/Main Street :: Disc 3
Win from Genero at Alexandria/Wpn. Shop :: Disc 3
Win from Benero at Alexandria/Wpn. Shop :: Disc 3
Win from Zenero at Alexandria/Wpn. Shop :: Disc 3
Win from Boatman at Alexandria/By the Steeple :: Disc 3
Win from Part-Time Worker Mary at Dali/Wpn. Shop :: Disc 4
32/256 source-reported card drop from Basilisk :: Disc 1-4
32/256 source-reported card drop from Ladybird :: Disc 1/2/4
32/256 source-reported card drop from Lizard Man :: Disc 1-4
`),
  7: cardFaqRoutes(`
Win from Alleyway Jack at Alexandria/Pub :: Disc 1
Win from Shopkeeper at Alexandria/Wpn. Shop :: Disc 1
Win from Ryan at Alexandria/Wpn. Shop :: Disc 1
Win from Hippaul at Alexandria/Inn :: Disc 1
Win from Shopkeeper Eve at Dali/Wpn. Shop :: Disc 1-3
Win from Marsha at Lindblum/Main Street :: Disc 1
Win from Wimpy Guy at Lindblum/Shopping Area :: Disc 1
Win from Female Red Mage at Lindblum/Shopping Area :: Disc 1
Win from Card Freak Gon at Lindblum/Residence :: Disc 1-4
Win from Lady with an Apron at Lindblum/Church Street :: Disc 1
Win from Yaup at Lindblum/Church :: Disc 1
Win from Old Margaret at Lindblum/B.D Station :: Disc 1
Win from Gus at Lindblum/Square :: Disc 1
Win from Lilian at Lindblum/The Doom Pub :: Disc 1
Win from Marian at Lindblum/T.D Station :: Disc 1
Win from Attendant at Lindblum/T.D Station :: Disc 1/3/4
Win from Pigeon Lover at Lindblum/Station Area :: Disc 1
Win from Aspiring Artist Michael at Lindblum/Studio :: Disc 1/3/4
Win from Drunk at Treno/Knight's House :: Disc 2-4
Win from Nobleman at Treno/King's House :: Disc 2-4
Win from Noblewoman at Treno/King's House :: Disc 2-4
Win from Father at Treno/Card Stadium :: Disc 2-4
Win from Old Lady at Alexandria/Main Street :: Disc 3
Win from Hippolady at Alexandria/Main Street :: Disc 3
Win from Man at Alexandria/Main Street :: Disc 3
Win from Old Man at Alexandria/Main Street :: Disc 3
Win from Genero at Alexandria/Wpn. Shop :: Disc 3
Win from Benero at Alexandria/Wpn. Shop :: Disc 3
Win from Retired Boatman at Alexandria/By the Steeple :: Disc 3
Win from Boatman at Alexandria/By the Steeple :: Disc 3
Win from Field Chocobo at Chocobo's Paradise :: Disc 3-4
Win from Part-Time Worker Mary at Dali/Wpn. Shop :: Disc 4
32/256 source-reported card drop from Lamia :: Disc 1-4
32/256 source-reported card drop from Zombie :: Disc 2-4
`),
  8: cardFaqRoutes(`
Win from Mick at Alexandria/Main Street :: Disc 1
Win from Honourable Lord at Alexandria/Square :: Disc 1
Win from Honourable Lady at Alexandria/Square :: Disc 1
Win from Synthesist at Alexandria/Synthesist :: Disc 1
Win from Synthesist Wife at Alexandria/Synthesist :: Disc 1
Win from Fishman at Alexandria/Inn :: Disc 1
Win from Hippolady at Alexandria/Inn :: Disc 1
Receive from Tom for helping him at Alexandria/By the Steeple :: Disc 1
Win from Marsha at Lindblum/Main Street :: Disc 1
Win from Wimpy Guy at Lindblum/Shopping Area :: Disc 1
Win from Female Red Mage at Lindblum/Shopping Area :: Disc 1
Win from Card Freak Gon at Lindblum/Residence :: Disc 1-4
Win from Lady with an Apron at Lindblum/Church Street :: Disc 1
Win from Yaup at Lindblum/Church :: Disc 1
Win from Old Margaret at Lindblum/B.D Station :: Disc 1
Win from Marian at Lindblum/T.D Station :: Disc 1
Win from Attendant at Lindblum/T.D Station :: Disc 1/3/4
Win from Tim at Lindblum/Station Area :: Disc 1
Win from Pigeon Lover at Lindblum/Station Area :: Disc 1
Win from Aspiring Artist Michael at Lindblum/Studio :: Disc 1/3/4
Win from Worker at Summit Station/Rest Stop :: Disc 2
Win from Chef at Summit Station/Rest Stop :: Disc 2
Win from Worker at Summit Station/Rest Stop :: Disc 2
Win from Part-Time Worker Mary at S. Gate/Alexan. Sta :: Disc 2-3
Win from Guard at S. Gate/Treno Gate :: Disc 2-3
Win from Natalie at Treno/Slums :: Disc 2-4
Win from Shopkeeper at Treno/Slums :: Disc 2-4
Win from Thug at Treno/Slums :: Disc 2-4
Win from Young Nobleman at Treno/Bishop's House :: Disc 2-4
Win from Noblewoman at Treno/Bishop's House :: Disc 2-4
Win from Drunk at Treno/Knight's House :: Disc 2-4
Win from Old Man at Treno/Knight's House :: Disc 2-4
Win from Nobleman at Treno/King's House :: Disc 2-4
Win from Noblewoman at Treno/King's House :: Disc 2-4
Win from Michelle at Alexandria/Main Street :: Disc 3
Win from Hippolady at Alexandria/Main Street :: Disc 3
Win from Man at Alexandria/Main Street :: Disc 3
Win from Tour Guide at Alexandria/Main Street :: Disc 3
Win from Old Man at Alexandria/Main Street :: Disc 3
Win from Genero at Alexandria/Wpn. Shop :: Disc 3
Win from Tom at Alexandria/By the Steeple :: Disc 3
Win from Retired Boatman at Alexandria/By the Steeple :: Disc 3
Win from Boatman at Alexandria/By the Steeple :: Disc 3
Win from Attic Man Wake during Treno's card tournament :: Disc 3
Win from Field Chocobo at Chocobo's Paradise :: Disc 3-4
Win from Part-Time Worker Mary at Dali/Wpn. Shop :: Disc 4
Win from Trude at Dali/Windmill 1F :: Disc 4
Win from Bomb Master Shannon at Treno/Card Stadium :: Disc 4
32/256 source-reported card drop from Axe Beak :: Disc 1-4
32/256 source-reported card drop from Bomb :: Disc 1-4
32/256 source-reported card drop from Magic Vice :: Disc 1-4
`),
  9: cardFaqRoutes(`
Win from Maggie at Alexandria/Pub :: Disc 1
Win from Dante the Signmaker at Alexandria/Pub :: Disc 1
Win from Ashley at Alexandria/Pub :: Disc 1
Win from Florist at Alexandria/Square :: Disc 1
Win from Boatman at Alexandria/By the Steeple :: Disc 1
Win from Retired Boatman at Alexandria/By the Steeple :: Disc 1
Win from Tom at Alexandria/By the Steeple :: Disc 1
Receive by ringing the bell at Alexandria/Steeple :: Disc 1/3
Win from Wimpy Guy at Lindblum/Shopping Area :: Disc 1
Win from Lady with an Apron at Lindblum/Church Street :: Disc 1
Win from Yaup at Lindblum/Church :: Disc 1
Win from Marian at Lindblum/T.D Station :: Disc 1
Win from Attendant at Lindblum/T.D Station :: Disc 1/3/4
Win from Thomas at Lindblum/Station Area :: Disc 1
Win from Rita at Lindblum/Station Area :: Disc 1
Win from Pigeon Lover at Lindblum/Station Area :: Disc 1
Win from Aspiring Artist Michael at Lindblum/Studio :: Disc 1/3/4
Win from Member No.56 at Lindblum/Theatre Ave :: Disc 1
Win from Member No.29 at Lindblum/Theatre Ave :: Disc 1
Win from Worker at Summit Station/Rest Stop :: Disc 2
Win from Chef at Summit Station/Rest Stop :: Disc 2
Win from Worker at Summit Station/Rest Stop :: Disc 2
Win from Part-Time Worker Mary at S. Gate/Alexan. Sta :: Disc 2-3
Win from Guard at S. Gate/Treno Gate :: Disc 2-3
Win from Natalie at Treno/Slums :: Disc 2-4
Win from Shopkeeper at Treno/Slums :: Disc 2-4
Win from Thug at Treno/Slums :: Disc 2-4
Win from Carpenter at Treno/Slums :: Disc 2-4
Win from Adventurer at Treno/Bishop's House :: Disc 2-4
Win from Nobleman at Treno/Bishop's House :: Disc 2-4
Win from Queen Stella at Treno/Queen's House :: Disc 2-4
Win from Nobleman at Treno/King's House :: Disc 2-4
Win from Noblewoman at Treno/King's House :: Disc 2-4
Win from Scholar at Treno/Synthesist :: Disc 2-4
Win from Shopkeeper at Treno/Synthesist :: Disc 2-4
Win from Man at Alexandria/Main Street :: Disc 3
Win from Tour Guide at Alexandria/Main Street :: Disc 3
Win from Old Man at Alexandria/Main Street :: Disc 3
Win from Mick at Alexandria/Main Street :: Disc 3
Win from Tom at Alexandria/By the Steeple :: Disc 3
Win from Onionmeister at Alexandria/By the Steeple :: Disc 3
Win from Retired Boatman at Alexandria/By the Steeple :: Disc 3
Win from Boatman at Alexandria/By the Steeple :: Disc 3
Win from Attic Man Wake during Treno's card tournament :: Disc 3
Win from Field Chocobo at Chocobo's Paradise :: Disc 3-4
Win from Part-Time Worker Jeff at Dali/Wpn. Shop :: Disc 4
32/256 source-reported card drop from Abomination :: Disc 2/4
32/256 source-reported card drop from Clipper :: Disc 1-4
32/256 source-reported card drop from Ironite :: Disc 1-4
`),
  10: cardFaqRoutes(`
Win from Noble Lady at Alexandria/Main Street :: Disc 1
Win from Noble Lord at Alexandria/Main Street :: Disc 1
Win from Nikolai at Alexandria/Main Street :: Disc 1
Win from Old Man at Alexandria/Residence :: Disc 1
Win from Doug at Alexandria/Item Shop :: Disc 1
Win from Iila at Alexandria/Residence :: Disc 1
Win from Morrid at Observatory/Shack :: Disc 1-2
Win from Marian at Lindblum/T.D Station :: Disc 1
Win from Attendant at Lindblum/T.D Station :: Disc 1/3/4
Win from Pigeon Lover at Lindblum/Station Area :: Disc 1
Win from Aspiring Artist Michael at Lindblum/Studio :: Disc 1/3/4
Win from Worker at Summit Station/Rest Stop :: Disc 2
Win from Chef at Summit Station/Rest Stop :: Disc 2
Win from Worker at Summit Station/Rest Stop :: Disc 2
Win from Part-Time Worker Mary at S. Gate/Alexan. Sta :: Disc 2-3
Win from Guard at S. Gate/Treno Gate :: Disc 2-3
Win from Natalie at Treno/Slums :: Disc 2-4
Win from Mario at Treno/Slums :: Disc 2
Win from Shopkeeper at Treno/Slums :: Disc 2
Win from Thug at Treno/Slums :: Disc 2-4
Win from Carpenter at Treno/Slums :: Disc 2-4
Win from Innkeeper at Treno/Pub :: Disc 2-4
Win from Thug at Treno/Pub :: Disc 2-4
Win from Female Adventurer at Treno/Queen's House :: Disc 2-4
Win from Bandit at Treno/Queen's House :: Disc 2-4
Win from Servant at Treno/Queen's House :: Disc 2-4
Win from Queen Stella at Treno/Queen's House :: Disc 2-4
Win from Noblewoman at Treno/King's House :: Disc 2-4
Win from Scholar at Treno/Synthesist :: Disc 2-4
Win from Shopkeeper at Treno/Synthesist :: Disc 2-4
Win from Tour Guide at Alexandria/Main Street :: Disc 3
Win from Old Man at Alexandria/Main Street :: Disc 3
Win from Mick at Alexandria/Main Street :: Disc 3
Win from Doug at Alexandria/Item Shop :: Disc 3
Win from Zenero at Alexandria/Wpn. Shop :: Disc 3
Win from Iila at Alexandria/Residence :: Disc 3
Win from Tom at Alexandria/By the Steeple :: Disc 3
Win from Onionmeister at Alexandria/By the Steeple :: Disc 3
Win from Retired Boatman at Alexandria/By the Steeple :: Disc 3
Win from Attic Man Wake during Treno's card tournament :: Disc 3
Win from Field Chocobo at Chocobo's Paradise :: Disc 3-4
Win from Reef Chocobo at Chocobo's Paradise :: Disc 3-4
Win from Part-Time Worker Jeff at Dali/Wpn. Shop :: Disc 4
32/256 source-reported card drop from Antlion (A) :: Disc 2
32/256 source-reported card drop from Antlion (B) :: Disc 3
32/256 source-reported card drop from Axolotl :: Disc 1-4
32/256 source-reported card drop from Sahagin :: Disc 2-4
`),
  11: cardFaqRoutes(`
Win from Shopkeeper at Alexandria/Wpn. Shop :: Disc 1
Win from Ryan at Alexandria/Wpn. Shop :: Disc 1
Win from Hippaul at Alexandria/Inn :: Disc 1
Win from Shopkeeper Eve at Dali/Wpn. Shop :: Disc 1-3
Win from Gus at Lindblum/Square :: Disc 1
Win from Lilian at Lindblum/The Doom Pub :: Disc 1
Win from Worker at Summit Station/Rest Stop :: Disc 2
Win from Chef at Summit Station/Rest Stop :: Disc 2
Win from Worker at Summit Station/Rest Stop :: Disc 2
Win from Part-Time Worker Mary at S. Gate/Alexan. Sta :: Disc 2-3
Win from Guard at S. Gate/Treno Gate :: Disc 2-3
Win from Thug at Treno/Gate :: Disc 2-4
Win from Natalie at Treno/Slums :: Disc 2-4
Win from Mario at Treno/Slums :: Disc 2
Win from Shopkeeper at Treno/Slums :: Disc 2-4
Win from Thug at Treno/Slums :: Disc 2-4
Found in a chest at Treno/Slums :: Disc 2-4
Win from Carpenter at Treno/Slums :: Disc 2-4
Win from Innkeeper at Treno/Pub :: Disc 2-4
Win from Thug at Treno/Pub :: Disc 2-4
Win from Waitress at Treno/Pub :: Disc 2-4
Win from Servant at Treno/Queen's House :: Disc 2-4
Win from Queen Stella at Treno/Queen's House :: Disc 2-4
Win from Father at Treno/Card Stadium :: Disc 2-4
Win from Random Player 1 at Treno/Card Stadium :: Disc 2
Win from Scholar at Treno/Synthesist :: Disc 2-4
Win from Shopkeeper at Treno/Synthesist :: Disc 2-4
Win from Tot at Treno/Tot Residence :: Disc 2-4
Win from Burmecian Soldier Dan at Cleyra/Town Area :: Disc 2
Win from Burmecian Refugee Learie at Cleyra/Town Area :: Disc 2
Win from Old Lady at Alexandria/Main Street :: Disc 3
Win from Tour Guide at Alexandria/Main Street :: Disc 3
Win from Maggie at Alexandria/Pub :: Disc 3
Win from Mick at Alexandria/Main Street :: Disc 3
Win from Doug at Alexandria/Item Shop :: Disc 3
Win from Honourable Lady at Alexandria/Square :: Disc 3
Win from Benero at Alexandria/Wpn. Shop :: Disc 3
Win from Iila at Alexandria/Residence :: Disc 3
Win from Tom at Alexandria/By the Steeple :: Disc 3
Win from Onionmeister at Alexandria/By the Steeple :: Disc 3
Win from Attic Man Wake during Treno's card tournament :: Disc 3
Win from Cardona Bishop during Treno's card tournament :: Disc 3
Win from Mountain Chocobo at Chocobo's Paradise :: Disc 3-4
Win from Reef Chocobo at Chocobo's Paradise :: Disc 3-4
Win from Part-Time Worker Jeff at Dali/Wpn. Shop :: Disc 4
32/256 source-reported card drop from Type C :: Disc 2
32/256 source-reported card drop from Yeti :: Disc 1/2/4
32/256 source-reported card drop from Yeti (Friendly) :: Disc 2-4
`),
  12: cardFaqRoutes(`
Win from Female Red Mage at Lindblum/Shopping Area :: Disc 1
Win from Card Freak Gon at Lindblum/Residence :: Disc 1-4
Win from Old Margaret at Lindblum/B.D Station :: Disc 1
Found in a chest at Lindblum/Residence :: Disc 1
Win from Thug at Treno/Gate :: Disc 2-4
Win from Thug+ at Treno/Gate :: Disc 2-4
Win from Nobleman at Treno/Gate :: Disc 2-4
Win from Mario at Treno/Slums :: Disc 2
Win from Carpenter at Treno/Slums :: Disc 2-4
Win from Innkeeper at Treno/Pub :: Disc 2-4
Win from Thug at Treno/Pub :: Disc 2-4
Win from Waitress at Treno/Pub :: Disc 2-4
Win from Drunk at Treno/Knight's House :: Disc 2-4
Win from Servant at Treno/Queen's House :: Disc 2-4
Win from Queen Stella at Treno/Queen's House :: Disc 2-4
Win from Random Player 1 at Treno/Card Stadium :: Disc 2
Win from Random Player 2 at Treno/Card Stadium :: Disc 2
Win from Scholar at Treno/Synthesist :: Disc 2-4
Win from Shopkeeper at Treno/Synthesist :: Disc 2-4
Win from Tot at Treno/Tot Residence :: Disc 2-4
Win from Burmecian Soldier Dan at Cleyra/Town Area :: Disc 2
Win from Burmecian Kid Jack at Cleyra/Town Area :: Disc 2
Win from Burmecian Kid Adam at Cleyra/Town Area :: Disc 2
Win from Burmecian Refugee Learie at Cleyra/Town Area :: Disc 2
Win from Hippolady at Alexandria/Main Street :: Disc 3
Win from Maggie at Alexandria/Pub :: Disc 3
Win from Dante the Signmaker at Alexandria/Pub :: Disc 3
Win from Mick at Alexandria/Main Street :: Disc 3
Win from Doug at Alexandria/Item Shop :: Disc 3
Win from Honourable Lady at Alexandria/Square :: Disc 3
Win from Genero at Alexandria/Wpn. Shop :: Disc 3
Win from Iila at Alexandria/Residence :: Disc 3
Win from Onionmeister at Alexandria/By the Steeple :: Disc 3
Win from Attic Man Wake during Treno's card tournament :: Disc 3
Win from Cardona Bishop during Treno's card tournament :: Disc 3
Win from Mountain Chocobo at Chocobo's Paradise :: Disc 3-4
Win from Reef Chocobo at Chocobo's Paradise :: Disc 3-4
Win from Part-Time Worker Mary at Dali/Wpn. Shop :: Disc 4
Win from Part-Time Worker Jeff at Dali/Wpn. Shop :: Disc 4
32/256 source-reported card drop from Gnoll :: Disc 2-3
32/256 source-reported card drop from Mimic :: Disc 1-4
32/256 source-reported card drop from Type B :: Disc 2
`),
  13: cardFaqRoutes(`
Win from Lady with an Apron at Lindblum/Church Street :: Disc 1
Win from Yaup at Lindblum/Church :: Disc 1
Found in a chest at L. Castle/Serpent's Gate :: Disc 1
Win from Thug at Treno/Gate :: Disc 2-4
Win from Thug+ at Treno/Gate :: Disc 2-4
Win from Noblewoman at Treno/Gate :: Disc 2-4
Win from Nobleman at Treno/Gate :: Disc 2-4
Win from Girl at Treno/Walkway :: Disc 2-4
Win from Mario at Treno/Slums :: Disc 2
Win from Innkeeper at Treno/Pub :: Disc 2-4
Win from Thug at Treno/Pub :: Disc 2-4
Win from Waitress at Treno/Pub :: Disc 2-4
Win from Servant at Treno/Queen's House :: Disc 2-4
Win from Random Player 1 at Treno/Card Stadium :: Disc 2
Win from Random Player 2 at Treno/Card Stadium :: Disc 2
Win from Random Player 3 at Treno/Card Stadium :: Disc 2
Win from Nobleman at Treno/King's House :: Disc 2-4
Win from Tot at Treno/Tot Residence :: Disc 2-4
Win from Burmecian Soldier Dan at Cleyra/Town Area :: Disc 2
Win from Burmecian Kid Jack at Cleyra/Town Area :: Disc 2
Win from Burmecian Kid Adam at Cleyra/Town Area :: Disc 2
Win from Burmecian Refugee Learie at Cleyra/Town Area :: Disc 2
Race Hippaul to level 10 at Alexandria/Main Street :: Disc 3
Win from Man at Alexandria/Main Street :: Disc 3
Win from Maggie at Alexandria/Pub :: Disc 3
Win from Dante the Signmaker at Alexandria/Pub :: Disc 3
Win from Doug at Alexandria/Item Shop :: Disc 3
Win from Honourable Lord at Alexandria/Square :: Disc 3
Win from Honourable Lady at Alexandria/Square :: Disc 3
Win from Iila at Alexandria/Residence :: Disc 3
Win from Boatman at Alexandria/By the Steeple :: Disc 3
Win from Attic Man Wake during Treno's card tournament :: Disc 3
Win from Cardona Bishop during Treno's card tournament :: Disc 3
Win from Boatman at Alexandria/By the Steeple :: Disc 3-4
Win from Mountain Chocobo at Chocobo's Paradise :: Disc 3-4
Win from Reef Chocobo at Chocobo's Paradise :: Disc 3-4
32/256 source-reported card drop from Bandersnatch :: Disc 2-4
32/256 source-reported card drop from Land Worm :: Disc 3-4
32/256 source-reported card drop from Seeker Bat :: Disc 2
`),
  14: cardFaqRoutes(`
Win from Attendant at Lindblum/T.D Station :: Disc 1/3/4
Win from Pigeon Lover at Lindblum/Station Area :: Disc 1
Win from Aspiring Artist Michael at Lindblum/Studio :: Disc 1/3/4
Win from Thug at Treno/Gate :: Disc 2-4
Win from Thug+ at Treno/Gate :: Disc 2-4
Win from Noblewoman at Treno/Gate :: Disc 2-4
Win from Nobleman at Treno/Gate :: Disc 2-4
Win from Girl at Treno/Walkway :: Disc 2-4
Win from Waitress at Treno/Pub :: Disc 2-4
Win from Random Player 1 at Treno/Card Stadium :: Disc 2
Win from Random Player 2 at Treno/Card Stadium :: Disc 2
Win from Random Player 3 at Treno/Card Stadium :: Disc 2
Win from Noblewoman at Treno/King's House :: Disc 2-4
Win from Tot at Treno/Tot Residence :: Disc 2-4
Win from Burmecian Soldier Dan at Cleyra/Town Area :: Disc 2
Win from Burmecian Kid Jack at Cleyra/Town Area :: Disc 2
Win from Burmecian Kid Adam at Cleyra/Town Area :: Disc 2
Win from Burmecian Refugee Learie at Cleyra/Town Area :: Disc 2
Win from Treasure Hunter at Fossil Roo/Cavern :: Disc 2
Win from Black Mage No.24 at Mage Village/Entrance :: Disc 2
Win from Black Mage No.234 at Mage Village/Inn :: Disc 2
Win from Black Mage No.123 at Mage Village/Inn :: Disc 2
Win from Old Man at Alexandria/Main Street :: Disc 3
Win from Maggie at Alexandria/Pub :: Disc 3
Win from Dante the Signmaker at Alexandria/Pub :: Disc 3
Win from Flower Girl at Alexandria/Square :: Disc 3
Win from Honourable Lord at Alexandria/Square :: Disc 3
Win from Honourable Lady at Alexandria/Square :: Disc 3
Win from Retired Boatman at Alexandria/By the Steeple :: Disc 3
Win from Attic Man Wake during Treno's card tournament :: Disc 3
Win from Cardona Bishop during Treno's card tournament :: Disc 3
Win from Mario during Treno's card tournament :: Disc 3
Win from Flower Girl at Alexandria/By the Steeple :: Disc 3-4
Win from Tom at Alexandria/By the Steeple :: Disc 3-4
Win from Boatman at Alexandria/By the Steeple :: Disc 3-4
Win from Retired Boatman at Alexandria/By the Steeple :: Disc 3-4
Win from Field Chocobo at Chocobo's Paradise :: Disc 3-4
Win from Mountain Chocobo at Chocobo's Paradise :: Disc 3-4
32/256 source-reported card drop from Feather Circle :: Disc 3-4
32/256 source-reported card drop from Mandragora :: Disc 1-4
32/256 source-reported card drop from Stroper :: Disc 2-3
`),
  15: cardFaqRoutes(`
Win from Chef at Summit Station/Rest Stop :: Disc 2
Win from Worker at Summit Station/Rest Stop :: Disc 2
Win from Part-Time Worker Mary at S. Gate/Alexan. Sta :: Disc 2-3
Win from Guard at S. Gate/Treno Gate :: Disc 2-3
Win from Thug+ at Treno/Gate :: Disc 2-4
Win from Noblewoman at Treno/Gate :: Disc 2-4
Win from Nobleman at Treno/Gate :: Disc 2-4
Win from Girl at Treno/Walkway :: Disc 2-4
Win from Natalie at Treno/Slums :: Disc 2-4
Win from Shopkeeper at Treno/Slums :: Disc 2-4
Win from Thug at Treno/Slums :: Disc 2-4
Win from Random Player 2 at Treno/Card Stadium :: Disc 2
Win from Random Player 3 at Treno/Card Stadium :: Disc 2
Win from Burmecian Kid Jack at Cleyra/Town Area :: Disc 2
Win from Burmecian Kid Adam at Cleyra/Town Area :: Disc 2
Win from Treasure Hunter at Fossil Roo/Cavern :: Disc 2
Win from Wendy Grocer at Conde Petie/Item Shop :: Disc 2-3
Win from John Fruitbringer at Conde Petie/Item Shop :: Disc 2-3
Win from Kelley Fingerwater at Conde Petie/Shrine :: Disc 2-3
Win from Black Mage No.24 at Mage Village/Entrance :: Disc 2
Win from Black Mage No.189 at Mage Village/Pond :: Disc 2
Win from Black Mage No.44 at Mage Village/Pond :: Disc 2
Win from Black Mage No.234 at Mage Village/Inn :: Disc 2
Win from Black Mage No.123 at Mage Village/Inn :: Disc 2
Win from Black Mage No.192 at Mage Village/Synthesist :: Disc 2
Win from Tour Guide at Alexandria/Main Street :: Disc 3
Win from Dante the Signmaker at Alexandria/Pub :: Disc 3
Win from Flower Girl at Alexandria/Square :: Disc 3
Win from Toms Mother at Alexandria/Square :: Disc 3
Win from Honourable Lord at Alexandria/Square :: Disc 3
Win from Tom at Alexandria/By the Steeple :: Disc 3
Win from Attic Man Wake during Treno's card tournament :: Disc 3
Win from Cardona Bishop during Treno's card tournament :: Disc 3
Win from Mario during Treno's card tournament :: Disc 3
Win from Synthesist at Alexandria/Alley :: Disc 3-4
Win from Old lady at Alexandria/By the Steeple :: Disc 3-4
Win from Flower Girl at Alexandria/By the Steeple :: Disc 3-4
Win from Weimar at Alexandria/By the Steeple :: Disc 3-4
Win from Tom at Alexandria/By the Steeple :: Disc 3-4
Win from Boatman at Alexandria/By the Steeple :: Disc 3-4
Win from Retired Boatman at Alexandria/By the Steeple :: Disc 3-4
32/256 source-reported card drop from Blazer Beetle :: Disc 2-4
32/256 source-reported card drop from Crawler :: Disc 2
`),
  16: [
    { summary: "Win from Mick at Alexandria/Main Street", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Honourable Lord at Alexandria/Square", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Honourable Lady at Alexandria/Square", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Synthesist at Alexandria/Synthesist", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Synthesist Wife at Alexandria/Synthesist", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Fishman at Alexandria/Inn", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Hippolady at Alexandria/Inn", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Tim at Lindblum/Station Area", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Noblewoman at Treno/Gate", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Girl at Treno/Walkway", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Carpenter at Treno/Slums", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Young Nobleman at Treno/Bishop's House", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Noblewoman at Treno/Bishop's House", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Old Man at Treno/Knight's House", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Queen Stella at Treno/Queen's House", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Random Player 3 at Treno/Card Stadium", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Scholar at Treno/Synthesist", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Shopkeeper at Treno/Synthesist", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Treasure Hunter at Fossil Roo/Cavern", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Robert Dogherder at Conde Petie/Pathway", availability: "Disc 2-3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Granin Miller at Conde Petie/Inn", availability: "Disc 2-3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Wendy Grocer at Conde Petie/Item Shop", availability: "Disc 2-3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from John Fruitbringer at Conde Petie/Item Shop", availability: "Disc 2-3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Shamis Gatekeeper at Conde Petie/Shrine", availability: "Disc 2-3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Kelley Fingerwater at Conde Petie/Shrine", availability: "Disc 2-3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.24 at Mage Village/Entrance", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.189 at Mage Village/Pond", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.44 at Mage Village/Pond", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.33 at Mage Village/Water Mill", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.111 at Mage Village/Water Mill", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.234 at Mage Village/Inn", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.123 at Mage Village/Inn", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.192 at Mage Village/Synthesist", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.56 at Mage Village/Cemetery", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Michelle at Alexandria/Main Street", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Mick at Alexandria/Main Street", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Flower Girl at Alexandria/Square", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Toms Mother at Alexandria/Square", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Honourable Lord at Alexandria/Square", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Onionmeister at Alexandria/By the Steeple", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Attic Man Wake during Treno's card tournament", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Cardona Bishop during Treno's card tournament", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Mario during Treno's card tournament", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Toms Mother at Alexandria/Square", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Tour Guide at Alexandria/Square", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Synthesist at Alexandria/Alley", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Ashley at Alexandria/Alley", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Old lady at Alexandria/By the Steeple", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Flower Girl at Alexandria/By the Steeple", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Weimar at Alexandria/By the Steeple", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Tom at Alexandria/By the Steeple", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Boatman at Alexandria/By the Steeple", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Retired Boatman at Alexandria/By the Steeple", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Part-Time Worker Jeff at Dali/Wpn. Shop", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Trude at Dali/Windmill 1F", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "32/256 source-reported card drop from Griffin", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "32/256 source-reported card drop from Sand Scorpion", availability: "Disc 1-4", sourceId: "gamefaqs-card-locations-24067" },
  ],
  17: [
    { summary: "Win from Maggie at Alexandria/Pub", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Dante the Signmaker at Alexandria/Pub", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Ashley at Alexandria/Pub", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Florist at Alexandria/Square", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Boatman at Alexandria/By the Steeple", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Retired Boatman at Alexandria/By the Steeple", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Tom at Alexandria/By the Steeple", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Thomas at Lindblum/Station Area", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Rita at Lindblum/Station Area", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Member No.56 at Lindblum/Theatre Ave", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Member No.29 at Lindblum/Theatre Ave", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Mario at Treno/Slums", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Innkeeper at Treno/Pub", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Thug at Treno/Pub", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Adventurer at Treno/Bishop's House", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Nobleman at Treno/Bishop's House", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Servant at Treno/Queen's House", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Receive from Burmecian Kid Jack at Cleyra/Cathedral", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Treasure Hunter at Fossil Roo/Cavern", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Robert Dogherder at Conde Petie/Pathway", availability: "Disc 2-3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Barbara Gibgab at Conde Petie/Inn", availability: "Disc 2-3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Granin Miller at Conde Petie/Inn", availability: "Disc 2-3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Wendy Grocer at Conde Petie/Item Shop", availability: "Disc 2-3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from John Fruitbringer at Conde Petie/Item Shop", availability: "Disc 2-3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Shamis Gatekeeper at Conde Petie/Shrine", availability: "Disc 2-3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Kelley Fingerwater at Conde Petie/Shrine", availability: "Disc 2-3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.24 at Mage Village/Entrance", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.189 at Mage Village/Pond", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.44 at Mage Village/Pond", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.33 at Mage Village/Water Mill", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.111 at Mage Village/Water Mill", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.234 at Mage Village/Inn", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.123 at Mage Village/Inn", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.192 at Mage Village/Synthesist", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.56 at Mage Village/Cemetery", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Ryan at Alexandria/Main Street", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Doug at Alexandria/Item Shop", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Flower Girl at Alexandria/Square", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Toms Mother at Alexandria/Square", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Shopkeeper at Alexandria/Wpn. Shop", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Synthesist at Alexandria/Synthesist", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Iila at Alexandria/Residence", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Attic Man Wake during Treno's card tournament", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Cardona Bishop during Treno's card tournament", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Mario during Treno's card tournament", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Ryan at Alexandria/Square", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Toms Mother at Alexandria/Square", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Shopkeeper at Alexandria/Square", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Tour Guide at Alexandria/Square", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Man at Alexandria/Square", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Synthesist at Alexandria/Alley", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Ashley at Alexandria/Alley", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Old lady at Alexandria/By the Steeple", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Flower Girl at Alexandria/By the Steeple", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Weimar at Alexandria/By the Steeple", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Tom at Alexandria/By the Steeple", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Retired Boatman at Alexandria/By the Steeple", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Reef Chocobo at Chocobo's Paradise", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "32/256 source-reported card drop from Feather Circle (Friendly)", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "32/256 source-reported card drop from Goblin Mage", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "32/256 source-reported card drop from Nymph", availability: "Disc 1/2/4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "32/256 source-reported card drop from Nymph (Friendly)", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
  ],
  18: [
    { summary: "Win from Noble Lord at Alexandria/Main Street", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Nikolai at Alexandria/Main Street", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Old Man at Alexandria/Residence", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Doug at Alexandria/Item Shop", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Iila at Alexandria/Residence", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Morrid at Observatory/Shack", availability: "Disc 1-2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Thug at Treno/Gate", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Waitress at Treno/Pub", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Female Adventurer at Treno/Queen's House", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Bandit at Treno/Queen's House", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Random Player 1 at Treno/Card Stadium", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Tot at Treno/Tot Residence", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Burmecian Soldier Dan at Cleyra/Town Area", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Burmecian Refugee Learie at Cleyra/Town Area", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Robert Dogherder at Conde Petie/Pathway", availability: "Disc 2-3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Barbara Gibgab at Conde Petie/Inn", availability: "Disc 2-3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Granin Miller at Conde Petie/Inn", availability: "Disc 2-3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Wendy Grocer at Conde Petie/Item Shop", availability: "Disc 2-3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from John Fruitbringer at Conde Petie/Item Shop", availability: "Disc 2-3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Shamis Gatekeeper at Conde Petie/Shrine", availability: "Disc 2-3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Kelley Fingerwater at Conde Petie/Shrine", availability: "Disc 2-3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.189 at Mage Village/Pond", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.44 at Mage Village/Pond", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.33 at Mage Village/Water Mill", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.111 at Mage Village/Water Mill", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.192 at Mage Village/Synthesist", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.56 at Mage Village/Cemetery", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Nikolai at Alexandria/Main Street", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Hippaul at Alexandria/Main Street", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Ryan at Alexandria/Main Street", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Maggie at Alexandria/Pub", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Toms Mother at Alexandria/Square", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Honourable Lady at Alexandria/Square", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Zenero at Alexandria/Wpn. Shop", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Shopkeeper at Alexandria/Wpn. Shop", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Synthesist at Alexandria/Synthesist", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Attic Man Wake during Treno's card tournament", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Cardona Bishop during Treno's card tournament", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Mario during Treno's card tournament", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Ryan at Alexandria/Square", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Toms Mother at Alexandria/Square", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Shopkeeper at Alexandria/Square", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Tour Guide at Alexandria/Square", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Man at Alexandria/Square", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Hippaul at Alexandria/Inn", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Fishman at Alexandria/Inn", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Hippolady at Alexandria/Inn", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Synthesist at Alexandria/Alley", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Ashley at Alexandria/Alley", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Old lady at Alexandria/By the Steeple", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Weimar at Alexandria/By the Steeple", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Mountain Chocobo at Chocobo's Paradise", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Sea Chocobo at Chocobo's Paradise", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "32/256 source-reported card drop from Mistodon (A)", availability: "Disc 2-3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "32/256 source-reported card drop from Mistodon (B)", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "32/256 source-reported card drop from Sand Golem", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
  ],
  19: [
    { summary: "Win from Shopkeeper at Alexandria/Wpn. Shop", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Ryan at Alexandria/Wpn. Shop", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Hippaul at Alexandria/Inn", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Shopkeeper Eve at Dali/Wpn. Shop", availability: "Disc 1-3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Gus at Lindblum/Square", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Lilian at Lindblum/The Doom Pub", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Thug+ at Treno/Gate", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Nobleman at Treno/Gate", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Father at Treno/Card Stadium", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Random Player 2 at Treno/Card Stadium", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Burmecian Kid Jack at Cleyra/Town Area", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Burmecian Kid Adam at Cleyra/Town Area", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Receive from Burmecian Kid Adam at Cleyra/Cathedral", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Robert Dogherder at Conde Petie/Pathway", availability: "Disc 2-3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Barbara Gibgab at Conde Petie/Inn", availability: "Disc 2-3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Granin Miller at Conde Petie/Inn", availability: "Disc 2-3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Shamis Gatekeeper at Conde Petie/Shrine", availability: "Disc 2-3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.33 at Mage Village/Water Mill", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.111 at Mage Village/Water Mill", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.56 at Mage Village/Cemetery", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Nikolai at Alexandria/Main Street", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Old Lady at Alexandria/Main Street", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Hippaul at Alexandria/Main Street", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Ryan at Alexandria/Main Street", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Dante the Signmaker at Alexandria/Pub", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Benero at Alexandria/Wpn. Shop", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Shopkeeper at Alexandria/Wpn. Shop", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Synthesist at Alexandria/Synthesist", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Attic Man Wake during Treno's card tournament", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Cardona Bishop during Treno's card tournament", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Mario during Treno's card tournament", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Ovenmeister at Alexandria/Main Street", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Ryan at Alexandria/Square", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Toms Mother at Alexandria/Square", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Shopkeeper at Alexandria/Square", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Tour Guide at Alexandria/Square", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Man at Alexandria/Square", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Hippaul at Alexandria/Inn", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Red Mage at Alexandria/Inn", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Red Mage at Alexandria/Inn", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Fishman at Alexandria/Inn", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Hippolady at Alexandria/Inn", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Ashley at Alexandria/Alley", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Sea Chocobo at Chocobo's Paradise", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "32/256 source-reported card drop from Wraith (Blue)", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "32/256 source-reported card drop from Zemzelett", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "32/256 source-reported card drop from Zuu", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
  ],
  20: [
    { summary: "Win from Female Red Mage at Lindblum/Shopping Area", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Card Freak Gon at Lindblum/Residence", availability: "Disc 1-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Old Margaret at Lindblum/B.D Station", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Noblewoman at Treno/Gate", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Girl at Treno/Walkway", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Drunk at Treno/Knight's House", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Random Player 3 at Treno/Card Stadium", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Barbara Gibgab at Conde Petie/Inn", availability: "Disc 2-3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Nikolai at Alexandria/Main Street", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Hippaul at Alexandria/Main Street", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Hippolady at Alexandria/Main Street", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Ryan at Alexandria/Main Street", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Honourable Lord at Alexandria/Square", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Genero at Alexandria/Wpn. Shop", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Shopkeeper at Alexandria/Wpn. Shop", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Synthesist at Alexandria/Synthesist", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Listed by the FAQ at Tot's Treno residence (tagged '[no cards]')", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Attic Man Wake during Treno's card tournament", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Cardona Bishop during Treno's card tournament", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Mario during Treno's card tournament", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Immigrant from Lindblum at Alexandria/Main Street", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Michelle at Alexandria/Main Street", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Nikolai at Alexandria/Main Street", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Ovenmeister at Alexandria/Main Street", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Ryan at Alexandria/Square", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Shopkeeper at Alexandria/Square", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Man at Alexandria/Square", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Hippaul at Alexandria/Inn", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Red Mage at Alexandria/Inn", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Red Mage at Alexandria/Inn", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Fishman at Alexandria/Inn", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Hippolady at Alexandria/Inn", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Boatman at Alexandria/By the Steeple", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Sea Chocobo at Chocobo's Paradise", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Part-Time Worker Mary at Dali/Wpn. Shop", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "32/256 source-reported card drop from Anemone", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "32/256 source-reported card drop from Dragonfly", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
  ],
  21: [
    { summary: "Win from Mick at Alexandria/Main Street", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Honourable Lord at Alexandria/Square", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Honourable Lady at Alexandria/Square", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Synthesist at Alexandria/Synthesist", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Synthesist Wife at Alexandria/Synthesist", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Fishman at Alexandria/Inn", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Hippolady at Alexandria/Inn", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Wimpy Guy at Lindblum/Shopping Area", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Lady with an Apron at Lindblum/Church Street", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Yaup at Lindblum/Church", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Tim at Lindblum/Station Area", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Young Nobleman at Treno/Bishop's House", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Noblewoman at Treno/Bishop's House", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Old Man at Treno/Knight's House", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Nobleman at Treno/King's House", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Treasure Hunter at Fossil Roo/Cavern", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.24 at Mage Village/Entrance", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.234 at Mage Village/Inn", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.123 at Mage Village/Inn", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Race Hippaul to level 20 at Alexandria/Main Street", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Michelle at Alexandria/Main Street", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Nikolai at Alexandria/Main Street", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Hippaul at Alexandria/Main Street", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Man at Alexandria/Main Street", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Flower Girl at Alexandria/Square", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Boatman at Alexandria/By the Steeple", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Attic Man Wake during Treno's card tournament", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Cardona Bishop during Treno's card tournament", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Old Woman at Alexandria/Main Street", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Iila at Alexandria/Main Street", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Old Man at Alexandria/Main Street", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Immigrant from Lindblum at Alexandria/Main Street", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Michelle at Alexandria/Main Street", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Nikolai at Alexandria/Main Street", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Ovenmeister at Alexandria/Main Street", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Hippaul at Alexandria/Inn", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Red Mage at Alexandria/Inn", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Red Mage at Alexandria/Inn", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Fishman at Alexandria/Inn", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Hippolady at Alexandria/Inn", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Flower Girl at Alexandria/By the Steeple", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Tom at Alexandria/By the Steeple", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Retired Boatman at Alexandria/By the Steeple", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Mario at Treno/Slums", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Sea Chocobo at Chocobo's Paradise", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Trude at Dali/Windmill 1F", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "32/256 source-reported card drop from Carrion Worm", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "32/256 source-reported card drop from Jabberwock (Friendly)", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "32/256 source-reported card drop from Myconid", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
  ],
  22: [
    { summary: "Win from Maggie at Alexandria/Pub", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Dante the Signmaker at Alexandria/Pub", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Ashley at Alexandria/Pub", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Florist at Alexandria/Square", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Boatman at Alexandria/By the Steeple", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Retired Boatman at Alexandria/By the Steeple", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Tom at Alexandria/By the Steeple", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Marian at Lindblum/T.D Station", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Attendant at Lindblum/T.D Station", availability: "Disc 1/3/4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Thomas at Lindblum/Station Area", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Rita at Lindblum/Station Area", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Pigeon Lover at Lindblum/Station Area", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Aspiring Artist Michael at Lindblum/Studio", availability: "Disc 1/3/4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Member No.56 at Lindblum/Theatre Ave", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Member No.29 at Lindblum/Theatre Ave", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Adventurer at Treno/Bishop's House", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Nobleman at Treno/Bishop's House", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Noblewoman at Treno/King's House", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Wendy Grocer at Conde Petie/Item Shop", availability: "Disc 2-3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from John Fruitbringer at Conde Petie/Item Shop", availability: "Disc 2-3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Kelley Fingerwater at Conde Petie/Shrine", availability: "Disc 2-3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.189 at Mage Village/Pond", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.44 at Mage Village/Pond", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.192 at Mage Village/Synthesist", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Old Man at Alexandria/Main Street", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Toms Mother at Alexandria/Square", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Retired Boatman at Alexandria/By the Steeple", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Listed by the FAQ at Tot's Treno residence (tagged '[no cards]')", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Attic Man Wake during Treno's card tournament", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Cardona Bishop during Treno's card tournament", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Young Lady at Lindblum/Main Street", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Craftsman at Lindblum/Main Street", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Old Woman at Alexandria/Main Street", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Iila at Alexandria/Main Street", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Old Man at Alexandria/Main Street", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Immigrant from Lindblum at Alexandria/Main Street", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Michelle at Alexandria/Main Street", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Nikolai at Alexandria/Main Street", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Ovenmeister at Alexandria/Main Street", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Red Mage at Alexandria/Inn", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Red Mage at Alexandria/Inn", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Synthesist at Alexandria/Alley", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Old lady at Alexandria/By the Steeple", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Weimar at Alexandria/By the Steeple", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Mario at Treno/Slums", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Field Chocobo at Chocobo's Paradise", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "32/256 source-reported card drop from Catoblepas", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "32/256 source-reported card drop from Cerberus", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "32/256 source-reported card drop from Whale Zombie", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
  ],
  23: [
    { summary: "Win from Noble Lord at Alexandria/Main Street", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Nikolai at Alexandria/Main Street", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Old Man at Alexandria/Residence", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Doug at Alexandria/Item Shop", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Iila at Alexandria/Residence", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Morrid at Observatory/Shack", availability: "Disc 1-2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Worker at Summit Station/Rest Stop", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Chef at Summit Station/Rest Stop", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Worker at Summit Station/Rest Stop", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Part-Time Worker Mary at S. Gate/Alexan. Sta", availability: "Disc 2-3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Guard at S. Gate/Treno Gate", availability: "Disc 2-3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Natalie at Treno/Slums", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Shopkeeper at Treno/Slums", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Thug at Treno/Slums", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Female Adventurer at Treno/Queen's House", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Bandit at Treno/Queen's House", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Robert Dogherder at Conde Petie/Pathway", availability: "Disc 2-3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Granin Miller at Conde Petie/Inn", availability: "Disc 2-3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Shamis Gatekeeper at Conde Petie/Shrine", availability: "Disc 2-3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.33 at Mage Village/Water Mill", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.111 at Mage Village/Water Mill", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.56 at Mage Village/Cemetery", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Tour Guide at Alexandria/Main Street", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Zenero at Alexandria/Wpn. Shop", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Tom at Alexandria/By the Steeple", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Attic Man Wake during Treno's card tournament", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Young Lady at Lindblum/Main Street", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Craftsman at Lindblum/Main Street", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Olivier at Lindblum/Shopping Area", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Joanna at Lindblum/Shopping Area", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Old Woman at Alexandria/Main Street", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Iila at Alexandria/Main Street", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Old Man at Alexandria/Main Street", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Immigrant from Lindblum at Alexandria/Main Street", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Michelle at Alexandria/Main Street", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Nikolai at Alexandria/Main Street", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Toms Mother at Alexandria/Square", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Tour Guide at Alexandria/Square", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Ashley at Alexandria/Alley", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Mario at Treno/Slums", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "32/256 source-reported card drop from Hilgigars", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "32/256 source-reported card drop from Soul Cage", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
  ],
  24: [
    { summary: "Win from Alleyway Jack at Alexandria/Pub", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Shopkeeper at Alexandria/Wpn. Shop", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Ryan at Alexandria/Wpn. Shop", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Hippaul at Alexandria/Inn", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Shopkeeper Eve at Dali/Wpn. Shop", availability: "Disc 1-3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Gus at Lindblum/Square", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Lilian at Lindblum/The Doom Pub", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Carpenter at Treno/Slums", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Queen Stella at Treno/Queen's House", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Father at Treno/Card Stadium", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Scholar at Treno/Synthesist", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Shopkeeper at Treno/Synthesist", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Barbara Gibgab at Conde Petie/Inn", availability: "Disc 2-3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Old Lady at Alexandria/Main Street", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Ryan at Alexandria/Main Street", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Mick at Alexandria/Main Street", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Benero at Alexandria/Wpn. Shop", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Shopkeeper at Alexandria/Wpn. Shop", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Synthesist at Alexandria/Synthesist", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Onionmeister at Alexandria/By the Steeple", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Listed by the FAQ at Tot's Treno residence (tagged '[no cards]')", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Young Lady at Lindblum/Main Street", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Craftsman at Lindblum/Main Street", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Olivier at Lindblum/Shopping Area", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Joanna at Lindblum/Shopping Area", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Carpenters Assistant 2 at Lindblum/Square", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Female Customer at Lindblum/Wpn. Shop", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Old Woman at Alexandria/Main Street", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Iila at Alexandria/Main Street", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Old Man at Alexandria/Main Street", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Ryan at Alexandria/Square", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Shopkeeper at Alexandria/Square", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Man at Alexandria/Square", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Mario at Treno/Slums", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Part-Time Worker Jeff at Dali/Wpn. Shop", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "32/256 source-reported card drop from Cactuar", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
  ],
  25: [
    { summary: "Win from Female Red Mage at Lindblum/Shopping Area", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Card Freak Gon at Lindblum/Residence", availability: "Disc 1-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Old Margaret at Lindblum/B.D Station", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Mario at Treno/Slums", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Innkeeper at Treno/Pub", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Thug at Treno/Pub", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Drunk at Treno/Knight's House", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Servant at Treno/Queen's House", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Nikolai at Alexandria/Main Street", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Hippaul at Alexandria/Main Street", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Hippolady at Alexandria/Main Street", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Doug at Alexandria/Item Shop", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Genero at Alexandria/Wpn. Shop", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Iila at Alexandria/Residence", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Young Lady at Lindblum/Main Street", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Craftsman at Lindblum/Main Street", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from I.D Engineer at Lindblum/B.D Station", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Olivier at Lindblum/Shopping Area", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Joanna at Lindblum/Shopping Area", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Carpenters Assistant 2 at Lindblum/Square", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Female Customer at Lindblum/Wpn. Shop", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Card Boy at Lindblum/Station Area", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Patient Fanni at Treno/Card Stadium [Narciss]", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Hippaul at Alexandria/Inn", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Fishman at Alexandria/Inn", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Hippolady at Alexandria/Inn", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Reef Chocobo at Chocobo's Paradise", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Sea Chocobo at Chocobo's Paradise", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Part-Time Worker Mary at Dali/Wpn. Shop", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "32/256 source-reported card drop from Garuda", availability: "Disc 1-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "32/256 source-reported card drop from Gimme Cat", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
  ],
  26: [
    { summary: "Win from Lady with an Apron at Lindblum/Church Street", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Yaup at Lindblum/Church", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Thug at Treno/Gate", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Waitress at Treno/Pub", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Random Player 1 at Treno/Card Stadium", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Nobleman at Treno/King's House", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Tot at Treno/Tot Residence", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Burmecian Soldier Dan at Cleyra/Town Area", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Burmecian Refugee Learie at Cleyra/Town Area", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Man at Alexandria/Main Street", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Maggie at Alexandria/Pub", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Honourable Lady at Alexandria/Square", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Boatman at Alexandria/By the Steeple", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from I.D Engineer at Lindblum/B.D Station", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Olivier at Lindblum/Shopping Area", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Joanna at Lindblum/Shopping Area", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Carpenters Assistant 2 at Lindblum/Square", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Female Customer at Lindblum/Wpn. Shop", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Card Freak at Lindblum/Station Area", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Card Boy at Lindblum/Station Area", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Patient Fanni at Treno/Card Stadium [Narciss]", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Ovenmeister at Alexandria/Main Street", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Red Mage at Alexandria/Inn", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Red Mage at Alexandria/Inn", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Moody Lafrecia at Treno/Card Stadium", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Adventurer at Daguerreo/Entrance", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Booklover at Daguerreo/Entrance", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Mountain Chocobo at Chocobo's Paradise", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "32/256 source-reported card drop from Agares", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "32/256 source-reported card drop from Gigan Octopus", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
  ],
  27: [
    { summary: "Win from Attendant at Lindblum/T.D Station", availability: "Disc 1/3/4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Pigeon Lover at Lindblum/Station Area", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Aspiring Artist Michael at Lindblum/Studio", availability: "Disc 1/3/4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Thug+ at Treno/Gate", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Nobleman at Treno/Gate", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Random Player 2 at Treno/Card Stadium", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Noblewoman at Treno/King's House", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Burmecian Kid Jack at Cleyra/Town Area", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Burmecian Kid Adam at Cleyra/Town Area", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Old Man at Alexandria/Main Street", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Dante the Signmaker at Alexandria/Pub", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Retired Boatman at Alexandria/By the Steeple", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from I.D Engineer at Lindblum/B.D Station", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Carpenters Assistant 2 at Lindblum/Square", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Female Customer at Lindblum/Wpn. Shop", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Card Freak at Lindblum/Station Area", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Card Boy at Lindblum/Station Area", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Patient Fanni at Treno/Card Stadium [Narciss]", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Immigrant from Lindblum at Alexandria/Main Street", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Michelle at Alexandria/Main Street", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Nikolai at Alexandria/Main Street", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Moody Lafrecia at Treno/Card Stadium", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Adventurer at Daguerreo/Entrance", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Booklover at Daguerreo/Entrance", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Bookworm at Daguerreo/Entrance", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Synthesist Expert at Daguerreo/Right Hall", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Sky Chocobo at Chocobo's Paradise", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Field Chocobo at Chocobo's Paradise", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "32/256 source-reported card drop from Amdusias", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "32/256 source-reported card drop from Jabberwock", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
  ],
  28: [
    { summary: "Win from Chef at Summit Station/Rest Stop", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Worker at Summit Station/Rest Stop", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Part-Time Worker Mary at S. Gate/Alexan. Sta", availability: "Disc 2-3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Guard at S. Gate/Treno Gate", availability: "Disc 2-3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Noblewoman at Treno/Gate", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Girl at Treno/Walkway", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Natalie at Treno/Slums", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Shopkeeper at Treno/Slums", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Thug at Treno/Slums", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Random Player 3 at Treno/Card Stadium", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Tour Guide at Alexandria/Main Street", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Honourable Lord at Alexandria/Square", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Tom at Alexandria/By the Steeple", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from I.D Engineer at Lindblum/B.D Station", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Card Freak at Lindblum/Station Area", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Card Boy at Lindblum/Station Area", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Patient Fanni at Treno/Card Stadium [Narciss]", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Old Woman at Alexandria/Main Street", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Iila at Alexandria/Main Street", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Old Man at Alexandria/Main Street", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Boatman at Alexandria/By the Steeple", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Mario at Treno/Slums", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Moody Lafrecia at Treno/Card Stadium", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Adventurer at Daguerreo/Entrance", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Booklover at Daguerreo/Entrance", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Bookworm at Daguerreo/Entrance", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Synthesist Expert at Daguerreo/Right Hall", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Scholar at Daguerreo/Right Hall", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Scholar at Daguerreo/2nd Floor", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Sky Chocobo at Chocobo's Paradise", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "32/256 source-reported card drop from Torama", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
  ],
  29: [
    { summary: "Win from Queen Stella at Treno/Queen's House", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Scholar at Treno/Synthesist", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Shopkeeper at Treno/Synthesist", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Treasure Hunter at Fossil Roo/Cavern", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.24 at Mage Village/Entrance", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.234 at Mage Village/Inn", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.123 at Mage Village/Inn", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Mick at Alexandria/Main Street", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Flower Girl at Alexandria/Square", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Onionmeister at Alexandria/By the Steeple", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Listed by the FAQ at Tot's Treno residence (tagged '[no cards]')", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Young Lady at Lindblum/Main Street", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Craftsman at Lindblum/Main Street", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Card Freak at Lindblum/Station Area", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Flower Girl at Alexandria/By the Steeple", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Tom at Alexandria/By the Steeple", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Retired Boatman at Alexandria/By the Steeple", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Moody Lafrecia at Treno/Card Stadium", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Adventurer at Daguerreo/Entrance", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Booklover at Daguerreo/Entrance", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Bookworm at Daguerreo/Entrance", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Synthesist Expert at Daguerreo/Right Hall", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Scholar at Daguerreo/Right Hall", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Librarian at Daguerreo/2nd Floor", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Scholar at Daguerreo/2nd Floor", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Engineer Zebolt at Daguerreo/2nd Floor", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Sky Chocobo at Chocobo's Paradise", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Part-Time Worker Jeff at Dali/Wpn. Shop", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "32/256 source-reported card drop from Ochu", availability: "Disc 2-3", sourceId: "gamefaqs-card-locations-24067" },
  ],
  30: [
    { summary: "Win from Innkeeper at Treno/Pub", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Thug at Treno/Pub", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Servant at Treno/Queen's House", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Wendy Grocer at Conde Petie/Item Shop", availability: "Disc 2-3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from John Fruitbringer at Conde Petie/Item Shop", availability: "Disc 2-3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Kelley Fingerwater at Conde Petie/Shrine", availability: "Disc 2-3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.189 at Mage Village/Pond", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.44 at Mage Village/Pond", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.192 at Mage Village/Synthesist", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Doug at Alexandria/Item Shop", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Toms Mother at Alexandria/Square", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Iila at Alexandria/Residence", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Olivier at Lindblum/Shopping Area", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Joanna at Lindblum/Shopping Area", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Synthesist at Alexandria/Alley", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Old lady at Alexandria/By the Steeple", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Weimar at Alexandria/By the Steeple", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Bookworm at Daguerreo/Entrance", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Synthesist Expert at Daguerreo/Right Hall", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Scholar at Daguerreo/Right Hall", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Weaponsmith at Daguerreo/Left Hall", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Librarian at Daguerreo/2nd Floor", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Old Man at Daguerreo/2nd floor", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Scholar at Daguerreo/2nd Floor", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Engineer Zebolt at Daguerreo/2nd Floor", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Sky Chocobo at Chocobo's Paradise", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Reef Chocobo at Chocobo's Paradise", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "32/256 source-reported card drop from Troll", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
  ],
  31: [
    { summary: "Win from Mick at Alexandria/Main Street", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Honourable Lord at Alexandria/Square", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Honourable Lady at Alexandria/Square", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Synthesist at Alexandria/Synthesist", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Synthesist Wife at Alexandria/Synthesist", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Fishman at Alexandria/Inn", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Hippolady at Alexandria/Inn", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Tim at Lindblum/Station Area", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Thug at Treno/Gate", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Waitress at Treno/Pub", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Young Nobleman at Treno/Bishop's House", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Noblewoman at Treno/Bishop's House", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Random Player 1 at Treno/Card Stadium", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Old Man at Treno/Knight's House", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Tot at Treno/Tot Residence", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Burmecian Soldier Dan at Cleyra/Town Area", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Burmecian Refugee Learie at Cleyra/Town Area", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Robert Dogherder at Conde Petie/Pathway", availability: "Disc 2-3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Granin Miller at Conde Petie/Inn", availability: "Disc 2-3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Shamis Gatekeeper at Conde Petie/Shrine", availability: "Disc 2-3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.33 at Mage Village/Water Mill", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.111 at Mage Village/Water Mill", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.56 at Mage Village/Cemetery", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Michelle at Alexandria/Main Street", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Maggie at Alexandria/Pub", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Honourable Lady at Alexandria/Square", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Cardona Bishop during Treno's card tournament", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Carpenters Assistant 2 at Lindblum/Square", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Female Customer at Lindblum/Wpn. Shop", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Toms Mother at Alexandria/Square", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Tour Guide at Alexandria/Square", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Ashley at Alexandria/Alley", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Scholar at Daguerreo/Right Hall", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Adventurer at Daguerreo/Left Hall", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Weaponsmith at Daguerreo/Left Hall", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Librarian at Daguerreo/2nd Floor", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Old Man at Daguerreo/2nd floor", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Scholar at Daguerreo/2nd Floor", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Engineer Zebolt at Daguerreo/2nd Floor", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Mountain Chocobo at Chocobo's Paradise", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Trude at Dali/Windmill 1F", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.24 at Mage Village/Entrance", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "32/256 source-reported card drop from Epitaph", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
  ],
  32: [
    { summary: "Win from Maggie at Alexandria/Pub", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Dante the Signmaker at Alexandria/Pub", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Ashley at Alexandria/Pub", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Florist at Alexandria/Square", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Boatman at Alexandria/By the Steeple", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Retired Boatman at Alexandria/By the Steeple", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Tom at Alexandria/By the Steeple", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Thomas at Lindblum/Station Area", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Rita at Lindblum/Station Area", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Member No.56 at Lindblum/Theatre Ave", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Member No.29 at Lindblum/Theatre Ave", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Thug+ at Treno/Gate", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Nobleman at Treno/Gate", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Adventurer at Treno/Bishop's House", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Nobleman at Treno/Bishop's House", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Random Player 2 at Treno/Card Stadium", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Burmecian Kid Jack at Cleyra/Town Area", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Burmecian Kid Adam at Cleyra/Town Area", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Barbara Gibgab at Conde Petie/Inn", availability: "Disc 2-3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Ryan at Alexandria/Main Street", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Dante the Signmaker at Alexandria/Pub", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Shopkeeper at Alexandria/Wpn. Shop", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Synthesist at Alexandria/Synthesist", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Cardona Bishop during Treno's card tournament", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from I.D Engineer at Lindblum/B.D Station", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Card Boy at Lindblum/Station Area", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Patient Fanni at Treno/Card Stadium [Narciss]", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Ryan at Alexandria/Square", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Shopkeeper at Alexandria/Square", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Man at Alexandria/Square", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Adventurer at Daguerreo/Left Hall", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Weaponsmith at Daguerreo/Left Hall", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Librarian at Daguerreo/2nd Floor", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Old Man at Daguerreo/2nd floor", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Engineer Zebolt at Daguerreo/2nd Floor", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Genome at Mage Village/Entrance", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.24 at Mage Village/Entrance", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "32/256 source-reported card drop from Red Dragon", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
  ],
  33: [
    { summary: "Win from Noble Lord at Alexandria/Main Street", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Nikolai at Alexandria/Main Street", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Old Man at Alexandria/Residence", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Doug at Alexandria/Item Shop", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Iila at Alexandria/Residence", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Morrid at Observatory/Shack", availability: "Disc 1-2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Noblewoman at Treno/Gate", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Girl at Treno/Walkway", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Female Adventurer at Treno/Queen's House", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Bandit at Treno/Queen's House", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Random Player 3 at Treno/Card Stadium", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Nikolai at Alexandria/Main Street", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Hippaul at Alexandria/Main Street", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Honourable Lord at Alexandria/Square", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Zenero at Alexandria/Wpn. Shop", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Cardona Bishop during Treno's card tournament", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Card Freak at Lindblum/Station Area", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Hippaul at Alexandria/Inn", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Fishman at Alexandria/Inn", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Hippolady at Alexandria/Inn", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Boatman at Alexandria/By the Steeple", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Moody Lafrecia at Treno/Card Stadium", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Adventurer at Daguerreo/Entrance", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Booklover at Daguerreo/Entrance", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Adventurer at Daguerreo/Left Hall", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Weaponsmith at Daguerreo/Left Hall", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Old Man at Daguerreo/2nd floor", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Sea Chocobo at Chocobo's Paradise", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Genome at Mage Village/Entrance", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.24 at Mage Village/Entrance", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.123 at Mage Village/Inn", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "32/256 source-reported card drop from Grenade", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "32/256 source-reported card drop from Yan", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
  ],
  34: [
    { summary: "Win from Shopkeeper at Alexandria/Wpn. Shop", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Ryan at Alexandria/Wpn. Shop", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Hippaul at Alexandria/Inn", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Shopkeeper Eve at Dali/Wpn. Shop", availability: "Disc 1-3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Gus at Lindblum/Square", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Lilian at Lindblum/The Doom Pub", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Father at Treno/Card Stadium", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Treasure Hunter at Fossil Roo/Cavern", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.24 at Mage Village/Entrance", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.234 at Mage Village/Inn", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.123 at Mage Village/Inn", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Old Lady at Alexandria/Main Street", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Flower Girl at Alexandria/Square", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Benero at Alexandria/Wpn. Shop", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Cardona Bishop during Treno's card tournament", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Ovenmeister at Alexandria/Main Street", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Red Mage at Alexandria/Inn", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Red Mage at Alexandria/Inn", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Flower Girl at Alexandria/By the Steeple", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Tom at Alexandria/By the Steeple", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Retired Boatman at Alexandria/By the Steeple", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Bookworm at Daguerreo/Entrance", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Synthesist Expert at Daguerreo/Right Hall", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Adventurer at Daguerreo/Left Hall", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Sky Chocobo at Chocobo's Paradise", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Genome at Mage Village/Entrance", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.24 at Mage Village/Entrance", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.123 at Mage Village/Inn", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.234 at Mage Village/Inn", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "32/256 source-reported card drop from Draken", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
  ],
  35: [
    { summary: "Win from Female Red Mage at Lindblum/Shopping Area", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Card Freak Gon at Lindblum/Residence", availability: "Disc 1-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Old Margaret at Lindblum/B.D Station", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Drunk at Treno/Knight's House", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Wendy Grocer at Conde Petie/Item Shop", availability: "Disc 2-3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from John Fruitbringer at Conde Petie/Item Shop", availability: "Disc 2-3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Kelley Fingerwater at Conde Petie/Shrine", availability: "Disc 2-3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.189 at Mage Village/Pond", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.44 at Mage Village/Pond", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.192 at Mage Village/Synthesist", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Race Hippaul to level 30 at Alexandria/Main Street", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Hippolady at Alexandria/Main Street", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Toms Mother at Alexandria/Square", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Genero at Alexandria/Wpn. Shop", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Immigrant from Lindblum at Alexandria/Main Street", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Michelle at Alexandria/Main Street", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Nikolai at Alexandria/Main Street", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Synthesist at Alexandria/Alley", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Old Lady at Alexandria/By the Steeple", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Weimar at Alexandria/By the Steeple", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Scholar at Daguerreo/Right Hall", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Scholar at Daguerreo/2nd Floor", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Part-Time Worker Mary at Dali/Wpn. Shop", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Genome at Mage Village/Entrance", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Genome at Mage Village/Inn", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.123 at Mage Village/Inn", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.234 at Mage Village/Inn", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "32/256 source-reported card drop from Meltigemini", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
  ],
  36: [
    { summary: "Win from Lady with an Apron at Lindblum/Church Street", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Yaup at Lindblum/Church", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Nobleman at Treno/King's House", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Robert Dogherder at Conde Petie/Pathway", availability: "Disc 2-3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Granin Miller at Conde Petie/Inn", availability: "Disc 2-3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Shamis Gatekeeper at Conde Petie/Shrine", availability: "Disc 2-3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.33 at Mage Village/Water Mill", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.111 at Mage Village/Water Mill", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.56 at Mage Village/Cemetery", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Man at Alexandria/Main Street", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Boatman at Alexandria/By the Steeple", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Old Woman at Alexandria/Main Street", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Iila at Alexandria/Main Street", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Old Man at Alexandria/Main Street", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Tour Guide at Alexandria/Square", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Toms Mother at Alexandria/Square", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Ashley at Alexandria/Alley", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Mario at Treno/Slums", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Librarian at Daguerreo/2nd Floor", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Engineer Zebolt at Daguerreo/2nd Floor", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Genome at Mage Village/Inn", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.123 at Mage Village/Inn", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.234 at Mage Village/Inn", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.189 at Mage Village/Pond", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "32/256 source-reported card drop from Grand Dragon", availability: "Disc 1-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "32/256 source-reported card drop from Quale", availability: "Disc 1-4", sourceId: "gamefaqs-card-locations-24067" },
  ],
  37: [
    { summary: "Win from Attendant at Lindblum/T.D Station", availability: "Disc 1/3/4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Pigeon Lover at Lindblum/Station Area", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Aspiring Artist Michael at Lindblum/Studio", availability: "Disc 1/3/4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Noblewoman at Treno/King's House", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Barbara Gibgab at Conde Petie/Inn", availability: "Disc 2-3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Ryan at Alexandria/Main Street", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Old Man at Alexandria/Main Street", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Shopkeeper at Alexandria/Wpn. Shop", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Synthesist at Alexandria/Synthesist", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Retired Boatman at Alexandria/By the Steeple", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Young Lady at Lindblum/Main Street", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Craftsman at Lindblum/Main Street", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Ryan at Alexandria/Square", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Shopkeeper at Alexandria/Square", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Man at Alexandria/Square", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Weaponsmith at Daguerreo/Left Hall", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Old Man at Daguerreo/2nd floor", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Field Chocobo at Chocobo's Paradise", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Genome at Mage Village/Inn", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.234 at Mage Village/Inn", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.44 at Mage Village/Pond", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.189 at Mage Village/Pond", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "32/256 source-reported card drop from Worm Hydra", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
  ],
  38: [
    { summary: "Win from Chef at Summit Station/Rest Stop", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Worker at Summit Station/Rest Stop", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Part-Time Worker Mary at S. Gate/Alexan. Sta", availability: "Disc 2-3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Guard at S. Gate/Treno Gate", availability: "Disc 2-3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Natalie at Treno/Slums", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Shopkeeper at Treno/Slums", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Thug at Treno/Slums", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Nikolai at Alexandria/Main Street", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Hippaul at Alexandria/Main Street", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Tour Guide at Alexandria/Main Street", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Tom at Alexandria/By the Steeple", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Olivier at Lindblum/Shopping Area", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Joanna at Lindblum/Shopping Area", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Hippaul at Alexandria/Inn", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Fishman at Alexandria/Inn", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Hippolady at Alexandria/Inn", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Adventurer at Daguerreo/Left Hall", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Sea Chocobo at Chocobo's Paradise", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.24 at Mage Village/Entrance", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Genome at Mage Village/Inn", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.44 at Mage Village/Pond", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Genome at Mage Village/Pond", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.189 at Mage Village/Pond", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Lani at Madain Sari/Kitchen", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "32/256 source-reported card drop from Hecteyes", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
  ],
  39: [
    { summary: "Win from Queen Stella at Treno/Queen's House", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Scholar at Treno/Synthesist", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Shopkeeper at Treno/Synthesist", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Mick at Alexandria/Main Street", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Onionmeister at Alexandria/By the Steeple", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Carpenters Assistant 2 at Lindblum/Square", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Female Customer at Lindblum/Wpn. Shop", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Ovenmeister at Alexandria/Main Street", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Red Mage at Alexandria/Inn", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Red Mage at Alexandria/Inn", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Genome at Mage Village/Entrance", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.44 at Mage Village/Pond", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Genome at Mage Village/Pond", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.189 at Mage Village/Pond", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.192 at Mage Village/Synthesist", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Part-Time Worker Jeff at Dali/Wpn. Shop", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Lani at Madain Sari/Kitchen", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "32/256 source-reported card drop from Behemoth", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "32/256 source-reported card drop from Ogre (A)", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "32/256 source-reported card drop from Ogre (B)", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
  ],
  40: [
    { summary: "Win from Innkeeper at Treno/Pub", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Thug at Treno/Pub", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Servant at Treno/Queen's House", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Race Hippaul to level 40 at Alexandria/Main Street", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Doug at Alexandria/Item Shop", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Iila at Alexandria/Residence", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from I.D Engineer at Lindblum/B.D Station", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Card Boy at Lindblum/Station Area", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Patient Fanni at Treno/Card Stadium [Narciss]", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Immigrant from Lindblum at Alexandria/Main Street", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Michelle at Alexandria/Main Street", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Nikolai at Alexandria/Main Street", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Reef Chocobo at Chocobo's Paradise", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.44 at Mage Village/Pond", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Genome at Mage Village/Pond", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.123 at Mage Village/Inn", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.192 at Mage Village/Synthesist", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.56 at Mage Village/Cemetery", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Lani at Madain Sari/Kitchen", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "32/256 source-reported card drop from Armstrong", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
  ],
  41: [
    { summary: "Win from Waitress at Treno/Pub", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Random Player 1 at Treno/Card Stadium", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Tot at Treno/Tot Residence", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Burmecian Soldier Dan at Cleyra/Town Area", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Burmecian Refugee Learie at Cleyra/Town Area", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Maggie at Alexandria/Pub", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Honourable Lady at Alexandria/Square", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Card Freak at Lindblum/Station Area", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Old Woman at Alexandria/Main Street", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Iila at Alexandria/Main Street", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Old Man at Alexandria/Main Street", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Mario at Treno/Slums", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Moody Lafrecia at Treno/Card Stadium", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Adventurer at Daguerreo/Entrance", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Booklover at Daguerreo/Entrance", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Mountain Chocobo at Chocobo's Paradise", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.33 at Mage Village/Water Mill", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.234 at Mage Village/Inn", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Genome at Mage Village/Pond", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.192 at Mage Village/Synthesist", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.56 at Mage Village/Cemetery", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Lani at Madain Sari/Kitchen", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "32/256 source-reported card drop from Ash", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "32/256 source-reported card drop from Chimera", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
  ],
  42: [
    { summary: "Win from Nobleman at Treno/Gate", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Random Player 2 at Treno/Card Stadium", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Burmecian Kid Jack at Cleyra/Town Area", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Burmecian Kid Adam at Cleyra/Town Area", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Dante the Signmaker at Alexandria/Pub", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Young Lady at Lindblum/Main Street", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Craftsman at Lindblum/Main Street", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Lucious Ellie at Treno/Card Stadium", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Bookworm at Daguerreo/Entrance", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Synthesist Expert at Daguerreo/Right Hall", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Sky Chocobo at Chocobo's Paradise", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Genome at Mage Village/Inn", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Genome at Mage Village/Water Mill", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.33 at Mage Village/Water Mill", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.192 at Mage Village/Synthesist", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.56 at Mage Village/Cemetery", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "32/256 source-reported card drop from Lich (Crystal)", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "32/256 source-reported card drop from Wraith (Red)", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
  ],
  43: [
    { summary: "Win from Girl at Treno/Walkway", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Random Player 3 at Treno/Card Stadium", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Honourable Lord at Alexandria/Square", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Olivier at Lindblum/Shopping Area", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Joanna at Lindblum/Shopping Area", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Boatman at Alexandria/By the Steeple", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Lucious Ellie at Treno/Card Stadium", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Card Freak Cil at the Treno/Card Stadium", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Scholar at Daguerreo/Right Hall", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Scholar at Daguerreo/2nd Floor", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Genome at Mage Village/Water Mill", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.33 at Mage Village/Water Mill", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.189 at Mage Village/Pond", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.56 at Mage Village/Cemetery", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "32/256 source-reported card drop from Gargoyle", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
  ],
  44: [
    { summary: "Win from Black Mage No.24 at Mage Village/Entrance", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.234 at Mage Village/Inn", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.123 at Mage Village/Inn", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Flower Girl at Alexandria/Square", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Carpenters Assistant 2 at Lindblum/Square", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Female Customer at Lindblum/Wpn. Shop", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Flower Girl at Alexandria/By the Steeple", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Tom at Alexandria/By the Steeple", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Retired Boatman at Alexandria/By the Steeple", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Lucious Ellie at Treno/Card Stadium", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Card Freak Cil at the Treno/Card Stadium", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Gambler Grecchio at Treno/Card Stadium [Garde 3]", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Librarian at Daguerreo/2nd Floor", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Engineer Zebolt at Daguerreo/2nd Floor", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Genome at Mage Village/Water Mill", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.33 at Mage Village/Water Mill", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.44 at Mage Village/Pond", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "32/256 source-reported card drop from Stilva", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "32/256 source-reported card drop from Vepal (Green)", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "32/256 source-reported card drop from Vepal (Red)", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
  ],
  45: [
    { summary: "Win from John Fruitbringer at Conde Petie/Item Shop", availability: "Disc 2-3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Kelley Fingerwater at Conde Petie/Shrine", availability: "Disc 2-3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.189 at Mage Village/Pond", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.44 at Mage Village/Pond", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.192 at Mage Village/Synthesist", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Toms Mother at Alexandria/Square", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from I.D Engineer at Lindblum/B.D Station", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Card Boy at Lindblum/Station Area", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Patient Fanni at Treno/Card Stadium [Narciss]", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Synthesist at Alexandria/Alley", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Old Lady at Alexandria/By the Steeple", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Weimar at Alexandria/By the Steeple", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Lucious Ellie at Treno/Card Stadium", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Card Freak Cil at the Treno/Card Stadium", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Gambler Grecchio at Treno/Card Stadium [Garde 3]", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Weaponsmith at Daguerreo/Left Hall", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Old Man at Daguerreo/2nd floor", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Genome at Mage Village/Water Mill", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Genome at Mage Village/Pond", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Straight Shooter Shak at Treno/Card Stadium", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Lani at Madain Sari/Kitchen", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "32/256 source-reported card drop from Grimlock", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
  ],
  46: [
    { summary: "Win from Robert Dogherder at Conde Petie/Pathway", availability: "Disc 2-3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Granin Miller at Conde Petie/Inn", availability: "Disc 2-3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Shamis Gatekeeper at Conde Petie/Shrine", availability: "Disc 2-3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.33 at Mage Village/Water Mill", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.111 at Mage Village/Water Mill", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.56 at Mage Village/Cemetery", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Card Freak at Lindblum/Station Area", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Tour Guide at Alexandria/Square", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Toms Mother at Alexandria/Square", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Ashley at Alexandria/Alley", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Moody Lafrecia at Treno/Card Stadium", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Card Freak Cil at Treno/Card Stadium", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Gambler Grecchio at Treno/Card Stadium [Garde 3]", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Adventurer at Daguerreo/Entrance", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Booklover at Daguerreo/Entrance", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Adventurer at Daguerreo/Left Hall", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.24 at Mage Village/Entrance", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.192 at Mage Village/Synthesist", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Straight Shooter Shak at Treno/Card Stadium", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "32/256 source-reported card drop from Tonberry", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
  ],
  47: [
    { summary: "Win from Ryan at Alexandria/Main Street", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Shopkeeper at Alexandria/Weapon Shop", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Synthesist at Alexandria/Synthesist", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Ryan at Alexandria/Square", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Shopkeeper at Alexandria/Square", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Man at Alexandria/Square", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Gambler Grecchio at Treno/Card Stadium [Garde 3]", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Bookworm at Daguerreo/Entrance", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Synthesist Expert at Daguerreo/Right Hall", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Sky Chocobo at Chocobo's Paradise", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Genome at Mage Village/Entrance", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.56 at Mage Village/Cemetery", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Straight Shooter Shak at Treno/Card Stadium", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "32/256 source-reported card drop from Kraken (Crystal)", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "32/256 source-reported card drop from Veteran", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
  ],
  48: [
    { summary: "Win from Hippaul at Alexandria/Main Street", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Hippaul at Alexandria/Inn", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Fishman at Alexandria/Inn", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Hippolady at Alexandria/Inn", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Scholar at Daguerreo/Right Hall", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Scholar at Daguerreo/2nd Floor", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Sea Chocobo at Chocobo's Paradise", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.123 at Mage Village/Inn", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.33 at Mage Village/Water Mill", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Straight Shooter Shak at Treno/Card Stadium", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "32/256 source-reported card drop from Shell Dragon (A)", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "32/256 source-reported card drop from Shell Dragon (B)", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "32/256 source-reported card drop from Tiamat (Crystal)", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
  ],
  49: [
    { summary: "Win from Red Mage at Alexandria/Inn", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Red Mage at Alexandria/Inn", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Lucious Ellie at Treno/Card Stadium", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Librarian at Daguerreo/2nd Floor", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Engineer Zebolt at Daguerreo/2nd Floor", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Genome at Mage Village/Water Mill", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.234 at Mage Village/Inn", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Malboro Master Joe at Treno/Card Stadium", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "32/256 source-reported card drop from Malboro", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
  ],
  50: [
    { summary: "Win from Beast Master Gilbert at Treno/Card Stadium", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "32/256 source-reported card drop from Mover", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
  ],
  51: [
    { summary: "Win from Genome at Mage Village/Water Mill", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Beast Master Gilbert at Treno/Card Stadium", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "32/256 source-reported card drop from Abadon (A)", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "32/256 source-reported card drop from Abadon (B)", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "32/256 source-reported card drop from Iron Man", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
  ],
  52: [
    { summary: "Win from Beast Master Gilbert at Treno/Card Stadium", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Worker #9 at Treno/Card Stadium", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
  ],
  53: [
    { summary: "Win from Gambler Grecchio at Treno/Card Stadium [Garde 3]", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Beast Master Gilbert at Treno/Card Stadium", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Gilbert's Teacher at Treno/Card Stadium", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
  ],
  54: [
    { summary: "Win from Straight Shooter Shak at Treno/Card Stadium", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Beast Master Gilbert at Treno/Card Stadium", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Master Phantom at Memoria/Stairs of Time", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
  ],
  55: [
    { summary: "Win from Beast Master Gilbert at Treno/Card Stadium", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Dark Phantom at Memoria/Stairs", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "32/256 source-reported card drop from Ozma", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
  ],
  56: [
    { summary: "Win from Rare Phantom at Memoria/Time Warp", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
  ],
  57: [
    { summary: "Win from Card Boy at Lindblum/Station Area", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Patient Fanni at Treno/Card Stadium [Narciss]", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Genome at Mage Village/Inn", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.56 at Mage Village/Cemetery", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Magic Master Thalisa at Treno/Card Stadium", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Strong Phantom at Memoria/Lost Memory", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "32/256 source-reported card drop from Hades", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
  ],
  58: [
    { summary: "Win from Black Mage No.189 at Mage Village/Pond", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Magic Master Thalisa at Treno/Card Stadium", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Strong Phantom at Memoria/Lost Memory", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
  ],
  59: [
    { summary: "Win from Moody Lafrecia at Treno/Card Stadium", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Adventurer at Daguerreo/Entrance", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Booklover at Daguerreo/Entrance", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Given by the Young man at Daguerreo/2nd Floor", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.33 at Mage Village/Water Mill", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.189 at Mage Village/Pond", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Magic Master Thalisa at Treno/Card Stadium", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Strong Phantom at Memoria/Lost Memory", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
  ],
  60: [
    { summary: "Win from Young Lady at Lindblum/Main Street", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Craftsman at Lindblum/Main Street", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Genome at Mage Village/Entrance", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.44 at Mage Village/Pond", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Straight Shooter Shak at Treno/Card Stadium", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Eidolon Master Leyra at Treno/Card Stadium", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "32/256 source-reported card drop from Garuda (Friendly)", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "32/256 source-reported card drop from Valia Pira", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
  ],
  61: [
    { summary: "Win from Scholar at Daguerreo/Right Hall", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Scholar at Daguerreo/2nd Floor", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Genome at Mage Village/Pond", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Eidolon Master Leyra at Treno/Card Stadium", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Lani at Madain Sari/Kitchen", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Strong Phantom at Memoria/Lost Memory", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "32/256 source-reported card drop from Maliris (Crystal)", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "32/256 source-reported card drop from Ring Leader", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
  ],
  62: [
    { summary: "Win from Carpenters Assistant 2 at Lindblum/Square", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Female Customer at Lindblum/Weapon Shop", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.234 at Mage Village/Inn", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.192 at Mage Village/Synthesist", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Eidolon Master Leyra at Treno/Card Stadium", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "32/256 source-reported card drop from Taharka", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "32/256 source-reported card drop from Tantarian", availability: "Disc 2-3", sourceId: "gamefaqs-card-locations-24067" },
  ],
  63: [
    { summary: "Win from Bookworm at Daguerreo/Entrance", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Synthesist Expert at Daguerreo/Right Hall", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Sky Chocobo at Chocobo's Paradise", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Genome at Mage Village/Water Mill", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.44 at Mage Village/Pond", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Eidolon Master Leyra at Treno/Card Stadium", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Strong Phantom at Memoria/Lost Memory", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "32/256 source-reported card drop from Ark", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "32/256 source-reported card drop from Earth Guardian", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
  ],
  64: [
    { summary: "Win from Genome at Mage Village/Pond", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.44 at Mage Village/Pond", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Eidolon Master Leyra at Treno/Card Stadium", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Lani at Madain Sari/Kitchen", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Strong Phantom at Memoria/Lost Memory", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Rare Phantom at Memoria/Time Warp", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
  ],
  65: [
    { summary: "Win from Straight Shooter Shak at Treno/Card Stadium", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Eidolon Master Leyra at Treno/Card Stadium", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Strong Phantom at Memoria/Lost Memory", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
  ],
  67: [
    { summary: "Win from Eidolon Master Leyra at Treno/Card Stadium", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
  ],
  68: [
    { summary: "Win from Joanna at Lindblum/Shopping Area", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.123 at Mage Village/Inn", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Genome at Mage Village/Pond", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Eidolon Master Leyra at Treno/Card Stadium", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Lani at Madain Sari/Kitchen", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "32/256 source-reported card drop from Silver Dragon", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
  ],
  69: [
    { summary: "Win from Old Man at Daguerreo/2nd Floor", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.56 at Mage Village/Cemetery", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Straight Shooter Shak at Treno/Card Stadium", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Eidolon Master Leyra at Treno/Card Stadium", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Strong Phantom at Memoria/Lost Memory", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
  ],
  70: [
    { summary: "Win from Eidolon Master Leyra at Treno/Card Stadium", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Master Phantom at Memoria/Stairs of Time", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
  ],
  72: [
    { summary: "Win from Straight Shooter Shak at Treno/Card Stadium", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Weapon Master Hunt at Treno/Card Stadium", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Strong Phantom at Memoria/Lost Memory", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
  ],
  73: [
    { summary: "Win from Black Mage No.192 at Mage Village/Synthesist", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Weapon Master Hunt at Treno/Card Stadium", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Strong Phantom at Memoria/Lost Memory", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Rare Phantom at Memoria/Time Warp", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
  ],
  74: [
    { summary: "Win from Gambler Grecchio at Treno/Card Stadium [Garde 3]", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.234 at Mage Village/Inn", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Strong Phantom at Memoria/Lost Memory", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Rare Phantom at Memoria/Time Warp", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "32/256 source-reported card drop from Nova Dragon", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "32/256 source-reported card drop from Yan (Friendly)", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
  ],
  75: [
    { summary: "Win from Dark Phantom at Memoria/Stairs", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
  ],
  76: [
    { summary: "Win from Black Mage No.56 at Mage Village/Cemetery", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Defence Phantom at Memoria/Recollection", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Rare Phantom at Memoria/Time Warp", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
  ],
  77: [
    { summary: "Win from Mario during Treno's card tournament", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.56 at Mage Village/Cemetery", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Rare Phantom at Memoria/Time Warp", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
  ],
  78: [
    { summary: "Win from Old Woman at Alexandria/Main Street", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Iila at Alexandria/Main Street", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Old Man at Alexandria/Main Street", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Mario at Treno/Slums", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Gambler Grecchio at Treno/Card Stadium [Garde 3]", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Adventurer at Daguerreo/Left Hall", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.24 at Mage Village/Entrance", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.189 at Mage Village/Pond", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Weapon Master Hunt at Treno/Card Stadium", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
  ],
  79: [
    { summary: "Race Hippaul to level 70 at Alexandria/Main Street", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Card Freak Cil at Treno/Card Stadium", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.123 at Mage Village/Inn", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Strong Phantom at Memoria/Lost Memory", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Rare Phantom at Memoria/Time Warp", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
  ],
  80: [
    { summary: "Win from Weapon Master Hunt at Treno/Card Stadium", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "32/256 source-reported card drop from Gizamaluke", availability: "Disc 1", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "32/256 source-reported card drop from Soldier (A)", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "32/256 source-reported card drop from Soldier (B)", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
  ],
  81: [
    { summary: "Win from Four-Armed Man at Daguerreo/Right Hall", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
  ],
  82: [
    { summary: "Win from Four-Armed Man at Daguerreo/Right Hall", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
  ],
  83: [
    { summary: "Win from Four-Armed Man at Daguerreo/Right Hall", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Master Phantom at Memoria/Stairs of Time", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
  ],
  84: [
    { summary: "Win from Four-Armed Man at Daguerreo/Right Hall", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
  ],
  85: [
    { summary: "Win from Four-Armed Man at Daguerreo/Right Hall", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
  ],
  86: [
    { summary: "Win from Four-Armed Man at Daguerreo/Right Hall", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
  ],
  87: [
    { summary: "Chocograph 6 Cold Field treasure", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Four-Armed Man at Daguerreo/Right Hall", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
  ],
  88: [
    { summary: "Win from Four-Armed Man at Daguerreo/Right Hall", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
  ],
  90: [
    { summary: "Hot & Cold completion reward from Fat Chocobo", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
  ],
  92: [
    { summary: "Win from Granin Miller at Conde Petie/Inn", availability: "Disc 2-3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Shamis Gatekeeper at Conde Petie/Shrine", availability: "Disc 2-3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.33 at Mage Village/Water Mill", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.111 at Mage Village/Water Mill", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.56 at Mage Village/Cemetery", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Mario during Treno's card tournament", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Toms Mother at Alexandria/Square", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Tour Guide at Alexandria/Square", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Ashley at Alexandria/Alley", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Bookworm at Daguerreo/Entrance", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Synthesist Expert at Daguerreo/Right Hall", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Sky Chocobo at Chocobo's Paradise", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Rare Phantom at Memoria/Time Warp", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "32/256 source-reported card drop from Gigan Toad", availability: "Disc 1-4", sourceId: "gamefaqs-card-locations-24067" },
  ],
  93: [
    { summary: "Win from Sailor Erin during Treno's card tournament", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Oglop Master Bon at Treno/Card Stadium", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Malboro Master Joe at Treno/Card Stadium", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
  ],
  94: [
    { summary: "Receive by talking to the Girl at Alexandria/Square", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Gambler Grecchio at Treno/Card Stadium [Garde 3]", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Librarian at Daguerreo/2nd Floor", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Engineer Zebolt at Daguerreo/2nd Floor", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.192 at Mage Village/Synthesist", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Strong Phantom at Memoria/Lost Memory", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
  ],
  95: [
    { summary: "Win from Adventurer at Daguerreo/Left Hall", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.24 at Mage Village/Entrance", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Black Mage No.33 at Mage Village/Water Mill", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Strong Phantom at Memoria/Lost Memory", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Rare Phantom at Memoria/Time Warp", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
  ],
  96: [
    { summary: "Win from Genome at Mage Village/Entrance", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Genome at Mage Village/Water Mill", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Strong Phantom at Memoria/Lost Memory", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Rare Phantom at Memoria/Time Warp", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
  ],
  97: [
    { summary: "Win from Michelle at Alexandria/Main Street", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Nikolai at Alexandria/Main Street", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Card Freak Cil at Treno/Card Stadium", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Weaponsmith at Daguerreo/Left Hall", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Old Man at Daguerreo/2nd Floor", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "Win from Genome at Mage Village/Inn", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "32/256 source-reported card drop from Adamantoise", availability: "Disc 3-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "32/256 source-reported card drop from Dracozombie", availability: "Disc 2-4", sourceId: "gamefaqs-card-locations-24067" },
    { summary: "32/256 source-reported card drop from Ralvuimago", availability: "Disc 2", sourceId: "gamefaqs-card-locations-24067" },
  ],
  98: [
    { summary: "Card at the Desert Palace/Sanctum", availability: "Disc 3", sourceId: "gamefaqs-card-locations-24067" },
  ],
  99: [
    { summary: "Win from Rare Phantom at Memoria/Time Warp", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
  ],
  100: [
    { summary: "Win from Rare Phantom at Memoria/Time Warp", availability: "Disc 4", sourceId: "gamefaqs-card-locations-24067" },
  ],
};

export const tetraMasterCards: TetraMasterCard[] = cardNames.map((name, index) => {
  const number = index + 1;
  const numberKey = String(number).padStart(3, "0");
  const firstListedOpportunity = firstListedOpportunities[index];
  return {
    id: `tetra-master.card.${numberKey}`,
    number,
    name,
    objectiveId: `tetra-master.card.${numberKey}`,
    sourceIds: [...tetraMasterCardSourceIds],
    firstListedOpportunity: {
      ...firstListedOpportunity,
      sourceId: "gamefaqs-card-locations-24067",
    },
    ...(additionalCardOpportunities[number] ? { additionalOpportunities: additionalCardOpportunities[number] } : {}),
    ...(cardSourceAliases[number] ? { sourceAliases: cardSourceAliases[number] } : {}),
    ...(name === "Namingway" ? { missableIds: ["missable.disc-3.card-tournament.namingway-card"] } : {}),
  };
});

export const tetraMasterCardObjectives: GameObjective[] = tetraMasterCards.map((card) => ({
  id: card.objectiveId,
  title: `Hold the ${card.name} card in the current collection`,
  category: "collection",
  sourceIds: card.sourceIds,
  chapterIds: ["disc-4.final-preparations"],
  profileIds: ["comprehensive", "perfect", "custom"],
  verification: "partial",
}));
