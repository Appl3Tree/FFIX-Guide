import assert from "node:assert/strict";
import test from "node:test";
import { sources } from "../src/data/sources.ts";
import { tetraMasterCards as tetraMasterCardsData } from "../src/data/tetraMasterCards.ts";
import { withVerificationEvidence } from "../scripts/verification-evidence.mjs";

const tetraMasterCards = withVerificationEvidence("tetraMasterCards", tetraMasterCardsData);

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

test("the remaining PlayStation card FAQ opportunities for cards 88–100 are fully crosswalked", () => {
  const expectedFirstListed = [
    [88, "Viltgance", "Exchange 1,800 Hot & Cold points", "Disc 1-4"],
    [89, "Chocobo", "Win from Fat Chocobo at Chocobo's Paradise", "Disc 3-4"],
    [90, "Fat Chocobo", "Win from Fat Chocobo at Chocobo's Paradise", "Disc 3-4"],
    [91, "Mog", "Win from Rare Phantom at Memoria/Time Warp", "Disc 4"],
    [92, "Frog", "Win from Robert Dogherder at Conde Petie/Pathway", "Disc 2-3"],
    [93, "Oglop", "Give Brian Rootrunner an Oglop at Conde Petie/Corridor", "Disc 2-3"],
    [94, "Alexandria", "Reach 200 skips at Alexandria/Square or Steeple", "Disc 1/3/4"],
    [95, "Lindblum", "Check the rubble at the back of Lindblum/Shopping Area", "Disc 2"],
    [96, "Two Moons", "Win from Lucious Ellie at Treno/Card Stadium", "Disc 3"],
    [97, "Gargant", "Win from the Immigrant from Lindblum at Alexandria/Main Street", "Disc 3-4"],
    [98, "Namingway", "Win from Mario during Treno's card tournament", "Disc 3"],
    [99, "Boco", "Win from Fat Chocobo at Chocobo's Paradise", "Disc 3-4"],
    [100, "Airship", "Mountain Crack on the Lost Continent", "Disc 3-4"],
  ];
  for (const [number, name, summary, availability] of expectedFirstListed) {
    const card = tetraMasterCards.find((entry) => entry.number === number);
    assert.equal(card?.name, name);
    assert.equal(card?.firstListedOpportunity.summary, summary);
    assert.equal(card?.firstListedOpportunity.availability, availability);
    assert.ok(sources.some((source) => source.id === card?.firstListedOpportunity.sourceId));
  }

  const expectedByNumber = new Map([
    [88, { name: "Viltgance", routes: [["Win from Four-Armed Man at Daguerreo/Right Hall", "Disc 3-4"]] }],
    [89, { name: "Chocobo", routes: [] }],
    [90, { name: "Fat Chocobo", routes: [["Hot & Cold completion reward from Fat Chocobo", "Disc 4"]] }],
    [91, { name: "Mog", routes: [] }],
    [92, { name: "Frog", routes: [
      ["Win from Granin Miller at Conde Petie/Inn", "Disc 2-3"],
      ["Win from Shamis Gatekeeper at Conde Petie/Shrine", "Disc 2-3"],
      ["Win from Black Mage No.33 at Mage Village/Water Mill", "Disc 2"],
      ["Win from Black Mage No.111 at Mage Village/Water Mill", "Disc 2"],
      ["Win from Black Mage No.56 at Mage Village/Cemetery", "Disc 2"],
      ["Win from Mario during Treno's card tournament", "Disc 3"],
      ["Win from Toms Mother at Alexandria/Square", "Disc 3-4"],
      ["Win from Tour Guide at Alexandria/Square", "Disc 3-4"],
      ["Win from Ashley at Alexandria/Alley", "Disc 3-4"],
      ["Win from Bookworm at Daguerreo/Entrance", "Disc 3-4"],
      ["Win from Synthesist Expert at Daguerreo/Right Hall", "Disc 3-4"],
      ["Win from Sky Chocobo at Chocobo's Paradise", "Disc 3-4"],
      ["Win from Rare Phantom at Memoria/Time Warp", "Disc 4"],
      ["32/256 source-reported card drop from Gigan Toad", "Disc 1-4"],
    ] }],
    [93, { name: "Oglop", routes: [
      ["Win from Sailor Erin during Treno's card tournament", "Disc 3"],
      ["Win from Oglop Master Bon at Treno/Card Stadium", "Disc 4"],
      ["Win from Malboro Master Joe at Treno/Card Stadium", "Disc 4"],
    ] }],
    [94, { name: "Alexandria", routes: [
      ["Receive by talking to the Girl at Alexandria/Square", "Disc 3-4"],
      ["Win from Gambler Grecchio at Treno/Card Stadium [Garde 3]", "Disc 3"],
      ["Win from Librarian at Daguerreo/2nd Floor", "Disc 3-4"],
      ["Win from Engineer Zebolt at Daguerreo/2nd Floor", "Disc 3-4"],
      ["Win from Black Mage No.192 at Mage Village/Synthesist", "Disc 4"],
      ["Win from Strong Phantom at Memoria/Lost Memory", "Disc 4"],
    ] }],
    [95, { name: "Lindblum", routes: [
      ["Win from Adventurer at Daguerreo/Left Hall", "Disc 3-4"],
      ["Win from Black Mage No.24 at Mage Village/Entrance", "Disc 4"],
      ["Win from Black Mage No.33 at Mage Village/Water Mill", "Disc 4"],
      ["Win from Strong Phantom at Memoria/Lost Memory", "Disc 4"],
      ["Win from Rare Phantom at Memoria/Time Warp", "Disc 4"],
    ] }],
    [96, { name: "Two Moons", routes: [
      ["Win from Genome at Mage Village/Entrance", "Disc 4"],
      ["Win from Genome at Mage Village/Water Mill", "Disc 4"],
      ["Win from Strong Phantom at Memoria/Lost Memory", "Disc 4"],
      ["Win from Rare Phantom at Memoria/Time Warp", "Disc 4"],
    ] }],
    [97, { name: "Gargant", routes: [
      ["Win from Michelle at Alexandria/Main Street", "Disc 3-4"],
      ["Win from Nikolai at Alexandria/Main Street", "Disc 3-4"],
      ["Win from Card Freak Cil at Treno/Card Stadium", "Disc 3"],
      ["Win from Weaponsmith at Daguerreo/Left Hall", "Disc 3-4"],
      ["Win from Old Man at Daguerreo/2nd Floor", "Disc 3-4"],
      ["Win from Genome at Mage Village/Inn", "Disc 4"],
      ["32/256 source-reported card drop from Adamantoise", "Disc 3-4"],
      ["32/256 source-reported card drop from Dracozombie", "Disc 2-4"],
      ["32/256 source-reported card drop from Ralvuimago", "Disc 2"],
    ] }],
    [98, { name: "Namingway", routes: [["Card at the Desert Palace/Sanctum", "Disc 3"]] }],
    [99, { name: "Boco", routes: [["Win from Rare Phantom at Memoria/Time Warp", "Disc 4"]] }],
    [100, { name: "Airship", routes: [["Win from Rare Phantom at Memoria/Time Warp", "Disc 4"]] }],
  ]);

  for (const [number, expected] of expectedByNumber) {
    const card = tetraMasterCards.find((entry) => entry.number === number);
    assert.equal(card?.name, expected.name);
    const actual = (card?.additionalOpportunities ?? []).map((entry) => [entry.summary, entry.availability]);
    assert.deepEqual(actual, expected.routes, `card ${number} (${expected.name})`);
    assert.ok((card?.additionalOpportunities ?? []).every((entry) =>
      sources.some((source) => source.id === entry.sourceId)), `card ${number} source IDs`);
  }
});

test("the PlayStation card FAQ opportunities for cards 71–79 are fully crosswalked", () => {
  const expectedFirstListed = [
    [71, "Excalibur II", "Win from Weapon Master Hunt at Treno/Card Stadium", "Disc 4"],
    [72, "Ultima Weapon", "Win from Black Mage No.44 at Mage Village/Pond", "Disc 4"],
    [73, "Masamune", "Chocograph 17 treasure at Sea at Dusk", "Disc 3-4"],
    [74, "Elixir", "Chest at South Gate/Bohden Gate", "Disc 3"],
    [75, "Dark Matter", "Chocograph 23 treasure at Fairy Island", "Disc 3-4"],
    [76, "Ribbon", "Race Hippaul to level 50 at Alexandria/Main Street", "Disc 3"],
    [77, "Tiger Racket", "Reach 300 skips at Alexandria/Square or Steeple", "Disc 1/3/4"],
    [78, "Save the Queen", "Listed by the FAQ at Tot's Treno residence (tagged '[no cards]')", "Disc 3"],
    [79, "Genji", "Reach 100 skips at Alexandria/Square or Steeple", "Disc 1/3/4"],
  ];
  for (const [number, name, summary, availability] of expectedFirstListed) {
    const card = tetraMasterCards.find((entry) => entry.number === number);
    assert.equal(card?.name, name);
    assert.equal(card?.firstListedOpportunity.summary, summary);
    assert.equal(card?.firstListedOpportunity.availability, availability);
    assert.ok(sources.some((source) => source.id === card?.firstListedOpportunity.sourceId));
  }

  const expectedByNumber = new Map([
    [71, { name: "Excalibur II", routes: [] }], // Source lists only firstListedOpportunity: Weapon Master Hunt; Master Phantom does not carry #71.
    [72, { name: "Ultima Weapon", routes: [
      ["Win from Straight Shooter Shak at Treno/Card Stadium", "Disc 4"],
      ["Win from Weapon Master Hunt at Treno/Card Stadium", "Disc 4"],
      ["Win from Strong Phantom at Memoria/Lost Memory", "Disc 4"],
    ] }],
    [73, { name: "Masamune", routes: [
      ["Win from Black Mage No.192 at Mage Village/Synthesist", "Disc 4"],
      ["Win from Weapon Master Hunt at Treno/Card Stadium", "Disc 4"],
      ["Win from Strong Phantom at Memoria/Lost Memory", "Disc 4"],
      ["Win from Rare Phantom at Memoria/Time Warp", "Disc 4"],
    ] }],
    [74, { name: "Elixir", routes: [
      ["Win from Gambler Grecchio at Treno/Card Stadium [Garde 3]", "Disc 3"],
      ["Win from Black Mage No.234 at Mage Village/Inn", "Disc 4"],
      ["Win from Strong Phantom at Memoria/Lost Memory", "Disc 4"],
      ["Win from Rare Phantom at Memoria/Time Warp", "Disc 4"],
      ["32/256 source-reported card drop from Nova Dragon", "Disc 4"],
      ["32/256 source-reported card drop from Yan (Friendly)", "Disc 3-4"],
    ] }],
    [75, { name: "Dark Matter", routes: [["Win from Dark Phantom at Memoria/Stairs", "Disc 4"]] }],
    [76, { name: "Ribbon", routes: [
      ["Win from Black Mage No.56 at Mage Village/Cemetery", "Disc 4"],
      ["Win from Defence Phantom at Memoria/Recollection", "Disc 4"],
      ["Win from Rare Phantom at Memoria/Time Warp", "Disc 4"],
    ] }],
    [77, { name: "Tiger Racket", routes: [
      ["Win from Mario during Treno's card tournament", "Disc 3"],
      ["Win from Black Mage No.56 at Mage Village/Cemetery", "Disc 4"],
      ["Win from Rare Phantom at Memoria/Time Warp", "Disc 4"],
    ] }],
    [78, { name: "Save the Queen", routes: [
      ["Win from Old Woman at Alexandria/Main Street", "Disc 3-4"],
      ["Win from Iila at Alexandria/Main Street", "Disc 3-4"],
      ["Win from Old Man at Alexandria/Main Street", "Disc 3-4"],
      ["Win from Mario at Treno/Slums", "Disc 3-4"],
      ["Win from Gambler Grecchio at Treno/Card Stadium [Garde 3]", "Disc 3"],
      ["Win from Adventurer at Daguerreo/Left Hall", "Disc 3-4"],
      ["Win from Black Mage No.24 at Mage Village/Entrance", "Disc 4"],
      ["Win from Black Mage No.189 at Mage Village/Pond", "Disc 4"],
      ["Win from Weapon Master Hunt at Treno/Card Stadium", "Disc 4"],
    ] }],
    [79, { name: "Genji", routes: [
      ["Race Hippaul to level 70 at Alexandria/Main Street", "Disc 3"],
      ["Win from Card Freak Cil at Treno/Card Stadium", "Disc 3"],
      ["Win from Black Mage No.123 at Mage Village/Inn", "Disc 4"],
      ["Win from Strong Phantom at Memoria/Lost Memory", "Disc 4"],
      ["Win from Rare Phantom at Memoria/Time Warp", "Disc 4"],
    ] }],
  ]);

  const excaliburIICard = tetraMasterCards.find((entry) => entry.number === 71);
  assert.equal(excaliburIICard?.firstListedOpportunity.summary, "Win from Weapon Master Hunt at Treno/Card Stadium");
  assert.ok(!(excaliburIICard?.additionalOpportunities ?? []).some((entry) => entry.summary.includes("Master Phantom")));

  for (const [number, expected] of expectedByNumber) {
    const card = tetraMasterCards.find((entry) => entry.number === number);
    assert.equal(card?.name, expected.name);
    const actual = (card?.additionalOpportunities ?? []).map((entry) => [entry.summary, entry.availability]);
    assert.deepEqual(actual, expected.routes, `card ${number} (${expected.name})`);
    assert.ok((card?.additionalOpportunities ?? []).every((entry) =>
      sources.some((source) => source.id === entry.sourceId)), `card ${number} source IDs`);
  }
});

test("the PlayStation card FAQ opportunities for cards 61–70 are fully crosswalked", () => {
  const expectedFirstListed = [
    [61, "Ifrit", "Win from Card Freak Cil at Treno/Card Stadium", "Disc 3"],
    [62, "Ramuh", "Ring the bell at Alexandria/Steeple before going to Treno", "Disc 3"],
    [63, "Atomos", "Win from Lucious Ellie at Treno/Card Stadium", "Disc 3"],
    [64, "Odin", "Mountain Crack near Oeilvert", "Disc 3-4"],
    [65, "Leviathan", "Win from Genome at Mage Village/Inn", "Disc 4"],
    [66, "Bahamut", "Win from Eidolon Master Leyra at Treno/Card Stadium", "Disc 4"],
    [67, "Ark", "Chocograph 24 treasure at Forgotten Island", "Disc 3-4"],
    [68, "Fenrir", "Win from Olivier at Lindblum/Shopping Area", "Disc 3-4"],
    [69, "Madeen", "Win from Weaponsmith at Daguerreo/Left Hall", "Disc 3-4"],
    [70, "Alexander", "Chocograph 18 treasure at Ocean", "Disc 3-4"],
  ];
  for (const [number, name, summary, availability] of expectedFirstListed) {
    const card = tetraMasterCards.find((entry) => entry.number === number);
    assert.equal(card?.name, name);
    assert.equal(card?.firstListedOpportunity.summary, summary);
    assert.equal(card?.firstListedOpportunity.availability, availability);
    assert.ok(sources.some((source) => source.id === card?.firstListedOpportunity.sourceId));
  }

  const expectedByNumber = new Map([
    [61, { name: "Ifrit", routes: [
      ["Win from Scholar at Daguerreo/Right Hall", "Disc 3-4"],
      ["Win from Scholar at Daguerreo/2nd Floor", "Disc 3-4"],
      ["Win from Genome at Mage Village/Pond", "Disc 4"],
      ["Win from Eidolon Master Leyra at Treno/Card Stadium", "Disc 4"],
      ["Win from Lani at Madain Sari/Kitchen", "Disc 4"],
      ["Win from Strong Phantom at Memoria/Lost Memory", "Disc 4"],
      ["32/256 source-reported card drop from Maliris (Crystal)", "Disc 4"],
      ["32/256 source-reported card drop from Ring Leader", "Disc 3"],
    ] }],
    [62, { name: "Ramuh", routes: [
      ["Win from Carpenters Assistant 2 at Lindblum/Square", "Disc 3-4"],
      ["Win from Female Customer at Lindblum/Weapon Shop", "Disc 3-4"],
      ["Win from Black Mage No.234 at Mage Village/Inn", "Disc 4"],
      ["Win from Black Mage No.192 at Mage Village/Synthesist", "Disc 4"],
      ["Win from Eidolon Master Leyra at Treno/Card Stadium", "Disc 4"],
      ["32/256 source-reported card drop from Taharka", "Disc 3"],
      ["32/256 source-reported card drop from Tantarian", "Disc 2-3"],
    ] }],
    [63, { name: "Atomos", routes: [
      ["Win from Bookworm at Daguerreo/Entrance", "Disc 3-4"],
      ["Win from Synthesist Expert at Daguerreo/Right Hall", "Disc 3-4"],
      ["Win from Sky Chocobo at Chocobo's Paradise", "Disc 3-4"],
      ["Win from Genome at Mage Village/Water Mill", "Disc 4"],
      ["Win from Black Mage No.44 at Mage Village/Pond", "Disc 4"],
      ["Win from Eidolon Master Leyra at Treno/Card Stadium", "Disc 4"],
      ["Win from Strong Phantom at Memoria/Lost Memory", "Disc 4"],
      ["32/256 source-reported card drop from Ark", "Disc 3"],
      ["32/256 source-reported card drop from Earth Guardian", "Disc 3"],
    ] }],
    [64, { name: "Odin", routes: [
      ["Win from Genome at Mage Village/Pond", "Disc 4"],
      ["Win from Black Mage No.44 at Mage Village/Pond", "Disc 4"],
      ["Win from Eidolon Master Leyra at Treno/Card Stadium", "Disc 4"],
      ["Win from Lani at Madain Sari/Kitchen", "Disc 4"],
      ["Win from Strong Phantom at Memoria/Lost Memory", "Disc 4"],
      ["Win from Rare Phantom at Memoria/Time Warp", "Disc 4"],
    ] }],
    [65, { name: "Leviathan", routes: [
      ["Win from Straight Shooter Shak at Treno/Card Stadium", "Disc 4"],
      ["Win from Eidolon Master Leyra at Treno/Card Stadium", "Disc 4"],
      ["Win from Strong Phantom at Memoria/Lost Memory", "Disc 4"],
    ] }],
    [66, { name: "Bahamut", routes: [] }],
    [67, { name: "Ark", routes: [["Win from Eidolon Master Leyra at Treno/Card Stadium", "Disc 4"]] }],
    [68, { name: "Fenrir", routes: [
      ["Win from Joanna at Lindblum/Shopping Area", "Disc 3-4"],
      ["Win from Black Mage No.123 at Mage Village/Inn", "Disc 4"],
      ["Win from Genome at Mage Village/Pond", "Disc 4"],
      ["Win from Eidolon Master Leyra at Treno/Card Stadium", "Disc 4"],
      ["Win from Lani at Madain Sari/Kitchen", "Disc 4"],
      ["32/256 source-reported card drop from Silver Dragon", "Disc 3"],
    ] }],
    [69, { name: "Madeen", routes: [
      ["Win from Old Man at Daguerreo/2nd Floor", "Disc 3-4"],
      ["Win from Black Mage No.56 at Mage Village/Cemetery", "Disc 4"],
      ["Win from Straight Shooter Shak at Treno/Card Stadium", "Disc 4"],
      ["Win from Eidolon Master Leyra at Treno/Card Stadium", "Disc 4"],
      ["Win from Strong Phantom at Memoria/Lost Memory", "Disc 4"],
    ] }],
    [70, { name: "Alexander", routes: [
      ["Win from Eidolon Master Leyra at Treno/Card Stadium", "Disc 4"],
      ["Win from Master Phantom at Memoria/Stairs of Time", "Disc 4"],
    ] }],
  ]);

  for (const [number, expected] of expectedByNumber) {
    const card = tetraMasterCards.find((entry) => entry.number === number);
    assert.equal(card?.name, expected.name);
    const actual = (card?.additionalOpportunities ?? []).map((entry) => [entry.summary, entry.availability]);
    assert.deepEqual(actual, expected.routes, `card ${number} (${expected.name})`);
    assert.ok((card?.additionalOpportunities ?? []).every((entry) =>
      sources.some((source) => source.id === entry.sourceId)), `card ${number} source IDs`);
  }
});

test("the PlayStation card FAQ opportunities for cards 51–60 are fully crosswalked", () => {
  const expectedFirstListed = [
    [51, "Abadon", "Win from Lucious Ellie at Treno/Card Stadium", "Disc 3"],
    [52, "Behemoth", "Win from Card Freak Cil at Treno/Card Stadium", "Disc 3"],
    [53, "Iron Man", "Chocograph 15 treasure at Dusk Plains", "Disc 3-4"],
    [54, "Nova Dragon", "Race Hippaul to level 60 at Alexandria/Main Street", "Disc 3"],
    [55, "Ozma", "Receive from Mene after defeating Ozma at Chocobo's Air Garden", "Disc 3-4"],
    [56, "Hades", "Win from Master Phantom at Memoria/Stairs of Time", "Disc 4"],
    [57, "Holy", "Win from I.D Engineer at Lindblum/B.D Station", "Disc 3-4"],
    [58, "Meteor", "Given by the Sales Clerk at Daguerreo/2nd Floor", "Disc 3-4"],
    [59, "Flare", "Win from Card Freak at Lindblum/Station Area", "Disc 3-4"],
    [60, "Shiva", "Ring the bell at Alexandria/Steeple before going to Treno", "Disc 3"],
  ];
  for (const [number, name, summary, availability] of expectedFirstListed) {
    const card = tetraMasterCards.find((entry) => entry.number === number);
    assert.equal(card?.name, name);
    assert.equal(card?.firstListedOpportunity.summary, summary);
    assert.equal(card?.firstListedOpportunity.availability, availability);
    assert.ok(sources.some((source) => source.id === card?.firstListedOpportunity.sourceId));
  }

  const expectedByNumber = new Map([
    [51, { name: "Abadon", routes: [
      ["Win from Genome at Mage Village/Water Mill", "Disc 4"],
      ["Win from Beast Master Gilbert at Treno/Card Stadium", "Disc 4"],
      ["32/256 source-reported card drop from Abadon (A)", "Disc 3"],
      ["32/256 source-reported card drop from Abadon (B)", "Disc 3"],
      ["32/256 source-reported card drop from Iron Man", "Disc 4"],
    ] }],
    [52, { name: "Behemoth", routes: [
      ["Win from Beast Master Gilbert at Treno/Card Stadium", "Disc 4"],
      ["Win from Worker #9 at Treno/Card Stadium", "Disc 4"],
    ] }],
    [53, { name: "Iron Man", routes: [
      ["Win from Gambler Grecchio at Treno/Card Stadium [Garde 3]", "Disc 3"],
      ["Win from Beast Master Gilbert at Treno/Card Stadium", "Disc 4"],
      ["Win from Gilbert's Teacher at Treno/Card Stadium", "Disc 4"],
    ] }],
    [54, { name: "Nova Dragon", routes: [
      ["Win from Straight Shooter Shak at Treno/Card Stadium", "Disc 4"],
      ["Win from Beast Master Gilbert at Treno/Card Stadium", "Disc 4"],
      ["Win from Master Phantom at Memoria/Stairs of Time", "Disc 4"],
    ] }],
    [55, { name: "Ozma", routes: [
      ["Win from Beast Master Gilbert at Treno/Card Stadium", "Disc 4"],
      ["Win from Dark Phantom at Memoria/Stairs", "Disc 4"],
      ["32/256 source-reported card drop from Ozma", "Disc 3-4"],
    ] }],
    [56, { name: "Hades", routes: [["Win from Rare Phantom at Memoria/Time Warp", "Disc 4"]] }],
    [57, { name: "Holy", routes: [
      ["Win from Card Boy at Lindblum/Station Area", "Disc 3-4"],
      ["Win from Patient Fanni at Treno/Card Stadium [Narciss]", "Disc 3"],
      ["Win from Genome at Mage Village/Inn", "Disc 4"],
      ["Win from Black Mage No.56 at Mage Village/Cemetery", "Disc 4"],
      ["Win from Magic Master Thalisa at Treno/Card Stadium", "Disc 4"],
      ["Win from Strong Phantom at Memoria/Lost Memory", "Disc 4"],
      ["32/256 source-reported card drop from Hades", "Disc 4"],
    ] }],
    [58, { name: "Meteor", routes: [
      ["Win from Black Mage No.189 at Mage Village/Pond", "Disc 4"],
      ["Win from Magic Master Thalisa at Treno/Card Stadium", "Disc 4"],
      ["Win from Strong Phantom at Memoria/Lost Memory", "Disc 4"],
    ] }],
    [59, { name: "Flare", routes: [
      ["Win from Moody Lafrecia at Treno/Card Stadium", "Disc 3"],
      ["Win from Adventurer at Daguerreo/Entrance", "Disc 3-4"],
      ["Win from Booklover at Daguerreo/Entrance", "Disc 3-4"],
      ["Given by the Young man at Daguerreo/2nd Floor", "Disc 3-4"],
      ["Win from Black Mage No.33 at Mage Village/Water Mill", "Disc 4"],
      ["Win from Black Mage No.189 at Mage Village/Pond", "Disc 4"],
      ["Win from Magic Master Thalisa at Treno/Card Stadium", "Disc 4"],
      ["Win from Strong Phantom at Memoria/Lost Memory", "Disc 4"],
    ] }],
    [60, { name: "Shiva", routes: [
      ["Win from Young Lady at Lindblum/Main Street", "Disc 3-4"],
      ["Win from Craftsman at Lindblum/Main Street", "Disc 3-4"],
      ["Win from Genome at Mage Village/Entrance", "Disc 4"],
      ["Win from Black Mage No.44 at Mage Village/Pond", "Disc 4"],
      ["Win from Straight Shooter Shak at Treno/Card Stadium", "Disc 4"],
      ["Win from Eidolon Master Leyra at Treno/Card Stadium", "Disc 4"],
      ["32/256 source-reported card drop from Garuda (Friendly)", "Disc 3-4"],
      ["32/256 source-reported card drop from Valia Pira", "Disc 3"],
    ] }],
  ]);

  for (const [number, expected] of expectedByNumber) {
    const card = tetraMasterCards.find((entry) => entry.number === number);
    assert.equal(card?.name, expected.name);
    const actual = (card?.additionalOpportunities ?? []).map((entry) => [entry.summary, entry.availability]);
    assert.deepEqual(actual, expected.routes, `card ${number} (${expected.name})`);
    assert.ok((card?.additionalOpportunities ?? []).every((entry) =>
      sources.some((source) => source.id === entry.sourceId)), `card ${number} source IDs`);
  }
});

test("the PlayStation card FAQ opportunities for cards 46–50 are fully crosswalked, including repeated Malboro opponents", () => {
  const expectedFirstListed = [
    [46, "Tonberry", "Defeat the Griffin at Treno/Weapon Shop", "Disc 2"],
    [47, "Veteran", "Win from Barbara Gibgab at Conde Petie/Inn", "Disc 2-3"],
    [48, "Garuda", "Win from Nikolai at Alexandria/Main Street", "Disc 3"],
    [49, "Malboro", "Win from Ovenmeister at Alexandria/Main Street", "Disc 3-4"],
    [50, "Mover", "Win from Black Mage No.33 at Mage Village/Water Mill", "Disc 4"],
  ];
  for (const [number, name, summary, availability] of expectedFirstListed) {
    const card = tetraMasterCards.find((entry) => entry.number === number);
    assert.equal(card?.name, name);
    assert.equal(card?.firstListedOpportunity.summary, summary);
    assert.equal(card?.firstListedOpportunity.availability, availability);
    assert.ok(sources.some((source) => source.id === card?.firstListedOpportunity.sourceId));
  }

  const expectedByNumber = new Map([
    [46, { name: "Tonberry", routes: [
      ["Win from Robert Dogherder at Conde Petie/Pathway", "Disc 2-3"],
      ["Win from Granin Miller at Conde Petie/Inn", "Disc 2-3"],
      ["Win from Shamis Gatekeeper at Conde Petie/Shrine", "Disc 2-3"],
      ["Win from Black Mage No.33 at Mage Village/Water Mill", "Disc 2"],
      ["Win from Black Mage No.111 at Mage Village/Water Mill", "Disc 2"],
      ["Win from Black Mage No.56 at Mage Village/Cemetery", "Disc 2"],
      ["Win from Card Freak at Lindblum/Station Area", "Disc 3-4"],
      ["Win from Tour Guide at Alexandria/Square", "Disc 3-4"],
      ["Win from Toms Mother at Alexandria/Square", "Disc 3-4"],
      ["Win from Ashley at Alexandria/Alley", "Disc 3-4"],
      ["Win from Moody Lafrecia at Treno/Card Stadium", "Disc 3"],
      ["Win from Card Freak Cil at Treno/Card Stadium", "Disc 3"],
      ["Win from Gambler Grecchio at Treno/Card Stadium [Garde 3]", "Disc 3"],
      ["Win from Adventurer at Daguerreo/Entrance", "Disc 3-4"],
      ["Win from Booklover at Daguerreo/Entrance", "Disc 3-4"],
      ["Win from Adventurer at Daguerreo/Left Hall", "Disc 3-4"],
      ["Win from Black Mage No.24 at Mage Village/Entrance", "Disc 4"],
      ["Win from Black Mage No.192 at Mage Village/Synthesist", "Disc 4"],
      ["Win from Straight Shooter Shak at Treno/Card Stadium", "Disc 4"],
      ["32/256 source-reported card drop from Tonberry", "Disc 3-4"],
    ] }],
    [47, { name: "Veteran", routes: [
      ["Win from Ryan at Alexandria/Main Street", "Disc 3"],
      ["Win from Shopkeeper at Alexandria/Weapon Shop", "Disc 3"],
      ["Win from Synthesist at Alexandria/Synthesist", "Disc 3"],
      ["Win from Ryan at Alexandria/Square", "Disc 3-4"],
      ["Win from Shopkeeper at Alexandria/Square", "Disc 3-4"],
      ["Win from Man at Alexandria/Square", "Disc 3-4"],
      ["Win from Gambler Grecchio at Treno/Card Stadium [Garde 3]", "Disc 3"],
      ["Win from Bookworm at Daguerreo/Entrance", "Disc 3-4"],
      ["Win from Synthesist Expert at Daguerreo/Right Hall", "Disc 3-4"],
      ["Win from Sky Chocobo at Chocobo's Paradise", "Disc 3-4"],
      ["Win from Genome at Mage Village/Entrance", "Disc 4"],
      ["Win from Black Mage No.56 at Mage Village/Cemetery", "Disc 4"],
      ["Win from Straight Shooter Shak at Treno/Card Stadium", "Disc 4"],
      ["32/256 source-reported card drop from Kraken (Crystal)", "Disc 4"],
      ["32/256 source-reported card drop from Veteran", "Disc 3-4"],
    ] }],
    [48, { name: "Garuda", routes: [
      ["Win from Hippaul at Alexandria/Main Street", "Disc 3"],
      ["Win from Hippaul at Alexandria/Inn", "Disc 3-4"],
      ["Win from Fishman at Alexandria/Inn", "Disc 3-4"],
      ["Win from Hippolady at Alexandria/Inn", "Disc 3-4"],
      ["Win from Scholar at Daguerreo/Right Hall", "Disc 3-4"],
      ["Win from Scholar at Daguerreo/2nd Floor", "Disc 3-4"],
      ["Win from Sea Chocobo at Chocobo's Paradise", "Disc 3-4"],
      ["Win from Black Mage No.123 at Mage Village/Inn", "Disc 4"],
      ["Win from Black Mage No.33 at Mage Village/Water Mill", "Disc 4"],
      ["Win from Straight Shooter Shak at Treno/Card Stadium", "Disc 4"],
      ["32/256 source-reported card drop from Shell Dragon (A)", "Disc 3"],
      ["32/256 source-reported card drop from Shell Dragon (B)", "Disc 3"],
      ["32/256 source-reported card drop from Tiamat (Crystal)", "Disc 4"],
    ] }],
    [49, { name: "Malboro", routes: [
      ["Win from Red Mage at Alexandria/Inn", "Disc 3-4"],
      ["Win from Red Mage at Alexandria/Inn", "Disc 3-4"],
      ["Win from Lucious Ellie at Treno/Card Stadium", "Disc 3"],
      ["Win from Librarian at Daguerreo/2nd Floor", "Disc 3-4"],
      ["Win from Engineer Zebolt at Daguerreo/2nd Floor", "Disc 3-4"],
      ["Win from Genome at Mage Village/Water Mill", "Disc 4"],
      ["Win from Black Mage No.234 at Mage Village/Inn", "Disc 4"],
      ["Win from Malboro Master Joe at Treno/Card Stadium", "Disc 4"],
      ["32/256 source-reported card drop from Malboro", "Disc 3-4"],
    ] }],
    [50, { name: "Mover", routes: [
      ["Win from Beast Master Gilbert at Treno/Card Stadium", "Disc 4"],
      ["32/256 source-reported card drop from Mover", "Disc 3"],
    ] }],
  ]);

  for (const [number, expected] of expectedByNumber) {
    const card = tetraMasterCards.find((entry) => entry.number === number);
    assert.equal(card?.name, expected.name);
    const actual = (card?.additionalOpportunities ?? []).map((entry) => [entry.summary, entry.availability]);
    assert.deepEqual(actual, expected.routes, `card ${number} (${expected.name})`);
    assert.ok((card?.additionalOpportunities ?? []).every((entry) =>
      sources.some((source) => source.id === entry.sourceId)), `card ${number} source IDs`);
  }
});

test("the PlayStation card FAQ opportunities for Ash and Wraith are fully crosswalked", () => {
  const expectedFirstListed = [
    [41, "Ash", "Win from Thug at Treno/Gate", "Disc 2-4"],
    [42, "Wraith", "Win from Thug+ at Treno/Gate", "Disc 2-4"],
  ];
  for (const [number, name, summary, availability] of expectedFirstListed) {
    const card = tetraMasterCards.find((entry) => entry.number === number);
    assert.equal(card?.name, name);
    assert.equal(card?.firstListedOpportunity.summary, summary);
    assert.equal(card?.firstListedOpportunity.availability, availability);
    assert.ok(sources.some((source) => source.id === card?.firstListedOpportunity.sourceId));
  }

  const expectedByNumber = new Map([
    [41, { name: "Ash", routes: [
      ["Win from Waitress at Treno/Pub", "Disc 2-4"],
      ["Win from Random Player 1 at Treno/Card Stadium", "Disc 2"],
      ["Win from Tot at Treno/Tot Residence", "Disc 2-4"],
      ["Win from Burmecian Soldier Dan at Cleyra/Town Area", "Disc 2"],
      ["Win from Burmecian Refugee Learie at Cleyra/Town Area", "Disc 2"],
      ["Win from Maggie at Alexandria/Pub", "Disc 3"],
      ["Win from Honourable Lady at Alexandria/Square", "Disc 3"],
      ["Win from Card Freak at Lindblum/Station Area", "Disc 3-4"],
      ["Win from Old Woman at Alexandria/Main Street", "Disc 3-4"],
      ["Win from Iila at Alexandria/Main Street", "Disc 3-4"],
      ["Win from Old Man at Alexandria/Main Street", "Disc 3-4"],
      ["Win from Mario at Treno/Slums", "Disc 3-4"],
      ["Win from Moody Lafrecia at Treno/Card Stadium", "Disc 3"],
      ["Win from Adventurer at Daguerreo/Entrance", "Disc 3-4"],
      ["Win from Booklover at Daguerreo/Entrance", "Disc 3-4"],
      ["Win from Mountain Chocobo at Chocobo's Paradise", "Disc 3-4"],
      ["Win from Black Mage No.33 at Mage Village/Water Mill", "Disc 4"],
      ["Win from Black Mage No.234 at Mage Village/Inn", "Disc 4"],
      ["Win from Genome at Mage Village/Pond", "Disc 4"],
      ["Win from Black Mage No.192 at Mage Village/Synthesist", "Disc 4"],
      ["Win from Black Mage No.56 at Mage Village/Cemetery", "Disc 4"],
      ["Win from Lani at Madain Sari/Kitchen", "Disc 4"],
      ["32/256 source-reported card drop from Ash", "Disc 4"],
      ["32/256 source-reported card drop from Chimera", "Disc 4"],
    ] }],
    [42, { name: "Wraith", routes: [
      ["Win from Nobleman at Treno/Gate", "Disc 2-4"],
      ["Win from Random Player 2 at Treno/Card Stadium", "Disc 2"],
      ["Win from Burmecian Kid Jack at Cleyra/Town Area", "Disc 2"],
      ["Win from Burmecian Kid Adam at Cleyra/Town Area", "Disc 2"],
      ["Win from Dante the Signmaker at Alexandria/Pub", "Disc 3"],
      ["Win from Young Lady at Lindblum/Main Street", "Disc 3-4"],
      ["Win from Craftsman at Lindblum/Main Street", "Disc 3-4"],
      ["Win from Lucious Ellie at Treno/Card Stadium", "Disc 3"],
      ["Win from Bookworm at Daguerreo/Entrance", "Disc 3-4"],
      ["Win from Synthesist Expert at Daguerreo/Right Hall", "Disc 3-4"],
      ["Win from Sky Chocobo at Chocobo's Paradise", "Disc 3-4"],
      ["Win from Genome at Mage Village/Inn", "Disc 4"],
      ["Win from Genome at Mage Village/Water Mill", "Disc 4"],
      ["Win from Black Mage No.33 at Mage Village/Water Mill", "Disc 4"],
      ["Win from Black Mage No.192 at Mage Village/Synthesist", "Disc 4"],
      ["Win from Black Mage No.56 at Mage Village/Cemetery", "Disc 4"],
      ["32/256 source-reported card drop from Lich (Crystal)", "Disc 4"],
      ["32/256 source-reported card drop from Wraith (Red)", "Disc 3"],
    ] }],
  ]);

  for (const [number, expected] of expectedByNumber) {
    const card = tetraMasterCards.find((entry) => entry.number === number);
    assert.equal(card?.name, expected.name);
    const actual = (card?.additionalOpportunities ?? []).map((entry) => [entry.summary, entry.availability]);
    assert.deepEqual(actual, expected.routes, `card ${number} (${expected.name})`);
    assert.ok((card?.additionalOpportunities ?? []).every((entry) =>
      sources.some((source) => source.id === entry.sourceId)), `card ${number} source IDs`);
  }
});

test("the PlayStation card FAQ opportunities for Gargoyle, Vepal, and Grimlock are fully crosswalked", () => {
  const expectedFirstListed = [
    [43, "Gargoyle", "Win from Noblewoman at Treno/Gate", "Disc 2-4"],
    [44, "Vepal", "Win from Treasure Hunter at Fossil Roo/Cavern", "Disc 2"],
    [45, "Grimlock", "Win from Wendy Grocer at Conde Petie/Item Shop", "Disc 2-3"],
  ];
  for (const [number, name, summary, availability] of expectedFirstListed) {
    const card = tetraMasterCards.find((entry) => entry.number === number);
    assert.equal(card?.name, name);
    assert.equal(card?.firstListedOpportunity.summary, summary);
    assert.equal(card?.firstListedOpportunity.availability, availability);
    assert.ok(sources.some((source) => source.id === card?.firstListedOpportunity.sourceId));
  }

  const expectedByNumber = new Map([
    [43, { name: "Gargoyle", routes: [
      ["Win from Girl at Treno/Walkway", "Disc 2-4"],
      ["Win from Random Player 3 at Treno/Card Stadium", "Disc 2"],
      ["Win from Honourable Lord at Alexandria/Square", "Disc 3"],
      ["Win from Olivier at Lindblum/Shopping Area", "Disc 3-4"],
      ["Win from Joanna at Lindblum/Shopping Area", "Disc 3-4"],
      ["Win from Boatman at Alexandria/By the Steeple", "Disc 3-4"],
      ["Win from Lucious Ellie at Treno/Card Stadium", "Disc 3"],
      ["Win from Card Freak Cil at the Treno/Card Stadium", "Disc 3"],
      ["Win from Scholar at Daguerreo/Right Hall", "Disc 3-4"],
      ["Win from Scholar at Daguerreo/2nd Floor", "Disc 3-4"],
      ["Win from Genome at Mage Village/Water Mill", "Disc 4"],
      ["Win from Black Mage No.33 at Mage Village/Water Mill", "Disc 4"],
      ["Win from Black Mage No.189 at Mage Village/Pond", "Disc 4"],
      ["Win from Black Mage No.56 at Mage Village/Cemetery", "Disc 4"],
      ["32/256 source-reported card drop from Gargoyle", "Disc 3-4"],
    ] }],
    [44, { name: "Vepal", routes: [
      ["Win from Black Mage No.24 at Mage Village/Entrance", "Disc 2"],
      ["Win from Black Mage No.234 at Mage Village/Inn", "Disc 2"],
      ["Win from Black Mage No.123 at Mage Village/Inn", "Disc 2"],
      ["Win from Flower Girl at Alexandria/Square", "Disc 3"],
      ["Win from Carpenters Assistant 2 at Lindblum/Square", "Disc 3-4"],
      ["Win from Female Customer at Lindblum/Wpn. Shop", "Disc 3-4"],
      ["Win from Flower Girl at Alexandria/By the Steeple", "Disc 3-4"],
      ["Win from Tom at Alexandria/By the Steeple", "Disc 3-4"],
      ["Win from Retired Boatman at Alexandria/By the Steeple", "Disc 3-4"],
      ["Win from Lucious Ellie at Treno/Card Stadium", "Disc 3"],
      ["Win from Card Freak Cil at the Treno/Card Stadium", "Disc 3"],
      ["Win from Gambler Grecchio at Treno/Card Stadium [Garde 3]", "Disc 3"],
      ["Win from Librarian at Daguerreo/2nd Floor", "Disc 3-4"],
      ["Win from Engineer Zebolt at Daguerreo/2nd Floor", "Disc 3-4"],
      ["Win from Genome at Mage Village/Water Mill", "Disc 4"],
      ["Win from Black Mage No.33 at Mage Village/Water Mill", "Disc 4"],
      ["Win from Black Mage No.44 at Mage Village/Pond", "Disc 4"],
      ["32/256 source-reported card drop from Stilva", "Disc 4"],
      ["32/256 source-reported card drop from Vepal (Green)", "Disc 3-4"],
      ["32/256 source-reported card drop from Vepal (Red)", "Disc 3"],
    ] }],
    [45, { name: "Grimlock", routes: [
      ["Win from John Fruitbringer at Conde Petie/Item Shop", "Disc 2-3"],
      ["Win from Kelley Fingerwater at Conde Petie/Shrine", "Disc 2-3"],
      ["Win from Black Mage No.189 at Mage Village/Pond", "Disc 2"],
      ["Win from Black Mage No.44 at Mage Village/Pond", "Disc 2"],
      ["Win from Black Mage No.192 at Mage Village/Synthesist", "Disc 2"],
      ["Win from Toms Mother at Alexandria/Square", "Disc 3"],
      ["Win from I.D Engineer at Lindblum/B.D Station", "Disc 3-4"],
      ["Win from Card Boy at Lindblum/Station Area", "Disc 3-4"],
      ["Win from Patient Fanni at Treno/Card Stadium [Narciss]", "Disc 3"],
      ["Win from Synthesist at Alexandria/Alley", "Disc 3-4"],
      ["Win from Old Lady at Alexandria/By the Steeple", "Disc 3-4"],
      ["Win from Weimar at Alexandria/By the Steeple", "Disc 3-4"],
      ["Win from Lucious Ellie at Treno/Card Stadium", "Disc 3"],
      ["Win from Card Freak Cil at the Treno/Card Stadium", "Disc 3"],
      ["Win from Gambler Grecchio at Treno/Card Stadium [Garde 3]", "Disc 3"],
      ["Win from Weaponsmith at Daguerreo/Left Hall", "Disc 3-4"],
      ["Win from Old Man at Daguerreo/2nd floor", "Disc 3-4"],
      ["Win from Genome at Mage Village/Water Mill", "Disc 4"],
      ["Win from Genome at Mage Village/Pond", "Disc 4"],
      ["Win from Straight Shooter Shak at Treno/Card Stadium", "Disc 4"],
      ["Win from Lani at Madain Sari/Kitchen", "Disc 4"],
      ["32/256 source-reported card drop from Grimlock", "Disc 3"],
    ] }],
  ]);

  for (const [number, expected] of expectedByNumber) {
    const card = tetraMasterCards.find((entry) => entry.number === number);
    assert.equal(card?.name, expected.name);
    const actual = (card?.additionalOpportunities ?? []).map((entry) => [entry.summary, entry.availability]);
    assert.deepEqual(actual, expected.routes, `card ${number} (${expected.name})`);
    assert.ok((card?.additionalOpportunities ?? []).every((entry) =>
      sources.some((source) => source.id === entry.sourceId)), `card ${number} source IDs`);
  }
});

test("the PlayStation card FAQ opportunities for cards 31–35 are fully crosswalked", () => {
  const expectedFirstListed = [
    [31, "Blazer Beetle", "Win from Man at Alexandria/Main Street", "Disc 1"],
    [32, "Abomination", "Win from Male Red Mage at Alexandria/Pub", "Disc 1"],
    [33, "Zemzelett", "Win from Noble Lady at Alexandria/Main Street", "Disc 1"],
    [34, "Stroper", "Win from Alleyway Jack at Alexandria/Pub", "Disc 1"],
    [35, "Tantarian", "Win from Marsha at Lindblum/Main Street", "Disc 1"],
  ];
  for (const [number, name, summary, availability] of expectedFirstListed) {
    const card = tetraMasterCards.find((entry) => entry.number === number);
    assert.equal(card?.name, name);
    assert.equal(card?.firstListedOpportunity.summary, summary);
    assert.equal(card?.firstListedOpportunity.availability, availability);
    assert.ok(sources.some((source) => source.id === card?.firstListedOpportunity.sourceId));
  }

  const expectedByNumber = new Map([
    [31, { name: "Blazer Beetle", routes: [
      ["Win from Mick at Alexandria/Main Street", "Disc 1"],
      ["Win from Honourable Lord at Alexandria/Square", "Disc 1"],
      ["Win from Honourable Lady at Alexandria/Square", "Disc 1"],
      ["Win from Synthesist at Alexandria/Synthesist", "Disc 1"],
      ["Win from Synthesist Wife at Alexandria/Synthesist", "Disc 1"],
      ["Win from Fishman at Alexandria/Inn", "Disc 1"],
      ["Win from Hippolady at Alexandria/Inn", "Disc 1"],
      ["Win from Tim at Lindblum/Station Area", "Disc 1"],
      ["Win from Thug at Treno/Gate", "Disc 2-4"],
      ["Win from Waitress at Treno/Pub", "Disc 2-4"],
      ["Win from Young Nobleman at Treno/Bishop's House", "Disc 2-4"],
      ["Win from Noblewoman at Treno/Bishop's House", "Disc 2-4"],
      ["Win from Random Player 1 at Treno/Card Stadium", "Disc 2"],
      ["Win from Old Man at Treno/Knight's House", "Disc 2-4"],
      ["Win from Tot at Treno/Tot Residence", "Disc 2-4"],
      ["Win from Burmecian Soldier Dan at Cleyra/Town Area", "Disc 2"],
      ["Win from Burmecian Refugee Learie at Cleyra/Town Area", "Disc 2"],
      ["Win from Robert Dogherder at Conde Petie/Pathway", "Disc 2-3"],
      ["Win from Granin Miller at Conde Petie/Inn", "Disc 2-3"],
      ["Win from Shamis Gatekeeper at Conde Petie/Shrine", "Disc 2-3"],
      ["Win from Black Mage No.33 at Mage Village/Water Mill", "Disc 2"],
      ["Win from Black Mage No.111 at Mage Village/Water Mill", "Disc 2"],
      ["Win from Black Mage No.56 at Mage Village/Cemetery", "Disc 2"],
      ["Win from Michelle at Alexandria/Main Street", "Disc 3"],
      ["Win from Maggie at Alexandria/Pub", "Disc 3"],
      ["Win from Honourable Lady at Alexandria/Square", "Disc 3"],
      ["Win from Cardona Bishop during Treno's card tournament", "Disc 3"],
      ["Win from Carpenters Assistant 2 at Lindblum/Square", "Disc 3-4"],
      ["Win from Female Customer at Lindblum/Wpn. Shop", "Disc 3-4"],
      ["Win from Toms Mother at Alexandria/Square", "Disc 3-4"],
      ["Win from Tour Guide at Alexandria/Square", "Disc 3-4"],
      ["Win from Ashley at Alexandria/Alley", "Disc 3-4"],
      ["Win from Scholar at Daguerreo/Right Hall", "Disc 3-4"],
      ["Win from Adventurer at Daguerreo/Left Hall", "Disc 3-4"],
      ["Win from Weaponsmith at Daguerreo/Left Hall", "Disc 3-4"],
      ["Win from Librarian at Daguerreo/2nd Floor", "Disc 3-4"],
      ["Win from Old Man at Daguerreo/2nd floor", "Disc 3-4"],
      ["Win from Scholar at Daguerreo/2nd Floor", "Disc 3-4"],
      ["Win from Engineer Zebolt at Daguerreo/2nd Floor", "Disc 3-4"],
      ["Win from Mountain Chocobo at Chocobo's Paradise", "Disc 3-4"],
      ["Win from Trude at Dali/Windmill 1F", "Disc 4"],
      ["Win from Black Mage No.24 at Mage Village/Entrance", "Disc 4"],
      ["32/256 source-reported card drop from Epitaph", "Disc 3"],
    ] }],
    [32, { name: "Abomination", routes: [
      ["Win from Maggie at Alexandria/Pub", "Disc 1"],
      ["Win from Dante the Signmaker at Alexandria/Pub", "Disc 1"],
      ["Win from Ashley at Alexandria/Pub", "Disc 1"],
      ["Win from Florist at Alexandria/Square", "Disc 1"],
      ["Win from Boatman at Alexandria/By the Steeple", "Disc 1"],
      ["Win from Retired Boatman at Alexandria/By the Steeple", "Disc 1"],
      ["Win from Tom at Alexandria/By the Steeple", "Disc 1"],
      ["Win from Thomas at Lindblum/Station Area", "Disc 1"],
      ["Win from Rita at Lindblum/Station Area", "Disc 1"],
      ["Win from Member No.56 at Lindblum/Theatre Ave", "Disc 1"],
      ["Win from Member No.29 at Lindblum/Theatre Ave", "Disc 1"],
      ["Win from Thug+ at Treno/Gate", "Disc 2-4"],
      ["Win from Nobleman at Treno/Gate", "Disc 2-4"],
      ["Win from Adventurer at Treno/Bishop's House", "Disc 2-4"],
      ["Win from Nobleman at Treno/Bishop's House", "Disc 2-4"],
      ["Win from Random Player 2 at Treno/Card Stadium", "Disc 2"],
      ["Win from Burmecian Kid Jack at Cleyra/Town Area", "Disc 2"],
      ["Win from Burmecian Kid Adam at Cleyra/Town Area", "Disc 2"],
      ["Win from Barbara Gibgab at Conde Petie/Inn", "Disc 2-3"],
      ["Win from Ryan at Alexandria/Main Street", "Disc 3"],
      ["Win from Dante the Signmaker at Alexandria/Pub", "Disc 3"],
      ["Win from Shopkeeper at Alexandria/Wpn. Shop", "Disc 3"],
      ["Win from Synthesist at Alexandria/Synthesist", "Disc 3"],
      ["Win from Cardona Bishop during Treno's card tournament", "Disc 3"],
      ["Win from I.D Engineer at Lindblum/B.D Station", "Disc 3-4"],
      ["Win from Card Boy at Lindblum/Station Area", "Disc 3-4"],
      ["Win from Patient Fanni at Treno/Card Stadium [Narciss]", "Disc 3"],
      ["Win from Ryan at Alexandria/Square", "Disc 3-4"],
      ["Win from Shopkeeper at Alexandria/Square", "Disc 3-4"],
      ["Win from Man at Alexandria/Square", "Disc 3-4"],
      ["Win from Adventurer at Daguerreo/Left Hall", "Disc 3-4"],
      ["Win from Weaponsmith at Daguerreo/Left Hall", "Disc 3-4"],
      ["Win from Librarian at Daguerreo/2nd Floor", "Disc 3-4"],
      ["Win from Old Man at Daguerreo/2nd floor", "Disc 3-4"],
      ["Win from Engineer Zebolt at Daguerreo/2nd Floor", "Disc 3-4"],
      ["Win from Genome at Mage Village/Entrance", "Disc 4"],
      ["Win from Black Mage No.24 at Mage Village/Entrance", "Disc 4"],
      ["32/256 source-reported card drop from Red Dragon", "Disc 3"],
    ] }],
    [33, { name: "Zemzelett", routes: [
      ["Win from Noble Lord at Alexandria/Main Street", "Disc 1"],
      ["Win from Nikolai at Alexandria/Main Street", "Disc 1"],
      ["Win from Old Man at Alexandria/Residence", "Disc 1"],
      ["Win from Doug at Alexandria/Item Shop", "Disc 1"],
      ["Win from Iila at Alexandria/Residence", "Disc 1"],
      ["Win from Morrid at Observatory/Shack", "Disc 1-2"],
      ["Win from Noblewoman at Treno/Gate", "Disc 2-4"],
      ["Win from Girl at Treno/Walkway", "Disc 2-4"],
      ["Win from Female Adventurer at Treno/Queen's House", "Disc 2-4"],
      ["Win from Bandit at Treno/Queen's House", "Disc 2-4"],
      ["Win from Random Player 3 at Treno/Card Stadium", "Disc 2"],
      ["Win from Nikolai at Alexandria/Main Street", "Disc 3"],
      ["Win from Hippaul at Alexandria/Main Street", "Disc 3"],
      ["Win from Honourable Lord at Alexandria/Square", "Disc 3"],
      ["Win from Zenero at Alexandria/Wpn. Shop", "Disc 3"],
      ["Win from Cardona Bishop during Treno's card tournament", "Disc 3"],
      ["Win from Card Freak at Lindblum/Station Area", "Disc 3-4"],
      ["Win from Hippaul at Alexandria/Inn", "Disc 3-4"],
      ["Win from Fishman at Alexandria/Inn", "Disc 3-4"],
      ["Win from Hippolady at Alexandria/Inn", "Disc 3-4"],
      ["Win from Boatman at Alexandria/By the Steeple", "Disc 3-4"],
      ["Win from Moody Lafrecia at Treno/Card Stadium", "Disc 3"],
      ["Win from Adventurer at Daguerreo/Entrance", "Disc 3-4"],
      ["Win from Booklover at Daguerreo/Entrance", "Disc 3-4"],
      ["Win from Adventurer at Daguerreo/Left Hall", "Disc 3-4"],
      ["Win from Weaponsmith at Daguerreo/Left Hall", "Disc 3-4"],
      ["Win from Old Man at Daguerreo/2nd floor", "Disc 3-4"],
      ["Win from Sea Chocobo at Chocobo's Paradise", "Disc 3-4"],
      ["Win from Genome at Mage Village/Entrance", "Disc 4"],
      ["Win from Black Mage No.24 at Mage Village/Entrance", "Disc 4"],
      ["Win from Black Mage No.123 at Mage Village/Inn", "Disc 4"],
      ["32/256 source-reported card drop from Grenade", "Disc 3"],
      ["32/256 source-reported card drop from Yan", "Disc 3-4"],
    ] }],
    [34, { name: "Stroper", routes: [
      ["Win from Shopkeeper at Alexandria/Wpn. Shop", "Disc 1"],
      ["Win from Ryan at Alexandria/Wpn. Shop", "Disc 1"],
      ["Win from Hippaul at Alexandria/Inn", "Disc 1"],
      ["Win from Shopkeeper Eve at Dali/Wpn. Shop", "Disc 1-3"],
      ["Win from Gus at Lindblum/Square", "Disc 1"],
      ["Win from Lilian at Lindblum/The Doom Pub", "Disc 1"],
      ["Win from Father at Treno/Card Stadium", "Disc 2-4"],
      ["Win from Treasure Hunter at Fossil Roo/Cavern", "Disc 2"],
      ["Win from Black Mage No.24 at Mage Village/Entrance", "Disc 2"],
      ["Win from Black Mage No.234 at Mage Village/Inn", "Disc 2"],
      ["Win from Black Mage No.123 at Mage Village/Inn", "Disc 2"],
      ["Win from Old Lady at Alexandria/Main Street", "Disc 3"],
      ["Win from Flower Girl at Alexandria/Square", "Disc 3"],
      ["Win from Benero at Alexandria/Wpn. Shop", "Disc 3"],
      ["Win from Cardona Bishop during Treno's card tournament", "Disc 3"],
      ["Win from Ovenmeister at Alexandria/Main Street", "Disc 3-4"],
      ["Win from Red Mage at Alexandria/Inn", "Disc 3-4"],
      ["Win from Red Mage at Alexandria/Inn", "Disc 3-4"],
      ["Win from Flower Girl at Alexandria/By the Steeple", "Disc 3-4"],
      ["Win from Tom at Alexandria/By the Steeple", "Disc 3-4"],
      ["Win from Retired Boatman at Alexandria/By the Steeple", "Disc 3-4"],
      ["Win from Bookworm at Daguerreo/Entrance", "Disc 3-4"],
      ["Win from Synthesist Expert at Daguerreo/Right Hall", "Disc 3-4"],
      ["Win from Adventurer at Daguerreo/Left Hall", "Disc 3-4"],
      ["Win from Sky Chocobo at Chocobo's Paradise", "Disc 3-4"],
      ["Win from Genome at Mage Village/Entrance", "Disc 4"],
      ["Win from Black Mage No.24 at Mage Village/Entrance", "Disc 4"],
      ["Win from Black Mage No.123 at Mage Village/Inn", "Disc 4"],
      ["Win from Black Mage No.234 at Mage Village/Inn", "Disc 4"],
      ["32/256 source-reported card drop from Draken", "Disc 3"],
    ] }],
    [35, { name: "Tantarian", routes: [
      ["Win from Female Red Mage at Lindblum/Shopping Area", "Disc 1"],
      ["Win from Card Freak Gon at Lindblum/Residence", "Disc 1-4"],
      ["Win from Old Margaret at Lindblum/B.D Station", "Disc 1"],
      ["Win from Drunk at Treno/Knight's House", "Disc 2-4"],
      ["Win from Wendy Grocer at Conde Petie/Item Shop", "Disc 2-3"],
      ["Win from John Fruitbringer at Conde Petie/Item Shop", "Disc 2-3"],
      ["Win from Kelley Fingerwater at Conde Petie/Shrine", "Disc 2-3"],
      ["Win from Black Mage No.189 at Mage Village/Pond", "Disc 2"],
      ["Win from Black Mage No.44 at Mage Village/Pond", "Disc 2"],
      ["Win from Black Mage No.192 at Mage Village/Synthesist", "Disc 2"],
      ["Race Hippaul to level 30 at Alexandria/Main Street", "Disc 3"],
      ["Win from Hippolady at Alexandria/Main Street", "Disc 3"],
      ["Win from Toms Mother at Alexandria/Square", "Disc 3"],
      ["Win from Genero at Alexandria/Wpn. Shop", "Disc 3"],
      ["Win from Immigrant from Lindblum at Alexandria/Main Street", "Disc 3-4"],
      ["Win from Michelle at Alexandria/Main Street", "Disc 3-4"],
      ["Win from Nikolai at Alexandria/Main Street", "Disc 3-4"],
      ["Win from Synthesist at Alexandria/Alley", "Disc 3-4"],
      ["Win from Old Lady at Alexandria/By the Steeple", "Disc 3-4"],
      ["Win from Weimar at Alexandria/By the Steeple", "Disc 3-4"],
      ["Win from Scholar at Daguerreo/Right Hall", "Disc 3-4"],
      ["Win from Scholar at Daguerreo/2nd Floor", "Disc 3-4"],
      ["Win from Part-Time Worker Mary at Dali/Wpn. Shop", "Disc 4"],
      ["Win from Genome at Mage Village/Entrance", "Disc 4"],
      ["Win from Genome at Mage Village/Inn", "Disc 4"],
      ["Win from Black Mage No.123 at Mage Village/Inn", "Disc 4"],
      ["Win from Black Mage No.234 at Mage Village/Inn", "Disc 4"],
      ["32/256 source-reported card drop from Meltigemini", "Disc 3"],
    ] }],
  ]);

  for (const [number, expected] of expectedByNumber) {
    const card = tetraMasterCards.find((entry) => entry.number === number);
    assert.equal(card?.name, expected.name);
    const actual = (card?.additionalOpportunities ?? []).map((entry) => [entry.summary, entry.availability]);
    assert.deepEqual(actual, expected.routes, `card ${number} (${expected.name})`);
    assert.ok((card?.additionalOpportunities ?? []).every((entry) =>
      sources.some((source) => source.id === entry.sourceId)), `card ${number} source IDs`);
  }
});

test("the PlayStation card FAQ opportunities for cards 36–40 are fully crosswalked", () => {
  const expectedFirstListed = [
    [36, "Grand Dragon", "Win from Wimpy Guy at Lindblum/Shopping Area", "Disc 1"],
    [37, "Feather Circle", "Win from Marian at Lindblum/T.D Station", "Disc 1"],
    [38, "Hecteyes", "Win from Worker at Summit Station/Rest Stop", "Disc 2"],
    [39, "Ogre", "Win from Carpenter at Treno/Slums", "Disc 2-4"],
    [40, "Armstrong", "Win from Mario at Treno/Slums", "Disc 2"],
  ];
  for (const [number, name, summary, availability] of expectedFirstListed) {
    const card = tetraMasterCards.find((entry) => entry.number === number);
    assert.equal(card?.name, name);
    assert.equal(card?.firstListedOpportunity.summary, summary);
    assert.equal(card?.firstListedOpportunity.availability, availability);
    assert.ok(sources.some((source) => source.id === card?.firstListedOpportunity.sourceId));
  }

  const expectedByNumber = new Map([
    [36, { name: "Grand Dragon", routes: [
      ["Win from Lady with an Apron at Lindblum/Church Street", "Disc 1"],
      ["Win from Yaup at Lindblum/Church", "Disc 1"],
      ["Win from Nobleman at Treno/King's House", "Disc 2-4"],
      ["Win from Robert Dogherder at Conde Petie/Pathway", "Disc 2-3"],
      ["Win from Granin Miller at Conde Petie/Inn", "Disc 2-3"],
      ["Win from Shamis Gatekeeper at Conde Petie/Shrine", "Disc 2-3"],
      ["Win from Black Mage No.33 at Mage Village/Water Mill", "Disc 2"],
      ["Win from Black Mage No.111 at Mage Village/Water Mill", "Disc 2"],
      ["Win from Black Mage No.56 at Mage Village/Cemetery", "Disc 2"],
      ["Win from Man at Alexandria/Main Street", "Disc 3"],
      ["Win from Boatman at Alexandria/By the Steeple", "Disc 3"],
      ["Win from Old Woman at Alexandria/Main Street", "Disc 3-4"],
      ["Win from Iila at Alexandria/Main Street", "Disc 3-4"],
      ["Win from Old Man at Alexandria/Main Street", "Disc 3-4"],
      ["Win from Tour Guide at Alexandria/Square", "Disc 3-4"],
      ["Win from Toms Mother at Alexandria/Square", "Disc 3-4"],
      ["Win from Ashley at Alexandria/Alley", "Disc 3-4"],
      ["Win from Mario at Treno/Slums", "Disc 3-4"],
      ["Win from Librarian at Daguerreo/2nd Floor", "Disc 3-4"],
      ["Win from Engineer Zebolt at Daguerreo/2nd Floor", "Disc 3-4"],
      ["Win from Genome at Mage Village/Inn", "Disc 4"],
      ["Win from Black Mage No.123 at Mage Village/Inn", "Disc 4"],
      ["Win from Black Mage No.234 at Mage Village/Inn", "Disc 4"],
      ["Win from Black Mage No.189 at Mage Village/Pond", "Disc 4"],
      ["32/256 source-reported card drop from Grand Dragon", "Disc 1-4"],
      ["32/256 source-reported card drop from Quale", "Disc 1-4"],
    ] }],
    [37, { name: "Feather Circle", routes: [
      ["Win from Attendant at Lindblum/T.D Station", "Disc 1/3/4"],
      ["Win from Pigeon Lover at Lindblum/Station Area", "Disc 1"],
      ["Win from Aspiring Artist Michael at Lindblum/Studio", "Disc 1/3/4"],
      ["Win from Noblewoman at Treno/King's House", "Disc 2-4"],
      ["Win from Barbara Gibgab at Conde Petie/Inn", "Disc 2-3"],
      ["Win from Ryan at Alexandria/Main Street", "Disc 3"],
      ["Win from Old Man at Alexandria/Main Street", "Disc 3"],
      ["Win from Shopkeeper at Alexandria/Wpn. Shop", "Disc 3"],
      ["Win from Synthesist at Alexandria/Synthesist", "Disc 3"],
      ["Win from Retired Boatman at Alexandria/By the Steeple", "Disc 3"],
      ["Win from Young Lady at Lindblum/Main Street", "Disc 3-4"],
      ["Win from Craftsman at Lindblum/Main Street", "Disc 3-4"],
      ["Win from Ryan at Alexandria/Square", "Disc 3-4"],
      ["Win from Shopkeeper at Alexandria/Square", "Disc 3-4"],
      ["Win from Man at Alexandria/Square", "Disc 3-4"],
      ["Win from Weaponsmith at Daguerreo/Left Hall", "Disc 3-4"],
      ["Win from Old Man at Daguerreo/2nd floor", "Disc 3-4"],
      ["Win from Field Chocobo at Chocobo's Paradise", "Disc 3-4"],
      ["Win from Genome at Mage Village/Inn", "Disc 4"],
      ["Win from Black Mage No.234 at Mage Village/Inn", "Disc 4"],
      ["Win from Black Mage No.44 at Mage Village/Pond", "Disc 4"],
      ["Win from Black Mage No.189 at Mage Village/Pond", "Disc 4"],
      ["32/256 source-reported card drop from Worm Hydra", "Disc 3-4"],
    ] }],
    [38, { name: "Hecteyes", routes: [
      ["Win from Chef at Summit Station/Rest Stop", "Disc 2"],
      ["Win from Worker at Summit Station/Rest Stop", "Disc 2"],
      ["Win from Part-Time Worker Mary at S. Gate/Alexan. Sta", "Disc 2-3"],
      ["Win from Guard at S. Gate/Treno Gate", "Disc 2-3"],
      ["Win from Natalie at Treno/Slums", "Disc 2-4"],
      ["Win from Shopkeeper at Treno/Slums", "Disc 2-4"],
      ["Win from Thug at Treno/Slums", "Disc 2-4"],
      ["Win from Nikolai at Alexandria/Main Street", "Disc 3"],
      ["Win from Hippaul at Alexandria/Main Street", "Disc 3"],
      ["Win from Tour Guide at Alexandria/Main Street", "Disc 3"],
      ["Win from Tom at Alexandria/By the Steeple", "Disc 3"],
      ["Win from Olivier at Lindblum/Shopping Area", "Disc 3-4"],
      ["Win from Joanna at Lindblum/Shopping Area", "Disc 3-4"],
      ["Win from Hippaul at Alexandria/Inn", "Disc 3-4"],
      ["Win from Fishman at Alexandria/Inn", "Disc 3-4"],
      ["Win from Hippolady at Alexandria/Inn", "Disc 3-4"],
      ["Win from Adventurer at Daguerreo/Left Hall", "Disc 3-4"],
      ["Win from Sea Chocobo at Chocobo's Paradise", "Disc 3-4"],
      ["Win from Black Mage No.24 at Mage Village/Entrance", "Disc 4"],
      ["Win from Genome at Mage Village/Inn", "Disc 4"],
      ["Win from Black Mage No.44 at Mage Village/Pond", "Disc 4"],
      ["Win from Genome at Mage Village/Pond", "Disc 4"],
      ["Win from Black Mage No.189 at Mage Village/Pond", "Disc 4"],
      ["Win from Lani at Madain Sari/Kitchen", "Disc 4"],
      ["32/256 source-reported card drop from Hecteyes", "Disc 3-4"],
    ] }],
    [39, { name: "Ogre", routes: [
      ["Win from Queen Stella at Treno/Queen's House", "Disc 2-4"],
      ["Win from Scholar at Treno/Synthesist", "Disc 2-4"],
      ["Win from Shopkeeper at Treno/Synthesist", "Disc 2-4"],
      ["Win from Mick at Alexandria/Main Street", "Disc 3"],
      ["Win from Onionmeister at Alexandria/By the Steeple", "Disc 3"],
      ["Win from Carpenters Assistant 2 at Lindblum/Square", "Disc 3-4"],
      ["Win from Female Customer at Lindblum/Wpn. Shop", "Disc 3-4"],
      ["Win from Ovenmeister at Alexandria/Main Street", "Disc 3-4"],
      ["Win from Red Mage at Alexandria/Inn", "Disc 3-4"],
      ["Win from Red Mage at Alexandria/Inn", "Disc 3-4"],
      ["Win from Genome at Mage Village/Entrance", "Disc 4"],
      ["Win from Black Mage No.44 at Mage Village/Pond", "Disc 4"],
      ["Win from Genome at Mage Village/Pond", "Disc 4"],
      ["Win from Black Mage No.189 at Mage Village/Pond", "Disc 4"],
      ["Win from Black Mage No.192 at Mage Village/Synthesist", "Disc 4"],
      ["Win from Part-Time Worker Jeff at Dali/Wpn. Shop", "Disc 4"],
      ["Win from Lani at Madain Sari/Kitchen", "Disc 4"],
      ["32/256 source-reported card drop from Behemoth", "Disc 4"],
      ["32/256 source-reported card drop from Ogre (A)", "Disc 3-4"],
      ["32/256 source-reported card drop from Ogre (B)", "Disc 3"],
    ] }],
    [40, { name: "Armstrong", routes: [
      ["Win from Innkeeper at Treno/Pub", "Disc 2-4"],
      ["Win from Thug at Treno/Pub", "Disc 2-4"],
      ["Win from Servant at Treno/Queen's House", "Disc 2-4"],
      ["Race Hippaul to level 40 at Alexandria/Main Street", "Disc 3"],
      ["Win from Doug at Alexandria/Item Shop", "Disc 3"],
      ["Win from Iila at Alexandria/Residence", "Disc 3"],
      ["Win from I.D Engineer at Lindblum/B.D Station", "Disc 3-4"],
      ["Win from Card Boy at Lindblum/Station Area", "Disc 3-4"],
      ["Win from Patient Fanni at Treno/Card Stadium [Narciss]", "Disc 3"],
      ["Win from Immigrant from Lindblum at Alexandria/Main Street", "Disc 3-4"],
      ["Win from Michelle at Alexandria/Main Street", "Disc 3-4"],
      ["Win from Nikolai at Alexandria/Main Street", "Disc 3-4"],
      ["Win from Reef Chocobo at Chocobo's Paradise", "Disc 3-4"],
      ["Win from Black Mage No.44 at Mage Village/Pond", "Disc 4"],
      ["Win from Genome at Mage Village/Pond", "Disc 4"],
      ["Win from Black Mage No.123 at Mage Village/Inn", "Disc 4"],
      ["Win from Black Mage No.192 at Mage Village/Synthesist", "Disc 4"],
      ["Win from Black Mage No.56 at Mage Village/Cemetery", "Disc 4"],
      ["Win from Lani at Madain Sari/Kitchen", "Disc 4"],
      ["32/256 source-reported card drop from Armstrong", "Disc 3-4"],
    ] }],
  ]);

  for (const [number, expected] of expectedByNumber) {
    const card = tetraMasterCards.find((entry) => entry.number === number);
    assert.equal(card?.name, expected.name);
    const actual = (card?.additionalOpportunities ?? []).map((entry) => [entry.summary, entry.availability]);
    assert.deepEqual(actual, expected.routes, `card ${number} (${expected.name})`);
    assert.ok((card?.additionalOpportunities ?? []).every((entry) =>
      sources.some((source) => source.id === entry.sourceId)), `card ${number} source IDs`);
  }
});

test("the PlayStation card FAQ opportunities for cards 26–30 are fully crosswalked", () => {
  const expectedFirstListed = [
    [26, "Ragtimer", "Win from Wimpy Guy at Lindblum/Shopping Area", "Disc 1"],
    [27, "Hedgehog Pie", "Win from Marian at Lindblum/T.D Station", "Disc 1"],
    [28, "Ralvuimahgo", "Win from Worker at Summit Station/Rest Stop", "Disc 2"],
    [29, "Ochu", "Win from Carpenter at Treno/Slums", "Disc 2-4"],
    [30, "Troll", "Win from Mario at Treno/Slums", "Disc 2"],
  ];
  for (const [number, name, summary, availability] of expectedFirstListed) {
    const card = tetraMasterCards.find((entry) => entry.number === number);
    assert.equal(card?.name, name);
    assert.equal(card?.firstListedOpportunity.summary, summary);
    assert.equal(card?.firstListedOpportunity.availability, availability);
    assert.ok(sources.some((source) => source.id === card?.firstListedOpportunity.sourceId));
  }

  const expectedByNumber = new Map([
    [26, { name: "Ragtimer", routes: [
      ["Win from Lady with an Apron at Lindblum/Church Street", "Disc 1"],
      ["Win from Yaup at Lindblum/Church", "Disc 1"],
      ["Win from Thug at Treno/Gate", "Disc 2-4"],
      ["Win from Waitress at Treno/Pub", "Disc 2-4"],
      ["Win from Random Player 1 at Treno/Card Stadium", "Disc 2"],
      ["Win from Nobleman at Treno/King's House", "Disc 2-4"],
      ["Win from Tot at Treno/Tot Residence", "Disc 2-4"],
      ["Win from Burmecian Soldier Dan at Cleyra/Town Area", "Disc 2"],
      ["Win from Burmecian Refugee Learie at Cleyra/Town Area", "Disc 2"],
      ["Win from Man at Alexandria/Main Street", "Disc 3"],
      ["Win from Maggie at Alexandria/Pub", "Disc 3"],
      ["Win from Honourable Lady at Alexandria/Square", "Disc 3"],
      ["Win from Boatman at Alexandria/By the Steeple", "Disc 3"],
      ["Win from I.D Engineer at Lindblum/B.D Station", "Disc 3-4"],
      ["Win from Olivier at Lindblum/Shopping Area", "Disc 3-4"],
      ["Win from Joanna at Lindblum/Shopping Area", "Disc 3-4"],
      ["Win from Carpenters Assistant 2 at Lindblum/Square", "Disc 3-4"],
      ["Win from Female Customer at Lindblum/Wpn. Shop", "Disc 3-4"],
      ["Win from Card Freak at Lindblum/Station Area", "Disc 3-4"],
      ["Win from Card Boy at Lindblum/Station Area", "Disc 3-4"],
      ["Win from Patient Fanni at Treno/Card Stadium [Narciss]", "Disc 3"],
      ["Win from Ovenmeister at Alexandria/Main Street", "Disc 3-4"],
      ["Win from Red Mage at Alexandria/Inn", "Disc 3-4"],
      ["Win from Red Mage at Alexandria/Inn", "Disc 3-4"],
      ["Win from Moody Lafrecia at Treno/Card Stadium", "Disc 3"],
      ["Win from Adventurer at Daguerreo/Entrance", "Disc 3-4"],
      ["Win from Booklover at Daguerreo/Entrance", "Disc 3-4"],
      ["Win from Mountain Chocobo at Chocobo's Paradise", "Disc 3-4"],
      ["32/256 source-reported card drop from Agares", "Disc 3"],
      ["32/256 source-reported card drop from Gigan Octopus", "Disc 3-4"],
    ] }],
    [27, { name: "Hedgehog Pie", routes: [
      ["Win from Attendant at Lindblum/T.D Station", "Disc 1/3/4"],
      ["Win from Pigeon Lover at Lindblum/Station Area", "Disc 1"],
      ["Win from Aspiring Artist Michael at Lindblum/Studio", "Disc 1/3/4"],
      ["Win from Thug+ at Treno/Gate", "Disc 2-4"],
      ["Win from Nobleman at Treno/Gate", "Disc 2-4"],
      ["Win from Random Player 2 at Treno/Card Stadium", "Disc 2"],
      ["Win from Noblewoman at Treno/King's House", "Disc 2-4"],
      ["Win from Burmecian Kid Jack at Cleyra/Town Area", "Disc 2"],
      ["Win from Burmecian Kid Adam at Cleyra/Town Area", "Disc 2"],
      ["Win from Old Man at Alexandria/Main Street", "Disc 3"],
      ["Win from Dante the Signmaker at Alexandria/Pub", "Disc 3"],
      ["Win from Retired Boatman at Alexandria/By the Steeple", "Disc 3"],
      ["Win from I.D Engineer at Lindblum/B.D Station", "Disc 3-4"],
      ["Win from Carpenters Assistant 2 at Lindblum/Square", "Disc 3-4"],
      ["Win from Female Customer at Lindblum/Wpn. Shop", "Disc 3-4"],
      ["Win from Card Freak at Lindblum/Station Area", "Disc 3-4"],
      ["Win from Card Boy at Lindblum/Station Area", "Disc 3-4"],
      ["Win from Patient Fanni at Treno/Card Stadium [Narciss]", "Disc 3"],
      ["Win from Immigrant from Lindblum at Alexandria/Main Street", "Disc 3-4"],
      ["Win from Michelle at Alexandria/Main Street", "Disc 3-4"],
      ["Win from Nikolai at Alexandria/Main Street", "Disc 3-4"],
      ["Win from Moody Lafrecia at Treno/Card Stadium", "Disc 3"],
      ["Win from Adventurer at Daguerreo/Entrance", "Disc 3-4"],
      ["Win from Booklover at Daguerreo/Entrance", "Disc 3-4"],
      ["Win from Bookworm at Daguerreo/Entrance", "Disc 3-4"],
      ["Win from Synthesist Expert at Daguerreo/Right Hall", "Disc 3-4"],
      ["Win from Sky Chocobo at Chocobo's Paradise", "Disc 3-4"],
      ["Win from Field Chocobo at Chocobo's Paradise", "Disc 3-4"],
      ["32/256 source-reported card drop from Amdusias", "Disc 3"],
      ["32/256 source-reported card drop from Jabberwock", "Disc 3-4"],
    ] }],
    [28, { name: "Ralvuimahgo", routes: [
      ["Win from Chef at Summit Station/Rest Stop", "Disc 2"],
      ["Win from Worker at Summit Station/Rest Stop", "Disc 2"],
      ["Win from Part-Time Worker Mary at S. Gate/Alexan. Sta", "Disc 2-3"],
      ["Win from Guard at S. Gate/Treno Gate", "Disc 2-3"],
      ["Win from Noblewoman at Treno/Gate", "Disc 2-4"],
      ["Win from Girl at Treno/Walkway", "Disc 2-4"],
      ["Win from Natalie at Treno/Slums", "Disc 2-4"],
      ["Win from Shopkeeper at Treno/Slums", "Disc 2-4"],
      ["Win from Thug at Treno/Slums", "Disc 2-4"],
      ["Win from Random Player 3 at Treno/Card Stadium", "Disc 2"],
      ["Win from Tour Guide at Alexandria/Main Street", "Disc 3"],
      ["Win from Honourable Lord at Alexandria/Square", "Disc 3"],
      ["Win from Tom at Alexandria/By the Steeple", "Disc 3"],
      ["Win from I.D Engineer at Lindblum/B.D Station", "Disc 3-4"],
      ["Win from Card Freak at Lindblum/Station Area", "Disc 3-4"],
      ["Win from Card Boy at Lindblum/Station Area", "Disc 3-4"],
      ["Win from Patient Fanni at Treno/Card Stadium [Narciss]", "Disc 3"],
      ["Win from Old Woman at Alexandria/Main Street", "Disc 3-4"],
      ["Win from Iila at Alexandria/Main Street", "Disc 3-4"],
      ["Win from Old Man at Alexandria/Main Street", "Disc 3-4"],
      ["Win from Boatman at Alexandria/By the Steeple", "Disc 3-4"],
      ["Win from Mario at Treno/Slums", "Disc 3-4"],
      ["Win from Moody Lafrecia at Treno/Card Stadium", "Disc 3"],
      ["Win from Adventurer at Daguerreo/Entrance", "Disc 3-4"],
      ["Win from Booklover at Daguerreo/Entrance", "Disc 3-4"],
      ["Win from Bookworm at Daguerreo/Entrance", "Disc 3-4"],
      ["Win from Synthesist Expert at Daguerreo/Right Hall", "Disc 3-4"],
      ["Win from Scholar at Daguerreo/Right Hall", "Disc 3-4"],
      ["Win from Scholar at Daguerreo/2nd Floor", "Disc 3-4"],
      ["Win from Sky Chocobo at Chocobo's Paradise", "Disc 3-4"],
      ["32/256 source-reported card drop from Torama", "Disc 3"],
    ] }],
    [29, { name: "Ochu", routes: [
      ["Win from Queen Stella at Treno/Queen's House", "Disc 2-4"],
      ["Win from Scholar at Treno/Synthesist", "Disc 2-4"],
      ["Win from Shopkeeper at Treno/Synthesist", "Disc 2-4"],
      ["Win from Treasure Hunter at Fossil Roo/Cavern", "Disc 2"],
      ["Win from Black Mage No.24 at Mage Village/Entrance", "Disc 2"],
      ["Win from Black Mage No.234 at Mage Village/Inn", "Disc 2"],
      ["Win from Black Mage No.123 at Mage Village/Inn", "Disc 2"],
      ["Win from Mick at Alexandria/Main Street", "Disc 3"],
      ["Win from Flower Girl at Alexandria/Square", "Disc 3"],
      ["Win from Onionmeister at Alexandria/By the Steeple", "Disc 3"],
      ["Listed by the FAQ at Tot's Treno residence (tagged '[no cards]')", "Disc 3"],
      ["Win from Young Lady at Lindblum/Main Street", "Disc 3-4"],
      ["Win from Craftsman at Lindblum/Main Street", "Disc 3-4"],
      ["Win from Card Freak at Lindblum/Station Area", "Disc 3-4"],
      ["Win from Flower Girl at Alexandria/By the Steeple", "Disc 3-4"],
      ["Win from Tom at Alexandria/By the Steeple", "Disc 3-4"],
      ["Win from Retired Boatman at Alexandria/By the Steeple", "Disc 3-4"],
      ["Win from Moody Lafrecia at Treno/Card Stadium", "Disc 3"],
      ["Win from Adventurer at Daguerreo/Entrance", "Disc 3-4"],
      ["Win from Booklover at Daguerreo/Entrance", "Disc 3-4"],
      ["Win from Bookworm at Daguerreo/Entrance", "Disc 3-4"],
      ["Win from Synthesist Expert at Daguerreo/Right Hall", "Disc 3-4"],
      ["Win from Scholar at Daguerreo/Right Hall", "Disc 3-4"],
      ["Win from Librarian at Daguerreo/2nd Floor", "Disc 3-4"],
      ["Win from Scholar at Daguerreo/2nd Floor", "Disc 3-4"],
      ["Win from Engineer Zebolt at Daguerreo/2nd Floor", "Disc 3-4"],
      ["Win from Sky Chocobo at Chocobo's Paradise", "Disc 3-4"],
      ["Win from Part-Time Worker Jeff at Dali/Wpn. Shop", "Disc 4"],
      ["32/256 source-reported card drop from Ochu", "Disc 2-3"],
    ] }],
    [30, { name: "Troll", routes: [
      ["Win from Innkeeper at Treno/Pub", "Disc 2-4"],
      ["Win from Thug at Treno/Pub", "Disc 2-4"],
      ["Win from Servant at Treno/Queen's House", "Disc 2-4"],
      ["Win from Wendy Grocer at Conde Petie/Item Shop", "Disc 2-3"],
      ["Win from John Fruitbringer at Conde Petie/Item Shop", "Disc 2-3"],
      ["Win from Kelley Fingerwater at Conde Petie/Shrine", "Disc 2-3"],
      ["Win from Black Mage No.189 at Mage Village/Pond", "Disc 2"],
      ["Win from Black Mage No.44 at Mage Village/Pond", "Disc 2"],
      ["Win from Black Mage No.192 at Mage Village/Synthesist", "Disc 2"],
      ["Win from Doug at Alexandria/Item Shop", "Disc 3"],
      ["Win from Toms Mother at Alexandria/Square", "Disc 3"],
      ["Win from Iila at Alexandria/Residence", "Disc 3"],
      ["Win from Olivier at Lindblum/Shopping Area", "Disc 3-4"],
      ["Win from Joanna at Lindblum/Shopping Area", "Disc 3-4"],
      ["Win from Synthesist at Alexandria/Alley", "Disc 3-4"],
      ["Win from Old lady at Alexandria/By the Steeple", "Disc 3-4"],
      ["Win from Weimar at Alexandria/By the Steeple", "Disc 3-4"],
      ["Win from Bookworm at Daguerreo/Entrance", "Disc 3-4"],
      ["Win from Synthesist Expert at Daguerreo/Right Hall", "Disc 3-4"],
      ["Win from Scholar at Daguerreo/Right Hall", "Disc 3-4"],
      ["Win from Weaponsmith at Daguerreo/Left Hall", "Disc 3-4"],
      ["Win from Librarian at Daguerreo/2nd Floor", "Disc 3-4"],
      ["Win from Old Man at Daguerreo/2nd floor", "Disc 3-4"],
      ["Win from Scholar at Daguerreo/2nd Floor", "Disc 3-4"],
      ["Win from Engineer Zebolt at Daguerreo/2nd Floor", "Disc 3-4"],
      ["Win from Sky Chocobo at Chocobo's Paradise", "Disc 3-4"],
      ["Win from Reef Chocobo at Chocobo's Paradise", "Disc 3-4"],
      ["32/256 source-reported card drop from Troll", "Disc 2-4"],
    ] }],
  ]);

  for (const [number, expected] of expectedByNumber) {
    const card = tetraMasterCards.find((entry) => entry.number === number);
    assert.equal(card?.name, expected.name);
    const actual = (card?.additionalOpportunities ?? []).map((entry) => [entry.summary, entry.availability]);
    assert.deepEqual(actual, expected.routes, `card ${number} (${expected.name})`);
    assert.ok((card?.additionalOpportunities ?? []).every((entry) =>
      sources.some((source) => source.id === entry.sourceId)), `card ${number} source IDs`);
  }

  const crosswalkedCards = tetraMasterCards.filter((entry) => entry.number >= 26);
  assert.equal(crosswalkedCards.length, 75);
  assert.equal(crosswalkedCards.reduce((count, card) => count + 1 + (card.additionalOpportunities?.length ?? 0), 0), 850);
  assert.equal(crosswalkedCards.reduce((count, card) => count + (card.additionalOpportunities?.length ?? 0), 0), 775);

  const ragtimeMouseAlias = tetraMasterCards.find((entry) => entry.number === 26)?.sourceAliases;
  const ralvuimagoAliases = tetraMasterCards.find((entry) => entry.number === 28)?.sourceAliases;
  assert.deepEqual(ragtimeMouseAlias, [{ name: "Ragtime Mouse", sourceId: "gamefaqs-card-locations-24067" }]);
  assert.deepEqual(ralvuimagoAliases, [
    { name: "Ralvuimago", sourceId: "gamefaqs-card-locations-24067" },
    { name: "Raluimahgo", sourceId: "gamefaqs-tetra-master-71891" },
  ]);
  assert.equal(expectedByNumber.get(29)?.routes[10][0], "Listed by the FAQ at Tot's Treno residence (tagged '[no cards]')");
});

test("the PlayStation card FAQ opportunities for cards 21–25 are fully crosswalked", () => {
  const expectedFirstListed = [
    [21, "Carrion Worm", "Win from Man at Alexandria/Main Street", "Disc 1"],
    [22, "Cerberus", "Win from Male Red Mage at Alexandria/Pub", "Disc 1"],
    [23, "Antlion", "Win from Noble Lady at Alexandria/Main Street", "Disc 1"],
    [24, "Cactuar", "Reach 50 skips at Alexandria/Square or Steeple", "Disc 1/3/4"],
    [25, "Gimme Cat", "Win from Marsha at Lindblum/Main Street", "Disc 1"],
  ];
  for (const [number, name, summary, availability] of expectedFirstListed) {
    const card = tetraMasterCards.find((entry) => entry.number === number);
    assert.equal(card?.name, name);
    assert.equal(card?.firstListedOpportunity.summary, summary);
    assert.equal(card?.firstListedOpportunity.availability, availability);
    assert.ok(sources.some((source) => source.id === card?.firstListedOpportunity.sourceId));
  }

  const faqRoutes = (sourceText) => sourceText.trim().split("\n").map((line) => line.split(" :: "));
  const expectedByNumber = new Map([
    [21, { name: "Carrion Worm", routes: faqRoutes(`
Win from Mick at Alexandria/Main Street :: Disc 1
Win from Honourable Lord at Alexandria/Square :: Disc 1
Win from Honourable Lady at Alexandria/Square :: Disc 1
Win from Synthesist at Alexandria/Synthesist :: Disc 1
Win from Synthesist Wife at Alexandria/Synthesist :: Disc 1
Win from Fishman at Alexandria/Inn :: Disc 1
Win from Hippolady at Alexandria/Inn :: Disc 1
Win from Wimpy Guy at Lindblum/Shopping Area :: Disc 1
Win from Lady with an Apron at Lindblum/Church Street :: Disc 1
Win from Yaup at Lindblum/Church :: Disc 1
Win from Tim at Lindblum/Station Area :: Disc 1
Win from Young Nobleman at Treno/Bishop's House :: Disc 2-4
Win from Noblewoman at Treno/Bishop's House :: Disc 2-4
Win from Old Man at Treno/Knight's House :: Disc 2-4
Win from Nobleman at Treno/King's House :: Disc 2-4
Win from Treasure Hunter at Fossil Roo/Cavern :: Disc 2
Win from Black Mage No.24 at Mage Village/Entrance :: Disc 2
Win from Black Mage No.234 at Mage Village/Inn :: Disc 2
Win from Black Mage No.123 at Mage Village/Inn :: Disc 2
Race Hippaul to level 20 at Alexandria/Main Street :: Disc 3
Win from Michelle at Alexandria/Main Street :: Disc 3
Win from Nikolai at Alexandria/Main Street :: Disc 3
Win from Hippaul at Alexandria/Main Street :: Disc 3
Win from Man at Alexandria/Main Street :: Disc 3
Win from Flower Girl at Alexandria/Square :: Disc 3
Win from Boatman at Alexandria/By the Steeple :: Disc 3
Win from Attic Man Wake during Treno's card tournament :: Disc 3
Win from Cardona Bishop during Treno's card tournament :: Disc 3
Win from Old Woman at Alexandria/Main Street :: Disc 3-4
Win from Iila at Alexandria/Main Street :: Disc 3-4
Win from Old Man at Alexandria/Main Street :: Disc 3-4
Win from Immigrant from Lindblum at Alexandria/Main Street :: Disc 3-4
Win from Michelle at Alexandria/Main Street :: Disc 3-4
Win from Nikolai at Alexandria/Main Street :: Disc 3-4
Win from Ovenmeister at Alexandria/Main Street :: Disc 3-4
Win from Hippaul at Alexandria/Inn :: Disc 3-4
Win from Red Mage at Alexandria/Inn :: Disc 3-4
Win from Red Mage at Alexandria/Inn :: Disc 3-4
Win from Fishman at Alexandria/Inn :: Disc 3-4
Win from Hippolady at Alexandria/Inn :: Disc 3-4
Win from Flower Girl at Alexandria/By the Steeple :: Disc 3-4
Win from Tom at Alexandria/By the Steeple :: Disc 3-4
Win from Retired Boatman at Alexandria/By the Steeple :: Disc 3-4
Win from Mario at Treno/Slums :: Disc 3-4
Win from Sea Chocobo at Chocobo's Paradise :: Disc 3-4
Win from Trude at Dali/Windmill 1F :: Disc 4
32/256 source-reported card drop from Carrion Worm :: Disc 2
32/256 source-reported card drop from Jabberwock (Friendly) :: Disc 3-4
32/256 source-reported card drop from Myconid :: Disc 2
`) }],
    [22, { name: "Cerberus", routes: faqRoutes(`
Win from Maggie at Alexandria/Pub :: Disc 1
Win from Dante the Signmaker at Alexandria/Pub :: Disc 1
Win from Ashley at Alexandria/Pub :: Disc 1
Win from Florist at Alexandria/Square :: Disc 1
Win from Boatman at Alexandria/By the Steeple :: Disc 1
Win from Retired Boatman at Alexandria/By the Steeple :: Disc 1
Win from Tom at Alexandria/By the Steeple :: Disc 1
Win from Marian at Lindblum/T.D Station :: Disc 1
Win from Attendant at Lindblum/T.D Station :: Disc 1/3/4
Win from Thomas at Lindblum/Station Area :: Disc 1
Win from Rita at Lindblum/Station Area :: Disc 1
Win from Pigeon Lover at Lindblum/Station Area :: Disc 1
Win from Aspiring Artist Michael at Lindblum/Studio :: Disc 1/3/4
Win from Member No.56 at Lindblum/Theatre Ave :: Disc 1
Win from Member No.29 at Lindblum/Theatre Ave :: Disc 1
Win from Adventurer at Treno/Bishop's House :: Disc 2-4
Win from Nobleman at Treno/Bishop's House :: Disc 2-4
Win from Noblewoman at Treno/King's House :: Disc 2-4
Win from Wendy Grocer at Conde Petie/Item Shop :: Disc 2-3
Win from John Fruitbringer at Conde Petie/Item Shop :: Disc 2-3
Win from Kelley Fingerwater at Conde Petie/Shrine :: Disc 2-3
Win from Black Mage No.189 at Mage Village/Pond :: Disc 2
Win from Black Mage No.44 at Mage Village/Pond :: Disc 2
Win from Black Mage No.192 at Mage Village/Synthesist :: Disc 2
Win from Old Man at Alexandria/Main Street :: Disc 3
Win from Toms Mother at Alexandria/Square :: Disc 3
Win from Retired Boatman at Alexandria/By the Steeple :: Disc 3
Listed by the FAQ at Tot's Treno residence (tagged '[no cards]') :: Disc 3
Win from Attic Man Wake during Treno's card tournament :: Disc 3
Win from Cardona Bishop during Treno's card tournament :: Disc 3
Win from Young Lady at Lindblum/Main Street :: Disc 3-4
Win from Craftsman at Lindblum/Main Street :: Disc 3-4
Win from Old Woman at Alexandria/Main Street :: Disc 3-4
Win from Iila at Alexandria/Main Street :: Disc 3-4
Win from Old Man at Alexandria/Main Street :: Disc 3-4
Win from Immigrant from Lindblum at Alexandria/Main Street :: Disc 3-4
Win from Michelle at Alexandria/Main Street :: Disc 3-4
Win from Nikolai at Alexandria/Main Street :: Disc 3-4
Win from Ovenmeister at Alexandria/Main Street :: Disc 3-4
Win from Red Mage at Alexandria/Inn :: Disc 3-4
Win from Red Mage at Alexandria/Inn :: Disc 3-4
Win from Synthesist at Alexandria/Alley :: Disc 3-4
Win from Old lady at Alexandria/By the Steeple :: Disc 3-4
Win from Weimar at Alexandria/By the Steeple :: Disc 3-4
Win from Mario at Treno/Slums :: Disc 3-4
Win from Field Chocobo at Chocobo's Paradise :: Disc 3-4
32/256 source-reported card drop from Catoblepas :: Disc 3
32/256 source-reported card drop from Cerberus :: Disc 3-4
32/256 source-reported card drop from Whale Zombie :: Disc 3-4
`) }],
    [23, { name: "Antlion", routes: faqRoutes(`
Win from Noble Lord at Alexandria/Main Street :: Disc 1
Win from Nikolai at Alexandria/Main Street :: Disc 1
Win from Old Man at Alexandria/Residence :: Disc 1
Win from Doug at Alexandria/Item Shop :: Disc 1
Win from Iila at Alexandria/Residence :: Disc 1
Win from Morrid at Observatory/Shack :: Disc 1-2
Win from Worker at Summit Station/Rest Stop :: Disc 2
Win from Chef at Summit Station/Rest Stop :: Disc 2
Win from Worker at Summit Station/Rest Stop :: Disc 2
Win from Part-Time Worker Mary at S. Gate/Alexan. Sta :: Disc 2-3
Win from Guard at S. Gate/Treno Gate :: Disc 2-3
Win from Natalie at Treno/Slums :: Disc 2-4
Win from Shopkeeper at Treno/Slums :: Disc 2-4
Win from Thug at Treno/Slums :: Disc 2-4
Win from Female Adventurer at Treno/Queen's House :: Disc 2-4
Win from Bandit at Treno/Queen's House :: Disc 2-4
Win from Robert Dogherder at Conde Petie/Pathway :: Disc 2-3
Win from Granin Miller at Conde Petie/Inn :: Disc 2-3
Win from Shamis Gatekeeper at Conde Petie/Shrine :: Disc 2-3
Win from Black Mage No.33 at Mage Village/Water Mill :: Disc 2
Win from Black Mage No.111 at Mage Village/Water Mill :: Disc 2
Win from Black Mage No.56 at Mage Village/Cemetery :: Disc 2
Win from Tour Guide at Alexandria/Main Street :: Disc 3
Win from Zenero at Alexandria/Wpn. Shop :: Disc 3
Win from Tom at Alexandria/By the Steeple :: Disc 3
Win from Attic Man Wake during Treno's card tournament :: Disc 3
Win from Young Lady at Lindblum/Main Street :: Disc 3-4
Win from Craftsman at Lindblum/Main Street :: Disc 3-4
Win from Olivier at Lindblum/Shopping Area :: Disc 3-4
Win from Joanna at Lindblum/Shopping Area :: Disc 3-4
Win from Old Woman at Alexandria/Main Street :: Disc 3-4
Win from Iila at Alexandria/Main Street :: Disc 3-4
Win from Old Man at Alexandria/Main Street :: Disc 3-4
Win from Immigrant from Lindblum at Alexandria/Main Street :: Disc 3-4
Win from Michelle at Alexandria/Main Street :: Disc 3-4
Win from Nikolai at Alexandria/Main Street :: Disc 3-4
Win from Toms Mother at Alexandria/Square :: Disc 3-4
Win from Tour Guide at Alexandria/Square :: Disc 3-4
Win from Ashley at Alexandria/Alley :: Disc 3-4
Win from Mario at Treno/Slums :: Disc 3-4
32/256 source-reported card drop from Hilgigars :: Disc 2
32/256 source-reported card drop from Soul Cage :: Disc 2
`) }],
    [24, { name: "Cactuar", routes: faqRoutes(`
Win from Alleyway Jack at Alexandria/Pub :: Disc 1
Win from Shopkeeper at Alexandria/Wpn. Shop :: Disc 1
Win from Ryan at Alexandria/Wpn. Shop :: Disc 1
Win from Hippaul at Alexandria/Inn :: Disc 1
Win from Shopkeeper Eve at Dali/Wpn. Shop :: Disc 1-3
Win from Gus at Lindblum/Square :: Disc 1
Win from Lilian at Lindblum/The Doom Pub :: Disc 1
Win from Carpenter at Treno/Slums :: Disc 2-4
Win from Queen Stella at Treno/Queen's House :: Disc 2-4
Win from Father at Treno/Card Stadium :: Disc 2-4
Win from Scholar at Treno/Synthesist :: Disc 2-4
Win from Shopkeeper at Treno/Synthesist :: Disc 2-4
Win from Barbara Gibgab at Conde Petie/Inn :: Disc 2-3
Win from Old Lady at Alexandria/Main Street :: Disc 3
Win from Ryan at Alexandria/Main Street :: Disc 3
Win from Mick at Alexandria/Main Street :: Disc 3
Win from Benero at Alexandria/Wpn. Shop :: Disc 3
Win from Shopkeeper at Alexandria/Wpn. Shop :: Disc 3
Win from Synthesist at Alexandria/Synthesist :: Disc 3
Win from Onionmeister at Alexandria/By the Steeple :: Disc 3
Listed by the FAQ at Tot's Treno residence (tagged '[no cards]') :: Disc 3
Win from Young Lady at Lindblum/Main Street :: Disc 3-4
Win from Craftsman at Lindblum/Main Street :: Disc 3-4
Win from Olivier at Lindblum/Shopping Area :: Disc 3-4
Win from Joanna at Lindblum/Shopping Area :: Disc 3-4
Win from Carpenters Assistant 2 at Lindblum/Square :: Disc 3-4
Win from Female Customer at Lindblum/Wpn. Shop :: Disc 3-4
Win from Old Woman at Alexandria/Main Street :: Disc 3-4
Win from Iila at Alexandria/Main Street :: Disc 3-4
Win from Old Man at Alexandria/Main Street :: Disc 3-4
Win from Ryan at Alexandria/Square :: Disc 3-4
Win from Shopkeeper at Alexandria/Square :: Disc 3-4
Win from Man at Alexandria/Square :: Disc 3-4
Win from Mario at Treno/Slums :: Disc 3-4
Win from Part-Time Worker Jeff at Dali/Wpn. Shop :: Disc 4
32/256 source-reported card drop from Cactuar :: Disc 2-4
`) }],
    [25, { name: "Gimme Cat", routes: faqRoutes(`
Win from Female Red Mage at Lindblum/Shopping Area :: Disc 1
Win from Card Freak Gon at Lindblum/Residence :: Disc 1-4
Win from Old Margaret at Lindblum/B.D Station :: Disc 1
Win from Mario at Treno/Slums :: Disc 2
Win from Innkeeper at Treno/Pub :: Disc 2-4
Win from Thug at Treno/Pub :: Disc 2-4
Win from Drunk at Treno/Knight's House :: Disc 2-4
Win from Servant at Treno/Queen's House :: Disc 2-4
Win from Nikolai at Alexandria/Main Street :: Disc 3
Win from Hippaul at Alexandria/Main Street :: Disc 3
Win from Hippolady at Alexandria/Main Street :: Disc 3
Win from Doug at Alexandria/Item Shop :: Disc 3
Win from Genero at Alexandria/Wpn. Shop :: Disc 3
Win from Iila at Alexandria/Residence :: Disc 3
Win from Young Lady at Lindblum/Main Street :: Disc 3-4
Win from Craftsman at Lindblum/Main Street :: Disc 3-4
Win from I.D Engineer at Lindblum/B.D Station :: Disc 3-4
Win from Olivier at Lindblum/Shopping Area :: Disc 3-4
Win from Joanna at Lindblum/Shopping Area :: Disc 3-4
Win from Carpenters Assistant 2 at Lindblum/Square :: Disc 3-4
Win from Female Customer at Lindblum/Wpn. Shop :: Disc 3-4
Win from Card Boy at Lindblum/Station Area :: Disc 3-4
Win from Patient Fanni at Treno/Card Stadium [Narciss] :: Disc 3
Win from Hippaul at Alexandria/Inn :: Disc 3-4
Win from Fishman at Alexandria/Inn :: Disc 3-4
Win from Hippolady at Alexandria/Inn :: Disc 3-4
Win from Reef Chocobo at Chocobo's Paradise :: Disc 3-4
Win from Sea Chocobo at Chocobo's Paradise :: Disc 3-4
Win from Part-Time Worker Mary at Dali/Wpn. Shop :: Disc 4
32/256 source-reported card drop from Garuda :: Disc 1-4
32/256 source-reported card drop from Gimme Cat :: Disc 3-4
`) }],
  ]);

  for (const [number, expected] of expectedByNumber) {
    const card = tetraMasterCards.find((entry) => entry.number === number);
    assert.equal(card?.name, expected.name);
    const actual = (card?.additionalOpportunities ?? []).map((entry) => [entry.summary, entry.availability]);
    assert.deepEqual(actual, expected.routes, `card ${number} (${expected.name})`);
    assert.ok((card?.additionalOpportunities ?? []).every((entry) =>
      sources.some((source) => source.id === entry.sourceId)), `card ${number} source IDs`);
  }

  const crosswalkedCards = tetraMasterCards.filter((entry) => entry.number >= 21);
  assert.equal(crosswalkedCards.length, 80);
  assert.equal(crosswalkedCards.reduce((count, card) => count + 1 + (card.additionalOpportunities?.length ?? 0), 0), 1062);
  assert.equal(crosswalkedCards.reduce((count, card) => count + (card.additionalOpportunities?.length ?? 0), 0), 982);
  assert.equal(expectedByNumber.get(21)?.routes.filter(([summary]) => summary === "Win from Red Mage at Alexandria/Inn").length, 2);
  assert.equal(expectedByNumber.get(22)?.routes.filter(([summary]) => summary === "Win from Red Mage at Alexandria/Inn").length, 2);
  assert.equal(expectedByNumber.get(23)?.routes.filter(([summary]) => summary === "Win from Worker at Summit Station/Rest Stop").length, 2);
  assert.equal(expectedByNumber.get(22)?.routes.filter(([summary]) => summary.includes("[no cards]")).length, 1);
  assert.equal(expectedByNumber.get(24)?.routes.filter(([summary]) => summary.includes("[no cards]")).length, 1);
});

test("the PlayStation card FAQ opportunities for cards 16–20 are fully crosswalked", () => {
  const expectedFirstListed = [
    [16, "Sand Scorpion", "Win from Man at Alexandria/Main Street", "Disc 1"],
    [17, "Nymph", "Win from Male Red Mage at Alexandria/Pub", "Disc 1"],
    [18, "Sand Golem", "Win from Noble Lady at Alexandria/Main Street", "Disc 1"],
    [19, "Zuu", "Win from Alleyway Jack at Alexandria/Pub", "Disc 1"],
    [20, "Dragonfly", "Win from Marsha at Lindblum/Main Street", "Disc 1"],
  ];
  for (const [number, name, summary, availability] of expectedFirstListed) {
    const card = tetraMasterCards.find((entry) => entry.number === number);
    assert.equal(card?.name, name);
    assert.equal(card?.firstListedOpportunity.summary, summary);
    assert.equal(card?.firstListedOpportunity.availability, availability);
    assert.ok(sources.some((source) => source.id === card?.firstListedOpportunity.sourceId));
  }

  const faqRoutes = (sourceText) => sourceText.trim().split("\n").map((line) => line.split(" :: "));
  const expectedByNumber = new Map([
    [16, { name: "Sand Scorpion", routes: faqRoutes(`
Win from Mick at Alexandria/Main Street :: Disc 1
Win from Honourable Lord at Alexandria/Square :: Disc 1
Win from Honourable Lady at Alexandria/Square :: Disc 1
Win from Synthesist at Alexandria/Synthesist :: Disc 1
Win from Synthesist Wife at Alexandria/Synthesist :: Disc 1
Win from Fishman at Alexandria/Inn :: Disc 1
Win from Hippolady at Alexandria/Inn :: Disc 1
Win from Tim at Lindblum/Station Area :: Disc 1
Win from Noblewoman at Treno/Gate :: Disc 2-4
Win from Girl at Treno/Walkway :: Disc 2-4
Win from Carpenter at Treno/Slums :: Disc 2-4
Win from Young Nobleman at Treno/Bishop's House :: Disc 2-4
Win from Noblewoman at Treno/Bishop's House :: Disc 2-4
Win from Old Man at Treno/Knight's House :: Disc 2-4
Win from Queen Stella at Treno/Queen's House :: Disc 2-4
Win from Random Player 3 at Treno/Card Stadium :: Disc 2
Win from Scholar at Treno/Synthesist :: Disc 2-4
Win from Shopkeeper at Treno/Synthesist :: Disc 2-4
Win from Treasure Hunter at Fossil Roo/Cavern :: Disc 2
Win from Robert Dogherder at Conde Petie/Pathway :: Disc 2-3
Win from Granin Miller at Conde Petie/Inn :: Disc 2-3
Win from Wendy Grocer at Conde Petie/Item Shop :: Disc 2-3
Win from John Fruitbringer at Conde Petie/Item Shop :: Disc 2-3
Win from Shamis Gatekeeper at Conde Petie/Shrine :: Disc 2-3
Win from Kelley Fingerwater at Conde Petie/Shrine :: Disc 2-3
Win from Black Mage No.24 at Mage Village/Entrance :: Disc 2
Win from Black Mage No.189 at Mage Village/Pond :: Disc 2
Win from Black Mage No.44 at Mage Village/Pond :: Disc 2
Win from Black Mage No.33 at Mage Village/Water Mill :: Disc 2
Win from Black Mage No.111 at Mage Village/Water Mill :: Disc 2
Win from Black Mage No.234 at Mage Village/Inn :: Disc 2
Win from Black Mage No.123 at Mage Village/Inn :: Disc 2
Win from Black Mage No.192 at Mage Village/Synthesist :: Disc 2
Win from Black Mage No.56 at Mage Village/Cemetery :: Disc 2
Win from Michelle at Alexandria/Main Street :: Disc 3
Win from Mick at Alexandria/Main Street :: Disc 3
Win from Flower Girl at Alexandria/Square :: Disc 3
Win from Toms Mother at Alexandria/Square :: Disc 3
Win from Honourable Lord at Alexandria/Square :: Disc 3
Win from Onionmeister at Alexandria/By the Steeple :: Disc 3
Win from Attic Man Wake during Treno's card tournament :: Disc 3
Win from Cardona Bishop during Treno's card tournament :: Disc 3
Win from Mario during Treno's card tournament :: Disc 3
Win from Toms Mother at Alexandria/Square :: Disc 3-4
Win from Tour Guide at Alexandria/Square :: Disc 3-4
Win from Synthesist at Alexandria/Alley :: Disc 3-4
Win from Ashley at Alexandria/Alley :: Disc 3-4
Win from Old lady at Alexandria/By the Steeple :: Disc 3-4
Win from Flower Girl at Alexandria/By the Steeple :: Disc 3-4
Win from Weimar at Alexandria/By the Steeple :: Disc 3-4
Win from Tom at Alexandria/By the Steeple :: Disc 3-4
Win from Boatman at Alexandria/By the Steeple :: Disc 3-4
Win from Retired Boatman at Alexandria/By the Steeple :: Disc 3-4
Win from Part-Time Worker Jeff at Dali/Wpn. Shop :: Disc 4
Win from Trude at Dali/Windmill 1F :: Disc 4
32/256 source-reported card drop from Griffin :: Disc 2-4
32/256 source-reported card drop from Sand Scorpion :: Disc 1-4
`) }],
    [17, { name: "Nymph", routes: faqRoutes(`
Win from Maggie at Alexandria/Pub :: Disc 1
Win from Dante the Signmaker at Alexandria/Pub :: Disc 1
Win from Ashley at Alexandria/Pub :: Disc 1
Win from Florist at Alexandria/Square :: Disc 1
Win from Boatman at Alexandria/By the Steeple :: Disc 1
Win from Retired Boatman at Alexandria/By the Steeple :: Disc 1
Win from Tom at Alexandria/By the Steeple :: Disc 1
Win from Thomas at Lindblum/Station Area :: Disc 1
Win from Rita at Lindblum/Station Area :: Disc 1
Win from Member No.56 at Lindblum/Theatre Ave :: Disc 1
Win from Member No.29 at Lindblum/Theatre Ave :: Disc 1
Win from Mario at Treno/Slums :: Disc 2
Win from Innkeeper at Treno/Pub :: Disc 2-4
Win from Thug at Treno/Pub :: Disc 2-4
Win from Adventurer at Treno/Bishop's House :: Disc 2-4
Win from Nobleman at Treno/Bishop's House :: Disc 2-4
Win from Servant at Treno/Queen's House :: Disc 2-4
Receive from Burmecian Kid Jack at Cleyra/Cathedral :: Disc 2
Win from Treasure Hunter at Fossil Roo/Cavern :: Disc 2
Win from Robert Dogherder at Conde Petie/Pathway :: Disc 2-3
Win from Barbara Gibgab at Conde Petie/Inn :: Disc 2-3
Win from Granin Miller at Conde Petie/Inn :: Disc 2-3
Win from Wendy Grocer at Conde Petie/Item Shop :: Disc 2-3
Win from John Fruitbringer at Conde Petie/Item Shop :: Disc 2-3
Win from Shamis Gatekeeper at Conde Petie/Shrine :: Disc 2-3
Win from Kelley Fingerwater at Conde Petie/Shrine :: Disc 2-3
Win from Black Mage No.24 at Mage Village/Entrance :: Disc 2
Win from Black Mage No.189 at Mage Village/Pond :: Disc 2
Win from Black Mage No.44 at Mage Village/Pond :: Disc 2
Win from Black Mage No.33 at Mage Village/Water Mill :: Disc 2
Win from Black Mage No.111 at Mage Village/Water Mill :: Disc 2
Win from Black Mage No.234 at Mage Village/Inn :: Disc 2
Win from Black Mage No.123 at Mage Village/Inn :: Disc 2
Win from Black Mage No.192 at Mage Village/Synthesist :: Disc 2
Win from Black Mage No.56 at Mage Village/Cemetery :: Disc 2
Win from Ryan at Alexandria/Main Street :: Disc 3
Win from Doug at Alexandria/Item Shop :: Disc 3
Win from Flower Girl at Alexandria/Square :: Disc 3
Win from Toms Mother at Alexandria/Square :: Disc 3
Win from Shopkeeper at Alexandria/Wpn. Shop :: Disc 3
Win from Synthesist at Alexandria/Synthesist :: Disc 3
Win from Iila at Alexandria/Residence :: Disc 3
Win from Attic Man Wake during Treno's card tournament :: Disc 3
Win from Cardona Bishop during Treno's card tournament :: Disc 3
Win from Mario during Treno's card tournament :: Disc 3
Win from Ryan at Alexandria/Square :: Disc 3-4
Win from Toms Mother at Alexandria/Square :: Disc 3-4
Win from Shopkeeper at Alexandria/Square :: Disc 3-4
Win from Tour Guide at Alexandria/Square :: Disc 3-4
Win from Man at Alexandria/Square :: Disc 3-4
Win from Synthesist at Alexandria/Alley :: Disc 3-4
Win from Ashley at Alexandria/Alley :: Disc 3-4
Win from Old lady at Alexandria/By the Steeple :: Disc 3-4
Win from Flower Girl at Alexandria/By the Steeple :: Disc 3-4
Win from Weimar at Alexandria/By the Steeple :: Disc 3-4
Win from Tom at Alexandria/By the Steeple :: Disc 3-4
Win from Retired Boatman at Alexandria/By the Steeple :: Disc 3-4
Win from Reef Chocobo at Chocobo's Paradise :: Disc 3-4
32/256 source-reported card drop from Feather Circle (Friendly) :: Disc 3-4
32/256 source-reported card drop from Goblin Mage :: Disc 2-4
32/256 source-reported card drop from Nymph :: Disc 1/2/4
32/256 source-reported card drop from Nymph (Friendly) :: Disc 2-4
`) }],
    [18, { name: "Sand Golem", routes: faqRoutes(`
Win from Noble Lord at Alexandria/Main Street :: Disc 1
Win from Nikolai at Alexandria/Main Street :: Disc 1
Win from Old Man at Alexandria/Residence :: Disc 1
Win from Doug at Alexandria/Item Shop :: Disc 1
Win from Iila at Alexandria/Residence :: Disc 1
Win from Morrid at Observatory/Shack :: Disc 1-2
Win from Thug at Treno/Gate :: Disc 2-4
Win from Waitress at Treno/Pub :: Disc 2-4
Win from Female Adventurer at Treno/Queen's House :: Disc 2-4
Win from Bandit at Treno/Queen's House :: Disc 2-4
Win from Random Player 1 at Treno/Card Stadium :: Disc 2
Win from Tot at Treno/Tot Residence :: Disc 2-4
Win from Burmecian Soldier Dan at Cleyra/Town Area :: Disc 2
Win from Burmecian Refugee Learie at Cleyra/Town Area :: Disc 2
Win from Robert Dogherder at Conde Petie/Pathway :: Disc 2-3
Win from Barbara Gibgab at Conde Petie/Inn :: Disc 2-3
Win from Granin Miller at Conde Petie/Inn :: Disc 2-3
Win from Wendy Grocer at Conde Petie/Item Shop :: Disc 2-3
Win from John Fruitbringer at Conde Petie/Item Shop :: Disc 2-3
Win from Shamis Gatekeeper at Conde Petie/Shrine :: Disc 2-3
Win from Kelley Fingerwater at Conde Petie/Shrine :: Disc 2-3
Win from Black Mage No.189 at Mage Village/Pond :: Disc 2
Win from Black Mage No.44 at Mage Village/Pond :: Disc 2
Win from Black Mage No.33 at Mage Village/Water Mill :: Disc 2
Win from Black Mage No.111 at Mage Village/Water Mill :: Disc 2
Win from Black Mage No.192 at Mage Village/Synthesist :: Disc 2
Win from Black Mage No.56 at Mage Village/Cemetery :: Disc 2
Win from Nikolai at Alexandria/Main Street :: Disc 3
Win from Hippaul at Alexandria/Main Street :: Disc 3
Win from Ryan at Alexandria/Main Street :: Disc 3
Win from Maggie at Alexandria/Pub :: Disc 3
Win from Toms Mother at Alexandria/Square :: Disc 3
Win from Honourable Lady at Alexandria/Square :: Disc 3
Win from Zenero at Alexandria/Wpn. Shop :: Disc 3
Win from Shopkeeper at Alexandria/Wpn. Shop :: Disc 3
Win from Synthesist at Alexandria/Synthesist :: Disc 3
Win from Attic Man Wake during Treno's card tournament :: Disc 3
Win from Cardona Bishop during Treno's card tournament :: Disc 3
Win from Mario during Treno's card tournament :: Disc 3
Win from Ryan at Alexandria/Square :: Disc 3-4
Win from Toms Mother at Alexandria/Square :: Disc 3-4
Win from Shopkeeper at Alexandria/Square :: Disc 3-4
Win from Tour Guide at Alexandria/Square :: Disc 3-4
Win from Man at Alexandria/Square :: Disc 3-4
Win from Hippaul at Alexandria/Inn :: Disc 3-4
Win from Fishman at Alexandria/Inn :: Disc 3-4
Win from Hippolady at Alexandria/Inn :: Disc 3-4
Win from Synthesist at Alexandria/Alley :: Disc 3-4
Win from Ashley at Alexandria/Alley :: Disc 3-4
Win from Old lady at Alexandria/By the Steeple :: Disc 3-4
Win from Weimar at Alexandria/By the Steeple :: Disc 3-4
Win from Mountain Chocobo at Chocobo's Paradise :: Disc 3-4
Win from Sea Chocobo at Chocobo's Paradise :: Disc 3-4
32/256 source-reported card drop from Mistodon (A) :: Disc 2-3
32/256 source-reported card drop from Mistodon (B) :: Disc 4
32/256 source-reported card drop from Sand Golem :: Disc 2
`) }],
    [19, { name: "Zuu", routes: faqRoutes(`
Win from Shopkeeper at Alexandria/Wpn. Shop :: Disc 1
Win from Ryan at Alexandria/Wpn. Shop :: Disc 1
Win from Hippaul at Alexandria/Inn :: Disc 1
Win from Shopkeeper Eve at Dali/Wpn. Shop :: Disc 1-3
Win from Gus at Lindblum/Square :: Disc 1
Win from Lilian at Lindblum/The Doom Pub :: Disc 1
Win from Thug+ at Treno/Gate :: Disc 2-4
Win from Nobleman at Treno/Gate :: Disc 2-4
Win from Father at Treno/Card Stadium :: Disc 2-4
Win from Random Player 2 at Treno/Card Stadium :: Disc 2
Win from Burmecian Kid Jack at Cleyra/Town Area :: Disc 2
Win from Burmecian Kid Adam at Cleyra/Town Area :: Disc 2
Receive from Burmecian Kid Adam at Cleyra/Cathedral :: Disc 2
Win from Robert Dogherder at Conde Petie/Pathway :: Disc 2-3
Win from Barbara Gibgab at Conde Petie/Inn :: Disc 2-3
Win from Granin Miller at Conde Petie/Inn :: Disc 2-3
Win from Shamis Gatekeeper at Conde Petie/Shrine :: Disc 2-3
Win from Black Mage No.33 at Mage Village/Water Mill :: Disc 2
Win from Black Mage No.111 at Mage Village/Water Mill :: Disc 2
Win from Black Mage No.56 at Mage Village/Cemetery :: Disc 2
Win from Nikolai at Alexandria/Main Street :: Disc 3
Win from Old Lady at Alexandria/Main Street :: Disc 3
Win from Hippaul at Alexandria/Main Street :: Disc 3
Win from Ryan at Alexandria/Main Street :: Disc 3
Win from Dante the Signmaker at Alexandria/Pub :: Disc 3
Win from Benero at Alexandria/Wpn. Shop :: Disc 3
Win from Shopkeeper at Alexandria/Wpn. Shop :: Disc 3
Win from Synthesist at Alexandria/Synthesist :: Disc 3
Win from Attic Man Wake during Treno's card tournament :: Disc 3
Win from Cardona Bishop during Treno's card tournament :: Disc 3
Win from Mario during Treno's card tournament :: Disc 3
Win from Ovenmeister at Alexandria/Main Street :: Disc 3-4
Win from Ryan at Alexandria/Square :: Disc 3-4
Win from Toms Mother at Alexandria/Square :: Disc 3-4
Win from Shopkeeper at Alexandria/Square :: Disc 3-4
Win from Tour Guide at Alexandria/Square :: Disc 3-4
Win from Man at Alexandria/Square :: Disc 3-4
Win from Hippaul at Alexandria/Inn :: Disc 3-4
Win from Red Mage at Alexandria/Inn :: Disc 3-4
Win from Red Mage at Alexandria/Inn :: Disc 3-4
Win from Fishman at Alexandria/Inn :: Disc 3-4
Win from Hippolady at Alexandria/Inn :: Disc 3-4
Win from Ashley at Alexandria/Alley :: Disc 3-4
Win from Sea Chocobo at Chocobo's Paradise :: Disc 3-4
32/256 source-reported card drop from Wraith (Blue) :: Disc 3
32/256 source-reported card drop from Zemzelett :: Disc 2
32/256 source-reported card drop from Zuu :: Disc 2
`) }],
    [20, { name: "Dragonfly", routes: faqRoutes(`
Win from Female Red Mage at Lindblum/Shopping Area :: Disc 1
Win from Card Freak Gon at Lindblum/Residence :: Disc 1-4
Win from Old Margaret at Lindblum/B.D Station :: Disc 1
Win from Noblewoman at Treno/Gate :: Disc 2-4
Win from Girl at Treno/Walkway :: Disc 2-4
Win from Drunk at Treno/Knight's House :: Disc 2-4
Win from Random Player 3 at Treno/Card Stadium :: Disc 2
Win from Barbara Gibgab at Conde Petie/Inn :: Disc 2-3
Win from Nikolai at Alexandria/Main Street :: Disc 3
Win from Hippaul at Alexandria/Main Street :: Disc 3
Win from Hippolady at Alexandria/Main Street :: Disc 3
Win from Ryan at Alexandria/Main Street :: Disc 3
Win from Honourable Lord at Alexandria/Square :: Disc 3
Win from Genero at Alexandria/Wpn. Shop :: Disc 3
Win from Shopkeeper at Alexandria/Wpn. Shop :: Disc 3
Win from Synthesist at Alexandria/Synthesist :: Disc 3
Listed by the FAQ at Tot's Treno residence (tagged '[no cards]') :: Disc 3
Win from Attic Man Wake during Treno's card tournament :: Disc 3
Win from Cardona Bishop during Treno's card tournament :: Disc 3
Win from Mario during Treno's card tournament :: Disc 3
Win from Immigrant from Lindblum at Alexandria/Main Street :: Disc 3-4
Win from Michelle at Alexandria/Main Street :: Disc 3-4
Win from Nikolai at Alexandria/Main Street :: Disc 3-4
Win from Ovenmeister at Alexandria/Main Street :: Disc 3-4
Win from Ryan at Alexandria/Square :: Disc 3-4
Win from Shopkeeper at Alexandria/Square :: Disc 3-4
Win from Man at Alexandria/Square :: Disc 3-4
Win from Hippaul at Alexandria/Inn :: Disc 3-4
Win from Red Mage at Alexandria/Inn :: Disc 3-4
Win from Red Mage at Alexandria/Inn :: Disc 3-4
Win from Fishman at Alexandria/Inn :: Disc 3-4
Win from Hippolady at Alexandria/Inn :: Disc 3-4
Win from Boatman at Alexandria/By the Steeple :: Disc 3-4
Win from Sea Chocobo at Chocobo's Paradise :: Disc 3-4
Win from Part-Time Worker Mary at Dali/Wpn. Shop :: Disc 4
32/256 source-reported card drop from Anemone :: Disc 3-4
32/256 source-reported card drop from Dragonfly :: Disc 2
`) }],
  ]);

  for (const [number, expected] of expectedByNumber) {
    const card = tetraMasterCards.find((entry) => entry.number === number);
    assert.equal(card?.name, expected.name);
    const actual = (card?.additionalOpportunities ?? []).map((entry) => [entry.summary, entry.availability]);
    assert.deepEqual(actual, expected.routes, `card ${number} (${expected.name})`);
    assert.ok((card?.additionalOpportunities ?? []).every((entry) =>
      sources.some((source) => source.id === entry.sourceId)), `card ${number} source IDs`);
  }

  const crosswalkedCards = tetraMasterCards.filter((entry) => entry.number >= 16);
  assert.equal(crosswalkedCards.length, 85);
  assert.equal(crosswalkedCards.reduce((count, card) => count + 1 + (card.additionalOpportunities?.length ?? 0), 0), 1326);
  assert.equal(crosswalkedCards.reduce((count, card) => count + (card.additionalOpportunities?.length ?? 0), 0), 1241);
});

test("the PlayStation card FAQ opportunities for cards 11–15 are fully crosswalked", () => {
  const expectedFirstListed = [
    [11, "Yeti", "Win from Alleyway Jack at Alexandria/Pub", "Disc 1"],
    [12, "Mimic", "Win from Marsha at Lindblum/Main Street", "Disc 1"],
    [13, "Wyerd", "Win from Wimpy Guy at Lindblum/Shopping Area", "Disc 1"],
    [14, "Mandragora", "Win from Marian at Lindblum/T.D Station", "Disc 1"],
    [15, "Crawler", "Win from Worker at Summit Station/Rest Stop", "Disc 2"],
  ];
  for (const [number, name, summary, availability] of expectedFirstListed) {
    const card = tetraMasterCards.find((entry) => entry.number === number);
    assert.equal(card?.name, name);
    assert.equal(card?.firstListedOpportunity.summary, summary);
    assert.equal(card?.firstListedOpportunity.availability, availability);
    assert.ok(sources.some((source) => source.id === card?.firstListedOpportunity.sourceId));
  }

  const faqRoutes = (sourceText) => sourceText.trim().split("\n").map((line) => line.split(" :: "));
  const expectedByNumber = new Map([
    [11, { name: "Yeti", routes: faqRoutes(`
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
`) }],
    [12, { name: "Mimic", routes: faqRoutes(`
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
`) }],
    [13, { name: "Wyerd", routes: faqRoutes(`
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
`) }],
    [14, { name: "Mandragora", routes: faqRoutes(`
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
`) }],
    [15, { name: "Crawler", routes: faqRoutes(`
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
`)}],
  ]);

  for (const [number, expected] of expectedByNumber) {
    const card = tetraMasterCards.find((entry) => entry.number === number);
    assert.equal(card?.name, expected.name);
    const actual = (card?.additionalOpportunities ?? []).map((entry) => [entry.summary, entry.availability]);
    assert.deepEqual(actual, expected.routes, `card ${number} (${expected.name})`);
    assert.ok((card?.additionalOpportunities ?? []).every((entry) =>
      sources.some((source) => source.id === entry.sourceId)), `card ${number} source IDs`);
  }

  const crosswalkedCards = tetraMasterCards.filter((entry) => entry.number >= 11);
  assert.equal(crosswalkedCards.length, 90);
  assert.equal(crosswalkedCards.reduce((count, card) => count + 1 + (card.additionalOpportunities?.length ?? 0), 0), 1544);
  assert.equal(crosswalkedCards.reduce((count, card) => count + (card.additionalOpportunities?.length ?? 0), 0), 1454);
  assert.equal(expectedByNumber.get(11)?.routes.filter(([summary]) => summary === "Win from Worker at Summit Station/Rest Stop").length, 2);
  assert.equal(expectedByNumber.get(15)?.routes.filter(([summary]) => summary === "Win from Worker at Summit Station/Rest Stop").length, 1);
});

test("the PlayStation card FAQ opportunities for cards 6–10 are fully crosswalked", () => {
  const expectedFirstListed = [
    [6, "Lizard Man", "Floor pickup at Alexandria/Main Street", "Disc 1"],
    [7, "Zombie", "Floor pickup at Alexandria/Main Street", "Disc 1"],
    [8, "Bomb", "Win from Man at Alexandria/Main Street", "Disc 1"],
    [9, "Ironite", "Win from Male Red Mage at Alexandria/Pub", "Disc 1"],
    [10, "Sahagin", "Floor pickup at Alexandria/Main Street", "Disc 1"],
  ];
  for (const [number, name, summary, availability] of expectedFirstListed) {
    const card = tetraMasterCards.find((entry) => entry.number === number);
    assert.equal(card?.name, name);
    assert.equal(card?.firstListedOpportunity.summary, summary);
    assert.equal(card?.firstListedOpportunity.availability, availability);
    assert.ok(sources.some((source) => source.id === card?.firstListedOpportunity.sourceId));
  }

  const faqRoutes = (sourceText) => sourceText.trim().split("\n").map((line) => line.split(" :: "));
  const expectedByNumber = new Map([
    [6, { name: "Lizard Man", routes: faqRoutes(`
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
`) }],
    [7, { name: "Zombie", routes: faqRoutes(`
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
`) }],
    [8, { name: "Bomb", routes: faqRoutes(`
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
`) }],
    [9, { name: "Ironite", routes: faqRoutes(`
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
`) }],
    [10, { name: "Sahagin", routes: faqRoutes(`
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
`) }],
  ]);

  for (const [number, expected] of expectedByNumber) {
    const card = tetraMasterCards.find((entry) => entry.number === number);
    assert.equal(card?.name, expected.name);
    const actual = (card?.additionalOpportunities ?? []).map((entry) => [entry.summary, entry.availability]);
    assert.deepEqual(actual, expected.routes, `card ${number} (${expected.name})`);
    assert.ok((card?.additionalOpportunities ?? []).every((entry) =>
      sources.some((source) => source.id === entry.sourceId)), `card ${number} source IDs`);
  }

  const crosswalkedCards = tetraMasterCards.filter((entry) => entry.number >= 6);
  assert.equal(crosswalkedCards.length, 95);
  assert.equal(crosswalkedCards.reduce((count, card) => count + 1 + (card.additionalOpportunities?.length ?? 0), 0), 1767);
  assert.equal(crosswalkedCards.reduce((count, card) => count + (card.additionalOpportunities?.length ?? 0), 0), 1672);
  assert.equal(expectedByNumber.get(8)?.routes.filter(([summary]) => summary === "Win from Worker at Summit Station/Rest Stop").length, 2);
  assert.equal(expectedByNumber.get(10)?.routes.filter(([summary]) => summary.startsWith("32/256 source-reported card drop from Antlion")).length, 2);
});

test("the PlayStation card FAQ opportunities for cards 1–5 are fully crosswalked", () => {
  const expectedFirstListed = [
    [1, "Goblin", "Floor pickup at Alexandria/Main Street", "Disc 1"],
    [2, "Fang", "Win from Man at Alexandria/Main Street", "Disc 1"],
    [3, "Skeleton", "Win from Noble Lady at Alexandria/Main Street", "Disc 1"],
    [4, "Flan", "Win from Noble Lady at Alexandria/Main Street", "Disc 1"],
    [5, "Zaghnol", "Win from Noble Lady at Alexandria/Main Street", "Disc 1"],
  ];
  for (const [number, name, summary, availability] of expectedFirstListed) {
    const card = tetraMasterCards.find((entry) => entry.number === number);
    assert.equal(card?.name, name);
    assert.equal(card?.firstListedOpportunity.summary, summary);
    assert.equal(card?.firstListedOpportunity.availability, availability);
    assert.ok(sources.some((source) => source.id === card?.firstListedOpportunity.sourceId));
  }

  const faqRoutes = (sourceText) => sourceText.trim().split("\n").map((line) => line.split(" :: "));
  const expectedByNumber = new Map([
    [1, { name: "Goblin", routes: faqRoutes(`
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
`) }],
    [2, { name: "Fang", routes: faqRoutes(`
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
`) }],
    [3, { name: "Skeleton", routes: faqRoutes(`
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
`) }],
    [4, { name: "Flan", routes: faqRoutes(`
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
`) }],
    [5, { name: "Zaghnol", routes: faqRoutes(`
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
`) }],
  ]);

  for (const [number, expected] of expectedByNumber) {
    const card = tetraMasterCards.find((entry) => entry.number === number);
    assert.equal(card?.name, expected.name);
    const actual = (card?.additionalOpportunities ?? []).map((entry) => [entry.summary, entry.availability]);
    assert.deepEqual(actual, expected.routes, `card ${number} (${expected.name})`);
    assert.ok((card?.additionalOpportunities ?? []).every((entry) =>
      sources.some((source) => source.id === entry.sourceId)), `card ${number} source IDs`);
  }

  assert.equal(expectedByNumber.get(1)?.routes.length, 55);
  assert.equal(expectedByNumber.get(2)?.routes.length, 49);
  assert.equal(expectedByNumber.get(3)?.routes.length, 45);
  assert.equal(expectedByNumber.get(4)?.routes.length, 55);
  assert.equal(expectedByNumber.get(5)?.routes.length, 46);
  const allCrosswalkedCards = tetraMasterCards;
  assert.equal(allCrosswalkedCards.length, 100);
  assert.equal(allCrosswalkedCards.reduce((count, card) => count + 1 + (card.additionalOpportunities?.length ?? 0), 0), 2022);
  assert.equal(allCrosswalkedCards.reduce((count, card) => count + (card.additionalOpportunities?.length ?? 0), 0), 1922);
  assert.ok(expectedByNumber.get(2)?.routes.some(([summary]) => summary === "Found in a draw at Alexandria/Residence"));
  assert.equal(expectedByNumber.get(3)?.routes.filter(([summary]) => summary.includes("Mu (Friendly)")).length, 1);
  assert.ok(expectedByNumber.get(5)?.routes.some(([summary]) => summary.includes("Ladybird (Friendly)")));
});
