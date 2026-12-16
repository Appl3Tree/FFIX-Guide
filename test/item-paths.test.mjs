import assert from "node:assert/strict";
import test from "node:test";
import { missables, objectives } from "../src/data/guide.ts";
import { sources } from "../src/data/sources.ts";
import { enemyEncounters, enemyRecords } from "../src/data/enemies.ts";
import { chocographItemRewardPaths, equipmentAbilityClaims, gameItems, itemAcquisitionPaths, itemCategoryGuidance, itemCatalogCoverage, sourceInventoryTargets } from "../src/data/items.ts";
import { gameRouteEdges } from "../src/data/progression.ts";
import { synthesisRecipes } from "../src/data/synthesis.ts";
import { walkthroughChapters } from "../src/data/walkthrough.ts";
test("all game items and acquisition paths own unique source lists and list each source once", () => {
  assert.equal(new Set(gameItems.map((item) => item.sourceIds)).size, gameItems.length);
  assert.equal(new Set(itemAcquisitionPaths.map((path) => path.sourceIds)).size, itemAcquisitionPaths.length);
  for (const item of gameItems) assert.equal(new Set(item.sourceIds).size, item.sourceIds.length, item.id);
  for (const path of itemAcquisitionPaths) assert.equal(new Set(path.sourceIds).size, path.sourceIds.length, path.id);
});


test("every synthesis recipe has cataloged inputs, output, and a matching acquisition path", () => {
  const itemIds = new Set(gameItems.map((item) => item.id));
  assert.equal(synthesisRecipes.length, 64);
  for (const recipe of synthesisRecipes) {
    assert.ok(itemIds.has(recipe.resultItemId), `${recipe.id} output`);
    for (const ingredient of recipe.ingredients) assert.ok(itemIds.has(ingredient.itemId), `${recipe.id} ingredient ${ingredient.itemId}`);
    assert.ok(itemAcquisitionPaths.some((path) =>
      path.method === "synthesis" && path.recipeId === recipe.id && path.itemId === recipe.resultItemId), `${recipe.id} path`);
  }
});

test("Fossil Roo Treasure Hunter table maps its full stock and preserves disputed rows", () => {
  const sourceId = "neoseeker-fossil-roo";
  const source = sources.find((entry) => entry.id === sourceId);
  const expectedRows = [
    ["item-path.disc-2.journey-to-outer-continent.zorn-thorn.partisan-fossil-roo-shop", "game-item.partisan", 1600],
    ["item-path.disc-2.journey-to-outer-continent.zorn-thorn.stardust-rod-fossil-roo-shop", "game-item.stardust-rod", 750],
    ["item-path.disc-2.journey-to-outer-continent.zorn-thorn.mythril-armor-fossil-roo-shop", "game-item.mythril-armor", 1830],
    ["item-path.disc-2.journey-to-outer-continent.zorn-thorn.mythril-armlet-fossil-roo-shop", "game-item.mythril-armlet", 500],
    ["item-path.disc-2.journey-to-outer-continent.fossil-roo-ice-brand-shop", "game-item.ice-brand", 3780],
    ["item-path.disc-2.journey-to-outer-continent.fossil-roo-chain-plate-shop", "game-item.chain-plate", 810],
    ["item-path.disc-2.journey-to-outer-continent.fossil-roo-mythril-vest-shop", "game-item.mythril-vest", 1180],
    ["item-path.disc-2.journey-to-outer-continent.fossil-roo-bandana-shop", "game-item.bandana", 500],
    ["item-path.disc-2.journey-to-outer-continent.adaman-vest-fossil-roo-shop", "game-item.adaman-vest", 1600],
    ["item-path.disc-2.journey-to-outer-continent.fossil-roo-multina-racket-shop", "game-item.multina-racket", 750],
    ["item-path.disc-2.journey-to-outer-continent.fossil-roo-thunder-gloves-shop", "game-item.thunder-gloves", 1200],
    ["item-path.disc-2.journey-to-outer-continent.fossil-roo-mages-hat-shop", "game-item.mages-hat", 600],
    ["item-path.disc-2.journey-to-outer-continent.fossil-roo-mythril-helm-shop", "game-item.mythril-helm", 1000],
    ["item-path.disc-2.journey-to-outer-continent.fossil-roo-potion-shop", "game-item.potion", 50],
    ["item-path.disc-2.journey-to-outer-continent.fossil-roo-phoenix-down-shop", "game-item.phoenix-down", 150],
    ["item-path.disc-2.journey-to-outer-continent.fossil-roo-echo-screen-shop", "game-item.echo-screen", 50],
    ["item-path.disc-2.journey-to-outer-continent.fossil-roo-soft-shop", "game-item.soft", 100],
    ["item-path.disc-2.journey-to-outer-continent.fossil-roo-antidote-shop", "game-item.antidote", 50],
    ["item-path.disc-2.journey-to-outer-continent.fossil-roo-eye-drops-shop", "game-item.eye-drops", 50],
    ["item-path.disc-2.journey-to-outer-continent.fossil-roo-annoyntment-shop", "game-item.annoyntment", 150],
    ["item-path.disc-2.journey-to-outer-continent.fossil-roo-tent-shop", "game-item.tent", 800],
    ["item-path.disc-2.journey-to-outer-continent.fossil-roo-treasure-hunter-remedy-shop", "game-item.remedy", 300],
  ];
  const paths = itemAcquisitionPaths.filter((entry) => entry.shopId === "fossil-roo.treasure-hunter-shop");
  const objective = objectives.find((entry) => entry.id === "disc-2.journey-to-outer-continent.treasure-sweep");
  const warning = missables.find((entry) => entry.id === "missable.disc-2.journey-to-outer-continent.treasure-sweep");
  const chapter = walkthroughChapters.find((entry) => entry.areaId === "disc-2.journey-to-outer-continent");
  const section = chapter?.sections.find((entry) => entry.id === "fossil-roo-near-reaches");
  const step = section?.steps.find((entry) => entry.id === "fossil-roo-stiltzkin-mogki");

  assert.equal(source?.url, "https://finalfantasy.neoseeker.com/wiki/Fossil_Roo");
  assert.match(source?.notes ?? "", /separates Mogki's and Kuppo's Mogshops from Treasure Hunter's Inventory/);
  assert.match(source?.notes ?? "", /Mogshops list eight supplies and omit Remedy/);
  assert.match(source?.notes ?? "", /Treasure Hunter table lists Remedy for 300 Gil/);
  assert.match(source?.notes ?? "", /13 equipment products and nine supplies/);
  assert.match(source?.notes ?? "", /Neoseeker lists 760 Gil and GameFAQs lists 750/);
  assert.match(source?.notes ?? "", /Direct retrieval returned 403/);
  assert.equal(paths.length, expectedRows.length);
  for (const [pathId, itemId, price] of expectedRows) {
    const path = paths.find((entry) => entry.id === pathId);
    const item = gameItems.find((entry) => entry.id === itemId);
    assert.equal(path?.itemId, itemId, `${pathId} item`);
    assert.equal(path?.cost?.amount, price, `${pathId} price`);
    assert.ok(path?.walkthroughObjectiveIds?.includes("disc-2.journey-to-outer-continent.treasure-sweep"), `${pathId} checkpoint`);
    assert.ok(path?.sourceIds.includes(sourceId), `${pathId} source`);
    assert.ok(item?.sourceIds.includes(sourceId), `${itemId} source`);
  }
  const remedy = paths.find((entry) => entry.id.endsWith("fossil-roo-treasure-hunter-remedy-shop"));
  const stardust = paths.find((entry) => entry.id.endsWith("stardust-rod-fossil-roo-shop"));
  const ffuniverseId = "ffuniverse-ff9-guide";
  const ffuniverse = sources.find((entry) => entry.id === ffuniverseId);
  assert.equal(remedy?.availability, "limited-window");
  assert.equal(paths.filter((entry) => entry.availability === "limited-window").length, 22);
  assert.match(remedy?.conditions ?? "", /GameFAQs Shops.*omits Remedy/);
  assert.match(remedy?.conditions ?? "", /FFUniverse's Swedish guide page 41/);
  assert.ok(remedy?.sourceIds.includes(ffuniverseId));
  assert.ok(gameItems.find((entry) => entry.id === "game-item.remedy")?.sourceIds.includes(ffuniverseId));
  assert.match(ffuniverse?.notes ?? "", /page 41 table.*directly lists Remedy for 300 Gil/);
  assert.match(remedy?.notes ?? "", /seller identity is disputed/);
  assert.match(remedy?.notes ?? "", /pre-exit inner route/);
  assert.match(stardust?.conditions ?? "", /Neoseeker's indexed Treasure Hunter table lists Stardust Rod for 760 Gil, while GameFAQs Shops lists this Fossil Roo path at 750 Gil/);
  assert.ok(objective?.sourceIds.includes(sourceId));
  assert.ok(objective?.sourceIds.includes(ffuniverseId));
  assert.ok(warning?.sourceIds.includes(sourceId));
  assert.ok(warning?.sourceIds.includes(ffuniverseId));
  assert.ok(section?.sourceIds.includes(sourceId));
  assert.ok(section?.sourceIds.includes(ffuniverseId));
  assert.match(step?.text ?? "", /13 equipment items and nine supplies/);
  assert.match(step?.detail ?? "", /Direct retrieval returned 403/);
  assert.match(step?.detail ?? "", /indexed evidence only/);
  assert.match(step?.detail ?? "", /FFUniverse's page 41.*list Remedy/);
  assert.match(step?.detail ?? "", /pre-final-Gargant window/);
});

test("consumable inventory advice stays category-level and source-backed", () => {
  const guidance = itemCategoryGuidance.find((entry) => entry.id === "item-guidance.consumables.gamefaqs-items-71891");
  const consumableIds = new Set(gameItems.filter((item) => item.category === "consumable").map((item) => item.id));
  const source = sources.find((entry) => entry.id === "gamefaqs-items-71891");

  assert.equal(guidance?.category, "consumable");
  assert.ok(guidance?.sourceIds.includes("gamefaqs-items-71891"));
  assert.ok(source);
  assert.match(guidance?.interpretation ?? "", /99 of each consumable/);
  assert.match(guidance?.interpretation ?? "", /limited quantities/);
  assert.ok(consumableIds.size > 0);
  assert.ok(consumableIds.has("game-item.potion"));
  assert.equal(sourceInventoryTargets.some((target) =>
    consumableIds.has(target.itemId) && target.targetQuantity === 99 && target.sourceIds.includes("gamefaqs-items-71891"),
  ), false);
});

test("Mythril Dagger's Esto Gaza route records the published early seller window and price", () => {
  const path = itemAcquisitionPaths.find((entry) => entry.id === "item-path.disc-3.on-the-high-seas.mythril-dagger-esto-gaza-candidate");
  const item = gameItems.find((entry) => entry.id === "game-item.mythril-dagger");
  const objective = objectives.find((entry) => entry.id === "disc-3.on-the-high-seas.mythril-swords");
  const chapter = walkthroughChapters.find((entry) => entry.areaId === "disc-3.on-the-high-seas");
  const section = chapter?.sections.find((entry) => entry.id === "high-seas-esto-gaza");
  const step = section?.steps.find((entry) => entry.id === "high-seas-mythril-shop");
  const rapla = sources.find((entry) => entry.id === "rapla-ff9-shops-disc3-4");
  const memorias = sources.find((entry) => entry.id === "memoriasff-ff9-shops");
  const requiredSources = ["gamefaqs-items-71891", "gamefaqs-shops-71891", "rapla-ff9-shops-disc3-4", "memoriasff-ff9-shops"];

  assert.equal(path?.itemId, "game-item.mythril-dagger");
  assert.equal(path?.availability, "limited-window");
  assert.equal(path?.cost?.amount, 950);
  assert.equal(path?.shopId, "esto-gaza.weapon-shop.before-desert-palace");
  assert.match(path?.conditions ?? "", /before the Desert Palace/);
  assert.match(path?.conditions ?? "", /Rapla and MemoriasFF list it at 950 Gil/);
  assert.match(path?.conditions ?? "", /GameFAQs Shops and Final Fantasy Online also list 950 Gil but do not date those rows/);
  assert.match(path?.notes ?? "", /not to the item type: later recovery routes remain available/);
  assert.ok(requiredSources.every((sourceId) => path?.sourceIds.includes(sourceId)));
  assert.ok(requiredSources.every((sourceId) => item?.sourceIds.includes(sourceId)));
  assert.ok(requiredSources.every((sourceId) => objective?.sourceIds.includes(sourceId)));
  assert.ok(requiredSources.every((sourceId) => section?.sourceIds.includes(sourceId)));
  assert.ok(step?.detail.includes("MemoriasFF's separate later table omits the Dagger"));
  assert.match(rapla?.notes ?? "", /initial Esto Gaza table, labeled before Desert Palace, lists Mythril Dagger for 950 Gil/);
  assert.match(memorias?.notes ?? "", /Dagas de mitrilo \(Mythril Dagger\) for 950 Gil/);
  assert.doesNotMatch(path?.conditions ?? "", /930 Gil|candidate route|GameFAQs Shops' inspected Esto Gaza table is explicitly post-Desert-Palace/);
});

test("every modeled item-bearing enemy steal/drop slot has an exact acquisition path", () => {
  const unlinked = [];
  for (const enemy of enemyRecords) {
    for (const [method, slots] of [["steal", enemy.steals], ["drop", enemy.drops]]) {
      for (const slot of slots) {
        if (!slot.itemId) continue;
        const linked = itemAcquisitionPaths.some((path) =>
          path.enemyId === enemy.id &&
          path.method === method &&
          path.enemyLootSlot === slot.slot &&
          path.itemId === slot.itemId,
        );
        if (!linked) unlinked.push(enemy.id + "/" + method + "/" + slot.slot + "/" + slot.itemId);
      }
    }
  }
  assert.deepEqual(unlinked, []);
});

test("Memoria repeatable enemy loot paths cover the source tables and preserve the reanimation conflict", () => {
  const memoriaLootPaths = itemAcquisitionPaths.filter((path) =>
    path.enemyId?.startsWith("enemy.memoria-") && path.availability === "repeatable",
  );
  const reanimationPaths = memoriaLootPaths.filter((path) =>
    ["enemy.memoria-kraken-b", "enemy.memoria-lich-b", "enemy.memoria-maliris-b"].includes(path.enemyId),
  );
  const behemothPinionSteals = memoriaLootPaths.filter((path) =>
    path.enemyId === "enemy.memoria-behemoth-b" && path.method === "steal" && path.itemId === "game-item.phoenix-pinion",
  );

  assert.equal(memoriaLootPaths.length, 62);
  assert.equal(reanimationPaths.length, 24);
  assert.ok(reanimationPaths.every((path) => /prose says reanimated guardians lack steals and drops/i.test(path.notes ?? "")));
  assert.equal(behemothPinionSteals.length, 4);
  assert.ok(memoriaLootPaths.every((path) =>
    path.encounterIds?.length === 1 &&
    path.sourceIds.includes("gamefaqs-enemy-list-71891") &&
    path.sourceIds.includes("gamefaqs-memoria-71891"),
  ));
});

test("Rapla's armor table cross-checks Brigandine sellers and Linen Cuirass counterevidence", () => {
  const rapla = sources.find((entry) => entry.id === "rapla-ff9-armor");
  const gamefaqsItems = sources.find((entry) => entry.id === "gamefaqs-items-71891");
  const gamefaqsEquipment = sources.find((entry) => entry.id === "gamefaqs-equipment-33383");
  const brigandine = gameItems.find((item) => item.id === "game-item.brigandine");
  const brigandinePaths = [
    "item-path.disc-3.the-home-front.brigandine-alexandria-shop",
    "item-path.disc-3.card-tournament.brigandine-treno-shop",
    "item-path.disc-3.aerial-exploration.brigandine-lindblum-shop",
    "item-path.disc-3.forgotten-continent.brigandine-oeilvert-mogshop",
    "item-path.disc-3.desert-palace.brigandine-mogshop",
  ].map((id) => itemAcquisitionPaths.find((path) => path.id === id));
  const linenAlexandria = itemAcquisitionPaths.find((path) => path.id === "item-path.disc-3.the-home-front.linen-cuirass-alexandria-shop");
  const alexandriaBrigandine = brigandinePaths[0];
  const objective = objectives.find((entry) => entry.id === "disc-3.the-home-front.alexandria-weapon-shop-stock");
  const section = walkthroughChapters.find((chapter) => chapter.areaId === "disc-3.the-home-front")?.sections
    .find((entry) => entry.steps.some((step) => step.id === "home-front-shop-preparation"));
  const step = section?.steps.find((entry) => entry.id === "home-front-shop-preparation");

  assert.equal(rapla?.accessed, "2026-11-06");
  assert.equal(gamefaqsEquipment?.accessed, "2026-11-21");
  assert.match(rapla?.notes ?? "", /Brigandine entry lists 4,300 Gil at Alexandria \(Discs III–IV\)/);
  assert.match(gamefaqsItems?.notes ?? "", /2,150 Gil under Sell Value; the reference says shop prices are usually double that value, so 2,150 is not a listed buy price/);
  assert.match(rapla?.notes ?? "", /Linen Cuirass entry gives an 800-Gil purchase price.*omitting Alexandria/);
  assert.match(gamefaqsEquipment?.notes ?? "", /Linen Cuirass entry gives 800 Gil.*but not Alexandria.*search-result fragment.*outside the Linen Cuirass row/);
  assert.ok(brigandine?.sourceIds.includes("rapla-ff9-armor"));
  assert.equal(brigandinePaths.length, 5);
  assert.ok(brigandinePaths.every((path) => path?.cost?.amount === 4300 && path.sourceIds.includes("rapla-ff9-armor")));
  assert.equal(alexandriaBrigandine?.availability, "repeatable");
  assert.equal(alexandriaBrigandine?.shopName, "Alexandria Weapon Shop (Discs III–IV)");
  assert.ok(["gamefaqs-items-71891", "gamefaqs-shops-71891", "icksmehl-shops-disc-3", "ffwiki-shops", "drslice-alexandria-armory"].every((id) => alexandriaBrigandine?.sourceIds.includes(id)));
  assert.match(alexandriaBrigandine?.conditions ?? "", /2,150-Gil column is the sell value, not a buy price/);
  assert.match(alexandriaBrigandine?.conditions ?? "", /GameFAQs Shops' detailed Alexandria Disc III–IV table omits Brigandine/);
  assert.match(alexandriaBrigandine?.conditions ?? "", /repeatable original-PlayStation route at 4,300 Gil/);
  assert.match(alexandriaBrigandine?.conditions ?? "", /DrSlice's Disc III armory lists 4,380 Gil/);
  assert.match(alexandriaBrigandine?.conditions ?? "", /newer-release behavior remain unverified/);
  assert.ok(linenAlexandria);
  assert.equal(linenAlexandria.availability, "limited-window");
  assert.ok(["ffdic-linen-cuirass", "rapla-ff9-armor", "ffsky-armor-shops", "gamefaqs-equipment-33383"].every((id) => linenAlexandria.sourceIds.includes(id)));
  assert.match(linenAlexandria.conditions ?? "", /DrSlice's directly labeled.*Neoseeker's search-indexed.*source-reported Disc III opportunity/);
  assert.match(linenAlexandria.conditions ?? "", /substantial seller conflict.*active stock and release\/build parity remain unverified/);
  assert.match(linenAlexandria.conditions ?? "", /Treno remains a documented later item-type source/);
  assert.ok(["rapla-ff9-armor", "ffdic-linen-cuirass", "ffsky-armor-shops"].every((id) => objective?.sourceIds.includes(id)));
  assert.ok(["rapla-ff9-armor", "ffdic-linen-cuirass", "ffsky-armor-shops"].every((id) => section?.sourceIds.includes(id)));
  assert.match(step?.detail ?? "", /Rapla lists it at Alexandria, Treno, and Lindblum for 4,300 Gil on Discs III–IV/);
  assert.match(step?.detail ?? "", /FFDic's indexed row and FFSKY's 2004 armor matrix also omit Alexandria/);
  assert.ok(section?.sourceIds.includes("gamefaqs-equipment-33383"));
  assert.match(step?.detail ?? "", /GameFAQs' older Equipment List's opened Linen Cuirass row also lists Lindblum \(Disc 1\), Summit Station \(Disc 2\), and Treno \(Discs 2–4\), but not Alexandria/);
  assert.equal(step?.detailSummary, "Alexandria shop listings and source differences");
});

test("Conde Petie's Disc II–III tables link all Disc III shop recovery paths and preserve price conflicts", () => {
  const source = sources.find((entry) => entry.id === "game8-conde-petie");
  const shopPaths = itemAcquisitionPaths.filter((path) => path.chapterId === "disc-2.outer-continent" &&
    ["conde-petie.weapon-shop", "conde-petie.item-shop"].includes(path.shopId ?? ""));
  const disc3ShopPaths = itemAcquisitionPaths.filter((path) => path.chapterId === "disc-3.on-the-high-seas" &&
    ["conde-petie.weapon-shop", "conde-petie.item-shop"].includes(path.shopId ?? ""));
  const itemById = new Map(gameItems.map((item) => [item.id, item]));
  const stardustRod = shopPaths.find((path) => path.itemId === "game-item.stardust-rod");
  const ritualHat = shopPaths.find((path) => path.itemId === "game-item.ritual-hat");
  const disc3StardustRod = disc3ShopPaths.find((path) => path.itemId === "game-item.stardust-rod");
  const disc3RitualHat = disc3ShopPaths.find((path) => path.itemId === "game-item.ritual-hat");
  const objective = objectives.find((entry) => entry.id === "disc-2.outer-continent.conde-petie-shop-stock");
  const disc2ShoppingStep = walkthroughChapters.find((chapter) => chapter.areaId === "disc-2.outer-continent")
    ?.sections.flatMap((section) => section.steps).find((step) => step.id === "conde-petie-shopping");
  const disc3ShoppingStep = walkthroughChapters.find((chapter) => chapter.areaId === "disc-3.on-the-high-seas")
    ?.sections.find((section) => section.id === "high-seas-conde-petie")?.steps
    .find((step) => step.id === "high-seas-conde-petie-flame-staff");

  assert.equal(source?.url, "https://game8.jp/ff9/325703");
  assert.equal(shopPaths.length, 22);
  assert.ok(shopPaths.every((path) => path.sourceIds.includes("game8-conde-petie")));
  assert.ok(shopPaths.every((path) => itemById.get(path.itemId)?.sourceIds.includes("game8-conde-petie")));
  assert.ok(shopPaths.filter((path) => ["game-item.stardust-rod", "game-item.mythril-armlet", "game-item.lightning-staff", "game-item.multina-racket", "game-item.ice-staff", "game-item.ritual-hat", "game-item.magician-cloak", "game-item.potion", "game-item.phoenix-down", "game-item.echo-screen", "game-item.soft", "game-item.antidote", "game-item.eye-drops", "game-item.annoyntment", "game-item.tent"].includes(path.itemId))
    .every((path) => path.availability === "limited-window"));
  assert.equal(stardustRod?.cost?.amount, 750);
  assert.match(stardustRod?.conditions ?? "", /Game8.*760 Gil/);
  assert.equal(ritualHat?.cost?.amount, 1000);
  assert.match(ritualHat?.conditions ?? "", /Game8 lists the Japanese みこしかつぎ帽子 at 980 Gil/);
  assert.equal(ritualHat?.availability, "limited-window");
  assert.ok(objective?.sourceIds.includes("game8-conde-petie"));
  assert.equal(disc3ShopPaths.length, 22);
  assert.equal(disc3ShopPaths.filter((path) => path.shopId === "conde-petie.weapon-shop").length, 14);
  assert.equal(disc3ShopPaths.filter((path) => path.shopId === "conde-petie.item-shop").length, 8);
  assert.ok(disc3ShopPaths.every((path) => path.availability === "limited-window"));
  assert.ok(disc3ShopPaths.every((path) => path.sourceIds.includes("opatil-conde-petie-map")));
  assert.ok(disc3ShopPaths.every((path) => path.sourceIds.includes("gamefaqs-on-the-high-seas-71891")));
  assert.ok(disc3ShopPaths.every((path) => path.walkthroughObjectiveIds?.includes("disc-2.outer-continent.conde-petie-shop-stock")));
  assert.ok(disc3ShopPaths.every((path) => path.walkthroughObjectiveIds?.includes("disc-3.preparing-to-leave.cutoff-review")));
  assert.equal(disc3StardustRod?.cost?.amount, 760);
  assert.match(disc3StardustRod?.conditions ?? "", /Opa-Til's Japanese map labels.*Disc II–III/);
  assert.equal(disc3RitualHat?.cost?.amount, 1000);
  assert.match(disc3RitualHat?.conditions ?? "", /Game8 lists the Japanese みこしかつぎ帽子 at 980 Gil/);
  assert.ok(disc2ShoppingStep?.detail?.includes("Game8's Japanese Disc II chapter"));
  assert.ok(disc2ShoppingStep?.detail?.includes("none of these published tables confirms live stock by release/build"));
  assert.ok(disc3ShoppingStep?.text?.includes("review Thomas Goldpiler's Weapon Shop and Wendy Grocer's Item Shop"));
  assert.ok(disc3ShoppingStep?.detail?.includes("labels both shop tables Disc II–III"));
  assert.ok(disc3ShoppingStep?.detail?.includes("current-release stock, exact within-disc changes, and Disc IV inventory are unverified"));
});

test("Ritual Hat's Black Mage Village seller window is source-dated without claiming a live stock check", () => {
  const sourceIds = ["gamefaqs-items-71891", "gamefaqs-shops-71891", "rpgclassics-shops"];
  const ritualHat = gameItems.find((item) => item.id === "game-item.ritual-hat");
  const finalStockWarning = missables.find((entry) => entry.objectiveId === "disc-3.preparing-to-leave.final-stock-ability-review");
  const routeIds = [
    "item-path.disc-2.outer-continent.ritual-hat-black-mage-village-shop",
    "item-path.disc-2.madain-sari.ritual-hat-madain-sari-shop",
    "item-path.disc-3.the-home-front.ritual-hat-alexandria-shop",
    "item-path.disc-3.card-tournament.ritual-hat-treno-shop",
  ];
  const paths = routeIds.map((id) => itemAcquisitionPaths.find((path) => path.id === id));
  const itemById = new Map(gameItems.map((item) => [item.id, item]));
  const getStep = (chapterId, stepId) => walkthroughChapters.find((chapter) => chapter.areaId === chapterId)
    ?.sections.flatMap((section) => section.steps).find((step) => step.id === stepId);

  assert.ok(ritualHat?.sourceIds.includes("gamefaqs-madain-sari-71891"));
  assert.deepEqual(paths.map((path) => path?.shopId), [
    "black-mage-village.weapon-shop.disc-2-3",
    "madain-sari.morrison.weapon-shop",
    "alexandria.weapon-shop.disc-3-4",
    "treno.weapon-shop.disc-3-4",
  ]);
  assert.deepEqual(paths.map((path) => path?.cost?.amount), [1000, 1000, 1000, 1000]);
  assert.deepEqual(paths.map((path) => path?.availability), ["limited-window", "repeatable", "repeatable", "repeatable"]);
  assert.ok(paths.every((path) => path?.itemId === "game-item.ritual-hat"));
  assert.ok(paths.every((path) => sourceIds.every((sourceId) => path?.sourceIds.includes(sourceId))));
  assert.ok(paths.every((path) => path?.sourceIds.every((sourceId) => itemById.get(path.itemId)?.sourceIds.includes(sourceId))));
  assert.equal(paths[0]?.recommendedBeforeChapterId, "disc-3.preparing-to-leave");
  assert.ok(paths[0]?.walkthroughObjectiveIds?.includes("disc-3.preparing-to-leave.final-stock-ability-review"));
  assert.ok(paths[0]?.walkthroughObjectiveIds?.includes("disc-4.return-to-gaia.updated-shops"));
  assert.ok(finalStockWarning?.warningChapterIds?.includes("disc-3.preparing-to-leave"));
  assert.match(finalStockWarning?.nextAvailability ?? "", /later Alexandria and Treno tables list 1,000-Gil purchases/);
  assert.match(paths[0]?.conditions ?? "", /dates Ritual Hat.*Discs II–III.*separate Disc IV list omits it/);
  assert.match(paths[0]?.conditions ?? "", /source-reported limited window, not proof of the exact in-game stock-change trigger or live menu/);
  assert.match(paths[1]?.conditions ?? "", /lists Madain Sari on Discs II–IV/);
  assert.equal(itemAcquisitionPaths.some((path) => path.itemId === "game-item.ritual-hat" && /daguerreo/i.test(path.shopName ?? "")), false);

  for (const path of paths) {
    for (const objectiveId of path?.walkthroughObjectiveIds ?? []) {
      assert.ok(objectives.some((objective) => objective.id === objectiveId), `${path?.id} objective is registered`);
    }
  }
  assert.ok(getStep("disc-2.madain-sari", "madain-sari-departure-check")?.objectiveIds?.includes("disc-2.madain-sari.morrison-stock-review"));
  assert.ok(getStep("disc-3.the-home-front", "home-front-shop-preparation")?.objectiveIds?.includes("disc-3.the-home-front.alexandria-weapon-shop-stock"));
  assert.ok(getStep("disc-3.card-tournament", "card-tournament-treno-weapon-shop-stock")?.objectiveIds?.includes("disc-3.card-tournament.treno-weapon-shop-stock"));
  assert.ok(getStep("disc-3.aerial-exploration", "aerial-bmv-inventory")?.detail?.includes("Ritual Hat (1,000)"));
  assert.ok(getStep("disc-3.preparing-to-leave", "preparing-leave-shop-inventory")?.detail?.includes("GameFAQs Items dates Black Mage Village's Ritual Hat seller to Discs II–III"));
  assert.ok(getStep("disc-4.return-to-gaia", "gaia-return-shop-stock")?.detail?.includes("table omissions do not verify live menu stock"));
});

test("TozAnarkand crosswalk covers Morrison's equipment stock across published Discs II–IV", () => {
  const weaponSourceId = "tozanarkand-weapons";
  const armorSourceId = "tozanarkand-armor";
  const equipmentRoutes = [
    ["item-path.disc-2.madain-sari.dagger-morrison-shop", "game-item.dagger", 320, weaponSourceId],
    ["item-path.disc-2.madain-sari.mage-masher-morrison-shop", "game-item.mage-masher", 500, weaponSourceId],
    ["item-path.disc-2.madain-sari.mythril-dagger-morrison-shop", "game-item.mythril-dagger", 950, weaponSourceId],
    ["item-path.disc-2.madain-sari.gladius-shop", "game-item.gladius", 2300, weaponSourceId],
    ["item-path.disc-2.madain-sari.multina-racket-morrison-shop", "game-item.multina-racket", 750, weaponSourceId],
    ["item-path.disc-2.madain-sari.poison-knuckles-shop", "game-item.poison-knuckles", 5000, weaponSourceId],
    ["item-path.disc-2.madain-sari.golems-flute-shop", "game-item.golems-flute", 2700, weaponSourceId],
    ["item-path.disc-2.madain-sari.magic-armlet-shop", "game-item.magic-armlet", 1000, armorSourceId],
    ["item-path.disc-2.madain-sari.lamias-tiara-shop", "game-item.lamias-tiara", 800, armorSourceId],
    ["item-path.disc-2.madain-sari.ritual-hat-madain-sari-shop", "game-item.ritual-hat", 1000, armorSourceId],
    ["item-path.disc-2.madain-sari.adaman-vest-morrison-mogshop", "game-item.adaman-vest", 1600, armorSourceId],
    ["item-path.disc-2.return-to-madain-sari.magician-cloak-morrison-mogshop", "game-item.magician-cloak", 1850, armorSourceId],
    ["item-path.disc-2.madain-sari.survival-vest-shop", "game-item.survival-vest", 2900, armorSourceId],
  ];
  const objective = objectives.find((entry) => entry.id === "disc-2.madain-sari.morrison-stock-review");
  const sourceById = new Map(sources.map((source) => [source.id, source]));
  const itemById = new Map(gameItems.map((item) => [item.id, item]));
  const getStep = (chapterId, stepId) => walkthroughChapters.find((chapter) => chapter.areaId === chapterId)
    ?.sections.flatMap((section) => section.steps).find((step) => step.id === stepId);

  assert.equal(equipmentRoutes.length, 13);
  assert.ok(objective?.sourceIds.includes(weaponSourceId));
  assert.ok(objective?.sourceIds.includes(armorSourceId));
  assert.ok(objective?.chapterIds.includes("disc-2.madain-sari"));
  assert.ok(objective?.chapterIds.includes("disc-2.return-to-madain-sari"));
  assert.ok(objective?.sourceIds.includes("gamefaqs-return-to-madain-sari-71891"));
  for (const [pathId, itemId, price, sourceId] of equipmentRoutes) {
    const path = itemAcquisitionPaths.find((entry) => entry.id === pathId);
    assert.ok(path, `${pathId} exists`);
    assert.equal(path?.itemId, itemId);
    assert.equal(path?.shopId, "madain-sari.morrison.weapon-shop");
    assert.equal(path?.cost?.amount, price);
    assert.equal(path?.availability, "repeatable");
    assert.ok(path?.sourceIds.includes(sourceId), `${pathId} cites its TozAnarkand reference`);
    assert.ok(itemById.get(itemId)?.sourceIds.includes(sourceId), `${itemId} cites its TozAnarkand reference`);
    assert.ok(path?.walkthroughObjectiveIds?.includes("disc-2.madain-sari.morrison-stock-review"));
    assert.ok(sourceById.get(sourceId));
  }
  assert.ok(getStep("disc-2.madain-sari", "madain-sari-departure-check")?.objectiveIds?.includes("disc-2.madain-sari.morrison-stock-review"));
  const returnShopStep = getStep("disc-2.return-to-madain-sari", "return-madain-morrison-stock-review");
  assert.ok(returnShopStep?.objectiveIds?.includes("disc-2.madain-sari.morrison-stock-review"));
  assert.match(returnShopStep?.detail ?? "", /current-release behavior/);
  const shopStepDetail = getStep("disc-2.madain-sari", "madain-sari-morrison-shop")?.detail ?? "";
  assert.match(shopStepDetail, /13 Morrison items.*Discs II–IV/);
  assert.match(shopStepDetail, /Pinwheel is listed separately/);
});

test("first-visit Dragon's Gate supplies map to separate source-scoped routes", () => {
  const source = sources.find((entry) => entry.id === "questcompendium-lindblum");
  const bradyGamesSource = sources.find((entry) => entry.id === "bradygames-ffix-official-guide");
  const neoseekerItemSource = sources.find((entry) => entry.id === "neoseeker-item-locations-182566");
  const game8PriceSource = sources.find((entry) => entry.id === "game8-hi-potion");
  const jinsokuPriceSource = sources.find((entry) => entry.id === "jinsoku-consumables");
  const hiPotionItem = gameItems.find((entry) => entry.id === "game-item.hi-potion");
  const objective = objectives.find((entry) => entry.id === "disc-1.lindblum.dragon-gate-shop-stock");
  const step = walkthroughChapters.find((chapter) => chapter.areaId === "disc-1.lindblum")
    ?.sections.flatMap((section) => section.steps).find((entry) => entry.id === "lindblum-base-level-pickups");
  const shopSection = walkthroughChapters.find((chapter) => chapter.areaId === "disc-1.lindblum")
    ?.sections.find((section) => section.id === "lindblum-after-festival-shops");
  const products = [
    ["potion", 50],
    ["phoenix-down", 150],
    ["echo-screen", 50],
    ["soft", 100],
    ["antidote", 50],
    ["eye-drops", 50],
    ["tent", 800],
  ];
  const paths = products.map(([slug]) => itemAcquisitionPaths.find((path) =>
    path.id === `item-path.disc-1.lindblum.dragon-gate-${slug}-shop`));
  const hiPotion = itemAcquisitionPaths.find((path) => path.id === "item-path.disc-1.lindblum.dragon-gate-hi-potion-shop-candidate");

  assert.equal(source?.url, "https://questcompendium.com/guides/final-fantasy-ix/lindblum/");
  assert.match(source?.notes ?? "", /Direct retrieval on 2026-11-20 shows the Lindblum page labels all 18 listed facts unconfirmed/);
  assert.match(source?.notes ?? "", /positive Hi-Potion row also conflicts/);
  assert.match(source?.notes ?? "", /StrategyWiki's indexed After the Hunt table, and FFUniverse's Disc II Dragon's Gate table/);
  const strategyWikiSource = sources.find((entry) => entry.id === "strategywiki-lindblum");
  assert.match(strategyWikiSource?.notes ?? "", /omits both Hi-Potion and Remedy/);
  assert.match(strategyWikiSource?.notes ?? "", /Business District Hi-Potion as a chest pickup; it is not a shop listing/);
  assert.match(sources.find((entry) => entry.id === "ffuniverse-ff9-guide")?.notes ?? "", /the Dragon's Gate Merchant also omits Hi-Potion/);
  assert.match(source?.notes ?? "", /Game8 and Jinsoku independently list Hi-Potion at 200 Gil as a general item price/);
  assert.equal(bradyGamesSource?.url, "https://fliphtml5.com/qafok/tsip/Final_Fantasy_IX_Bradygames_Strategy_Guide_text/");
  assert.match(bradyGamesSource?.notes ?? "", /official guide \(©2001 Macmillan USA; ISBN 0-7440-0041-6\)/);
  assert.match(bradyGamesSource?.notes ?? "", /Disc One post-Festival Dragon's Gate route and nearby-merchant cue/);
  assert.match(bradyGamesSource?.notes ?? "", /lists Potion, Phoenix Down, Echo Screen, Soft, Antidote, Eye Drops, and Tent, but not Hi-Potion/);
  assert.match(bradyGamesSource?.notes ?? "", /shop heading does not itself name Dragon's Gate/);
  assert.match(bradyGamesSource?.notes ?? "", /OCR does not reliably establish every printed price/);
  assert.equal(game8PriceSource?.url, "https://game8.jp/ff9/321288");
  assert.match(game8PriceSource?.notes ?? "", /200-Gil price/);
  assert.equal(jinsokuPriceSource?.url, "https://jinsoku.net/ff9/item/items.html");
  assert.match(jinsokuPriceSource?.notes ?? "", /prices Hi-Potion at 200 Gil/);
  assert.match(neoseekerItemSource?.notes ?? "", /search-indexed Hi-Potion entry gives a general 200-Gil price and lists shops including Lindblum \(Disc 3\), Treno \(Disc 3\), Black Mage Village, and Alexandria, but does not name Dragon's Gate/);
  assert.match(neoseekerItemSource?.notes ?? "", /the excerpt does not say whether that seller list is exhaustive/);
  assert.equal(objective?.category, "collection");
  assert.ok(objective?.sourceIds.includes("gamefaqs-shops-71891"));
  assert.ok(objective?.sourceIds.includes("questcompendium-lindblum"));
  assert.ok(objective?.sourceIds.includes("strategywiki-lindblum"));
  assert.ok(objective?.sourceIds.includes("ffuniverse-ff9-guide"));
  assert.ok(objective?.sourceIds.includes("bradygames-ffix-official-guide"));
  assert.ok(objective?.sourceIds.includes("neoseeker-item-locations-182566"));
  assert.equal(paths.length, 7);
  for (const [index, [slug, price]] of products.entries()) {
    const path = paths[index];
    assert.ok(path, `${slug} has a first-visit Dragon's Gate path`);
    assert.equal(path?.itemId, `game-item.${slug}`);
    assert.equal(path?.chapterId, "disc-1.lindblum");
    assert.equal(path?.shopId, "lindblum.dragons-gate-merchant");
    assert.equal(path?.cost?.amount, price);
    assert.equal(path?.availability, "limited-window");
    assert.ok(path?.walkthroughObjectiveIds?.includes("disc-1.lindblum.dragon-gate-shop-stock"));
    assert.ok(path?.sourceIds.includes("gamefaqs-shops-71891"));
  }
  assert.ok(paths.find((path) => path?.itemId === "game-item.soft")?.sourceIds.includes("gamefaqs-lindblum-71891"));
  assert.equal(hiPotion?.itemId, "game-item.hi-potion");
  assert.equal(hiPotion?.method, "shop-candidate");
  assert.equal(hiPotion?.cost, undefined);
  assert.equal(hiPotion?.availability, "window-unverified");
  assert.match(hiPotion?.conditions ?? "", /source-disputed, price-unverified, window-unverified candidate, not a confirmed (?:Disc I )?purchase route/);
  assert.match(hiPotion?.conditions ?? "", /general item price, but neither establishes the Dragon's Gate purchase or its Disc I price/);
  assert.match(hiPotion?.conditions ?? "", /StrategyWiki's indexed After the Hunt table, and FFUniverse's Disc II Dragon's Gate table also omit Hi-Potion/);
  assert.match(hiPotion?.conditions ?? "", /Neoseeker's search-indexed Lindblum Dragon's Gate Merchant table omits Hi-Potion without a disc label; direct retrieval returned 403/);
  assert.match(hiPotion?.conditions ?? "", /Its indexed Hi-Potion item entry lists Lindblum \(Disc 3\), Treno \(Disc 3\), Black Mage Village, and Alexandria as sellers but does not name Dragon's Gate/);
  assert.ok(hiPotion?.sourceIds.includes("questcompendium-lindblum"));
  assert.ok(hiPotion?.sourceIds.includes("gamefaqs-shops-71891"));
  assert.ok(hiPotion?.sourceIds.includes("strategywiki-lindblum"));
  assert.ok(hiPotion?.sourceIds.includes("ffuniverse-ff9-guide"));
  assert.ok(hiPotion?.sourceIds.includes("neoseeker-lindblum-shops"));
  assert.ok(hiPotion?.sourceIds.includes("game8-hi-potion"));
  assert.ok(hiPotion?.sourceIds.includes("jinsoku-consumables"));
  assert.ok(hiPotion?.sourceIds.includes("bradygames-ffix-official-guide"));
  assert.ok(hiPotion?.sourceIds.includes("neoseeker-item-locations-182566"));
  assert.ok(hiPotionItem?.sourceIds.includes("game8-hi-potion"));
  assert.ok(hiPotionItem?.sourceIds.includes("jinsoku-consumables"));
  assert.ok(hiPotionItem?.sourceIds.includes("strategywiki-lindblum"));
  assert.ok(hiPotionItem?.sourceIds.includes("ffuniverse-ff9-guide"));
  assert.ok(hiPotionItem?.sourceIds.includes("bradygames-ffix-official-guide"));
  assert.ok(hiPotionItem?.sourceIds.includes("neoseeker-item-locations-182566"));
  assert.ok(shopSection?.sourceIds.includes("neoseeker-item-locations-182566"));
  assert.ok(step?.objectiveIds?.includes("disc-1.lindblum.dragon-gate-shop-stock"));
  assert.ok(step?.detail?.includes("StrategyWiki's indexed After the Hunt table, and FFUniverse's Disc II Dragon's Gate merchant table omit it"));
  assert.ok(step?.detail?.includes("StrategyWiki's separate Business District Hi-Potion reference is a chest pickup, not a shop listing"));
  assert.ok(step?.detail?.includes("These are table-scoped counterevidence, not proof that Hi-Potion is absent from every Dragon's Gate stock period"));
  assert.ok(step?.detail?.includes("BradyGames' official 2001 guide places an Alice's Item Shop table immediately after its Disc One Dragon's Gate route and nearby-merchant cue"));
  assert.ok(step?.detail?.includes("The shop heading does not explicitly name Dragon's Gate"));
  assert.ok(step?.detail?.includes("Its indexed Hi-Potion item entry lists Lindblum (Disc 3), Treno (Disc 3), Black Mage Village, and Alexandria as sellers but does not name Dragon's Gate"));
  assert.ok(step?.detail?.includes("general 200-Gil Hi-Potion price, but do not confirm this Dragon's Gate seller"));
  assert.ok(step?.detail?.includes("inspect the displayed menu"));
});

test("Game8's post-attack Lindblum table crosswalks all 36 listed shop products", () => {
  const source = sources.find((entry) => entry.id === "game8-lindblum-post-attack");
  const expectedPrices = new Map([
    ["game-item.dagger", 320], ["game-item.mage-masher", 500], ["game-item.mythril-dagger", 950],
    ["game-item.ice-brand", 3780], ["game-item.partisan", 1600], ["game-item.multina-racket", 750],
    ["game-item.stardust-rod", 760], ["game-item.flame-staff", 1100], ["game-item.ice-staff", 980],
    ["game-item.lightning-staff", 1200], ["game-item.leather-wrist", 200], ["game-item.glass-armlet", 250],
    ["game-item.bone-wrist", 330], ["game-item.mythril-armlet", 500], ["game-item.mythril-gloves", 980],
    ["game-item.thunder-gloves", 1200], ["game-item.headgear", 330], ["game-item.magus-hat", 400],
    ["game-item.bandana", 500], ["game-item.mages-hat", 600], ["game-item.mythril-helm", 1000],
    ["game-item.silk-shirt", 400], ["game-item.leather-plate", 530], ["game-item.bronze-vest", 670],
    ["game-item.chain-plate", 810], ["game-item.mythril-vest", 1180], ["game-item.chain-mail", 1200],
    ["game-item.mythril-armor", 1830], ["game-item.potion", 50], ["game-item.phoenix-down", 150],
    ["game-item.echo-screen", 50], ["game-item.soft", 100], ["game-item.antidote", 50],
    ["game-item.eye-drops", 50], ["game-item.annoyntment", 150], ["game-item.tent", 800],
  ]);
  const lindblumShopIds = new Set([
    "lindblum.weapon-shop.disc-2", "lindblum.weapon-shop", "lindblum.armor-shop", "lindblum.alice-item-shop.disc-2",
  ]);
  const itemById = new Map(gameItems.map((item) => [item.id, item]));
  const shopPaths = itemAcquisitionPaths.filter((path) => path.chapterId === "disc-2.return-to-lindblum" &&
    lindblumShopIds.has(path.shopId ?? "") && expectedPrices.has(path.itemId));
  const newSupplyIds = [
    "item-path.disc-2.return-to-lindblum.post-attack-echo-screen-shop",
    "item-path.disc-2.return-to-lindblum.post-attack-soft-shop",
    "item-path.disc-2.return-to-lindblum.post-attack-antidote-shop",
    "item-path.disc-2.return-to-lindblum.post-attack-tent-shop",
  ];
  const lindblumDiscIIShopWindowItemIds = [
    "game-item.dagger", "game-item.mage-masher", "game-item.mythril-dagger", "game-item.ice-brand",
    "game-item.partisan", "game-item.multina-racket", "game-item.stardust-rod", "game-item.flame-staff",
    "game-item.ice-staff", "game-item.lightning-staff", "game-item.leather-wrist", "game-item.glass-armlet",
    "game-item.bone-wrist", "game-item.mythril-armlet", "game-item.mythril-gloves", "game-item.thunder-gloves",
    "game-item.headgear", "game-item.magus-hat", "game-item.bandana", "game-item.mages-hat",
    "game-item.mythril-helm", "game-item.silk-shirt", "game-item.leather-plate", "game-item.bronze-vest",
    "game-item.chain-plate", "game-item.mythril-vest", "game-item.chain-mail", "game-item.mythril-armor",
  ];
  const lindblumDiscIIShopWindowPaths = shopPaths.filter((path) => lindblumDiscIIShopWindowItemIds.includes(path.itemId));
  const linenCuirass = itemAcquisitionPaths.find((path) => path.id === "item-path.disc-2.return-to-lindblum.linen-cuirass-disc-ii-shop");
  const objectiveIds = ["disc-2.return-to-lindblum.optional-shop-stock", "disc-2.return-to-lindblum.cleyra-recovery-shops"];
  const lindblumObjectives = objectives.filter((objective) => objectiveIds.includes(objective.id));
  const section = walkthroughChapters.find((chapter) => chapter.areaId === "disc-2.return-to-lindblum")
    ?.sections.find((entry) => entry.id === "return-lindblum-business-district");
  const shoppingStep = section?.steps.find((step) => step.id === "return-lindblum-shop-preparation");

  assert.equal(source?.url, "https://game8.jp/ff9/325671");
  assert.match(source?.notes ?? "", /28 weapon\/armor products and eight supplies/);
  assert.match(source?.notes ?? "", /Game8 does not name Alice as the seller/);
  assert.match(source?.notes ?? "", /Linen Cuirass.*rather than proof/);
  assert.equal(shopPaths.length, 36);
  assert.deepEqual(new Set(shopPaths.map((path) => path.itemId)), new Set(expectedPrices.keys()));
  assert.ok(shopPaths.every((path) => path.sourceIds.includes("game8-lindblum-post-attack")));
  assert.ok(shopPaths.every((path) => itemById.get(path.itemId)?.sourceIds.includes("game8-lindblum-post-attack")));
  assert.equal(lindblumDiscIIShopWindowPaths.length, 28);
  assert.ok(lindblumDiscIIShopWindowPaths.every((path) => path.availability === "limited-window" &&
    path.recommendedBeforeChapterId === "disc-2.return-to-lindblum" &&
    path.walkthroughObjectiveIds?.includes("disc-2.return-to-lindblum.optional-shop-stock") &&
    path.sourceIds.includes("gamefaqs-shops-71891") && path.sourceIds.includes("gamefaqs-return-to-lindblum-71891") &&
    path.conditions?.includes("GameFAQs' original PlayStation Disc II Lindblum Shops table lists this product in the Disc II stock") &&
    gameItems.find((item) => item.id === path.itemId)?.sourceIds.includes("gamefaqs-return-to-lindblum-71891")));
  for (const path of shopPaths) {
    const listedPrice = expectedPrices.get(path.itemId);
    assert.equal(path.method, "shop");
    assert.equal(path.cost?.amount, path.itemId === "game-item.stardust-rod" ? 750 : listedPrice);
  }
  for (const pathId of newSupplyIds) {
    const path = itemAcquisitionPaths.find((entry) => entry.id === pathId);
    assert.equal(path?.availability, "limited-window");
    assert.equal(path?.recommendedBeforeChapterId, "disc-2.return-to-lindblum");
    assert.ok(path?.walkthroughObjectiveIds?.includes("disc-2.return-to-lindblum.cleyra-recovery-shops"));
    assert.ok(path?.sourceIds.includes("gamefaqs-shops-71891"));
    assert.ok(path?.sourceIds.includes("gamefaqs-return-to-lindblum-71891"));
    assert.match(path?.conditions ?? "", /GameFAQs' original PlayStation Disc II shop table names Alice's Item Shop/);
    assert.match(path?.conditions ?? "", /Game8 independently lists the post-attack products in a generic item-shop table but does not name Alice/);
    assert.match(path?.conditions ?? "", /The same eight supplies are listed at Dragon's Gate, so missing Alice's shop does not establish item-type loss/);
    assert.ok(gameItems.find((item) => item.id === path?.itemId)?.sourceIds.includes("gamefaqs-shops-71891"));
  }
  const aliceDiscIISupplyPaths = itemAcquisitionPaths.filter((path) =>
    path.chapterId === "disc-2.return-to-lindblum" &&
    path.shopId === "lindblum.alice-item-shop.disc-2" &&
    ["game-item.potion", "game-item.phoenix-down", "game-item.echo-screen", "game-item.soft", "game-item.antidote", "game-item.eye-drops", "game-item.annoyntment", "game-item.tent"].includes(path.itemId),
  );
  assert.equal(aliceDiscIISupplyPaths.length, 8);
  assert.ok(aliceDiscIISupplyPaths.every((path) => path.availability === "limited-window" &&
    path.recommendedBeforeChapterId === "disc-2.return-to-lindblum" &&
    path.walkthroughObjectiveIds?.includes("disc-2.return-to-lindblum.optional-shop-stock") &&
    path.sourceIds.includes("gamefaqs-shops-71891") && path.sourceIds.includes("gamefaqs-return-to-lindblum-71891")));
  assert.ok(aliceDiscIISupplyPaths.every((path) => gameItems.find((item) => item.id === path.itemId)?.sourceIds.includes("gamefaqs-return-to-lindblum-71891")));
  assert.ok(shopPaths.find((path) => path.itemId === "game-item.stardust-rod")?.conditions?.includes("Game8's Japanese post-attack Lindblum table lists Stardust Rod for 760 Gil"));
  const softPath = shopPaths.find((path) => path.itemId === "game-item.soft");
  assert.ok(softPath?.sourceIds.includes("game8-gold-needle"));
  assert.ok(softPath?.sourceIds.includes("ffwiki-translations"));
  assert.equal(linenCuirass?.availability, "limited-window");
  assert.equal(linenCuirass?.sourceIds.includes("game8-lindblum-post-attack"), true);
  assert.match(linenCuirass?.conditions ?? "", /Game8.*omits this row from post-attack stock/);
  assert.equal(lindblumObjectives.length, 2);
  assert.ok(lindblumObjectives.every((objective) => objective.sourceIds.includes("game8-lindblum-post-attack")));
  assert.ok(section?.sourceIds.includes("game8-lindblum-post-attack"));
  assert.ok(shoppingStep?.text.includes("GameFAQs lists eight supplies in Alice's Disc II stock"));
  assert.ok(shoppingStep?.text.includes("Game8 lists supplies in a generic item-shop table but does not name Alice"));
  assert.ok(shoppingStep?.text.includes("supported Dragoos routes have a limited seller window before departure"));
  assert.ok(shoppingStep?.text.includes("disputed Linen Cuirass row separately"));
  assert.ok(shoppingStep?.detail?.includes("28 equipment products and eight supplies"));
  assert.ok(shoppingStep?.detail?.includes("Game8 omits Linen Cuirass"));
  assert.ok(shoppingStep?.detail?.includes("The Japanese 金の針 row maps to English-localized Soft"));
});

test("Game8's Treno chapter cross-checks later stock while Glass Armlet stays unresolved", () => {
  const source = sources.find((entry) => entry.id === "game8-treno-card-tournament");
  const itemById = new Map(gameItems.map((item) => [item.id, item]));
  const glassDisc2 = itemAcquisitionPaths.find((path) => path.id === "item-path.disc-2.treno.glass-armlet-shop");
  const glassDisc3 = itemAcquisitionPaths.find((path) => path.id === "item-path.disc-3.card-tournament.glass-armlet-treno-shop");
  const linenCuirass = itemAcquisitionPaths.find((path) => path.id === "item-path.disc-2.treno.linen-cuirass-shop");
  const goldChoker = itemAcquisitionPaths.find((path) => path.id === "item-path.disc-3.card-tournament.gold-choker-synthesis");
  const goldChokerRecipe = synthesisRecipes.find((recipe) => recipe.id === "synthesis-recipe.gold-choker");
  const trenoChapter = walkthroughChapters.find((chapter) => chapter.areaId === "disc-3.card-tournament");
  const trenoSection = trenoChapter?.sections.find((section) => section.id === "card-tournament-treno-sweep");
  const objectiveIds = [
    "disc-3.card-tournament.glass-armlet-treno-stock-check",
    "disc-3.card-tournament.gold-choker-stock-check",
    "disc-3.card-tournament.linen-cuirass-stock-check",
  ];

  assert.equal(source?.url, "https://game8.jp/ff9/325691");
  assert.match(source?.notes ?? "", /later table omits it/);
  assert.match(source?.notes ?? "", /Linen Cuirass for 800 Gil/);
  assert.match(source?.notes ?? "", /Gold Choker at 1,300 Gil/);
  assert.ok(glassDisc2?.sourceIds.includes("game8-treno-card-tournament"));
  assert.equal(glassDisc3?.availability, "limited-window");
  assert.ok(glassDisc3?.sourceIds.includes("game8-treno-card-tournament"));
  assert.match(glassDisc3?.notes ?? "", /table-only counterevidence/);
  assert.ok(itemById.get("game-item.glass-armlet")?.sourceIds.includes("game8-treno-card-tournament"));
  assert.equal(linenCuirass?.cost?.amount, 800);
  assert.ok(linenCuirass?.sourceIds.includes("game8-treno-card-tournament"));
  assert.match(linenCuirass?.notes ?? "", /published-table evidence/);
  assert.equal(goldChoker?.cost?.amount, 1300);
  assert.ok(goldChoker?.sourceIds.includes("game8-treno-card-tournament"));
  assert.ok(goldChokerRecipe?.sourceIds.includes("game8-treno-card-tournament"));
  assert.ok(itemById.get("game-item.linen-cuirass")?.sourceIds.includes("game8-treno-card-tournament"));
  assert.ok(itemById.get("game-item.gold-choker")?.sourceIds.includes("game8-treno-card-tournament"));
  for (const objectiveId of objectiveIds) {
    assert.ok(objectives.find((objective) => objective.id === objectiveId)?.sourceIds.includes("game8-treno-card-tournament"));
  }
  assert.ok(trenoSection?.sourceIds.includes("game8-treno-card-tournament"));
  assert.match(trenoSection?.steps.find((step) => step.id === "card-tournament-queen-stella")?.detail ?? "", /Game8's Japanese Treno chapter lists Glass Armlet/);
  assert.match(trenoSection?.steps.find((step) => step.id === "card-tournament-gold-choker-stock-check")?.detail ?? "", /金の針 to Soft/);
  assert.match(trenoSection?.steps.find((step) => step.id === "card-tournament-linen-cuirass-stock-check")?.detail ?? "", /lists Linen Cuirass at 800 Gil/);
});

test("Game8's restored-Lindblum table adds counterevidence without resolving Glass Armlet stock", () => {
  const source = sources.find((entry) => entry.id === "game8-lindblum-rebuilt");
  const item = gameItems.find((entry) => entry.id === "game-item.glass-armlet");
  const path = itemAcquisitionPaths.find((entry) => entry.id === "item-path.disc-3.aerial-exploration.glass-armlet-lindblum-shop");
  const objective = objectives.find((entry) => entry.id === "disc-3.aerial-exploration.glass-armlet-lindblum-stock-check");
  const section = walkthroughChapters.find((chapter) => chapter.areaId === "disc-3.aerial-exploration")
    ?.sections.find((entry) => entry.id === "aerial-lindblum-and-airship");
  const routeStep = section?.steps.find((entry) => entry.id === "aerial-plan-route");

  assert.equal(source?.url, "https://game8.jp/ff9/325670");
  assert.match(source?.notes ?? "", /indexed under its Disc III route/);
  assert.match(source?.notes ?? "", /Glass Buckle synthesis recipe/);
  assert.match(source?.notes ?? "", /does not identify which release\/build/);
  assert.equal(path?.availability, "limited-window");
  assert.ok(path?.sourceIds.includes("game8-lindblum-rebuilt"));
  assert.match(path?.notes ?? "", /table-only counterevidence/);
  assert.ok(item?.sourceIds.includes("game8-lindblum-rebuilt"));
  assert.ok(objective?.sourceIds.includes("game8-lindblum-rebuilt"));
  assert.ok(section?.sourceIds.includes("game8-lindblum-rebuilt"));
  assert.match(routeStep?.detail ?? "", /Game8's directly accessible Japanese restored-Lindblum chapter/);
  assert.match(routeStep?.detail ?? "", /not proof of unavailable live stock/);
});

test("Dali Disc III/IV Rubber Helm routes use explicit PlayStation seller listings and preserve the map conflict", () => {
  const bronzeGlovesDisc3 = itemAcquisitionPaths.find((path) => path.id === "item-path.disc-3.card-tournament.bronze-gloves-dali-shop");
  const rubberHelmDisc3 = itemAcquisitionPaths.find((path) => path.id === "item-path.disc-3.card-tournament.rubber-helm-dali-return-shop");
  const rubberHelmDisc4 = itemAcquisitionPaths.find((path) => path.id === "item-path.disc-4.return-to-gaia.rubber-helm-dali-shop");
  const tournamentObjective = objectives.find((objective) => objective.id === "disc-3.card-tournament.dali-detour");
  const equipmentList = sources.find((source) => source.id === "gamefaqs-equipment-33383");
  const jinsokuHeadgear = sources.find((source) => source.id === "jinsoku-rubber-helm");
  const tournamentStep = walkthroughChapters.find((chapter) => chapter.areaId === "disc-3.card-tournament")
    ?.sections.flatMap((section) => section.steps)
    .find((step) => step.id === "card-tournament-dali-mayor-key");

  assert.equal(equipmentList?.accessed, "2026-11-21");
  assert.match(equipmentList?.notes ?? "", /Bronze Gloves entry lists Dali on Discs I–IV at 480 Gil/);
  assert.match(equipmentList?.notes ?? "", /Rubber Helm entry lists Dali on Discs I–IV at 250 Gil/);
  assert.match(jinsokuHeadgear?.notes ?? "", /original PlayStation 1 release/);
  assert.match(jinsokuHeadgear?.notes ?? "", /Dali Village as a Rubber Helm source on all four discs/);
  assert.equal(bronzeGlovesDisc3?.availability, "repeatable");
  assert.equal(bronzeGlovesDisc3?.cost?.amount, 480);
  assert.equal(rubberHelmDisc3?.availability, "repeatable");
  assert.equal(rubberHelmDisc3?.cost?.amount, 250);
  for (const path of [bronzeGlovesDisc3, rubberHelmDisc3]) {
    assert.ok(path?.sourceIds.includes("gamefaqs-equipment-33383"));
    assert.match(path?.conditions ?? "", /modern-release stock remains unverified|current-release stock remains unverified/);
    assert.ok(path?.walkthroughObjectiveIds?.includes("disc-3.card-tournament.dali-detour"));
  }
  assert.ok(tournamentObjective?.sourceIds.includes("gamefaqs-equipment-33383"));
  assert.ok(tournamentObjective?.sourceIds.includes("jinsoku-rubber-helm"));
  assert.ok(tournamentStep?.objectiveIds?.includes("disc-3.card-tournament.dali-detour"));
  assert.match(tournamentStep?.detail ?? "", /modern-release menu stock remains unverified/);
  assert.equal(rubberHelmDisc4?.availability, "repeatable");
  assert.ok(rubberHelmDisc4?.sourceIds.includes("gamefaqs-return-to-gaia-71891"));
  assert.match(rubberHelmDisc4?.conditions ?? "", /GameFAQs' Disc IV Return to Gaia passage confirms Dali shops remain open/);
  assert.match(rubberHelmDisc4?.conditions ?? "", /RPGClassics lists Eve's Dali shop under Disc I/);
  assert.match(rubberHelmDisc4?.conditions ?? "", /FFDic's Japanese Dali entry says Part-Time Mary and Jeff staff the weapon shop on Disc IV/);
  assert.match(rubberHelmDisc4?.conditions ?? "", /Caves of Narshe's Disc IV map says 'No Shops'/);
  assert.match(rubberHelmDisc4?.conditions ?? "", /support a repeatable original-PlayStation Disc IV purchase/);
  assert.match(rubberHelmDisc4?.conditions ?? "", /Modern-release menu behavior remains unverified/);
  assert.ok(rubberHelmDisc4?.sourceIds.includes("cavesofnarshe-ff9-disc-4-map"));
  assert.ok(rubberHelmDisc4?.sourceIds.includes("rpgclassics-shops"));
  assert.ok(rubberHelmDisc4?.sourceIds.includes("jinsoku-rubber-helm"));
});

test("all one-time enemy loot paths link exact slots and encounters, preserving explicit conflicts", () => {
  const oneTimeLootPaths = itemAcquisitionPaths.filter((path) =>
    (path.method === "steal" || path.method === "drop") && path.availability === "one-time-encounter",
  );
  const documentedConflicts = new Map([
    ["item-path.disc-4.memoria.kraken-right-tentacle-wing-edge-steal", {
      enemyId: "enemy.kraken-right-tentacle",
      slot: "common",
      pathItemId: "game-item.wing-edge",
      normalizedSlotItemId: "game-item.elixir",
      sourceIds: ["gamefaqs-memoria-71891", "gamefaqs-monster-list-20490", "rpgclassics-kraken-bestiary", "opatil-steal-list"],
    }],
  ]);
  const actualConflicts = [];

  assert.ok(oneTimeLootPaths.length > 0);
  for (const path of oneTimeLootPaths) {
    const enemy = enemyRecords.find((entry) => entry.id === path.enemyId);
    const lootTable = path.method === "steal" ? enemy?.steals : enemy?.drops;
    const lootSlot = lootTable?.find((entry) => entry.slot === path.enemyLootSlot);
    const conflict = documentedConflicts.get(path.id);

    assert.ok(enemy, `${path.id} links a registered enemy`);
    assert.ok(path.enemyLootSlot, `${path.id} links an exact loot slot`);
    assert.ok(lootSlot, `${path.id} slot exists in ${path.method} table`);
    assert.ok(path.encounterIds?.length, `${path.id} links at least one encounter`);
    for (const encounterId of path.encounterIds ?? []) {
      const encounter = enemyEncounters.find((entry) => entry.id === encounterId);
      assert.ok(encounter, `${path.id} encounter ${encounterId} exists`);
      assert.ok(encounter?.formation.some((member) => member.enemyId === path.enemyId), `${path.id} enemy is present in ${encounterId}`);
    }
    for (const sourceId of path.sourceIds) assert.ok(sources.some((source) => source.id === sourceId), `${path.id} source ${sourceId} exists`);

    if (conflict) {
      actualConflicts.push(path.id);
      assert.equal(path.method, "steal");
      assert.equal(path.enemyId, conflict.enemyId);
      assert.equal(path.enemyLootSlot, conflict.slot);
      assert.equal(path.itemId, conflict.pathItemId);
      assert.equal(lootSlot?.itemId, conflict.normalizedSlotItemId);
      assert.match(path.conditions ?? "", /disputed/i);
      assert.match(path.notes ?? "", /disputed/i);
      assert.match(lootSlot?.note ?? "", /disputed/i);
      for (const sourceId of conflict.sourceIds) {
        assert.ok(path.sourceIds.includes(sourceId), `${path.id} cites conflict source ${sourceId}`);
        assert.ok(lootSlot?.sourceIds.includes(sourceId), `${path.id} slot cites conflict source ${sourceId}`);
      }
    } else {
      assert.equal(lootSlot?.itemId, path.itemId, `${path.id} item matches its normalized slot`);
    }
  }
  assert.deepEqual(actualConflicts.sort(), [...documentedConflicts.keys()].sort());
});

test("both Baku fights link each steal path to its exact enemy slot and encounter", () => {
  const expected = [
    { pathId: "item-path.disc-1.alexandria.masked-man-potion-steal", enemyId: "enemy.masked-man-opening", encounterId: "encounter.alexandria.masked-man-opening", itemId: "game-item.potion", slot: "common", objectiveId: "disc-1.alexandria.masked-man-steals" },
    { pathId: "item-path.disc-1.alexandria.masked-man-wrist-steal", enemyId: "enemy.masked-man-opening", encounterId: "encounter.alexandria.masked-man-opening", itemId: "game-item.wrist", slot: "uncommon", objectiveId: "disc-1.alexandria.masked-man-steals" },
    { pathId: "item-path.disc-1.alexandria.masked-man-mage-masher-steal", enemyId: "enemy.masked-man-opening", encounterId: "encounter.alexandria.masked-man-opening", itemId: "game-item.mage-masher", slot: "semi-rare", objectiveId: "disc-1.alexandria.masked-man-steals" },
    { pathId: "item-path.disc-1.evil-forest.baku-hi-potion-steal", enemyId: "enemy.baku-crash-site", encounterId: "encounter.evil-forest.baku-crash-site", itemId: "game-item.hi-potion", slot: "common", objectiveId: "disc-1.evil-forest.baku-steals" },
    { pathId: "item-path.disc-1.evil-forest.baku-iron-sword-steal", enemyId: "enemy.baku-crash-site", encounterId: "encounter.evil-forest.baku-crash-site", itemId: "game-item.iron-sword", slot: "uncommon", objectiveId: "disc-1.evil-forest.baku-steals" },
  ];

  for (const item of expected) {
    const path = itemAcquisitionPaths.find((entry) => entry.id === item.pathId);
    const enemy = enemyRecords.find((entry) => entry.id === item.enemyId);
    const encounter = enemyEncounters.find((entry) => entry.id === item.encounterId);
    const slot = enemy?.steals.find((entry) => entry.itemId === item.itemId && entry.slot === item.slot);
    const requiredSources = new Set([...(encounter?.sourceIds ?? []), ...(slot?.sourceIds ?? [])]);

    assert.ok(path, `${item.pathId} exists`);
    assert.equal(path?.itemId, item.itemId);
    assert.equal(path?.method, "steal");
    assert.equal(path?.availability, "one-time-encounter");
    assert.equal(path?.quantity, 1);
    assert.equal(path?.enemyId, item.enemyId);
    assert.equal(path?.enemyLootSlot, item.slot);
    assert.deepEqual(path?.encounterIds, [item.encounterId]);
    assert.ok(path?.conditions?.includes("chance-based"));
    assert.ok(path?.walkthroughObjectiveIds?.includes(item.objectiveId));
    assert.ok([...requiredSources].every((sourceId) => path?.sourceIds.includes(sourceId)), `${item.pathId} includes enemy, encounter, and slot sources`);
  }
});

test("Prison Cage (Vivi) steals link exact slots and preserve their source-specific rates", () => {
  const expected = [
    {
      pathId: "item-path.disc-1.evil-forest.prison-cage-broadsword-steal",
      itemId: "game-item.broadsword",
      slot: "common",
      connectedAttemptRate: "70% per connected steal attempt",
      tableRate: "100%",
    },
    {
      pathId: "item-path.disc-1.evil-forest.leather-wrist-prison-cage-steal",
      itemId: "game-item.leather-wrist",
      slot: "uncommon",
      connectedAttemptRate: "23% per connected steal attempt",
      tableRate: "25%",
    },
  ];
  const enemyId = "enemy.prison-cage-vivi";
  const encounterId = "encounter.evil-forest.prison-cage-vivi";
  const objectiveId = "disc-1.evil-forest.prison-cage-steals";
  const warningId = "missable.disc-1.evil-forest.prison-cage-steals";
  const enemy = enemyRecords.find((entry) => entry.id === enemyId);
  const encounter = enemyEncounters.find((entry) => entry.id === encounterId);
  const objective = objectives.find((entry) => entry.id === objectiveId);
  const warning = missables.find((entry) => entry.id === warningId);

  assert.equal(encounter?.kind, "boss");
  assert.deepEqual(encounter?.formation, [{ enemyId, quantity: 1 }, { enemyId: "enemy.vivi-prison-cage-captive", quantity: 1 }]);
  assert.ok(encounter?.objectiveIds.includes(objectiveId));
  assert.ok(encounter?.missableIds.includes(warningId));
  assert.ok(enemy?.routeObjectiveIds.includes(objectiveId));
  assert.ok(warning?.classification.includes("recoverable-later"));
  assert.match(warning?.note ?? "", /Jegged reports 70%\/23%.*Opa-Til lists 100%\/25%/);

  for (const item of expected) {
    const path = itemAcquisitionPaths.find((entry) => entry.id === item.pathId);
    const slot = enemy?.steals.find((entry) => entry.itemId === item.itemId && entry.slot === item.slot);
    const catalogItem = gameItems.find((entry) => entry.id === item.itemId);
    const requiredSources = new Set(slot?.sourceIds ?? []);

    assert.ok(path, `${item.pathId} exists`);
    assert.equal(path?.itemId, item.itemId);
    assert.equal(path?.method, "steal");
    assert.equal(path?.quantity, 1);
    assert.equal(path?.availability, "one-time-encounter");
    assert.equal(path?.enemyId, enemyId);
    assert.equal(path?.enemyLootSlot, item.slot);
    assert.deepEqual(path?.encounterIds, [encounterId]);
    assert.ok(path?.conditions?.includes("chance-based"));
    assert.ok(path?.conditions?.includes("can fail"));
    assert.ok(path?.walkthroughObjectiveIds?.includes(objectiveId));
    assert.match(path?.notes ?? "", new RegExp(item.connectedAttemptRate));
    assert.ok(path?.notes?.includes(item.tableRate));
    assert.ok(path?.notes?.includes("not reconciled"));
    assert.ok([...requiredSources].every((sourceId) => path?.sourceIds.includes(sourceId)), `${item.pathId} includes enemy, encounter, and slot sources`);
    assert.ok([...requiredSources].every((sourceId) => catalogItem?.sourceIds.includes(sourceId)), `${item.itemId} includes steal provenance`);
    assert.ok([...requiredSources].every((sourceId) => objective?.sourceIds.includes(sourceId)), `${objectiveId} includes source provenance`);
    assert.ok([...requiredSources].every((sourceId) => warning?.sourceIds.includes(sourceId)), `${warningId} includes source provenance`);
    assert.ok([...requiredSources].every((sourceId) => sources.some((source) => source.id === sourceId)), `${item.pathId} references known sources`);
  }
});

test("Prison Cage (Vivi) drops link the Always and Common slots without merging them with steals", () => {
  const expected = [
    ["always", "game-item.eye-drops", "item-path.disc-1.evil-forest.prison-cage-vivi-eye-drops-always-drop", "Always drop slot yields"],
    ["common", "game-item.phoenix-down", "item-path.disc-1.evil-forest.prison-cage-vivi-phoenix-down-common-drop", "chance-based"],
  ];
  const enemy = enemyRecords.find((entry) => entry.id === "enemy.prison-cage-vivi");
  const encounterId = "encounter.evil-forest.prison-cage-vivi";
  const encounter = enemyEncounters.find((entry) => entry.id === encounterId);

  assert.deepEqual(encounter?.formation, [{ enemyId: "enemy.prison-cage-vivi", quantity: 1 }, { enemyId: "enemy.vivi-prison-cage-captive", quantity: 1 }]);
  assert.equal(itemAcquisitionPaths.filter((path) => path.enemyId === "enemy.prison-cage-vivi" && path.method === "drop").length, 2);
  for (const [slotName, itemId, pathId, condition] of expected) {
    const slot = enemy?.drops.find((entry) => entry.slot === slotName && entry.itemId === itemId);
    const path = itemAcquisitionPaths.find((entry) => entry.id === pathId);
    const item = gameItems.find((entry) => entry.id === itemId);
    assert.ok(slot, `${slotName} drop slot is present in the enemy record`);
    assert.ok(path, `${pathId} exists`);
    assert.equal(path?.itemId, itemId);
    assert.equal(path?.method, "drop");
    assert.equal(path?.quantity, 1);
    assert.equal(path?.availability, "one-time-encounter");
    assert.equal(path?.enemyId, "enemy.prison-cage-vivi");
    assert.equal(path?.enemyLootSlot, slotName);
    assert.deepEqual(path?.encounterIds, [encounterId]);
    assert.equal(path?.walkthroughObjectiveIds, undefined);
    assert.ok(path?.conditions?.includes("normal KO victory"));
    assert.ok(path?.conditions?.includes(condition));
    assert.ok(path?.sourceIds.includes("gamefaqs-enemy-list-71891"));
    assert.ok(path?.sourceIds.includes("gamefaqs-evil-forest-71891"));
    assert.ok(item?.sourceIds.includes("gamefaqs-enemy-list-71891"));
    assert.ok(sources.some((source) => source.id === "gamefaqs-enemy-list-71891"));
  }
});

test("Cargo Ship Black Waltz 3 steals link their exact one-time encounter slots", () => {
  const expected = [
    { pathId: "item-path.disc-1.cargo-ship.steepled-hat-black-waltz-3-steal", itemId: "game-item.steepled-hat", slot: "common" },
    { pathId: "item-path.disc-1.cargo-ship.black-waltz-3-linen-cuirass-steal", itemId: "game-item.linen-cuirass", slot: "uncommon" },
    { pathId: "item-path.disc-1.cargo-ship.silver-gloves-black-waltz-3-steal", itemId: "game-item.silver-gloves", slot: "semi-rare" },
  ];
  const enemyId = "enemy.black-waltz-3-cargo-ship";
  const encounterId = "encounter.cargo-ship.black-waltz-3";
  const objectiveId = "disc-1.cargo-ship.black-waltz-3-steals";
  const enemy = enemyRecords.find((entry) => entry.id === enemyId);
  const encounter = enemyEncounters.find((entry) => entry.id === encounterId);
  const paths = itemAcquisitionPaths.filter((entry) => entry.chapterId === "disc-1.cargo-ship" && entry.enemyId === enemyId && entry.method === "steal");

  assert.equal(encounter?.kind, "boss");
  assert.deepEqual(encounter?.formation, [{ enemyId, quantity: 1 }]);
  assert.equal(paths.length, expected.length);

  for (const item of expected) {
    const path = itemAcquisitionPaths.find((entry) => entry.id === item.pathId);
    const slot = enemy?.steals.find((entry) => entry.itemId === item.itemId && entry.slot === item.slot);
    const requiredSources = new Set([...(enemy?.sourceIds ?? []), ...(encounter?.sourceIds ?? []), ...(slot?.sourceIds ?? [])]);

    assert.ok(path, `${item.pathId} exists`);
    assert.equal(path?.itemId, item.itemId);
    assert.equal(path?.method, "steal");
    assert.equal(path?.quantity, 1);
    assert.equal(path?.availability, "one-time-encounter");
    assert.equal(path?.enemyId, enemyId);
    assert.equal(path?.enemyLootSlot, item.slot);
    assert.deepEqual(path?.encounterIds, [encounterId]);
    assert.ok(path?.conditions?.includes("chance-based"));
    assert.ok(path?.conditions?.includes("can fail"));
    assert.ok(path?.walkthroughObjectiveIds?.includes(objectiveId));
    assert.ok([...requiredSources].every((sourceId) => enemy?.sourceIds.includes(sourceId)), `${item.pathId} sources are also registered on the enemy profile`);
    assert.ok([...requiredSources].every((sourceId) => path?.sourceIds.includes(sourceId)), `${item.pathId} includes enemy, encounter, and slot sources`);
    assert.ok(path?.sourceIds.every((sourceId) => sources.some((source) => source.id === sourceId)), `${item.pathId} has known sources`);
  }
});

test("Summit Station Black Waltz 3 steals link their separate rematch slots", () => {
  const expected = [
    { pathId: "item-path.disc-2.journey-to-treno.steepled-hat-black-waltz-3-steal", itemId: "game-item.steepled-hat", slot: "common" },
    { pathId: "item-path.journey-to-treno.lightning-staff-steal", itemId: "game-item.lightning-staff", slot: "uncommon" },
    { pathId: "item-path.disc-2.journey-to-treno.flame-staff-black-waltz-3-steal", itemId: "game-item.flame-staff", slot: "semi-rare" },
  ];
  const enemyId = "enemy.black-waltz-3-rematch";
  const encounterId = "encounter.summit-station.black-waltz-3-rematch";
  const objectiveId = "disc-2.journey-to-treno.black-waltz-3-steals";
  const enemy = enemyRecords.find((entry) => entry.id === enemyId);
  const encounter = enemyEncounters.find((entry) => entry.id === encounterId);
  const paths = itemAcquisitionPaths.filter((entry) => entry.chapterId === "disc-2.journey-to-treno" && entry.enemyId === enemyId && entry.method === "steal");

  assert.equal(encounter?.kind, "boss");
  assert.deepEqual(encounter?.formation, [{ enemyId, quantity: 1 }]);
  assert.equal(paths.length, expected.length);

  for (const item of expected) {
    const path = itemAcquisitionPaths.find((entry) => entry.id === item.pathId);
    const slot = enemy?.steals.find((entry) => entry.itemId === item.itemId && entry.slot === item.slot);
    const requiredSources = new Set([...(enemy?.sourceIds ?? []), ...(encounter?.sourceIds ?? []), ...(slot?.sourceIds ?? [])]);

    assert.ok(path, `${item.pathId} exists`);
    assert.equal(path?.itemId, item.itemId);
    assert.equal(path?.method, "steal");
    assert.equal(path?.quantity, 1);
    assert.equal(path?.availability, "one-time-encounter");
    assert.equal(path?.enemyId, enemyId);
    assert.equal(path?.enemyLootSlot, item.slot);
    assert.deepEqual(path?.encounterIds, [encounterId]);
    assert.ok(path?.conditions?.includes("chance-based"));
    assert.ok(path?.conditions?.includes("can fail"));
    assert.ok(path?.walkthroughObjectiveIds?.includes(objectiveId));
    assert.ok([...requiredSources].every((sourceId) => path?.sourceIds.includes(sourceId)), `${item.pathId} includes enemy, encounter, and slot sources`);
    assert.ok(path?.sourceIds.every((sourceId) => sources.some((source) => source.id === sourceId)), `${item.pathId} has known sources`);
  }

  const flameStaffPath = itemAcquisitionPaths.find((entry) => entry.id === "item-path.disc-2.journey-to-treno.flame-staff-black-waltz-3-steal");
  assert.match(flameStaffPath?.notes ?? "", /GameFAQs labels Flame Staff Semi-Rare; Jegged labels it Rare/);
});

test("Hilgigars steals link exact boss slots and preserve the Fairy Flute label conflict", () => {
  const expected = [
    { pathId: "item-path.disc-2.conde-petie-mountain-path.hilgigars-phoenix-down-steal", itemId: "game-item.phoenix-down", slot: "common" },
    { pathId: "item-path.disc-2.conde-petie-mountain-path.hilgigars-mythril-fork-steal", itemId: "game-item.mythril-fork", slot: "uncommon" },
    { pathId: "item-path.disc-2.conde-petie-mountain-path.hilgigars-fairy-flute-steal", itemId: "game-item.fairy-flute", slot: "rare" },
  ];
  const enemyId = "enemy.hilgigars";
  const encounterId = "encounter.conde-petie-mountain-path.hilgigars";
  const objectiveId = "disc-2.conde-petie-mountain-path.hilgigars-steals";
  const enemy = enemyRecords.find((entry) => entry.id === enemyId);
  const encounter = enemyEncounters.find((entry) => entry.id === encounterId);
  const paths = itemAcquisitionPaths.filter((entry) => entry.chapterId === "disc-2.conde-petie-mountain-path" && entry.enemyId === enemyId && entry.method === "steal");

  assert.equal(encounter?.kind, "boss");
  assert.deepEqual(encounter?.formation, [{ enemyId, quantity: 1 }]);
  assert.equal(paths.length, expected.length);

  for (const item of expected) {
    const path = itemAcquisitionPaths.find((entry) => entry.id === item.pathId);
    const slot = enemy?.steals.find((entry) => entry.itemId === item.itemId && entry.slot === item.slot);
    const requiredSources = new Set([...(enemy?.sourceIds ?? []).filter((id) => !id.startsWith("ffsky-monster-encyclopedia-")), ...(encounter?.sourceIds ?? []), ...(slot?.sourceIds ?? [])]);

    assert.ok(path, `${item.pathId} exists`);
    assert.equal(path?.itemId, item.itemId);
    assert.equal(path?.method, "steal");
    assert.equal(path?.quantity, 1);
    assert.equal(path?.availability, "one-time-encounter");
    assert.equal(path?.enemyId, enemyId);
    assert.equal(path?.enemyLootSlot, item.slot);
    assert.deepEqual(path?.encounterIds, [encounterId]);
    assert.ok(path?.conditions?.includes("chance-based"));
    assert.ok(path?.conditions?.includes("can fail"));
    assert.ok(path?.walkthroughObjectiveIds?.includes(objectiveId));
    assert.ok([...requiredSources].every((sourceId) => path?.sourceIds.includes(sourceId)), `${item.pathId} includes enemy, encounter, and slot sources`);
    assert.ok(path?.sourceIds.every((sourceId) => sources.some((source) => source.id === sourceId)), `${item.pathId} has known sources`);
  }

  const fairyFlutePath = itemAcquisitionPaths.find((entry) => entry.id === "item-path.disc-2.conde-petie-mountain-path.hilgigars-fairy-flute-steal");
  assert.match(fairyFlutePath?.notes ?? "", /GameFAQs places Fairy Flute in the Rare steal slot; Jegged and Gamer Guides call it Very Rare/);
});

test("Ralvurahva steals link exact slots and preserve chance-based recovery routes", () => {
  const expected = [
    { pathId: "item-path.disc-2.journey-to-cleyra.ralvurahva-bone-wrist-steal", itemId: "game-item.bone-wrist", slot: "common" },
    { pathId: "item-path.disc-2.journey-to-cleyra.ralvurahva-mythril-fork-steal", itemId: "game-item.mythril-fork", slot: "uncommon" },
  ];
  const enemyId = "enemy.ralvurahva";
  const encounterId = "encounter.gargan-roo.ralvurahva";
  const objectiveId = "disc-2.journey-to-cleyra.ralvurahva-steals";
  const enemy = enemyRecords.find((entry) => entry.id === enemyId);
  const encounter = enemyEncounters.find((entry) => entry.id === encounterId);
  const warning = missables.find((entry) => entry.id === "missable.disc-2.journey-to-cleyra.ralvurahva-steals");
  const paths = itemAcquisitionPaths.filter((entry) => entry.chapterId === "disc-2.journey-to-cleyra" && entry.enemyId === enemyId && entry.method === "steal");

  assert.equal(encounter?.kind, "boss");
  assert.deepEqual(encounter?.formation, [{ enemyId, quantity: 1 }]);
  assert.equal(paths.length, expected.length);
  assert.equal(enemy?.drops.every((entry) => entry.itemId === null), true);
  assert.equal(warning?.classification.includes("recoverable-later"), true);

  for (const item of expected) {
    const path = itemAcquisitionPaths.find((entry) => entry.id === item.pathId);
    const slot = enemy?.steals.find((entry) => entry.itemId === item.itemId && entry.slot === item.slot);
    const requiredSources = new Set([...(enemy?.sourceIds ?? []), ...(encounter?.sourceIds ?? []), ...(slot?.sourceIds ?? [])]);

    assert.ok(path, `${item.pathId} exists`);
    assert.equal(path?.itemId, item.itemId);
    assert.equal(path?.method, "steal");
    assert.equal(path?.quantity, 1);
    assert.equal(path?.availability, "one-time-encounter");
    assert.equal(path?.enemyId, enemyId);
    assert.equal(path?.enemyLootSlot, item.slot);
    assert.deepEqual(path?.encounterIds, [encounterId]);
    assert.ok(path?.conditions?.includes("chance-based"));
    assert.ok(path?.conditions?.includes("can fail"));
    assert.ok(path?.walkthroughObjectiveIds?.includes(objectiveId));
    assert.ok([...requiredSources].every((sourceId) => path?.sourceIds.includes(sourceId)), `${item.pathId} includes enemy, encounter, and slot sources`);
    assert.ok(itemAcquisitionPaths.some((candidate) => candidate.itemId === item.itemId && candidate.chapterId !== "disc-2.journey-to-cleyra"), `${item.itemId} has a later recovery path`);
  }

  const step = walkthroughChapters.flatMap((chapter) => chapter.sections ?? []).flatMap((section) => section.steps ?? []).find((entry) => entry.id === "journey-cleyra-ralvurahva-steals");
  assert.match(step?.text ?? "", /Common Bone Wrist and Uncommon Mythril Fork/);
  assert.match(step?.text ?? "", /chance-based attempt can fail/);
});

test("Burmecia Beatrix steals link Common, Uncommon, and Rare slots to the one-time boss encounter", () => {
  const expected = [
    { pathId: "item-path.burmecia.phoenix-down-beatrix", itemId: "game-item.phoenix-down", slot: "common" },
    { pathId: "item-path.burmecia.beatrix-chain-plate", itemId: "game-item.chain-plate", slot: "uncommon" },
    { pathId: "item-path.burmecia.beatrix-mythril-sword", itemId: "game-item.mythril-sword", slot: "rare" },
  ];
  const enemyId = "enemy.beatrix-burmecia";
  const encounterId = "encounter.burmecia.beatrix";
  const objectiveId = "disc-1.burmecia.beatrix-steals";
  const enemy = enemyRecords.find((entry) => entry.id === enemyId);
  const encounter = enemyEncounters.find((entry) => entry.id === encounterId);
  const warning = missables.find((entry) => entry.id === "missable.disc-1.burmecia.beatrix-steals");
  const paths = itemAcquisitionPaths.filter((entry) => entry.chapterId === "disc-1.burmecia" && entry.enemyId === enemyId && entry.method === "steal");

  assert.equal(encounter?.kind, "boss");
  assert.deepEqual(encounter?.formation, [{ enemyId, quantity: 1 }]);
  assert.equal(paths.length, expected.length);
  assert.ok(warning?.recovery.includes("Phoenix Down is ordinary shop stock"));

  for (const item of expected) {
    const path = itemAcquisitionPaths.find((entry) => entry.id === item.pathId);
    const slot = enemy?.steals.find((entry) => entry.itemId === item.itemId && entry.slot === item.slot);
    const requiredSources = new Set([...(enemy?.sourceIds ?? []), ...(encounter?.sourceIds ?? []), ...(slot?.sourceIds ?? [])]);

    assert.ok(path, `${item.pathId} exists`);
    assert.equal(path?.itemId, item.itemId);
    assert.equal(path?.method, "steal");
    assert.equal(path?.quantity, 1);
    assert.equal(path?.availability, "one-time-encounter");
    assert.equal(path?.enemyId, enemyId);
    assert.equal(path?.enemyLootSlot, item.slot);
    assert.deepEqual(path?.encounterIds, [encounterId]);
    assert.ok(path?.conditions?.includes("chance-based"));
    assert.ok(path?.conditions?.includes("can fail"));
    assert.ok(path?.walkthroughObjectiveIds?.includes(objectiveId));
    assert.ok([...requiredSources].every((sourceId) => path?.sourceIds.includes(sourceId)), `${item.pathId} includes enemy, encounter, and slot sources`);
    assert.ok(itemAcquisitionPaths.some((candidate) => candidate.itemId === item.itemId && candidate.chapterId !== "disc-1.burmecia"), `${item.itemId} has a later recovery path`);
  }

  const step = walkthroughChapters.flatMap((chapter) => chapter.sections ?? []).flatMap((section) => section.steps ?? []).find((entry) => entry.id === "burmecia-beatrix-steals");
  assert.match(step?.text ?? "", /Common Phoenix Down and Uncommon Chain Plate/);
  assert.match(step?.text ?? "", /either chance-based attempt can fail/);
  assert.match(step?.text ?? "", /Rare Mythril Sword/);
});

test("Festival Zaghnol steals link the Hunt-only boss slots and source conflict", () => {
  const expected = [
    { pathId: "item-path.disc-1.lindblum.zaghnol-mythril-gloves-steal", itemId: "game-item.mythril-gloves", slot: "common" },
    { pathId: "item-path.disc-1.lindblum.zaghnol-needle-fork-steal", itemId: "game-item.needle-fork", slot: "uncommon" },
  ];
  const enemyId = "enemy.zaghnol-hunt";
  const encounterId = "encounter.lindblum.festival-zaghnol";
  const objectiveId = "disc-1.lindblum.zaghnol-steals";
  const enemy = enemyRecords.find((entry) => entry.id === enemyId);
  const encounter = enemyEncounters.find((entry) => entry.id === encounterId);
  const paths = itemAcquisitionPaths.filter((entry) => entry.chapterId === "disc-1.lindblum" && entry.enemyId === enemyId && entry.method === "steal");

  assert.equal(encounter?.kind, "boss");
  assert.deepEqual(encounter?.formation, [{ enemyId, quantity: 1 }]);
  assert.equal(paths.length, expected.length);

  for (const item of expected) {
    const path = itemAcquisitionPaths.find((entry) => entry.id === item.pathId);
    const slot = enemy?.steals.find((entry) => entry.itemId === item.itemId && entry.slot === item.slot);
    const requiredSources = new Set([...(enemy?.sourceIds ?? []), ...(encounter?.sourceIds ?? []), ...(slot?.sourceIds ?? [])]);

    assert.ok(path, `${item.pathId} exists`);
    assert.equal(path?.itemId, item.itemId);
    assert.equal(path?.method, "steal");
    assert.equal(path?.quantity, 1);
    assert.equal(path?.availability, "one-time-encounter");
    assert.equal(path?.enemyId, enemyId);
    assert.equal(path?.enemyLootSlot, item.slot);
    assert.deepEqual(path?.encounterIds, [encounterId]);
    assert.ok(path?.conditions?.includes("chance-based"));
    assert.ok(path?.conditions?.includes("Caves of Narshe's Hunt table lists no steals"));
    assert.ok(path?.walkthroughObjectiveIds?.includes(objectiveId));
    assert.ok([...requiredSources].every((sourceId) => path?.sourceIds.includes(sourceId)), `${item.pathId} includes enemy, encounter, and slot sources`);
    assert.ok(path?.sourceIds.every((sourceId) => sources.some((source) => source.id === sourceId)), `${item.pathId} has known sources`);
  }
});

test("Scarlet Hair item paths link exact solo-boss loot slots and distinguish steal chance from the Tent drop", () => {
  const expected = [
    { pathId: "item-path.disc-2.return-to-madain-sari.scarlet-hair-ether-steal", itemId: "game-item.ether", method: "steal", slot: "common", chanceBased: true },
    { pathId: "item-path.disc-2.return-to-madain-sari.scarlet-hair-poison-knuckles-steal", itemId: "game-item.poison-knuckles", method: "steal", slot: "uncommon", chanceBased: true },
    { pathId: "item-path.disc-2.return-to-madain-sari.scarlet-hair-tent-drop", itemId: "game-item.tent", method: "drop", slot: "always", chanceBased: false },
  ];
  const enemyId = "enemy.scarlet-hair";
  const encounterId = "encounter.return-madain-sari.scarlet-hair";
  const objectiveId = "disc-2.return-to-madain-sari.scarlet-hair-steals";
  const enemy = enemyRecords.find((entry) => entry.id === enemyId);
  const encounter = enemyEncounters.find((entry) => entry.id === encounterId);
  const paths = itemAcquisitionPaths.filter((entry) => entry.chapterId === "disc-2.return-to-madain-sari" && entry.enemyId === enemyId);

  assert.equal(encounter?.kind, "boss");
  assert.deepEqual(encounter?.formation, [{ enemyId, quantity: 1 }]);
  assert.equal(paths.length, expected.length);

  for (const item of expected) {
    const path = itemAcquisitionPaths.find((entry) => entry.id === item.pathId);
    const lootTable = item.method === "steal" ? enemy?.steals : enemy?.drops;
    const slot = lootTable?.find((entry) => entry.itemId === item.itemId && entry.slot === item.slot);
    const requiredSources = new Set([...(enemy?.sourceIds ?? []), ...(encounter?.sourceIds ?? []), ...(slot?.sourceIds ?? [])]);

    assert.ok(path, `${item.pathId} exists`);
    assert.equal(path?.itemId, item.itemId);
    assert.equal(path?.method, item.method);
    assert.equal(path?.quantity, 1);
    assert.equal(path?.availability, "one-time-encounter");
    assert.equal(path?.enemyId, enemyId);
    assert.equal(path?.enemyLootSlot, item.slot);
    assert.deepEqual(path?.encounterIds, [encounterId]);
    if (item.chanceBased) {
      assert.match(path?.conditions ?? "", /chance-based/);
      assert.match(path?.conditions ?? "", /can fail/);
      assert.ok(path?.walkthroughObjectiveIds?.includes(objectiveId));
    } else {
      assert.match(path?.conditions ?? "", /Always drop/);
      assert.match(path?.conditions ?? "", /defeat him/);
      assert.equal(path?.walkthroughObjectiveIds, undefined);
    }
    assert.ok([...requiredSources].every((sourceId) => path?.sourceIds.includes(sourceId)), `${item.pathId} includes enemy, encounter, and slot sources`);
    assert.ok(path?.sourceIds.every((sourceId) => sources.some((source) => source.id === sourceId)), `${item.pathId} has known sources`);
  }

  const laterPoisonKnucklesPath = itemAcquisitionPaths.find((entry) => entry.id === "item-path.disc-2.madain-sari.poison-knuckles-shop");
  assert.equal(laterPoisonKnucklesPath?.availability, "repeatable");
});

test("Alexandria boss item paths link exact slots across the Zorn/Thorn, Beatrix, Ralvuimago, and Tantarian encounters", () => {
  const zornThornEncounterId = "encounter.return-to-alexandria.zorn-thorn";
  const beatrixEncounterId = "encounter.return-to-alexandria.beatrix";
  const ralvuimagoEncounterId = "encounter.return-to-alexandria.ralvuimago";
  const tantarianEncounterIds = ["encounter.tantarian.disc-2-library", "encounter.tantarian.disc-3-library"];
  const expected = [
    { id: "item-path.disc-2.return-to-alexandria.zorn-partisan-steal", enemyId: "enemy.zorn", itemId: "game-item.partisan", method: "steal", slot: "common", encounterIds: [zornThornEncounterId], objectiveId: "disc-2.return-to-alexandria.zorn-thorn-steals" },
    { id: "item-path.disc-2.return-to-alexandria.zorn-stardust-rod-steal", enemyId: "enemy.zorn", itemId: "game-item.stardust-rod", method: "steal", slot: "uncommon", encounterIds: [zornThornEncounterId], objectiveId: "disc-2.return-to-alexandria.zorn-thorn-steals" },
    { id: "item-path.disc-2.return-to-alexandria.thorn-mythril-armlet-steal", enemyId: "enemy.thorn", itemId: "game-item.mythril-armlet", method: "steal", slot: "uncommon", encounterIds: [zornThornEncounterId], objectiveId: "disc-2.return-to-alexandria.zorn-thorn-steals" },
    { id: "item-path.disc-2.return-to-alexandria.thorn-mythril-armor", enemyId: "enemy.thorn", itemId: "game-item.mythril-armor", method: "steal", slot: "common", encounterIds: [zornThornEncounterId], objectiveId: "disc-2.return-to-alexandria.zorn-thorn-steals" },
    { id: "item-path.disc-2.return-to-alexandria.beatrix-phoenix-down-steal", enemyId: "enemy.beatrix-alexandria", itemId: "game-item.phoenix-down", method: "steal", slot: "common", encounterIds: [beatrixEncounterId], objectiveId: "disc-2.return-to-alexandria.beatrix-steals" },
    { id: "item-path.disc-2.return-to-alexandria.beatrix-ice-brand-steal", enemyId: "enemy.beatrix-alexandria", itemId: "game-item.ice-brand", method: "steal", slot: "uncommon", encounterIds: [beatrixEncounterId], objectiveId: "disc-2.return-to-alexandria.beatrix-steals" },
    { id: "item-path.disc-2.return-to-alexandria.survival-vest-beatrix-steal", enemyId: "enemy.beatrix-alexandria", itemId: "game-item.survival-vest", method: "steal", slot: "semi-rare", encounterIds: [beatrixEncounterId], objectiveId: "disc-2.return-to-alexandria.beatrix-steals" },
    { id: "item-path.disc-2.return-to-alexandria.ralvuimago-phoenix-down-steal", enemyId: "enemy.ralvuimago", itemId: "game-item.phoenix-down", method: "steal", slot: "common", encounterIds: [ralvuimagoEncounterId], objectiveId: "disc-2.return-to-alexandria.ralvuimago-steals" },
    { id: "item-path.disc-2.return-to-alexandria.ralvuimago-adaman-vest-steal", enemyId: "enemy.ralvuimago", itemId: "game-item.adaman-vest", method: "steal", slot: "uncommon", encounterIds: [ralvuimagoEncounterId], objectiveId: "disc-2.return-to-alexandria.ralvuimago-steals" },
    { id: "item-path.disc-2.return-to-alexandria.ralvuimago-oak-staff-steal", enemyId: "enemy.ralvuimago", itemId: "game-item.oak-staff", method: "steal", slot: "semi-rare", encounterIds: [ralvuimagoEncounterId], objectiveId: "disc-2.return-to-alexandria.ralvuimago-steals" },
    { id: "item-path.disc-2.return-to-alexandria.tantarian-ether-steal", enemyId: "enemy.tantarian", itemId: "game-item.ether", method: "steal", slot: "common", encounterIds: tantarianEncounterIds, objectiveId: "disc-2.return-to-alexandria.tantarian" },
    { id: "item-path.disc-2.return-to-alexandria.tantarian-elixir-steal", enemyId: "enemy.tantarian", itemId: "game-item.elixir", method: "steal", slot: "uncommon", encounterIds: tantarianEncounterIds, objectiveId: "disc-2.return-to-alexandria.tantarian" },
    { id: "item-path.disc-2.return-to-alexandria.tantarian-silver-fork-steal", enemyId: "enemy.tantarian", itemId: "game-item.silver-fork", method: "steal", slot: "semi-rare", encounterIds: tantarianEncounterIds, objectiveId: "disc-2.return-to-alexandria.tantarian" },
    { id: "item-path.disc-2.return-to-alexandria.tantarian-demons-mail-steal", enemyId: "enemy.tantarian", itemId: "game-item.demons-mail", method: "steal", slot: "rare", encounterIds: tantarianEncounterIds, objectiveId: "disc-2.return-to-alexandria.tantarian" },
    { id: "item-path.disc-2.return-to-alexandria.tantarian-running-shoes", enemyId: "enemy.tantarian", itemId: "game-item.running-shoes", method: "drop", slot: "always", encounterIds: tantarianEncounterIds, objectiveId: "disc-2.return-to-alexandria.tantarian" },
  ];
  const linkedPaths = itemAcquisitionPaths.filter((entry) => expected.some((item) => item.id === entry.id));

  assert.equal(linkedPaths.length, expected.length);

  for (const item of expected) {
    const path = itemAcquisitionPaths.find((entry) => entry.id === item.id);
    const enemy = enemyRecords.find((entry) => entry.id === item.enemyId);
    const relatedEncounters = enemyEncounters.filter((entry) => item.encounterIds.includes(entry.id));
    const lootTable = item.method === "steal" ? enemy?.steals : enemy?.drops;
    const slot = lootTable?.find((entry) => entry.itemId === item.itemId && entry.slot === item.slot);
    const requiredSources = new Set([...(enemy?.sourceIds ?? []).filter((id) => !id.startsWith("ffsky-monster-encyclopedia-")), ...relatedEncounters.flatMap((entry) => entry.sourceIds), ...(slot?.sourceIds ?? [])]);

    assert.ok(path, `${item.id} exists`);
    assert.ok(slot, `${item.id} maps to a real enemy-table slot`);
    assert.equal(path?.method, item.method);
    assert.equal(path?.itemId, item.itemId);
    assert.equal(path?.quantity, 1);
    assert.equal(path?.availability, "one-time-encounter");
    assert.equal(path?.enemyId, item.enemyId);
    assert.equal(path?.enemyLootSlot, item.slot);
    assert.deepEqual(path?.encounterIds, item.encounterIds);
    assert.ok(relatedEncounters.every((entry) => entry.kind === "boss" && entry.formation.some((member) => member.enemyId === item.enemyId)));
    if (item.method === "steal") {
      assert.match(path?.conditions ?? "", /chance-based/);
      assert.match(path?.conditions ?? "", /can fail/);
      assert.ok(path?.walkthroughObjectiveIds?.includes(item.objectiveId));
    } else {
      assert.match(path?.conditions ?? "", /Always drop/);
      assert.match(path?.conditions ?? "", /victory/);
      assert.ok(path?.walkthroughObjectiveIds?.includes(item.objectiveId));
    }
    assert.ok([...requiredSources].every((sourceId) => path?.sourceIds.includes(sourceId)), `${item.id} includes enemy, encounter, and slot sources`);
    assert.ok(path?.sourceIds.every((sourceId) => sources.some((source) => source.id === sourceId)), `${item.id} has known sources`);
  }

  const mythrilArmorPath = itemAcquisitionPaths.find((entry) => entry.id === "item-path.disc-2.return-to-alexandria.thorn-mythril-armor");
  assert.match(mythrilArmorPath?.notes ?? "", /GameFAQs Items index lists Mythril Armor as Zorn's common steal/);
  assert.match(mythrilArmorPath?.notes ?? "", /boss-specific table and independent walkthroughs/);
});

test("Ozma item paths link all four steals and four drops to the optional boss table", () => {
  const enemyId = "enemy.ozma";
  const encounterId = "encounter.final-preparations.ozma";
  const encounterIds = [encounterId];
  const expected = [
    { id: "item-path.disc-4.final-preparations.ozma-elixir-steal", itemId: "game-item.elixir", method: "steal", slot: "common", objectiveId: "disc-4.final-preparations.ozma-steals" },
    { id: "item-path.disc-4.final-preparations.ozma-robe-of-lords-steal", itemId: "game-item.robe-of-lords", method: "steal", slot: "uncommon", objectiveId: "disc-4.final-preparations.ozma-steals" },
    { id: "item-path.disc-4.final-preparations.ozma-dark-matter-semi-rare-steal", itemId: "game-item.dark-matter", method: "steal", slot: "semi-rare", objectiveId: "disc-4.final-preparations.ozma-steals" },
    { id: "item-path.disc-4.final-preparations.ozma-pumice-piece-rare-steal", itemId: "game-item.pumice-piece", method: "steal", slot: "rare", objectiveId: "disc-4.final-preparations.ozma-steals" },
    { id: "item-path.disc-4.final-preparations.ozma-pumice-drop", itemId: "game-item.pumice", method: "drop", slot: "always", objectiveIds: ["disc-4.final-preparations.ozma-defeated", "disc-4.final-preparations.ozma-rewards"] },
    { id: "item-path.disc-4.final-preparations.ozma-dark-matter-common-drop", itemId: "game-item.dark-matter", method: "drop", slot: "common", objectiveIds: ["disc-4.final-preparations.ozma-defeated"] },
    { id: "item-path.disc-4.final-preparations.ozma-dark-matter-uncommon-drop", itemId: "game-item.dark-matter", method: "drop", slot: "uncommon", objectiveIds: ["disc-4.final-preparations.ozma-defeated"] },
    { id: "item-path.disc-4.final-preparations.ozma-dark-matter-rare-drop", itemId: "game-item.dark-matter", method: "drop", slot: "rare", objectiveIds: ["disc-4.final-preparations.ozma-defeated"] },
  ];
  const enemy = enemyRecords.find((entry) => entry.id === enemyId);
  const relatedEncounters = enemyEncounters.filter((entry) => encounterIds.includes(entry.id));
  const linkedPaths = itemAcquisitionPaths.filter((entry) => expected.some((item) => item.id === entry.id));

  assert.equal(linkedPaths.length, expected.length);
  assert.equal(relatedEncounters.length, encounterIds.length);

  for (const item of expected) {
    const path = itemAcquisitionPaths.find((entry) => entry.id === item.id);
    const lootTable = item.method === "steal" ? enemy?.steals : enemy?.drops;
    const slot = lootTable?.find((entry) => entry.itemId === item.itemId && entry.slot === item.slot);
    const requiredSources = new Set([...(enemy?.sourceIds ?? []).filter((id) => !id.startsWith("ffsky-monster-encyclopedia-")), ...relatedEncounters.flatMap((entry) => entry.sourceIds), ...(slot?.sourceIds ?? [])]);

    assert.ok(path, `${item.id} exists`);
    assert.ok(slot, `${item.id} maps to a real enemy-table slot`);
    assert.equal(path?.itemId, item.itemId);
    assert.equal(path?.chapterId, "disc-4.final-preparations");
    assert.equal(path?.method, item.method);
    assert.equal(path?.quantity, 1);
    assert.equal(path?.availability, "one-time-encounter");
    assert.equal(path?.enemyId, enemyId);
    assert.equal(path?.enemyLootSlot, item.slot);
    assert.deepEqual(path?.encounterIds, encounterIds);
    assert.ok(relatedEncounters.every((entry) => entry.kind === "boss" && entry.formation.some((member) => member.enemyId === enemyId)));
    if (item.method === "steal") {
      assert.match(path?.conditions ?? "", /chance-based/);
      assert.match(path?.conditions ?? "", /can fail/);
      assert.ok(path?.walkthroughObjectiveIds?.includes(item.objectiveId));
    } else if (item.slot === "always") {
      assert.match(path?.conditions ?? "", /Always drop/);
      assert.match(path?.conditions ?? "", /victory/);
      for (const objectiveId of item.objectiveIds) assert.ok(path?.walkthroughObjectiveIds?.includes(objectiveId));
    } else {
      assert.match(path?.conditions ?? "", /conditional/);
      assert.ok(path?.walkthroughObjectiveIds?.includes(item.objectiveIds[0]));
    }
    assert.ok([...requiredSources].every((sourceId) => path?.sourceIds.includes(sourceId)), `${item.id} includes enemy, encounter, and slot sources`);
    assert.ok(path?.sourceIds.every((sourceId) => sources.some((source) => source.id === sourceId)), `${item.id} has known sources`);
  }
});

test("final-battle steal paths link Trance Kuja and Necron to their distinct loot slots", () => {
  const expected = [
    { id: "item-path.disc-4.the-final-battle.trance-kuja-ether-steal", enemyId: "enemy.trance-kuja", encounterId: "encounter.final-battle.trance-kuja", itemId: "game-item.ether", slot: "common", rate: "100%", objectiveIds: ["disc-4.the-final-battle.trance-kuja-steals"] },
    { id: "item-path.disc-4.the-final-battle.trance-kuja-white-robe-steal", enemyId: "enemy.trance-kuja", encounterId: "encounter.final-battle.trance-kuja", itemId: "game-item.white-robe", slot: "uncommon", rate: "25%", objectiveIds: ["disc-4.the-final-battle.trance-kuja-steals"] },
    { id: "item-path.disc-4.the-final-battle.rebirth-ring-trance-kuja-steal", enemyId: "enemy.trance-kuja", encounterId: "encounter.final-battle.trance-kuja", itemId: "game-item.rebirth-ring", slot: "rare", rate: "0.39%", objectiveIds: ["disc-4.the-final-battle.trance-kuja-steals"] },
    { id: "item-path.disc-4.the-final-battle.necron-elixir-common-steal", enemyId: "enemy.necron", encounterId: "encounter.final-battle.necron", itemId: "game-item.elixir", slot: "common", rate: "100%", objectiveIds: ["disc-4.the-final-battle.necron-steals", "disc-4.memoria.deathguise-steals"] },
    { id: "item-path.disc-4.the-final-battle.necron-elixir-uncommon-steal", enemyId: "enemy.necron", encounterId: "encounter.final-battle.necron", itemId: "game-item.elixir", slot: "uncommon", rate: "25%", objectiveIds: ["disc-4.the-final-battle.necron-steals"] },
    { id: "item-path.disc-4.the-final-battle.necron-elixir-semi-rare-steal", enemyId: "enemy.necron", encounterId: "encounter.final-battle.necron", itemId: "game-item.elixir", slot: "semi-rare", rate: "6.25%", objectiveIds: ["disc-4.the-final-battle.necron-steals"] },
    { id: "item-path.disc-4.the-final-battle.necron-elixir-rare-steal", enemyId: "enemy.necron", encounterId: "encounter.final-battle.necron", itemId: "game-item.elixir", slot: "rare", rate: "0.39%", objectiveIds: ["disc-4.the-final-battle.necron-steals"] },
  ];

  for (const item of expected) {
    const path = itemAcquisitionPaths.find((entry) => entry.id === item.id);
    const enemy = enemyRecords.find((entry) => entry.id === item.enemyId);
    const encounter = enemyEncounters.find((entry) => entry.id === item.encounterId);
    const slot = enemy?.steals.find((entry) => entry.itemId === item.itemId && entry.slot === item.slot);
    const requiredSources = new Set([...(enemy?.sourceIds ?? []).filter((id) => !id.startsWith("ffsky-monster-encyclopedia-")), ...(encounter?.sourceIds ?? []), ...(slot?.sourceIds ?? [])]);

    assert.ok(path, `${item.id} exists`);
    assert.ok(slot, `${item.id} maps to a real steal slot`);
    assert.equal(path?.itemId, item.itemId);
    assert.equal(path?.chapterId, "disc-4.the-final-battle");
    assert.equal(path?.method, "steal");
    assert.equal(path?.quantity, 1);
    assert.equal(path?.availability, "one-time-encounter");
    assert.equal(path?.enemyId, item.enemyId);
    assert.equal(path?.enemyLootSlot, item.slot);
    assert.deepEqual(path?.encounterIds, [item.encounterId]);
    assert.equal(encounter?.kind, "boss");
    assert.ok(encounter?.formation.some((member) => member.enemyId === item.enemyId));
    assert.ok(item.objectiveIds.every((objectiveId) => path?.walkthroughObjectiveIds?.includes(objectiveId)));
    assert.match(path?.conditions ?? "", new RegExp(item.rate.replace("%", "\\%")));
    assert.ok([...requiredSources].every((sourceId) => path?.sourceIds.includes(sourceId)), `${item.id} includes enemy, encounter, and slot sources`);
    assert.ok(path?.sourceIds.includes("opatil-steal-list"));
    assert.ok(path?.sourceIds.every((sourceId) => sources.some((source) => source.id === sourceId)));
    if (item.enemyId === "enemy.necron") {
      assert.ok(path?.sourceIds.includes("gamefaqs-final-battle-79143"));
      assert.match(path?.conditions ?? path?.notes ?? "", /Jegged/);
    }
  }
});

test("Hades item paths link all steal and drop slots without collapsing its three Elixir outcomes", () => {
  const enemyId = "enemy.hades";
  const encounterId = "encounter.memoria.hades";
  const expected = [
    { id: "item-path.disc-4.memoria.hades-reflect-ring-steal", itemId: "game-item.reflect-ring", method: "steal", slot: "common", rate: "100%", objectiveIds: ["disc-4.memoria.hades-steals"] },
    { id: "item-path.disc-4.memoria.hades-running-shoes-steal", itemId: "game-item.running-shoes", method: "steal", slot: "uncommon", rate: "25%", objectiveIds: ["disc-4.memoria.hades-steals", "disc-4.return-to-gaia.updated-shops"] },
    { id: "item-path.disc-4.memoria.hades-battle-boots-steal", itemId: "game-item.battle-boots", method: "steal", slot: "semi-rare", rate: "6.25%", objectiveIds: ["disc-4.memoria.hades-steals"] },
    { id: "item-path.disc-4.memoria.hades-robe-of-lords-steal", itemId: "game-item.robe-of-lords", method: "steal", slot: "rare", rate: "0.39%", objectiveIds: ["disc-4.memoria.hades-steals"] },
    { id: "item-path.disc-4.memoria.hades-wing-edge-drop", itemId: "game-item.wing-edge", method: "drop", slot: "always", objectiveIds: ["disc-4.memoria.hades"] },
    { id: "item-path.disc-4.memoria.hades-elixir-drop", itemId: "game-item.elixir", method: "drop", slot: "common", objectiveIds: ["disc-4.memoria.hades", "disc-4.memoria.deathguise-steals"] },
    { id: "item-path.disc-4.memoria.hades-elixir-uncommon-drop", itemId: "game-item.elixir", method: "drop", slot: "uncommon", objectiveIds: ["disc-4.memoria.hades", "disc-4.memoria.deathguise-steals"] },
    { id: "item-path.disc-4.memoria.hades-elixir-rare-drop", itemId: "game-item.elixir", method: "drop", slot: "rare", objectiveIds: ["disc-4.memoria.hades", "disc-4.memoria.deathguise-steals"] },
  ];
  const enemy = enemyRecords.find((entry) => entry.id === enemyId);
  const encounter = enemyEncounters.find((entry) => entry.id === encounterId);
  const linkedPaths = itemAcquisitionPaths.filter((entry) => expected.some((item) => item.id === entry.id));

  assert.equal(linkedPaths.length, expected.length);
  assert.equal(encounter?.kind, "boss");
  assert.deepEqual(encounter?.formation, [{ enemyId, quantity: 1 }]);

  for (const item of expected) {
    const path = itemAcquisitionPaths.find((entry) => entry.id === item.id);
    const lootTable = item.method === "steal" ? enemy?.steals : enemy?.drops;
    const slot = lootTable?.find((entry) => entry.itemId === item.itemId && entry.slot === item.slot);
    const requiredSources = new Set([...(encounter?.sourceIds ?? []), ...(slot?.sourceIds ?? [])]);

    assert.ok(path, `${item.id} exists`);
    assert.ok(slot, `${item.id} maps to a real loot slot`);
    assert.equal(path?.itemId, item.itemId);
    assert.equal(path?.chapterId, "disc-4.memoria");
    assert.equal(path?.method, item.method);
    assert.equal(path?.quantity, 1);
    assert.equal(path?.availability, "one-time-encounter");
    assert.equal(path?.enemyId, enemyId);
    assert.equal(path?.enemyLootSlot, item.slot);
    assert.deepEqual(path?.encounterIds, [encounterId]);
    assert.ok(item.objectiveIds.every((objectiveId) => path?.walkthroughObjectiveIds?.includes(objectiveId)));
    if (item.method === "steal") {
      assert.match(path?.conditions ?? "", new RegExp(item.rate.replace("%", "\\%")));
      assert.ok(path?.sourceIds.includes("opatil-steal-list"));
    } else if (item.slot === "always") {
      assert.match(path?.conditions ?? "", /Always drop/);
      assert.match(path?.conditions ?? "", /victory/);
    } else {
      assert.match(path?.conditions ?? "", /conditional/);
      assert.match(path?.notes ?? "", /do not assert three guaranteed Elixirs/);
    }
    assert.ok([...requiredSources].every((sourceId) => path?.sourceIds.includes(sourceId)), `${item.id} includes encounter and slot sources`);
    assert.ok(path?.sourceIds.includes("cavesofnarshe-hades"), `${item.id} includes Caves of Narshe ordered slot evidence`);
    assert.equal(path?.sourceIds.includes("ffonline-hades-optional-boss"), false, `${item.id} keeps stats-only Final Fantasy Online off loot paths`);
    assert.ok(path?.sourceIds.every((sourceId) => sources.some((source) => source.id === sourceId)), `${item.id} has known sources`);
  }
});

test("Memoria Tiamat item paths link its seven item-bearing boss slots and retain source-reported rates", () => {
  const enemyId = "enemy.tiamat-memoria";
  const encounterId = "encounter.memoria.tiamat";
  const expected = [
    { id: "item-path.disc-4.memoria.tiamat-blood-sword-steal", itemId: "game-item.blood-sword", method: "steal", slot: "common", rate: "100%" },
    { id: "item-path.disc-4.memoria.tiamat-feather-boots-steal", itemId: "game-item.feather-boots", method: "steal", slot: "uncommon", rate: "25%" },
    { id: "item-path.disc-4.memoria.tiamat-grand-helm-steal", itemId: "game-item.grand-helm", method: "steal", slot: "rare", rate: "0.39%" },
    { id: "item-path.disc-4.memoria.tiamat-wing-edge-drop", itemId: "game-item.wing-edge", method: "drop", slot: "always" },
    { id: "item-path.disc-4.memoria.tiamat-phoenix-down-drop", itemId: "game-item.phoenix-down", method: "drop", slot: "common", rate: "37.5%" },
    { id: "item-path.disc-4.memoria.tiamat-ether-drop", itemId: "game-item.ether", method: "drop", slot: "uncommon", rate: "12.5%" },
    { id: "item-path.disc-4.memoria.tiamat-elixir-drop", itemId: "game-item.elixir", method: "drop", slot: "rare", rate: "0.39%" },
  ];
  const enemy = enemyRecords.find((entry) => entry.id === enemyId);
  const encounter = enemyEncounters.find((entry) => entry.id === encounterId);
  const linkedPaths = itemAcquisitionPaths.filter((entry) => expected.some((item) => item.id === entry.id));

  assert.equal(linkedPaths.length, expected.length);
  assert.equal(encounter?.kind, "boss");
  assert.deepEqual(encounter?.formation, [{ enemyId, quantity: 1 }]);

  for (const item of expected) {
    const path = itemAcquisitionPaths.find((entry) => entry.id === item.id);
    const lootTable = item.method === "steal" ? enemy?.steals : enemy?.drops;
    const slot = lootTable?.find((entry) => entry.itemId === item.itemId && entry.slot === item.slot);
    const requiredSources = new Set([...(enemy?.sourceIds ?? []).filter((id) => id !== "opatil-steal-list" && id !== "opatil-drop-list"), ...(encounter?.sourceIds ?? []), ...(slot?.sourceIds ?? [])]);

    assert.ok(path, `${item.id} exists`);
    assert.ok(slot, `${item.id} maps to a real loot slot`);
    assert.equal(path?.itemId, item.itemId);
    assert.equal(path?.chapterId, "disc-4.memoria");
    assert.equal(path?.method, item.method);
    assert.equal(path?.quantity, 1);
    assert.equal(path?.availability, "one-time-encounter");
    assert.equal(path?.enemyId, enemyId);
    assert.equal(path?.enemyLootSlot, item.slot);
    assert.deepEqual(path?.encounterIds, [encounterId]);
    assert.ok(path?.walkthroughObjectiveIds?.includes("disc-4.memoria.tiamat-steals"));
    if (item.method === "steal") {
      assert.match(path?.conditions ?? "", new RegExp(item.rate.replace("%", "\\%")));
      assert.match(path?.conditions ?? "", /source-reported/);
      assert.ok(path?.sourceIds.includes("opatil-steal-list"));
    } else if (item.slot === "always") {
      assert.match(path?.conditions ?? "", /Always slot/);
      assert.match(path?.conditions ?? "", /victory/);
      assert.ok(path?.sourceIds.includes("opatil-drop-list"));
    } else {
      assert.match(path?.conditions ?? "", /conditional/);
      assert.match(path?.conditions ?? "", new RegExp(item.rate.replace("%", "\\%")));
      assert.match(path?.notes ?? "", /source-reported, not release-verified/);
      assert.match(path?.conditions ?? "", /not guaranteed/);
    }
    assert.ok([...requiredSources].every((sourceId) => path?.sourceIds.includes(sourceId)), `${item.id} includes enemy, encounter, and slot sources`);
    assert.ok(path?.sourceIds.every((sourceId) => sources.some((source) => source.id === sourceId)), `${item.id} has known sources`);
  }
  assert.match(itemAcquisitionPaths.find((entry) => entry.id === expected[2].id)?.notes ?? "", /Rare.*Very Rare/);
});

test("Memoria Maliris item paths link all seven boss slots and preserve Masamune's rarity disagreement", () => {
  const enemyId = "enemy.maliris";
  const encounterId = "encounter.memoria.maliris";
  const expected = [
    { id: "item-path.disc-4.memoria.maliris-genji-armor-steal", itemId: "game-item.genji-armor", method: "steal", slot: "common", rate: "100%" },
    { id: "item-path.disc-4.memoria.maliris-ultima-sword-steal", itemId: "game-item.ultima-sword", method: "steal", slot: "uncommon", rate: "25%" },
    { id: "item-path.disc-4.memoria.maliris-masamune-steal", itemId: "game-item.masamune", method: "steal", slot: "semi-rare", rate: "6.25%" },
    { id: "item-path.disc-4.memoria.maliris-phoenix-pinion-drop", itemId: "game-item.phoenix-pinion", method: "drop", slot: "always" },
    { id: "item-path.disc-4.memoria.maliris-phoenix-down-drop", itemId: "game-item.phoenix-down", method: "drop", slot: "common", rate: "37.5%" },
    { id: "item-path.disc-4.memoria.maliris-ether-drop", itemId: "game-item.ether", method: "drop", slot: "uncommon", rate: "12.5%" },
    { id: "item-path.disc-4.memoria.maliris-elixir-drop", itemId: "game-item.elixir", method: "drop", slot: "rare", rate: "0.39%" },
  ];
  const enemy = enemyRecords.find((entry) => entry.id === enemyId);
  const encounter = enemyEncounters.find((entry) => entry.id === encounterId);
  const linkedPaths = itemAcquisitionPaths.filter((entry) => expected.some((item) => item.id === entry.id));

  assert.equal(linkedPaths.length, expected.length);
  assert.equal(encounter?.kind, "boss");
  assert.deepEqual(encounter?.formation, [{ enemyId, quantity: 1 }]);

  for (const item of expected) {
    const path = itemAcquisitionPaths.find((entry) => entry.id === item.id);
    const lootTable = item.method === "steal" ? enemy?.steals : enemy?.drops;
    const slot = lootTable?.find((entry) => entry.itemId === item.itemId && entry.slot === item.slot);
    const requiredSources = new Set([...(enemy?.sourceIds ?? []).filter((id) => id !== "opatil-steal-list" && id !== "opatil-drop-list"), ...(encounter?.sourceIds ?? []), ...(slot?.sourceIds ?? [])]);

    assert.ok(path, `${item.id} exists`);
    assert.ok(slot, `${item.id} maps to a real loot slot`);
    assert.equal(path?.itemId, item.itemId);
    assert.equal(path?.chapterId, "disc-4.memoria");
    assert.equal(path?.method, item.method);
    assert.equal(path?.quantity, 1);
    assert.equal(path?.availability, "one-time-encounter");
    assert.equal(path?.enemyId, enemyId);
    assert.equal(path?.enemyLootSlot, item.slot);
    assert.deepEqual(path?.encounterIds, [encounterId]);
    assert.ok(path?.walkthroughObjectiveIds?.includes("disc-4.memoria.maliris-steals"));
    if (item.method === "steal") {
      assert.match(path?.conditions ?? "", new RegExp(item.rate.replace("%", "\\%")));
      assert.match(path?.conditions ?? "", /source-reported/);
      assert.ok(path?.sourceIds.includes("opatil-steal-list"));
    } else if (item.slot === "always") {
      assert.match(path?.conditions ?? "", /Always/);
      assert.match(path?.conditions ?? "", /victory/);
      assert.ok(path?.sourceIds.includes("opatil-drop-list"));
    } else {
      assert.match(path?.conditions ?? "", /conditional/);
      assert.match(path?.conditions ?? "", new RegExp(item.rate.replace("%", "\\%")));
      assert.match(path?.notes ?? "", /source-reported, not release-verified/);
      assert.match(path?.conditions ?? "", /not guaranteed/);
    }
    assert.ok([...requiredSources].every((sourceId) => path?.sourceIds.includes(sourceId)), `${item.id} includes enemy, encounter, and slot sources`);
    assert.ok(path?.sourceIds.every((sourceId) => sources.some((source) => source.id === sourceId)), `${item.id} has known sources`);
  }
  assert.match(itemAcquisitionPaths.find((entry) => entry.id === expected[2].id)?.notes ?? "", /Semi-Rare.*Rare/);
});

test("Memoria Lich item paths link all seven boss slots and preserve Black Robe's rarity disagreement", () => {
  const enemyId = "enemy.lich-memoria";
  const encounterId = "encounter.memoria.lich";
  const expected = [
    { id: "item-path.disc-4.memoria.lich-genji-gloves-steal", itemId: "game-item.genji-gloves", method: "steal", slot: "common", rate: "100%" },
    { id: "item-path.disc-4.memoria.lich-sirens-flute-steal", itemId: "game-item.sirens-flute", method: "steal", slot: "uncommon", rate: "25%" },
    { id: "item-path.disc-4.memoria.lich-black-robe-steal", itemId: "game-item.black-robe", method: "steal", slot: "semi-rare", rate: "6.25%" },
    { id: "item-path.disc-4.memoria.lich-phoenix-pinion-drop", itemId: "game-item.phoenix-pinion", method: "drop", slot: "always" },
    { id: "item-path.disc-4.memoria.lich-phoenix-down-drop", itemId: "game-item.phoenix-down", method: "drop", slot: "common", rate: "37.5%" },
    { id: "item-path.disc-4.memoria.lich-ether-drop", itemId: "game-item.ether", method: "drop", slot: "uncommon", rate: "12.5%" },
    { id: "item-path.disc-4.memoria.lich-elixir-drop", itemId: "game-item.elixir", method: "drop", slot: "rare", rate: "0.39%" },
  ];
  const enemy = enemyRecords.find((entry) => entry.id === enemyId);
  const encounter = enemyEncounters.find((entry) => entry.id === encounterId);
  const linkedPaths = itemAcquisitionPaths.filter((entry) => expected.some((item) => item.id === entry.id));

  assert.equal(linkedPaths.length, expected.length);
  assert.equal(encounter?.kind, "boss");
  assert.deepEqual(encounter?.formation, [{ enemyId, quantity: 1 }]);

  for (const item of expected) {
    const path = itemAcquisitionPaths.find((entry) => entry.id === item.id);
    const lootTable = item.method === "steal" ? enemy?.steals : enemy?.drops;
    const slot = lootTable?.find((entry) => entry.itemId === item.itemId && entry.slot === item.slot);
    const requiredSources = new Set([...(enemy?.sourceIds ?? []).filter((id) => id !== "opatil-steal-list" && id !== "opatil-drop-list"), ...(encounter?.sourceIds ?? []), ...(slot?.sourceIds ?? [])]);

    assert.ok(path, `${item.id} exists`);
    assert.ok(slot, `${item.id} maps to a real loot slot`);
    assert.equal(path?.itemId, item.itemId);
    assert.equal(path?.chapterId, "disc-4.memoria");
    assert.equal(path?.method, item.method);
    assert.equal(path?.quantity, 1);
    assert.equal(path?.availability, "one-time-encounter");
    assert.equal(path?.enemyId, enemyId);
    assert.equal(path?.enemyLootSlot, item.slot);
    assert.deepEqual(path?.encounterIds, [encounterId]);
    assert.ok(path?.walkthroughObjectiveIds?.includes("disc-4.memoria.lich-steals"));
    if (item.method === "steal") {
      assert.match(path?.conditions ?? "", new RegExp(item.rate.replace("%", "\\%")));
      assert.match(path?.conditions ?? "", /source-reported/);
      assert.ok(path?.sourceIds.includes("opatil-steal-list"));
    } else if (item.slot === "always") {
      assert.match(path?.conditions ?? "", /Always/);
      assert.match(path?.conditions ?? "", /victory/);
      assert.ok(path?.sourceIds.includes("opatil-drop-list"));
    } else {
      assert.match(path?.conditions ?? "", /conditional/);
      assert.match(path?.conditions ?? "", new RegExp(item.rate.replace("%", "\\%")));
      assert.match(path?.notes ?? "", /source-reported, not release-verified/);
      assert.match(path?.conditions ?? "", /not guaranteed/);
    }
    assert.ok([...requiredSources].every((sourceId) => path?.sourceIds.includes(sourceId)), `${item.id} includes enemy, encounter, and slot sources`);
    assert.ok(path?.sourceIds.every((sourceId) => sources.some((source) => source.id === sourceId)), `${item.id} has known sources`);
  }
  assert.match(itemAcquisitionPaths.find((entry) => entry.id === expected[2].id)?.notes ?? "", /Semi-Rare.*Rare/);
});

test("Memoria Deathguise item paths link all seven boss slots and preserve rate and rarity differences", () => {
  const enemyId = "enemy.deathguise";
  const encounterId = "encounter.memoria.deathguise";
  const expected = [
    { id: "item-path.disc-4.memoria.deathguise-elixir-steal", itemId: "game-item.elixir", method: "steal", slot: "common", rate: "100%", comparison: "70%", objectiveId: "disc-4.memoria.deathguise-steals" },
    { id: "item-path.disc-4.memoria.deathguise-black-belt-steal", itemId: "game-item.black-belt", method: "steal", slot: "uncommon", rate: "25%", comparison: "23%", objectiveId: "disc-4.memoria.deathguise-steals" },
    { id: "item-path.disc-4.memoria.deathguise-duel-claws-steal", itemId: "game-item.duel-claws", method: "steal", slot: "rare", rate: "0.39%", comparison: "0.4%", objectiveId: "disc-4.memoria.deathguise-steals" },
    { id: "item-path.disc-4.memoria.deathguise-wing-edge-drop", itemId: "game-item.wing-edge", method: "drop", slot: "always", objectiveId: "disc-4.memoria.deathguise" },
    { id: "item-path.disc-4.memoria.deathguise-phoenix-down-drop", itemId: "game-item.phoenix-down", method: "drop", slot: "common", rate: "37.5%", label: "Uncommon", objectiveId: "disc-4.memoria.deathguise" },
    { id: "item-path.disc-4.memoria.deathguise-ether-drop", itemId: "game-item.ether", method: "drop", slot: "uncommon", rate: "12.5%", label: "Rare", objectiveId: "disc-4.memoria.deathguise" },
    { id: "item-path.disc-4.memoria.deathguise-elixir-drop", itemId: "game-item.elixir", method: "drop", slot: "rare", rate: "0.39%", comparison: "0.4%", label: "Very Rare", objectiveId: "disc-4.memoria.deathguise" },
  ];
  const enemy = enemyRecords.find((entry) => entry.id === enemyId);
  const encounter = enemyEncounters.find((entry) => entry.id === encounterId);
  const linkedPaths = itemAcquisitionPaths.filter((entry) => expected.some((item) => item.id === entry.id));

  assert.equal(linkedPaths.length, expected.length);
  assert.equal(encounter?.kind, "boss");
  assert.deepEqual(encounter?.formation, [{ enemyId, quantity: 1 }]);

  for (const item of expected) {
    const path = itemAcquisitionPaths.find((entry) => entry.id === item.id);
    const lootTable = item.method === "steal" ? enemy?.steals : enemy?.drops;
    const slot = lootTable?.find((entry) => entry.itemId === item.itemId && entry.slot === item.slot);
    const requiredSources = new Set([...(encounter?.sourceIds ?? []), ...(slot?.sourceIds ?? [])]);

    assert.ok(path, `${item.id} exists`);
    assert.ok(slot, `${item.id} maps to a real loot slot`);
    assert.equal(path?.itemId, item.itemId);
    assert.equal(path?.chapterId, "disc-4.memoria");
    assert.equal(path?.method, item.method);
    assert.equal(path?.quantity, 1);
    assert.equal(path?.availability, "one-time-encounter");
    assert.equal(path?.enemyId, enemyId);
    assert.equal(path?.enemyLootSlot, item.slot);
    assert.deepEqual(path?.encounterIds, [encounterId]);
    assert.ok(path?.walkthroughObjectiveIds?.includes(item.objectiveId));
    if (item.method === "steal") {
      assert.match(path?.conditions ?? "", new RegExp(item.rate.replace("%", "\\%")));
      assert.match(path?.conditions ?? "", new RegExp(item.comparison.replace("%", "\\%")));
      assert.match(path?.conditions ?? "", /source-reported/);
      assert.match(path?.conditions ?? "", /per connected steal/);
      assert.ok(path?.sourceIds.includes("opatil-steal-list"));
    } else if (item.slot === "always") {
      assert.match(path?.conditions ?? "", /Always/);
      assert.match(path?.conditions ?? "", /victory/);
      assert.ok(path?.sourceIds.includes("opatil-drop-list"));
    } else {
      assert.match(path?.conditions ?? "", /conditional/);
      assert.match(path?.conditions ?? "", new RegExp(item.rate.replace("%", "\\%")));
      assert.match(path?.notes ?? "", /source-reported, not release-verified/);
      assert.match(path?.conditions ?? "", /not guaranteed/);
      assert.match(path?.notes ?? "", new RegExp(item.label));
      if (item.comparison) assert.match(path?.notes ?? "", new RegExp(item.comparison.replace("%", "\\%")));
    }
    assert.ok([...requiredSources].every((sourceId) => path?.sourceIds.includes(sourceId)), `${item.id} includes enemy, encounter, and slot sources`);
    assert.ok(path?.sourceIds.every((sourceId) => sources.some((source) => source.id === sourceId)), `${item.id} has known sources`);
  }
  assert.match(itemAcquisitionPaths.find((entry) => entry.id === expected[2].id)?.notes ?? "", /Rare.*Very Rare/);
});

test("item inventory targets preserve the source quantity they represent", () => {
  const target = (id) => sourceInventoryTargets.find((entry) => entry.id === id);
  const steepledHatEndInventory = target("item-target.disc-4.final-preparations.steepled-hat-end-inventory-7");
  const steepledHatBuy = target("item-target.disc-4.final-preparations.steepled-hat-buy-column-total-10");
  const airRacketPurchase = target("item-target.disc-2.treno.air-racket");
  const silverGlovesCheckpoint = target("item-target.disc-2.journey-to-treno.silver-gloves");
  const disc3CheckpointTargets = sourceInventoryTargets.filter((entry) => entry.id.startsWith("item-target.disc-3.preparing-to-leave."));

  assert.equal(steepledHatEndInventory?.targetQuantity, 7);
  assert.equal(steepledHatEndInventory?.basis, "end-inventory");
  assert.equal(steepledHatBuy?.targetQuantity, 10);
  assert.equal(steepledHatBuy?.basis, "buy-column-total");
  assert.equal(airRacketPurchase?.basis, "checkpoint-total");
  assert.match(airRacketPurchase?.interpretation ?? "", /at least five Air Rackets in inventory/);
  assert.equal(silverGlovesCheckpoint?.basis, "checkpoint-total");
  assert.equal(disc3CheckpointTargets.length, 24);
  assert.ok(disc3CheckpointTargets.every((entry) => entry.basis === "checkpoint-total"));
  assert.ok(sourceInventoryTargets.every((entry) => entry.basis !== "end-inventory" || entry.id.includes("end-inventory")));
  assert.ok(sourceInventoryTargets.every((entry) => entry.basis !== "route-need" || /\bNeed \d+\b/.test(entry.interpretation)));
  assert.ok(sourceInventoryTargets.some((entry) => entry.basis === "buy-column-total"));
  assert.ok(!sourceInventoryTargets.some((entry) => entry.id === "item-target.disc-4.final-preparations.steepled-hat-end-inventory-7-buy"));
});

test("GameFAQs Items equipment targets cover its numeric end-inventory rows without merging checkpoint totals", () => {
  const gameFaqsEquipment = gameItems.filter((item) => item.category === "equipment" && item.sourceIds.includes("gamefaqs-items-71891"));
  const gameFaqsEndTargets = sourceInventoryTargets.filter((target) => target.basis === "end-inventory" && target.sourceIds.includes("gamefaqs-items-71891"));
  const target = (id) => sourceInventoryTargets.find((entry) => entry.id === id);
  const excludedSlugs = ["aloha-t-shirt", "amethyst", "ancient-aroma", "aquamarine", "dark-hat", "diamond", "garnet", "lapis-lazuli", "maiden-prayer", "mantra-band", "maximillian", "moonstone", "opal", "pearl-armlet", "peridot", "pinwheel", "rising-sun", "ruby", "sandals", "sapphire", "straw-hat", "topaz", "wing-edge"];
  const asuraTargets = sourceInventoryTargets.filter((entry) => entry.itemId === "game-item.asuras-rod" && entry.sourceIds.includes("gamefaqs-items-71891"));
  const uncovered = gameFaqsEquipment
    .filter((item) => !gameFaqsEndTargets.some((entry) => entry.itemId === item.id))
    .map((item) => item.id.replace("game-item.", ""))
    .sort();

  assert.equal(gameFaqsEquipment.length, 210);
  assert.equal(new Set(gameFaqsEndTargets.map((entry) => entry.itemId).filter((itemId) => gameFaqsEquipment.some((item) => item.id === itemId))).size, 187);
  assert.deepEqual(uncovered, excludedSlugs.sort());
  assert.equal(asuraTargets.find((entry) => entry.basis === "end-inventory")?.targetQuantity, 2);
  assert.equal(asuraTargets.find((entry) => entry.basis === "buy-column-total")?.targetQuantity, 2);

  const airRacketEnd = target("item-target.disc-4.final-preparations.air-racket-end-inventory-3");
  const airRacketBuy = target("item-target.disc-4.final-preparations.air-racket-buy-column-total-5");
  const airRacketCheckpoint = target("item-target.disc-2.treno.air-racket");
  const pearlRougeEnd = target("item-target.disc-4.final-preparations.pearl-rouge-end-inventory-4");
  const ribbonEnd = target("item-target.disc-4.return-to-gaia.ribbon-end-inventory-4");
  const robeOfLordsBuy = target("item-target.disc-4.final-preparations.robe-of-lords-buy-column-total-1");
  const zorlinPurchase = target("item-target.disc-3.portal-to-another-world.zorlin-shape");

  assert.equal(airRacketEnd?.targetQuantity, 3);
  assert.equal(airRacketBuy?.targetQuantity, 5);
  assert.equal(airRacketCheckpoint?.basis, "checkpoint-total");
  assert.equal(pearlRougeEnd?.targetQuantity, 4);
  assert.match(pearlRougeEnd?.interpretation ?? "", /Buy\/Synth column is 0/);
  assert.match(ribbonEnd?.interpretation ?? "", /Buy\/Synth as N\/A/);
  assert.ok(robeOfLordsBuy?.interpretation.includes("ten Gaia Gears"));
  assert.equal(zorlinPurchase?.targetQuantity, 9);
  assert.equal(zorlinPurchase?.basis, "purchase-recommendation");
});

test("Excalibur II unique-item maxima use a separate optional challenge basis", () => {
  const challengeTargets = sourceInventoryTargets.filter((entry) => entry.basis === "challenge-maximum");
  const gameFaqsExcaliburTarget = sourceInventoryTargets.find((entry) => entry.id === "item-target.disc-4.final-preparations.excalibur-ii-end-inventory-1");

  assert.equal(challengeTargets.length, 15);
  assert.ok(challengeTargets.every((entry) => entry.id.startsWith("item-target.disc-4.final-preparations.excalibur-ii-") && entry.sourceIds.includes("gamefaqs-perfect-game-41181")));
  assert.ok(challengeTargets.every((entry) => /optional source-specific challenge target is not a universal completion requirement/i.test(entry.interpretation)));
  assert.equal(gameFaqsExcaliburTarget?.basis, "end-inventory");
});

test("Cleyra's Magician Shoes and rubbish-pit chests have separate item paths", () => {
  const magicianShoes = itemAcquisitionPaths.filter((path) => path.itemId === "game-item.magician-shoes" && path.chapterId === "disc-2.cleyra");
  const silkRobe = itemAcquisitionPaths.find((path) => path.id === "item-path.disc-2.cleyra.rubbish-pit-silk-robe");
  const secondShoes = magicianShoes.find((path) => path.id === "item-path.disc-2.cleyra.rubbish-pit-magician-shoes");

  assert.ok(gameItems.some((item) => item.id === "game-item.magician-shoes"));
  assert.ok(gameItems.some((item) => item.id === "game-item.silk-robe"));
  assert.equal(magicianShoes.length, 2);
  assert.equal(magicianShoes.reduce((total, path) => total + path.quantity, 0), 2);
  assert.ok(magicianShoes.some((path) => path.id === "item-path.disc-2.cleyra.trunk-magician-shoes"));
  assert.ok(silkRobe);
  assert.ok(secondShoes);

  for (const path of [silkRobe, secondShoes]) {
    assert.equal(path.availability, "limited-window");
    assert.equal(path.recommendedBeforeChapterId, "disc-2.cleyra");
    assert.match(path.conditions ?? "", /No Yummy-Yummies! and There A Mushroom!/);
    assert.ok(path.walkthroughObjectiveIds?.includes("disc-2.cleyra.rubbish-pit-chests"));
    assert.ok(path.walkthroughObjectiveIds?.includes("disc-2.cleyra.treasure-sweep"));
    for (const sourceId of ["gamefaqs-cleyra-71891", "gamerguides-cleyra", "elitegrindlab-cleyra"]) {
      assert.ok(path.sourceIds.includes(sourceId), `${path.id} is missing ${sourceId}`);
      assert.ok(sources.some((source) => source.id === sourceId), `unknown source ${sourceId}`);
    }
  }

  const abilityUp = equipmentAbilityClaims.find((claim) => claim.id === "item-ability.silk-robe.ability-up");
  assert.equal(abilityUp?.itemId, "game-item.silk-robe");
  assert.equal(abilityUp?.abilityName, "Ability Up");
  assert.match(silkRobe?.notes ?? "", /nine-frog reward and Silk Shirt \+ Bandana synthesis/);
  assert.ok(abilityUp?.sourceIds.includes("cavesofnarshe-ff9-robes"));
  assert.ok(objectives.some((objective) => objective.id === "disc-2.cleyra.rubbish-pit-chests"));
  assert.ok(itemCatalogCoverage.chapterIds.includes("disc-2.cleyra"));
  assert.ok(walkthroughChapters.some((chapter) => chapter.areaId === "disc-2.cleyra"));
});

test("Soft acquisition paths include repeatable shops and late-game recovery routes", () => {
  const softPaths = itemAcquisitionPaths.filter((path) => path.itemId === "game-item.soft");
  const shops = [
    ["item-path.burmecia.soft-atla-mogshop", "burmecia.atla-mogshop", "mogshop"],
    ["item-path.disc-2.treno.soft-item-shop", "treno.item-shop", "shop"],
    ["item-path.disc-2.outer-continent.soft-black-mage-village-shop", "black-mage-village.item-shop", "shop"],
    ["item-path.disc-3.on-the-high-seas.soft-alexandria-shop", "alexandria.item-shop.disc-3-4", "shop"],
  ];

  assert.equal(softPaths.length, 47);
  const trenoCatoblepasSoft = softPaths.find((entry) => entry.id === "item-path.disc-3.card-tournament.treno-catoblepas-soft-common-steal");
  assert.equal(trenoCatoblepasSoft?.availability, "one-time-encounter");
  assert.equal(trenoCatoblepasSoft?.enemyId, "enemy.catoblepas-treno-arena");
  assert.ok(gameItems.find((item) => item.id === "game-item.soft")?.sourceIds.includes("gamefaqs-shops-71891"));
  assert.ok(gameItems.find((item) => item.id === "game-item.soft")?.sourceIds.includes("game8-lindblum-post-attack"));
  for (const [pathId, shopId, method] of shops) {
    const path = softPaths.find((entry) => entry.id === pathId);
    assert.ok(path, `${pathId} is missing`);
    assert.equal(path.shopId, shopId);
    assert.equal(path.method, method);
    assert.equal(path.availability, "repeatable");
    assert.deepEqual(path.cost, { currency: "gil", amount: 100 });
    assert.ok(path.sourceIds.includes("gamefaqs-shops-71891"));
    assert.ok(sources.some((source) => source.id === "gamefaqs-shops-71891"));
  }

  const blackMageVillage = softPaths.find((path) => path.id === shops[2][0]);
  assert.match(blackMageVillage?.conditions ?? "", /rest of the game/);
  const firstLindblumDragonGate = softPaths.find((path) => path.id === "item-path.disc-1.lindblum.dragon-gate-soft-shop");
  assert.equal(firstLindblumDragonGate?.availability, "limited-window");
  assert.equal(firstLindblumDragonGate?.shopId, "lindblum.dragons-gate-merchant");
  assert.equal(firstLindblumDragonGate?.cost?.amount, 100);
  const dragonGate = softPaths.find((path) => path.id === "item-path.disc-2.return-to-lindblum.dragon-gate-soft-shop");
  assert.ok(dragonGate, "the Disc II Dragon's Gate supply route is cataloged");
  assert.equal(dragonGate?.availability, "limited-window");
  assert.equal(dragonGate?.recommendedBeforeChapterId, "disc-2.return-to-lindblum");
  assert.equal(dragonGate?.shopId, "lindblum.dragons-gate-merchant");
  assert.equal(dragonGate?.cost?.amount, 100);
  const postAttackLindblum = softPaths.find((path) => path.id === "item-path.disc-2.return-to-lindblum.post-attack-soft-shop");
  assert.equal(postAttackLindblum?.availability, "limited-window");
  assert.equal(postAttackLindblum?.recommendedBeforeChapterId, "disc-2.return-to-lindblum");
  assert.equal(postAttackLindblum?.shopId, "lindblum.alice-item-shop.disc-2");
  assert.equal(postAttackLindblum?.cost?.amount, 100);
  assert.ok(postAttackLindblum?.sourceIds.includes("game8-lindblum-post-attack"));
  assert.ok(postAttackLindblum?.sourceIds.includes("ffwiki-translations"));
  const atlaReturn = softPaths.find((path) => path.id === "item-path.disc-2.journey-to-cleyra.atla-mogshop.soft");
  assert.equal(atlaReturn?.method, "mogshop");
  assert.equal(atlaReturn?.availability, "limited-window");
  const disc4BurmeciaPickups = [
    "item-path.disc-4.return-to-gaia.burmecia-gold-needle-suburb-room",
    "item-path.disc-4.return-to-gaia.burmecia-gold-needle-stairwell",
  ].map((id) => softPaths.find((path) => path.id === id));
  assert.ok(disc4BurmeciaPickups.every((path) => path?.method === "chest" && path.availability === "single-use"));
  assert.ok(disc4BurmeciaPickups.every((path) => path?.sourceIds.includes("megane-kangaroo-disc4-burmecia-recovery")));
  assert.ok(disc4BurmeciaPickups.every((path) => path?.sourceIds.includes("ffwiki-translations")));
  const zombieSoftDrops = [
    "item-path.disc-2.iifa-tree.zombie-soft-uncommon-drop",
    "item-path.disc-2.iifa-tree.zombie-soft-fixed-drop",
  ].map((id) => softPaths.find((path) => path.id === id));
  assert.ok(zombieSoftDrops.every((path) => path?.method === "drop"));
  assert.ok(zombieSoftDrops.every((path) => path?.enemyId === "enemy.zombie"));
  const condePetie = softPaths.find((path) => path.id === "item-path.disc-2.outer-continent.conde-petie-soft-shop");
  assert.equal(condePetie?.method, "shop");
  assert.equal(condePetie?.shopId, "conde-petie.item-shop");
  assert.equal(condePetie?.availability, "limited-window");
  assert.equal(condePetie?.cost?.amount, 100);
  assert.ok(condePetie?.sourceIds.includes("cour89-conde-petie-shops"));
  const disc3CondePetieSoft = softPaths.find((path) => path.id === "item-path.disc-3.on-the-high-seas.conde-petie-soft-shop");
  assert.equal(disc3CondePetieSoft?.chapterId, "disc-3.on-the-high-seas");
  assert.equal(disc3CondePetieSoft?.availability, "limited-window");
  assert.equal(disc3CondePetieSoft?.cost?.amount, 100);
  assert.ok(disc3CondePetieSoft?.sourceIds.includes("opatil-conde-petie-map"));
  const cleyraShop = softPaths.find((path) => path.id === "item-path.disc-2.cleyra.soft-shop");
  assert.equal(cleyraShop?.shopId, "cleyra.stair-maiden-nina.item-shop");
  assert.equal(cleyraShop?.availability, "limited-window");
  assert.equal(cleyraShop?.cost?.amount, 100);
  const summitStation = softPaths.find((path) => path.id === "item-path.disc-2.journey-to-treno.summit-station-soft-shop");
  assert.equal(summitStation?.shopId, "summit-station.weapon-shop");
  assert.equal(summitStation?.availability, "limited-window");
  assert.equal(summitStation?.cost?.amount, 100);
  assert.ok(summitStation?.walkthroughObjectiveIds?.includes("disc-2.journey-to-treno.station-shop-stock"));
  assert.equal(softPaths.filter((path) => path.method === "chest" || path.method === "hidden-pickup").length, 4);
});

test("Disc II Atla Mogshop paths link to the pre-Cleyra stock checkpoint", () => {
  const objectiveId = "disc-2.journey-to-cleyra.atla-mogshop-stock";
  const objective = objectives.find((entry) => entry.id === objectiveId);
  const paths = itemAcquisitionPaths.filter((path) =>
    path.chapterId === "disc-2.journey-to-cleyra" && path.shopId === "burmecia.atla-mogshop",
  );
  const expectedItems = [
    "game-item.antidote",
    "game-item.barbut",
    "game-item.bronze-vest",
    "game-item.echo-screen",
    "game-item.eye-drops",
    "game-item.glass-armlet",
    "game-item.headgear",
    "game-item.linen-cuirass",
    "game-item.magus-hat",
    "game-item.mythril-gloves",
    "game-item.needle-fork",
    "game-item.phoenix-down",
    "game-item.potion",
    "game-item.soft",
    "game-item.steepled-hat",
    "game-item.tent",
  ];
  const chapter = walkthroughChapters.find((entry) => entry.areaId === "disc-2.journey-to-cleyra");
  const step = chapter?.sections.flatMap((section) => section.steps)
    .find((entry) => entry.id === "journey-cleyra-atla-mogshop-return");

  assert.equal(paths.length, 16);
  assert.deepEqual(paths.map((path) => path.itemId).sort(), expectedItems);
  assert.equal(objective?.category, "side-content");
  assert.ok(objective?.chapterIds.includes("disc-2.journey-to-cleyra"));
  for (const sourceId of ["gamefaqs-shops-71891", "cavesofnarshe-ff9-disc-2-map", "flactem-disc-2-cleyra"]) {
    assert.ok(objective?.sourceIds.includes(sourceId), `${objectiveId} is missing ${sourceId}`);
    assert.ok(sources.some((source) => source.id === sourceId), `unknown source ${sourceId}`);
  }
  for (const path of paths) {
    assert.equal(path.availability, "limited-window", `${path.id} should retain its shop-window classification`);
    assert.ok(path.walkthroughObjectiveIds?.includes(objectiveId), `${path.id} is not linked to the stock checkpoint`);
    assert.ok(path.sourceIds.includes("flactem-disc-2-cleyra"), `${path.id} is missing the route source`);
  }
  assert.ok(step?.objectiveIds?.includes(objectiveId));
  assert.match(step?.text ?? "", /before returning through Gizamaluke's Grotto and entering Cleyra/i);
  assert.match(step?.detail ?? "", /not proof that every listed item type becomes permanently unavailable/i);
  assert.match(step?.detail ?? "", /720 Gil.*980 Gil/i);
});

test("Disc III Mimoza and Mojito shop paths link to the final stock checkpoint", () => {
  const objectiveId = "disc-3.preparing-to-leave.final-stock-ability-review";
  const expectedPaths = [
    ["item-path.disc-3.forgotten-continent.chimera-armlet-oeilvert-mogshop", "game-item.chimera-armlet", "disc-3.forgotten-continent", "mimoza-oeilvert", 1200],
    ["item-path.disc-3.forgotten-continent.cross-helm-oeilvert-mogshop", "game-item.cross-helm", "disc-3.forgotten-continent", "oeilvert.mogshop", 2200],
    ["item-path.disc-3.forgotten-continent.healing-rod-oeilvert-mogshop", "game-item.healing-rod", "disc-3.forgotten-continent", "mimoza-oeilvert", 1770],
    ["item-path.disc-3.forgotten-continent.brigandine-oeilvert-mogshop", "game-item.brigandine", "disc-3.forgotten-continent", "mimoza-oeilvert", 4300],
    ["item-path.disc-3.desert-palace.chimera-armlet-mogshop", "game-item.chimera-armlet", "disc-3.desert-palace", "mojito-desert-palace", 1200],
    ["item-path.disc-3.desert-palace.healing-rod-mogshop", "game-item.healing-rod", "disc-3.desert-palace", "mojito-desert-palace", 1770],
    ["item-path.disc-3.desert-palace.brigandine-mogshop", "game-item.brigandine", "disc-3.desert-palace", "mojito-desert-palace", 4300],
  ];
  const objective = objectives.find((entry) => entry.id === objectiveId);
  const paths = expectedPaths.map(([id]) => itemAcquisitionPaths.find((path) => path.id === id));
  const oeilvertSection = walkthroughChapters.find((chapter) => chapter.areaId === "disc-3.forgotten-continent")
    ?.sections.find((section) => section.id === "oeilvert-exterior");
  const oeilvertStep = oeilvertSection?.steps.find((step) => step.id === "oeilvert-shop-and-party-stock");
  const desertPalaceStep = walkthroughChapters.find((chapter) => chapter.areaId === "disc-3.desert-palace")
    ?.sections.flatMap((section) => section.steps).find((step) => step.id === "desert-palace-mojito-letter-shop");

  assert.equal(paths.length, expectedPaths.length);
  assert.ok(objective?.chapterIds.includes("disc-3.forgotten-continent"));
  assert.ok(objective?.chapterIds.includes("disc-3.desert-palace"));
  for (const sourceId of ["gamefaqs-shops-71891", "gamefaqs-preparing-to-leave-71891"]) {
    assert.ok(objective?.sourceIds.includes(sourceId), `${objectiveId} is missing ${sourceId}`);
    assert.ok(sources.some((source) => source.id === sourceId), `unknown source ${sourceId}`);
  }
  for (const [index, [id, itemId, chapterId, shopId, price]] of expectedPaths.entries()) {
    const path = paths[index];
    assert.ok(path, `${id} exists`);
    assert.equal(path.itemId, itemId, `${id} item`);
    assert.equal(path.chapterId, chapterId, `${id} chapter`);
    assert.equal(path.shopId, shopId, `${id} shop`);
    assert.equal(path.method, "mogshop", `${id} method`);
    assert.equal(path.availability, "limited-window", `${id} window`);
    assert.equal(path.cost?.amount, price, `${id} price`);
    assert.match(path.conditions ?? "", /Shimmering Island/i, `${id} cutoff`);
    assert.ok(path.walkthroughObjectiveIds?.includes(objectiveId), `${id} is not linked to the final stock checkpoint`);
    for (const sourceId of ["gamefaqs-shops-71891", "gamefaqs-preparing-to-leave-71891"]) {
      assert.ok(path.sourceIds.includes(sourceId), `${id} is missing ${sourceId}`);
    }
    assert.ok(path.sourceIds.every((sourceId) => sources.some((source) => source.id === sourceId)), `${id} has known sources`);
    assert.ok(itemAcquisitionPaths.some((candidate) =>
      candidate.itemId === itemId && candidate.id !== id && candidate.chapterId !== chapterId && candidate.availability === "repeatable",
    ), `${id} closes a purchase source, not every later route for the item type`);
  }
  assert.ok(oeilvertStep?.objectiveIds?.includes(objectiveId));
  assert.match(oeilvertStep?.detail ?? "", /taking the Gulug Stone as the ruin's point of no return/i);
  assert.match(oeilvertStep?.detail ?? "", /do not settle when the exterior shop becomes unreachable/i);
  assert.match(oeilvertStep?.detail ?? "", /buy what you need before entering/i);
  assert.match(oeilvertStep?.detail ?? "", /purchase-source cutoff, not a claim that every item type becomes unavailable/i);
  for (const sourceId of ["gamefaqs-shops-71891", "gamefaqs-preparing-to-leave-71891", "elitegrindlab-oeilvert"]) {
    assert.ok(oeilvertSection?.sourceIds.includes(sourceId), `Oeilvert shop route is missing ${sourceId}`);
  }
  assert.ok(desertPalaceStep?.objectiveIds?.includes(objectiveId));
});

test("Alexandria's Disc III pickups and Stiltzkin bundle have item-level paths", () => {
  const alexandria = itemAcquisitionPaths.filter((path) => path.chapterId === "disc-3.the-home-front");
  const sourcesForAll = ["gamefaqs-home-front-71891", "jegged-home-front", "gamerguides-home-front", "elitegrindlab-home-front"];
  const sourceBackedItems = ["game-item.phoenix-pinion", "game-item.lapis-lazuli", "game-item.leo-stellazzio"];
  const expectedPickups = [
    "item-path.disc-3.home-front.vivi-dock-phoenix-pinion",
    "item-path.disc-3.home-front.castle-dock-ether",
    "item-path.disc-3.home-front.castle-dock-phoenix-pinion",
    "item-path.disc-3.home-front.fountain-lapis-lazuli",
    "item-path.disc-3.home-front.west-tower-phoenix-pinion",
    "item-path.disc-3.home-front.leo-stellazzio",
  ];

  assert.ok(itemCatalogCoverage.chapterIds.includes("disc-3.the-home-front"));
  assert.ok(walkthroughChapters.some((chapter) => chapter.areaId === "disc-3.the-home-front"));
  assert.deepEqual(expectedPickups.map((id) => alexandria.find((path) => path.id === id)?.id), expectedPickups);

  for (const itemId of sourceBackedItems) {
    assert.ok(gameItems.some((item) => item.id === itemId), `${itemId} is missing from the item catalog`);
  }

  const bundlePaths = alexandria.filter((path) => path.shopId === "stiltzkin-alexandria-fifth");
  assert.deepEqual(bundlePaths.map((path) => path.itemId).sort(), [
    "game-item.elixir",
    "game-item.hi-potion",
    "game-item.phoenix-pinion",
  ]);
  for (const path of bundlePaths) {
    assert.equal(path.availability, "limited-window");
    assert.equal(path.cost?.amount, 777);
    assert.equal(path.cost?.bundleId, "alexandria-stiltzkin-fifth-bundle");
    assert.ok(path.walkthroughObjectiveIds?.includes("disc-3.the-home-front.stiltzkin-5"));
  }

  const pickupPaths = [...expectedPickups.map((id) => alexandria.find((path) => path.id === id)).filter(Boolean), ...bundlePaths];
  for (const path of pickupPaths) {
    assert.ok(path.walkthroughObjectiveIds?.includes("disc-3.the-home-front.alexandria-pickups") || bundlePaths.includes(path));
    for (const sourceId of sourcesForAll) {
      assert.ok(path.sourceIds.includes(sourceId), `${path.id} is missing ${sourceId}`);
      assert.ok(sources.some((source) => source.id === sourceId), `unknown source ${sourceId}`);
    }
  }

  assert.ok(objectives.some((objective) => objective.id === "disc-3.the-home-front.stiltzkin-5"));
  assert.ok(objectives.some((objective) => objective.id === "disc-3.the-home-front.alexandria-pickups"));
});

test("the Treno Chimera Armlet ATE path records its later item recovery sources", () => {
  const armletPaths = itemAcquisitionPaths.filter((path) => path.itemId === "game-item.chimera-armlet");
  const expectedPaths = [
    "item-path.disc-3.card-tournament.chimera-armlet-city-people",
    "item-path.disc-3.the-aftermath.chimera-armlet-serpents-gate",
    "item-path.disc-3.on-the-high-seas.chimera-armlet-lindblum-shop",
    "item-path.disc-3.forgotten-continent.chimera-armlet-oeilvert-mogshop",
    "item-path.disc-3.desert-palace.chimera-armlet-mogshop",
    "item-path.disc-3.aerial-exploration.chimera-armlet-daguerreo-shop",
  ];
  const trenoAtePath = armletPaths.find((path) => path.id === expectedPaths[0]);
  const daguerreoPath = armletPaths.find((path) => path.id === expectedPaths[5]);

  assert.ok(itemCatalogCoverage.chapterIds.includes("disc-3.card-tournament"));
  assert.ok(itemCatalogCoverage.chapterIds.includes("disc-3.the-aftermath"));
  assert.deepEqual(expectedPaths.map((id) => armletPaths.find((path) => path.id === id)?.id), expectedPaths);
  assert.ok(gameItems.some((item) => item.id === "game-item.chimera-armlet"));
  assert.equal(trenoAtePath?.availability, "limited-window");
  assert.equal(trenoAtePath?.recommendedBeforeChapterId, "disc-3.card-tournament");
  assert.ok(trenoAtePath?.walkthroughObjectiveIds?.includes("disc-3.card-tournament.chimera-armlet"));
  assert.ok(trenoAtePath?.walkthroughObjectiveIds?.includes("disc-3.card-tournament.ates"));
  assert.match(trenoAtePath?.notes ?? "", /does not make the item type permanently unobtainable/);
  assert.equal(daguerreoPath?.availability, "limited-window");
  assert.equal(daguerreoPath?.cost?.amount, 1200);
  assert.ok(daguerreoPath?.walkthroughObjectiveIds?.includes("disc-3.aerial-exploration.daguerreo-stock"));

  for (const path of armletPaths) {
    for (const sourceId of path.sourceIds) {
      assert.ok(sources.some((source) => source.id === sourceId), `${path.id} references unknown source ${sourceId}`);
    }
  }

  for (const abilityName of ["Add Status", "Mug"]) {
    assert.ok(equipmentAbilityClaims.some((claim) => claim.itemId === "game-item.chimera-armlet" && claim.abilityName === abilityName));
  }
  assert.ok(objectives.some((objective) => objective.id === "disc-3.card-tournament.chimera-armlet"));
  assert.ok(walkthroughChapters.some((chapter) => chapter.areaId === "disc-3.the-aftermath"));
});

test("Rebirth Ring records its acquisition sources and synthesis ingredients", () => {
  const rebirthPaths = itemAcquisitionPaths.filter((path) => path.itemId === "game-item.rebirth-ring");
  const tournament = rebirthPaths.find((path) => path.id === "item-path.disc-3.card-tournament.rebirth-ring-prize");
  const chocograph = rebirthPaths.find((path) => path.id === "item-path.disc-3.aerial-exploration.rebirth-ring-forgotten-island");
  const tranceKuja = rebirthPaths.find((path) => path.id === "item-path.disc-4.the-final-battle.rebirth-ring-trance-kuja-steal");
  const synthesis = rebirthPaths.find((path) => path.id === "item-path.disc-3.aerial-exploration.daguerreo-rebirth-ring-synthesis");
  const diamondPaths = itemAcquisitionPaths.filter((path) => path.itemId === "game-item.diamond");
  const ankletPaths = itemAcquisitionPaths.filter((path) => path.itemId === "game-item.anklet");
  const peridotPaths = itemAcquisitionPaths.filter((path) => path.itemId === "game-item.peridot");
  const linenCuirassPaths = itemAcquisitionPaths.filter((path) => path.itemId === "game-item.linen-cuirass");
  const orePaths = itemAcquisitionPaths.filter((path) => path.itemId === "game-item.ore");
  const recipe = synthesisRecipes.find((entry) => entry.id === "synthesis-recipe.rebirth-ring");

  assert.ok(gameItems.some((item) => item.id === "game-item.rebirth-ring"));
  assert.ok(gameItems.some((item) => item.id === "game-item.diamond"));
  assert.ok(gameItems.some((item) => item.id === "game-item.anklet"));
  assert.ok(gameItems.some((item) => item.id === "game-item.gold-choker"));
  assert.ok(gameItems.some((item) => item.id === "game-item.peridot"));
  assert.ok(gameItems.some((item) => item.id === "game-item.linen-cuirass"));
  assert.ok(gameItems.some((item) => item.id === "game-item.ore"));
  assert.ok(itemCatalogCoverage.chapterIds.includes("disc-3.card-tournament"));
  assert.ok(itemCatalogCoverage.chapterIds.includes("disc-3.aerial-exploration"));
  assert.ok(itemCatalogCoverage.chapterIds.includes("disc-4.the-final-battle"));
  assert.ok(itemCatalogCoverage.chapterIds.includes("disc-2.pinnacle-rocks"));
  assert.ok(itemCatalogCoverage.chapterIds.includes("disc-1.cargo-ship"));
  assert.equal(rebirthPaths.length, 4);

  assert.equal(tournament?.availability, "limited-window");
  assert.equal(tournament?.recommendedBeforeChapterId, "disc-3.card-tournament");
  assert.ok(tournament?.walkthroughObjectiveIds?.includes("disc-3.card-tournament.rebirth-ring"));

  assert.equal(chocograph?.method, "chocograph");
  assert.ok(chocograph?.conditions?.includes("Chocograph #24"));
  assert.ok(chocograph?.walkthroughObjectiveIds?.includes("disc-3.aerial-exploration.air-garden-treasures"));

  assert.equal(tranceKuja?.availability, "one-time-encounter");
  assert.ok(tranceKuja?.conditions?.includes("point of no return"));
  assert.ok(tranceKuja?.walkthroughObjectiveIds?.includes("disc-4.the-final-battle.trance-kuja-steals"));

  assert.equal(synthesis?.cost?.amount, 7000);
  assert.equal(synthesis?.recipeId, "synthesis-recipe.rebirth-ring");
  assert.ok(synthesis?.conditions?.includes("one Diamond, one Anklet"));
  assert.equal(recipe?.cost.amount, 7000);
  assert.equal(recipe?.shopId, "daguerreo.synthesis-expert");
  assert.deepEqual(recipe?.ingredients, [
    { itemId: "game-item.diamond", quantity: 1 },
    { itemId: "game-item.anklet", quantity: 1 },
  ]);
  assert.equal(diamondPaths.length, 4);
  assert.ok(diamondPaths.some((path) => path.id === "item-path.disc-2.outer-continent.conde-petie-diamond"));
  assert.ok(diamondPaths.some((path) => path.id === "item-path.disc-3.aerial-exploration.diamond-sea-at-dusk"));
  assert.ok(diamondPaths.some((path) => path.id === "item-path.disc-3.aerial-exploration.diamond-friendly-garuda"));
  assert.ok(diamondPaths.some((path) => path.id === "item-path.disc-3.portal-to-another-world.stiltzkin-diamond"));
  assert.equal(ankletPaths.length, 7);
  assert.ok(ankletPaths.some((path) => path.id === "item-path.disc-3.desert-palace.anklet-fire-chamber"));
  assert.ok(ankletPaths.some((path) => path.id === "item-path.disc-3.on-the-high-seas.anklet-lindblum-synthesis"));
  const hotAndColdAnklet = ankletPaths.find((path) => path.id === "item-path.disc-1.exploring-lindblum-kingdom.anklet-hot-cold");
  assert.equal(hotAndColdAnklet?.availability, "repeatable");
  assert.ok(hotAndColdAnklet?.conditions?.includes("16 digging points"));
  assert.ok(hotAndColdAnklet?.conditions?.includes("not a Mene point-redemption prize"));
  assert.ok(hotAndColdAnklet?.walkthroughObjectiveIds?.includes("disc-1.exploring-lindblum-kingdom.choco-recruit"));

  const ankletAuction = ankletPaths.find((path) => path.id === "item-path.disc-3.on-the-high-seas.anklet-treno-auction");
  const ankletAuctionDisc4 = ankletPaths.find((path) => path.id === "item-path.disc-4.return-to-gaia.anklet-treno-auction");
  const ankletSynthesis = ankletPaths.find((path) => path.id === "item-path.disc-3.aerial-exploration.anklet-daguerreo-synthesis");
  const ankletTrenoSynthesis = ankletPaths.find((path) => path.id === "item-path.disc-3.card-tournament.anklet-treno-synthesis");
  const ankletRecipe = synthesisRecipes.find((entry) => entry.id === "synthesis-recipe.anklet");
  assert.equal(ankletAuction?.method, "auction");
  assert.equal(ankletAuction?.cost, undefined);
  assert.ok(ankletAuction?.conditions?.includes("no Anklet is in the inventory"));
  assert.equal(ankletAuctionDisc4?.chapterId, "disc-4.return-to-gaia");
  assert.equal(ankletSynthesis?.cost?.amount, 4000);
  assert.equal(ankletTrenoSynthesis?.shopId, "treno.synthesis-shop.disc-3-4");
  assert.equal(ankletTrenoSynthesis?.availability, "repeatable");
  assert.equal(ankletTrenoSynthesis?.cost?.amount, 4000);
  assert.ok(ankletTrenoSynthesis?.sourceIds.includes("gorillawiki-treno-shops"));
  assert.deepEqual(ankletRecipe?.ingredients, [
    { itemId: "game-item.gold-choker", quantity: 1 },
    { itemId: "game-item.peridot", quantity: 1 },
  ]);

  const goldChokerRecipe = synthesisRecipes.find((entry) => entry.id === "synthesis-recipe.gold-choker");
  const oreSynthesisRecipe = synthesisRecipes.find((entry) => entry.id === "synthesis-recipe.peridot");
  const goldChokerPath = itemAcquisitionPaths.find((path) => path.id === "item-path.disc-2.treno.gold-choker-synthesis");
  const peridotSynthesisPath = itemAcquisitionPaths.find((path) => path.id === "item-path.disc-3.aerial-exploration.peridot-daguerreo-synthesis");
  const oreDigPath = orePaths.find((path) => path.id === "item-path.disc-1.exploring-lindblum-kingdom.ore-hot-cold-dig");
  const oreRedemptionPath = orePaths.find((path) => path.id === "item-path.disc-1.exploring-lindblum-kingdom.ore-hot-cold-redemption");
  const oreExtractionPath = orePaths.find((path) => path.id === "item-path.disc-3.aerial-exploration.ore-jewel-extraction");
  const ramuhPeridot = peridotPaths.find((path) => path.id === "item-path.disc-2.pinnacle-rocks.ramuh-peridot");
  const blackCatPeridot = peridotPaths.find((path) => path.id === "item-path.disc-4.return-to-gaia.peridot-black-mage-village-synthesis");
  const chocographPeridots = peridotPaths.find((path) => path.id === "item-path.disc-2.outer-continent.peridot-abandoned-beach");
  const alexandriaPeridot = peridotPaths.find((path) => path.id === "item-path.disc-3.on-the-high-seas.peridot-alexandria-harbor");
  const startingLinenCuirass = linenCuirassPaths.find((path) => path.method === "starting-equipment");
  assert.equal(goldChokerPath?.cost?.amount, 1300);
  assert.equal(goldChokerRecipe?.cost.amount, 1300);
  assert.deepEqual(goldChokerRecipe?.ingredients, [
    { itemId: "game-item.linen-cuirass", quantity: 1 },
    { itemId: "game-item.soft", quantity: 1 },
  ]);
  assert.equal(oreSynthesisRecipe?.cost.amount, 100);
  assert.deepEqual(oreSynthesisRecipe?.ingredients, [
    { itemId: "game-item.ore", quantity: 1 },
    { itemId: "game-item.soft", quantity: 1 },
  ]);
  assert.equal(peridotSynthesisPath?.recipeId, "synthesis-recipe.peridot");
  assert.equal(peridotSynthesisPath?.cost?.amount, 100);
  assert.equal(oreDigPath?.availability, "repeatable");
  assert.ok(oreDigPath?.conditions?.includes("two digging points"));
  assert.ok(oreRedemptionPath?.conditions?.includes("250 Hot & Cold points"));
  assert.equal(oreRedemptionPath?.method, "point-redemption");
  assert.ok(oreExtractionPath?.conditions?.includes("Jewel"));
  assert.equal(oreExtractionPath?.method, "ability-extract");
  assert.ok(ramuhPeridot?.walkthroughObjectiveIds?.includes("disc-2.pinnacle-rocks.ramuh"));
  assert.equal(blackCatPeridot?.recipeId, "synthesis-recipe.peridot");
  assert.equal(blackCatPeridot?.availability, "repeatable");
  assert.ok(blackCatPeridot?.sourceIds.includes("gamefaqs-shops-71891"));
  assert.equal(peridotPaths.length, 33);
  assert.equal(orePaths.length, 88);
  for (const id of [
    "item-path.disc-2.battle-of-iifa-tree.mistodon-upper-pair-ore-common-steal",
    "item-path.disc-2.battle-of-iifa-tree.mistodon-after-dagger-ore-common-steal",
    "item-path.disc-2.battle-of-iifa-tree.mistodon-kouryaku-midpoint-ore-common-steal",
    "item-path.disc-2.battle-of-iifa-tree.mistodon-kouryaku-before-summoning-mound-ore-common-steal",
    "item-path.disc-2.battle-of-iifa-tree.mistodon-downhill-ore-common-steal",
  ]) assert.ok(orePaths.some((path) => path.id === id));
  assert.equal(orePaths.filter((path) => path.enemyId === "enemy.memoria-lich-b" && path.method === "steal").length, 4);
  assert.equal(chocographPeridots?.quantity, 12);
  assert.ok(alexandriaPeridot?.walkthroughObjectiveIds?.includes("disc-3.on-the-high-seas.alexandria-ruins"));
  assert.ok(startingLinenCuirass?.conditions?.includes("Freya joins the party"));
  assert.equal(linenCuirassPaths.length, 8);
  assert.ok(linenCuirassPaths.some((path) => path.id === "item-path.disc-2.journey-to-cleyra.atla-mogshop.linen-cuirass"));
  const summitLinenCuirass = linenCuirassPaths.find((path) => path.id === "item-path.disc-2.journey-to-treno.summit-station-linen-cuirass-shop");
  assert.equal(summitLinenCuirass?.chapterId, "disc-2.journey-to-treno");
  assert.equal(summitLinenCuirass?.availability, "limited-window");
  assert.equal(summitLinenCuirass?.cost?.amount, 800);
  assert.ok(summitLinenCuirass?.walkthroughObjectiveIds?.includes("disc-2.journey-to-treno.station-shop-stock"));
  assert.deepEqual(
    equipmentAbilityClaims
      .filter((claim) => ["game-item.anklet", "game-item.peridot", "game-item.gold-choker", "game-item.linen-cuirass"].includes(claim.itemId))
      .map((claim) => `${claim.itemId}:${claim.abilityName}`)
      .sort(),
    [
      "game-item.anklet:Counter",
      "game-item.anklet:Healer",
      "game-item.anklet:Locomotion",
      "game-item.gold-choker:Auto-Potion",
      "game-item.gold-choker:Flee-Gil",
      "game-item.gold-choker:Shell",
      "game-item.linen-cuirass:Cover",
      "game-item.peridot:Ramuh",
      "game-item.peridot:Thundara",
    ].sort(),
  );

  for (const path of [...rebirthPaths, ...diamondPaths, ...ankletPaths, ...peridotPaths, ...linenCuirassPaths, ...orePaths, ...(goldChokerPath ? [goldChokerPath] : [])]) {
    for (const sourceId of path.sourceIds) {
      assert.ok(sources.some((source) => source.id === sourceId), `${path.id} references unknown source ${sourceId}`);
    }
  }

  assert.deepEqual(
    equipmentAbilityClaims.filter((claim) => claim.itemId === "game-item.rebirth-ring").map((claim) => claim.abilityName).sort(),
    ["Auto-Life", "Life", "Revive"],
  );
  assert.ok(objectives.some((objective) => objective.id === "disc-3.card-tournament.rebirth-ring"));
  assert.ok(objectives.some((objective) => objective.id === "disc-4.the-final-battle.trance-kuja-steals"));
  assert.ok(objectives.some((objective) => objective.id === "disc-3.desert-palace.bloodstones"));
  assert.ok(walkthroughChapters.some((chapter) => chapter.areaId === "disc-4.the-final-battle"));
});

test("Peridot enemy routes record their source, repeatability, and conditional windows", () => {
  const enemyPaths = itemAcquisitionPaths.filter((path) => path.itemId === "game-item.peridot" && path.sourceIds.includes("gamefaqs-enemy-list-71891"));
  const expectedIds = [
    "item-path.disc-2.journey-to-outer-continent.griffin-peridot-drop",
    "item-path.disc-2.battle-of-iifa-tree.mistodon-downhill-peridot-common-drop",
    "item-path.disc-2.iifa-tree.stroper-peridot-drop",
    "item-path.disc-2.iifa-tree.stroper-peridot-steal",
    "item-path.disc-3.lost-continent.grenade-peridot-drop",
    "item-path.disc-3.ipsens-castle.tonberry-peridot-common-drop",
    "item-path.disc-4.return-to-gaia.mistodon-b-peridot-common-drop",
    "item-path.disc-4.memoria.tiamat-crystal-peridot-drop",
    "item-path.disc-2.iifa-tree.stroper-peridot-rare-drop",
    "item-path.disc-2.iifa-tree.stroper-peridot-rare-steal",
    "item-path.disc-2.battle-of-iifa-tree.mistodon-upper-pair-peridot-common-drop",
    "item-path.disc-2.battle-of-iifa-tree.mistodon-upper-pair-peridot-rare-drop",
    "item-path.disc-2.battle-of-iifa-tree.mistodon-after-dagger-peridot-common-drop",
    "item-path.disc-2.battle-of-iifa-tree.mistodon-after-dagger-peridot-rare-drop",
    "item-path.disc-2.battle-of-iifa-tree.mistodon-kouryaku-midpoint-peridot-common-drop",
    "item-path.disc-2.battle-of-iifa-tree.mistodon-kouryaku-midpoint-peridot-rare-drop",
    "item-path.disc-2.battle-of-iifa-tree.mistodon-kouryaku-before-summoning-mound-peridot-common-drop",
    "item-path.disc-2.battle-of-iifa-tree.mistodon-kouryaku-before-summoning-mound-peridot-rare-drop",
    "item-path.disc-2.battle-of-iifa-tree.mistodon-downhill-peridot-rare-drop",
    "item-path.disc-3.lost-continent.grenade-peridot-common-drop",
    "item-path.disc-3.ipsens-castle.tonberry-peridot-drop",
    "item-path.disc-4.return-to-gaia.mistodon-b-peridot-drop",
    "item-path.disc-3.forgotten-continent.vivi-mirror-peridot-uncommon-steal",
    "item-path.disc-3.forgotten-continent.vivi-mirror-peridot-common-drop",
    "item-path.disc-3.forgotten-continent.quina-mirror-peridot-uncommon-steal",
    "item-path.disc-3.forgotten-continent.quina-mirror-peridot-common-drop",
  ];
  const byId = new Map(enemyPaths.map((path) => [path.id, path]));
  const griffin = byId.get(expectedIds[0]);
  const mistodonA = byId.get(expectedIds[1]);
  const grenade = byId.get(expectedIds[4]);
  const tiamat = byId.get(expectedIds[7]);
  const mirrorPaths = itemAcquisitionPaths.filter((path) => ["enemy.quina-mirror", "enemy.vivi-mirror"].includes(path.enemyId ?? "") && path.itemId === "game-item.peridot");

  assert.equal(enemyPaths.length, 26);
  assert.deepEqual([...byId.keys()].sort(), [...expectedIds].sort());
  assert.deepEqual(expectedIds.filter((id) => !byId.has(id)), []);
  assert.ok(griffin);
  assert.equal(griffin.method, "drop");
  assert.equal(griffin.availability, "repeatable");
  assert.match(griffin.conditions ?? "", /Always slot awards one Peridot/i);
  assert.ok(mistodonA);
  assert.equal(mistodonA.availability, "limited-window");
  assert.match(mistodonA.conditions ?? "", /published rates remain source-specific/i);
  for (const id of [
    "item-path.disc-2.battle-of-iifa-tree.mistodon-upper-pair-peridot-common-drop",
    "item-path.disc-2.battle-of-iifa-tree.mistodon-upper-pair-peridot-rare-drop",
    "item-path.disc-2.battle-of-iifa-tree.mistodon-after-dagger-peridot-common-drop",
    "item-path.disc-2.battle-of-iifa-tree.mistodon-after-dagger-peridot-rare-drop",
    "item-path.disc-2.battle-of-iifa-tree.mistodon-kouryaku-midpoint-peridot-common-drop",
    "item-path.disc-2.battle-of-iifa-tree.mistodon-kouryaku-midpoint-peridot-rare-drop",
    "item-path.disc-2.battle-of-iifa-tree.mistodon-kouryaku-before-summoning-mound-peridot-common-drop",
    "item-path.disc-2.battle-of-iifa-tree.mistodon-kouryaku-before-summoning-mound-peridot-rare-drop",
  ]) {
    assert.equal(byId.get(id)?.availability, "one-time-encounter");
    assert.equal(byId.get(id)?.encounterIds?.length, 1);
  }
  assert.ok(grenade);
  assert.ok(!grenade.sourceIds.includes("cavesofnarshe-peridot"));
  assert.match(grenade.conditions ?? "", /Caves of Narshe.*omits/i);
  assert.ok(tiamat);
  assert.equal(tiamat.availability, "repeatable");
  assert.equal(tiamat.enemyId, "enemy.tiamat-crystal-world");
  assert.equal(tiamat.enemyLootSlot, "common");
  assert.deepEqual(tiamat.encounterIds, ["encounter.memoria.tiamat-crystal-world"]);
  assert.match(tiamat.conditions ?? "", /96\/256/);
  assert.match(tiamat.conditions ?? "", /not guaranteed/i);
  assert.match(tiamat.notes ?? "", /revived guardians lack Steals and Drops/);
  assert.ok(!tiamat.walkthroughObjectiveIds?.includes("disc-4.memoria.tiamat-achievement"));
  assert.equal(mirrorPaths.length, 4);
  assert.ok(mirrorPaths.every((path) => path.availability === "conditional"));
  assert.ok(mirrorPaths.every((path) => /Quina|Vivi/.test(path.conditions ?? "")));
  assert.ok(mirrorPaths.every((path) => path.sourceIds.includes("gamefaqs-enemy-list-71891") && path.sourceIds.includes("cavesofnarshe-peridot")));
  assert.deepEqual(
    ["disc-2.iifa-tree", "disc-2.battle-of-iifa-tree", "disc-3.ipsens-castle"].filter((id) => !itemCatalogCoverage.chapterIds.includes(id)),
    [],
  );
  for (const path of enemyPaths) {
    assert.ok(path.sourceIds.includes("gamefaqs-enemy-list-71891"));
    assert.ok(sources.some((source) => source.id === "gamefaqs-enemy-list-71891"));
    for (const sourceId of path.sourceIds) {
      assert.ok(sources.some((source) => source.id === sourceId), `${path.id} references unknown source ${sourceId}`);
    }
  }
  assert.ok(mirrorPaths.every((path) => JSON.stringify(path.sourceIds) === JSON.stringify(path.enemyId === "enemy.quina-mirror" ? ["ffwiki-quina-mirror", "cour89-quina-mirror", "gamefaqs-enemy-list-71891", "cavesofnarshe-peridot"] : ["ffwiki-vivi-mirror", "cour89-vivi-mirror", "gamefaqs-enemy-list-71891", "cavesofnarshe-peridot"])));

  assert.equal(itemAcquisitionPaths.filter((path) => path.itemId === "game-item.peridot").length, 33);
  assert.ok(objectives.some((objective) => objective.id === "disc-4.memoria.tiamat-achievement"));
});

test("Crystal World Tiamat [B] has a separate source-scoped encounter and all eight loot paths", () => {
  const enemy = enemyRecords.find((entry) => entry.id === "enemy.tiamat-crystal-world");
  const encounter = enemyEncounters.find((entry) => entry.id === "encounter.memoria.tiamat-crystal-world");
  const timeIntervalTiamat = enemyRecords.find((entry) => entry.id === "enemy.tiamat-memoria");
  const twister = enemy?.blueMagic.find((entry) => entry.name === "Twister");
  const expected = [
    { id: "item-path.disc-4.memoria.tiamat-crystal-ether-common-steal", itemId: "game-item.ether", method: "steal", slot: "common", rate: "256/256" },
    { id: "item-path.disc-4.memoria.tiamat-crystal-ether-uncommon-steal", itemId: "game-item.ether", method: "steal", slot: "uncommon", rate: "64/256" },
    { id: "item-path.disc-4.memoria.tiamat-crystal-wing-edge-steal", itemId: "game-item.wing-edge", method: "steal", slot: "semi-rare", rate: "16/256", extraSources: ["gamefaqs-item-locations-54996", "gamefaqs-items-71891"] },
    { id: "item-path.disc-4.memoria.tiamat-crystal-wing-edge-rare-steal", itemId: "game-item.wing-edge", method: "steal", slot: "rare", rate: "1/256", extraSources: ["gamefaqs-item-locations-54996", "gamefaqs-items-71891"] },
    { id: "item-path.disc-4.memoria.tiamat-crystal-remedy-always-drop", itemId: "game-item.remedy", method: "drop", slot: "always" },
    { id: "item-path.disc-4.memoria.tiamat-crystal-peridot-drop", itemId: "game-item.peridot", method: "drop", slot: "common", rate: "96/256", extraSources: ["cavesofnarshe-peridot"] },
    { id: "item-path.disc-4.memoria.tiamat-crystal-phoenix-down-uncommon-drop", itemId: "game-item.phoenix-down", method: "drop", slot: "uncommon", rate: "32/256" },
    { id: "item-path.disc-4.memoria.tiamat-crystal-echo-screen-rare-drop", itemId: "game-item.echo-screen", method: "drop", slot: "rare", rate: "1/256" },
  ];
  const crystalLootPaths = itemAcquisitionPaths.filter((path) => path.enemyId === "enemy.tiamat-crystal-world");

  assert.ok(enemy);
  assert.equal(enemy.name, "Tiamat [B]");
  assert.equal(enemy.kind, "ordinary");
  assert.deepEqual(enemy.stats.map(({ field, value }) => [field, value]), [["level", 71], ["HP", 24127], ["MP", 3338], ["EXP", 0], ["AP", 7], ["Gil", 2956]]);
  assert.deepEqual(enemy.encounterIds, ["encounter.memoria.tiamat-crystal-world", "encounter.memoria.guardian-reanimation-pool"]);
  assert.ok(!enemy.facts.some((fact) => fact.label === "Float" || fact.label === "Snort"));
  assert.ok(timeIntervalTiamat?.encounterIds.includes("encounter.memoria.tiamat"));
  assert.ok(!timeIntervalTiamat?.encounterIds.includes("encounter.memoria.tiamat-crystal-world"));
  assert.ok(encounter);
  assert.equal(encounter.kind, "random-pool");
  assert.equal(encounter.location, "Crystal World");
  assert.deepEqual(encounter.formation, [{ enemyId: "enemy.tiamat-crystal-world", quantity: null }]);
  assert.match(encounter.notes.join(" "), /loot table\/prose conflict remains unresolved/);
  assert.ok(twister);
  assert.equal(twister.command, "Eat");
  assert.ok(twister.objectiveIds.includes("disc-4.memoria.quina-blue-magic"));
  assert.ok(twister.objectiveIds.includes("disc-3.lost-continent.mount-gulug-blue-magic"));
  assert.deepEqual([...enemy.routeObjectiveIds].sort(), ["disc-3.lost-continent.mount-gulug-blue-magic", "disc-4.memoria.quina-blue-magic"].sort());
  assert.equal(crystalLootPaths.length, 8);

  for (const expectedPath of expected) {
    const path = itemAcquisitionPaths.find((entry) => entry.id === expectedPath.id);
    const lootTable = expectedPath.method === "steal" ? enemy.steals : enemy.drops;
    const slot = lootTable.find((entry) => entry.itemId === expectedPath.itemId && entry.slot === expectedPath.slot);
    const requiredSources = new Set([...(enemy.sourceIds ?? []).filter((id) => !id.startsWith("ffsky-monster-encyclopedia-")), ...(encounter.sourceIds ?? []), ...(slot?.sourceIds ?? [])]);

    assert.ok(path, `${expectedPath.id} exists`);
    assert.ok(slot, `${expectedPath.id} matches an enemy loot slot`);
    assert.equal(path?.itemId, expectedPath.itemId);
    assert.equal(path?.chapterId, "disc-4.memoria");
    assert.equal(path?.method, expectedPath.method);
    assert.equal(path?.availability, "repeatable");
    assert.equal(path?.quantity, 1);
    assert.equal(path?.enemyId, "enemy.tiamat-crystal-world");
    assert.equal(path?.enemyLootSlot, expectedPath.slot);
    assert.deepEqual(path?.encounterIds, ["encounter.memoria.tiamat-crystal-world"]);
    assert.match(path?.notes ?? "", /revived guardians lack Steals and Drops/);
    assert.ok(!path?.walkthroughObjectiveIds?.includes("disc-4.memoria.tiamat-achievement"));
    assert.ok([...requiredSources].every((sourceId) => path?.sourceIds.includes(sourceId)), `${expectedPath.id} retains enemy, encounter, and slot provenance`);
    assert.ok((expectedPath.extraSources ?? []).every((sourceId) => path?.sourceIds.includes(sourceId)), `${expectedPath.id} retains item-specific provenance`);
    for (const sourceId of path?.sourceIds ?? []) {
      assert.ok(sources.some((source) => source.id === sourceId), `${expectedPath.id} references known source ${sourceId}`);
    }

    if (expectedPath.method === "steal") {
      assert.match(path?.conditions ?? "", /Steal attempt can fail/);
    } else if (expectedPath.slot === "always") {
      assert.match(path?.conditions ?? "", /Always drop/);
      assert.match(path?.conditions ?? "", /KO victory/);
    } else {
      assert.match(path?.conditions ?? "", /conditional and not guaranteed/);
      assert.match(path?.conditions ?? "", /KO victory/);
    }
    if (expectedPath.rate) {
      assert.match(path?.conditions ?? "", new RegExp(expectedPath.rate.replace("/", "\\/")));
      assert.match(path?.conditions ?? "", /source-reported|source-reported, not release-verified|not release-verified/);
    }
  }
});

test("Earth Guardian item paths link both conditional steals and its Always Phoenix Pinion drop", () => {
  const enemy = enemyRecords.find((entry) => entry.id === "enemy.earth-guardian");
  const encounter = enemyEncounters.find((entry) => entry.id === "encounter.breaking-the-seal.earth-guardian");
  const expected = [
    { id: "item-path.disc-3.breaking-the-seal.earth-guardian-avenger-steal", itemId: "game-item.avenger", method: "steal", slot: "common", rate: "70%", objectiveId: "disc-3.breaking-the-seal.earth-guardian-steals" },
    { id: "item-path.disc-3.breaking-the-seal.earth-guardian-rubber-suit-steal", itemId: "game-item.rubber-suit", method: "steal", slot: "uncommon", rate: "23%", objectiveId: "disc-3.breaking-the-seal.earth-guardian-steals" },
    { id: "item-path.disc-3.breaking-the-seal.earth-guardian-phoenix-pinion-drop", itemId: "game-item.phoenix-pinion", method: "drop", slot: "always", objectiveId: "disc-3.breaking-the-seal.complete-shrines" },
  ];

  assert.ok(enemy);
  assert.equal(enemy.kind, "boss");
  assert.ok(encounter);
  assert.equal(encounter.kind, "boss");
  assert.deepEqual(encounter.formation, [{ enemyId: "enemy.earth-guardian", quantity: 1 }]);

  for (const expectedPath of expected) {
    const path = itemAcquisitionPaths.find((entry) => entry.id === expectedPath.id);
    const lootTable = expectedPath.method === "steal" ? enemy.steals : enemy.drops;
    const slot = lootTable.find((entry) => entry.itemId === expectedPath.itemId && entry.slot === expectedPath.slot);
    const requiredSources = new Set([...(enemy.sourceIds ?? []), ...(encounter.sourceIds ?? []), ...(slot?.sourceIds ?? [])]);

    assert.ok(path, `${expectedPath.id} exists`);
    assert.ok(slot, `${expectedPath.id} matches an enemy loot slot`);
    assert.equal(path?.itemId, expectedPath.itemId);
    assert.equal(path?.chapterId, "disc-3.breaking-the-seal");
    assert.equal(path?.method, expectedPath.method);
    assert.equal(path?.availability, "one-time-encounter");
    assert.equal(path?.quantity, 1);
    assert.equal(path?.enemyId, "enemy.earth-guardian");
    assert.equal(path?.enemyLootSlot, expectedPath.slot);
    assert.deepEqual(path?.encounterIds, ["encounter.breaking-the-seal.earth-guardian"]);
    assert.ok(path?.walkthroughObjectiveIds?.includes(expectedPath.objectiveId));
    assert.ok([...requiredSources].every((sourceId) => path?.sourceIds.includes(sourceId)), `${expectedPath.id} retains enemy, encounter, and slot provenance`);
    for (const sourceId of path?.sourceIds ?? []) {
      assert.ok(sources.some((source) => source.id === sourceId), `${expectedPath.id} references known source ${sourceId}`);
    }

    if (expectedPath.method === "steal") {
      assert.match(path?.conditions ?? "", new RegExp(expectedPath.rate));
      assert.match(path?.conditions ?? "", /source-reported/);
      assert.match(path?.conditions ?? "", /Steal attempt can fail/);
    } else {
      assert.match(path?.conditions ?? "", /Always drop/);
      assert.match(path?.conditions ?? "", /guaranteed after defeating the boss/);
    }
  }

  assert.match(itemAcquisitionPaths.find((path) => path.id === expected[0].id)?.conditions ?? "", /Moorock's Bran Bal Mogshop/);
  assert.match(itemAcquisitionPaths.find((path) => path.id === expected[1].id)?.conditions ?? "", /Black Cat synthesis for 20,000 Gil/);
});

test("Nova Dragon item paths link its Grand Armor steal and Always Wing Edge drop to exact slots", () => {
  const enemy = enemyRecords.find((entry) => entry.id === "enemy.nova-dragon");
  const encounter = enemyEncounters.find((entry) => entry.id === "encounter.iifa-tree.nova-dragon");
  const expected = [
    { id: "item-path.disc-4.second-battle-of-iifa-tree.nova-dragon-grand-armor-steal", itemId: "game-item.grand-armor", method: "steal", slot: "rare", objectiveId: "disc-4.second-battle-of-iifa-tree.nova-dragon-steals" },
    { id: "item-path.disc-4.second-battle-of-iifa-tree.nova-dragon-wing-edge-drop", itemId: "game-item.wing-edge", method: "drop", slot: "always", objectiveId: "disc-4.second-battle-of-iifa-tree.memoria-entry" },
  ];
  const recovery = itemAcquisitionPaths.find((path) => path.id === "item-path.disc-4.return-to-gaia.black-mage-village-grand-armor-synthesis");

  assert.ok(enemy);
  assert.equal(enemy.kind, "boss");
  assert.ok(encounter);
  assert.equal(encounter.kind, "boss");
  assert.deepEqual(encounter.formation, [{ enemyId: "enemy.nova-dragon", quantity: 1 }]);

  for (const expectedPath of expected) {
    const path = itemAcquisitionPaths.find((entry) => entry.id === expectedPath.id);
    const lootTable = expectedPath.method === "steal" ? enemy.steals : enemy.drops;
    const slot = lootTable.find((entry) => entry.itemId === expectedPath.itemId && entry.slot === expectedPath.slot);
    const requiredSources = new Set([...(enemy.sourceIds ?? []).filter((id) => !id.startsWith("ffsky-monster-encyclopedia-")), ...(encounter.sourceIds ?? []), ...(slot?.sourceIds ?? [])]);

    assert.ok(path, `${expectedPath.id} exists`);
    assert.ok(slot, `${expectedPath.id} matches an enemy slot`);
    assert.equal(path?.itemId, expectedPath.itemId);
    assert.equal(path?.chapterId, "disc-4.second-battle-of-iifa-tree");
    assert.equal(path?.method, expectedPath.method);
    assert.equal(path?.availability, "one-time-encounter");
    assert.equal(path?.quantity, 1);
    assert.equal(path?.enemyId, "enemy.nova-dragon");
    assert.equal(path?.enemyLootSlot, expectedPath.slot);
    assert.deepEqual(path?.encounterIds, ["encounter.iifa-tree.nova-dragon"]);
    assert.ok(path?.walkthroughObjectiveIds?.includes(expectedPath.objectiveId));
    assert.ok([...requiredSources].every((sourceId) => path?.sourceIds.includes(sourceId)), `${expectedPath.id} retains enemy, encounter, and slot sources`);
    for (const sourceId of path?.sourceIds ?? []) {
      assert.ok(sources.some((source) => source.id === sourceId), `${expectedPath.id} references known source ${sourceId}`);
    }
    if (expectedPath.method === "steal") {
      assert.match(path?.conditions ?? "", /0\.4% chance per connected steal check/);
      assert.match(path?.conditions ?? "", /source-reported, not release-verified/);
      assert.match(path?.notes ?? "", /GameFAQs labels the slot Rare; Jegged calls it Very Rare/);
    } else {
      assert.match(path?.conditions ?? "", /Always drop/);
      assert.match(path?.conditions ?? "", /after boss victory/);
      assert.ok(path?.sourceIds.includes("jegged-memoria-nova-dragon"));
    }
  }

  assert.ok(recovery);
  assert.equal(recovery?.method, "synthesis");
  assert.equal(recovery?.availability, "conditional");
  assert.equal(recovery?.cost?.amount, 45000);
  assert.match(recovery?.conditions ?? "", /Mythril Sword/);
});

test("Pandemonium item paths link Silver Dragon, Garland, and Kuja loot to exact slots", () => {
  const expected = [
    { id: "item-path.disc-3.portal-to-another-world.silver-dragon-wing-edge-drop", itemId: "game-item.wing-edge", method: "drop", slot: "always", enemyId: "enemy.silver-dragon", encounterId: "encounter.pandemonium.silver-dragon", objectiveId: "disc-3.portal-to-another-world.pandemonium-climax", outcome: "after the Observatory boss victory" },
    { id: "item-path.disc-3.portal-to-another-world.silver-dragon-elixir-steal", itemId: "game-item.elixir", method: "steal", slot: "common", enemyId: "enemy.silver-dragon", encounterId: "encounter.pandemonium.silver-dragon", objectiveId: "disc-3.portal-to-another-world.pandemonium-boss-steals", rate: "70% chance per connected steal check", recovery: "other item paths" },
    { id: "item-path.disc-3.portal-to-another-world.silver-dragon-dragon-mail-steal", itemId: "game-item.dragon-mail", method: "steal", slot: "uncommon", enemyId: "enemy.silver-dragon", encounterId: "encounter.pandemonium.silver-dragon", objectiveId: "disc-3.portal-to-another-world.pandemonium-boss-steals", rate: "23% chance per connected steal check", recovery: "Disc IV Daguerreo shop" },
    { id: "item-path.disc-3.portal-to-another-world.silver-dragon-kaiser-knuckles-steal", itemId: "game-item.kaiser-knuckles", method: "steal", slot: "semi-rare", enemyId: "enemy.silver-dragon", encounterId: "encounter.pandemonium.silver-dragon", objectiveId: "disc-3.portal-to-another-world.pandemonium-boss-steals", rate: "6% chance per connected steal check", recovery: "Chocograph #15" },
    { id: "item-path.disc-3.portal-to-another-world.garland-battle-boots-steal", itemId: "game-item.battle-boots", method: "steal", slot: "common", enemyId: "enemy.garland", encounterId: "encounter.pandemonium.garland", objectiveId: "disc-3.portal-to-another-world.pandemonium-boss-steals", rate: "70% chance per connected steal check", recovery: "Battle Boots chest is available earlier in the Maze" },
    { id: "item-path.disc-3.portal-to-another-world.garland-ninja-gear-steal", itemId: "game-item.ninja-gear", method: "steal", slot: "uncommon", enemyId: "enemy.garland", encounterId: "encounter.pandemonium.garland", objectiveId: "disc-3.portal-to-another-world.pandemonium-boss-steals", rate: "23% chance per connected steal check", recovery: "Disc IV Daguerreo shop" },
    { id: "item-path.disc-3.portal-to-another-world.garland-dark-gear-steal", itemId: "game-item.dark-gear", method: "steal", slot: "semi-rare", enemyId: "enemy.garland", encounterId: "encounter.pandemonium.garland", objectiveId: "disc-3.portal-to-another-world.pandemonium-boss-steals", rate: "6% chance per connected steal check", recovery: "Disc IV Black Mage Village shop" },
    { id: "item-path.disc-3.portal-to-another-world.pandemonium-kuja-ether-steal", itemId: "game-item.ether", method: "steal", slot: "common", enemyId: "enemy.kuja", encounterId: "encounter.pandemonium.kuja", objectiveId: "disc-3.portal-to-another-world.pandemonium-boss-steals", rate: "70% chance per connected steal check", recovery: "other item paths" },
    { id: "item-path.disc-3.portal-to-another-world.pandemonium-carabini-mail-kuja-steal", itemId: "game-item.carabini-mail", method: "steal", slot: "uncommon", enemyId: "enemy.kuja", encounterId: "encounter.pandemonium.kuja", objectiveId: "disc-3.portal-to-another-world.pandemonium-boss-steals", rate: "23% chance per connected steal check", recovery: "Disc IV Daguerreo shop" },
    { id: "item-path.disc-3.portal-to-another-world.pandemonium-kuja-light-robe-steal", itemId: "game-item.light-robe", method: "steal", slot: "rare", enemyId: "enemy.kuja", encounterId: "encounter.pandemonium.kuja", objectiveId: "disc-3.portal-to-another-world.pandemonium-boss-steals", rate: "0.4% per connected steal check", recovery: "Chocograph #18: Ocean", alternateRate: "0.39%" },
  ];

  for (const expectedPath of expected) {
    const path = itemAcquisitionPaths.find((entry) => entry.id === expectedPath.id);
    const enemy = enemyRecords.find((entry) => entry.id === expectedPath.enemyId);
    const encounter = enemyEncounters.find((entry) => entry.id === expectedPath.encounterId);
    const lootTable = expectedPath.method === "steal" ? enemy?.steals : enemy?.drops;
    const slot = lootTable?.find((entry) => entry.itemId === expectedPath.itemId && entry.slot === expectedPath.slot);
    const requiredSources = new Set([...(enemy?.sourceIds ?? []).filter((id) => id !== "opatil-steal-list" && id !== "opatil-drop-list" && !id.startsWith("ffsky-monster-encyclopedia-")), ...(encounter?.sourceIds ?? []), ...(slot?.sourceIds ?? [])]);

    assert.ok(path, `${expectedPath.id} exists`);
    assert.ok(enemy, `${expectedPath.enemyId} exists`);
    assert.equal(enemy?.kind, "boss");
    assert.ok(encounter, `${expectedPath.encounterId} exists`);
    assert.equal(encounter?.kind, "boss");
    assert.deepEqual(encounter?.formation, [{ enemyId: expectedPath.enemyId, quantity: 1 }]);
    assert.ok(slot, `${expectedPath.id} matches an enemy loot slot`);
    assert.equal(path?.itemId, expectedPath.itemId);
    assert.equal(path?.chapterId, "disc-3.portal-to-another-world");
    assert.equal(path?.method, expectedPath.method);
    assert.equal(path?.availability, "one-time-encounter");
    assert.equal(path?.quantity, 1);
    assert.equal(path?.enemyId, expectedPath.enemyId);
    assert.equal(path?.enemyLootSlot, expectedPath.slot);
    assert.deepEqual(path?.encounterIds, [expectedPath.encounterId]);
    assert.ok(path?.walkthroughObjectiveIds?.includes(expectedPath.objectiveId));
    assert.ok(encounter?.objectiveIds.includes(expectedPath.objectiveId));
    assert.ok([...requiredSources].every((sourceId) => path?.sourceIds.includes(sourceId)), `${expectedPath.id} retains enemy, encounter, and slot provenance`);
    for (const sourceId of path?.sourceIds ?? []) {
      assert.ok(sources.some((source) => source.id === sourceId), `${expectedPath.id} references known source ${sourceId}`);
    }

    if (expectedPath.method === "steal") {
      assert.match(path?.conditions ?? "", new RegExp(expectedPath.rate));
      assert.match(path?.conditions ?? "", /source-reported, not release-verified/);
      assert.match(`${path?.conditions ?? ""} ${path?.notes ?? ""}`, new RegExp(expectedPath.recovery, "i"));
      if (expectedPath.alternateRate) assert.match(path?.conditions ?? "", new RegExp(expectedPath.alternateRate));
    } else {
      assert.match(path?.conditions ?? "", /Always drop/);
      assert.match(path?.conditions ?? "", new RegExp(expectedPath.outcome));
    }
  }
});

test("Light Robe links Ocean treasure, Kuja's rare steal, and later synthesis recovery", () => {
  const paths = itemAcquisitionPaths.filter((path) => path.itemId === "game-item.light-robe");
  const oceanPath = paths.find((path) => path.id === "item-path.disc-3.aerial-exploration.light-robe-ocean-chocograph");
  const kujaPath = paths.find((path) => path.id === "item-path.disc-3.portal-to-another-world.pandemonium-kuja-light-robe-steal");
  const synthesisPath = paths.find((path) => path.id === "item-path.disc-4.return-to-gaia.light-robe-synthesis");
  const kuja = enemyRecords.find((enemy) => enemy.id === "enemy.kuja");
  const oceanStep = walkthroughChapters.flatMap((chapter) => chapter.sections.flatMap((section) => section.steps))
    .find((step) => step.id === "high-seas-ocean-chocographs");

  assert.equal(paths.length, 3);
  assert.equal(oceanPath?.method, "chocograph");
  assert.equal(oceanPath?.availability, "single-use");
  assert.match(oceanPath?.conditions ?? "", /Chocograph #18: Ocean/);
  assert.match(oceanPath?.conditions ?? "", /27 Ore, Light Robe, Whale Whisker, and an Alexander Card/);
  assert.equal(kujaPath?.method, "steal");
  assert.equal(kujaPath?.enemyId, "enemy.kuja");
  assert.equal(kujaPath?.enemyLootSlot, "rare");
  assert.deepEqual(kujaPath?.encounterIds, ["encounter.pandemonium.kuja"]);
  assert.match(kujaPath?.conditions ?? "", /0\.4% per connected steal check/);
  assert.match(kujaPath?.conditions ?? "", /Opa-Til lists 0\.39%/);
  assert.ok(kuja?.steals.some((slot) => slot.slot === "rare" && slot.itemId === "game-item.light-robe"));
  assert.equal(synthesisPath?.method, "synthesis");
  assert.equal(synthesisPath?.availability, "repeatable");
  assert.ok(oceanStep?.text.includes("Ocean includes a Light Robe"));
  for (const path of [oceanPath, kujaPath, synthesisPath]) {
    assert.ok(path?.walkthroughObjectiveIds?.includes("disc-3.white-robe"));
    assert.ok(path?.sourceIds.every((sourceId) => sources.some((source) => source.id === sourceId)));
  }
});

test("Soulcage item paths link every sourced steal and drop slot to its one-time encounter", () => {
  const enemy = enemyRecords.find((entry) => entry.id === "enemy.soulcage");
  const encounter = enemyEncounters.find((entry) => entry.id === "encounter.iifa-tree.soulcage");
  const expected = [
    { id: "item-path.disc-2.iifa-tree.soulcage-oak-staff-steal", itemId: "game-item.oak-staff", method: "steal", slot: "common", objectiveId: "disc-2.iifa-tree.soulcage-steals", markers: ["Common slot", "each attempt can fail"] },
    { id: "item-path.disc-2.iifa-tree.soulcage-magician-cloak-steal", itemId: "game-item.magician-cloak", method: "steal", slot: "uncommon", objectiveId: "disc-2.iifa-tree.soulcage-steals", markers: ["Uncommon slot", "each attempt can fail"] },
    { id: "item-path.disc-2.iifa-tree.soulcage-brigandine-steal", itemId: "game-item.brigandine", method: "steal", slot: "semi-rare", objectiveId: "disc-2.iifa-tree.soulcage-steals", markers: ["Semi-Rare slot", "each attempt can fail", "Caves of Narshe calls it Rare"] },
    { id: "item-path.disc-2.iifa-tree.soulcage-phoenix-pinion-drop", itemId: "game-item.phoenix-pinion", method: "drop", slot: "always", objectiveId: null, markers: ["normal KO victory", "Always Phoenix Pinion", "Opa-Til"] },
    { id: "item-path.disc-2.iifa-tree.soulcage-elixir-common-drop", itemId: "game-item.elixir", method: "drop", slot: "common", objectiveId: null, markers: ["normal KO victory", "37.5%", "source-reported, not release-verified", "Opa-Til lists one Common Elixir slot"] },
    { id: "item-path.disc-2.iifa-tree.soulcage-elixir-uncommon-drop", itemId: "game-item.elixir", method: "drop", slot: "uncommon", objectiveId: null, markers: ["normal KO victory", "12.5%", "source-reported, not release-verified", "Opa-Til lists only the Common Elixir slot"] },
    { id: "item-path.disc-2.iifa-tree.soulcage-elixir-rare-drop", itemId: "game-item.elixir", method: "drop", slot: "rare", objectiveId: null, markers: ["normal KO victory", "0.391%", "source-reported, not release-verified", "Opa-Til lists only the Common Elixir slot"] },
  ];

  assert.ok(enemy);
  assert.equal(enemy?.kind, "boss");
  assert.ok(encounter);
  assert.equal(encounter?.kind, "boss");
  assert.deepEqual(encounter?.formation, [{ enemyId: "enemy.soulcage", quantity: 1 }]);
  assert.ok(enemy?.sourceIds.includes("opatil-drop-list"));

  const itemBearingSlots = [
    ...enemy.steals.filter((slot) => slot.itemId).map((slot) => ({ method: "steal", slot: slot.slot, itemId: slot.itemId })),
    ...enemy.drops.filter((slot) => slot.itemId).map((slot) => ({ method: "drop", slot: slot.slot, itemId: slot.itemId })),
  ].sort((a, b) => `${a.method}-${a.slot}-${a.itemId}`.localeCompare(`${b.method}-${b.slot}-${b.itemId}`));
  assert.deepEqual(itemBearingSlots, expected.map(({ method, slot, itemId }) => ({ method, slot, itemId }))
    .sort((a, b) => `${a.method}-${a.slot}-${a.itemId}`.localeCompare(`${b.method}-${b.slot}-${b.itemId}`)));

  for (const expectedPath of expected) {
    const path = itemAcquisitionPaths.find((entry) => entry.id === expectedPath.id);
    const lootTable = expectedPath.method === "steal" ? enemy?.steals : enemy?.drops;
    const slot = lootTable?.find((entry) => entry.itemId === expectedPath.itemId && entry.slot === expectedPath.slot);
    const requiredSources = new Set([...(encounter?.sourceIds ?? []), ...(slot?.sourceIds ?? [])]);

    assert.ok(path, `${expectedPath.id} exists`);
    assert.ok(slot, `${expectedPath.id} matches an enemy slot`);
    assert.equal(path?.itemId, expectedPath.itemId);
    assert.equal(path?.chapterId, "disc-2.iifa-tree");
    assert.equal(path?.method, expectedPath.method);
    assert.equal(path?.availability, "one-time-encounter");
    assert.equal(path?.quantity, 1);
    assert.equal(path?.enemyId, "enemy.soulcage");
    assert.equal(path?.enemyLootSlot, expectedPath.slot);
    assert.deepEqual(path?.encounterIds, ["encounter.iifa-tree.soulcage"]);
    assert.ok([...requiredSources].every((sourceId) => path?.sourceIds.includes(sourceId)), `${expectedPath.id} retains enemy, encounter, and slot provenance`);
    for (const marker of expectedPath.markers) {
      assert.ok(path?.conditions?.includes(marker) || path?.notes?.includes(marker), `${expectedPath.id} retains ${marker}`);
    }
    if (expectedPath.objectiveId) assert.ok(path?.walkthroughObjectiveIds?.includes(expectedPath.objectiveId));
    else assert.ok(!path?.walkthroughObjectiveIds?.includes("disc-2.iifa-tree.soulcage-steals"), `${expectedPath.id} is not misfiled under the steal checklist`);
    for (const sourceId of path?.sourceIds ?? []) {
      assert.ok(sources.some((source) => source.id === sourceId), `${expectedPath.id} references known source ${sourceId}`);
    }
  }
});

test("Disc II Mistodon steals separate fixed fights from the source-reported limited downhill pool", () => {
  const expected = [
    { id: "item-path.disc-2.battle-of-iifa-tree.mistodon-upper-pair-ore-common-steal", itemId: "game-item.ore", slot: "common", encounterId: "encounter.iifa-tree-return.mistodon-upper-pair", availability: "one-time-encounter", routeSourceId: "gamefaqs-battle-iifa-tree-71891" },
    { id: "item-path.disc-2.battle-of-iifa-tree.mistodon-upper-pair-hi-potion-uncommon-steal", itemId: "game-item.hi-potion", slot: "uncommon", encounterId: "encounter.iifa-tree-return.mistodon-upper-pair", availability: "one-time-encounter", routeSourceId: "gamefaqs-battle-iifa-tree-71891" },
    { id: "item-path.disc-2.battle-of-iifa-tree.mistodon-after-dagger-ore-common-steal", itemId: "game-item.ore", slot: "common", encounterId: "encounter.iifa-tree-return.mistodon-after-dagger", availability: "one-time-encounter", routeSourceId: "jegged-iifa-tree-revisited" },
    { id: "item-path.disc-2.battle-of-iifa-tree.mistodon-after-dagger-hi-potion-uncommon-steal", itemId: "game-item.hi-potion", slot: "uncommon", encounterId: "encounter.iifa-tree-return.mistodon-after-dagger", availability: "one-time-encounter", routeSourceId: "jegged-iifa-tree-revisited" },
    { id: "item-path.disc-2.battle-of-iifa-tree.mistodon-downhill-ore-common-steal", itemId: "game-item.ore", slot: "common", encounterId: "encounter.iifa-tree-return.mistodon-reported-downhill-pool", availability: "limited-window", routeSourceId: "gamefaqs-wrapping-up-disc-2-79143" },
    { id: "item-path.disc-2.battle-of-iifa-tree.mistodon-downhill-hi-potion-uncommon-steal", itemId: "game-item.hi-potion", slot: "uncommon", encounterId: "encounter.iifa-tree-return.mistodon-reported-downhill-pool", availability: "limited-window", routeSourceId: "gamefaqs-wrapping-up-disc-2-79143" },
  ];

  for (const expectedPath of expected) {
    const path = itemAcquisitionPaths.find((entry) => entry.id === expectedPath.id);
    const enemy = enemyRecords.find((entry) => entry.id === "enemy.mistodon-a");
    const encounter = enemyEncounters.find((entry) => entry.id === expectedPath.encounterId);
    const lootSlot = enemy?.steals.find((entry) => entry.slot === expectedPath.slot && entry.itemId === expectedPath.itemId);

    assert.ok(path, `${expectedPath.id} exists`);
    assert.equal(encounter?.chapterId, "disc-2.battle-of-iifa-tree");
    assert.ok(encounter?.formation.some((entry) => entry.enemyId === "enemy.mistodon-a"), `${expectedPath.id} encounter contains Mistodon [A]`);
    assert.equal(path?.itemId, expectedPath.itemId);
    assert.equal(path?.method, "steal");
    assert.equal(path?.availability, expectedPath.availability);
    assert.equal(path?.enemyId, "enemy.mistodon-a");
    assert.equal(path?.enemyLootSlot, expectedPath.slot);
    assert.deepEqual(path?.encounterIds, [expectedPath.encounterId]);
    assert.equal(path?.quantity, 1);
    assert.ok(path?.walkthroughObjectiveIds?.includes("disc-2.battle-of-iifa-tree.mistodon-steals"));
    assert.ok(path?.sourceIds.includes("gamefaqs-enemy-list-71891"), `${expectedPath.id} cites the enemy loot table`);
    assert.ok(path?.sourceIds.includes(expectedPath.routeSourceId), `${expectedPath.id} cites its route/encounter source`);
    assert.ok(path?.sourceIds.includes(lootSlot?.sourceIds[0] ?? ""), `${expectedPath.id} cites the steal slot`);
    for (const sourceId of path?.sourceIds ?? []) assert.ok(sources.some((source) => source.id === sourceId), `${expectedPath.id} references known source ${sourceId}`);
  }

  const downhillPaths = expected.filter((entry) => entry.encounterId === "encounter.iifa-tree-return.mistodon-reported-downhill-pool");
  assert.equal(downhillPaths.length, 2);
  assert.ok(downhillPaths.every((entry) => itemAcquisitionPaths.find((path) => path.id === entry.id)?.conditions?.includes("source-reported limited downhill opportunity") && itemAcquisitionPaths.find((path) => path.id === entry.id)?.conditions?.includes("not confirmed as repeatable")));
  assert.equal(missables.find((entry) => entry.id === "missable.disc-2.battle-of-iifa-tree.mistodon-steals")?.classification.includes("permanent"), false);
});

test("Silk Robe has its frog reward, synthesis recovery, and sourced ingredients", () => {
  const silkRobePaths = itemAcquisitionPaths.filter((path) => path.itemId === "game-item.silk-robe");
  const blackCatCandidate = silkRobePaths.find((path) => path.id === "item-path.disc-4.return-to-gaia.silk-robe-black-cat-synthesis");
  const expectedSynthesisIds = [
    "item-path.disc-3.card-tournament.silk-robe-treno-synthesis",
    "item-path.disc-2.return-to-lindblum.silk-robe-synthesis",
    "item-path.disc-2.outer-continent.silk-robe-black-mage-village-synthesis",
    "item-path.disc-3.the-home-front.silk-robe-alexandria-synthesis",
    "item-path.disc-3.aerial-exploration.silk-robe-daguerreo-synthesis",
    "item-path.disc-3.on-the-high-seas.silk-robe-lindblum-synthesis",
  ];
  const frogReward = silkRobePaths.find((path) => path.id === "item-path.disc-1.exploring-lindblum-kingdom.silk-robe-nine-frogs");
  const synthesisPaths = expectedSynthesisIds.map((id) => silkRobePaths.find((path) => path.id === id));
  const silkShirt = itemAcquisitionPaths.find((path) => path.id === "item-path.disc-1.village-of-dali.silk-shirt-shop");
  const bandana = itemAcquisitionPaths.find((path) => path.id === "item-path.disc-2.treno.bandana-shop");
  const recipe = synthesisRecipes.find((entry) => entry.id === "synthesis-recipe.silk-robe");

  assert.equal(gameItems.find((item) => item.id === "game-item.silk-shirt")?.name, "Silk Shirt");
  assert.equal(silkRobePaths.length, 10);
  assert.equal(blackCatCandidate?.availability, "limited-window");
  assert.equal(blackCatCandidate?.cost?.amount, 2000);
  assert.ok(blackCatCandidate?.sourceIds.includes("icksmehl-shops-disc-4"));
  assert.ok(blackCatCandidate?.sourceIds.includes("gamefaqs-shops-71891"));
  assert.equal(frogReward?.method, "quest-reward");
  assert.equal(frogReward?.availability, "single-use");
  assert.match(frogReward?.conditions ?? "", /nine frogs/i);
  assert.ok(frogReward?.walkthroughObjectiveIds?.includes("disc-1.exploring-lindblum-kingdom.frog-catching"));
  assert.ok(synthesisPaths.every((path) => path?.method === "synthesis" && path.recipeId === "synthesis-recipe.silk-robe"));
  assert.ok(synthesisPaths.every((path) => path?.availability === "repeatable" && path.cost?.amount === 2000));
  assert.match(silkRobePaths.find((path) => path.id === "item-path.disc-2.return-to-lindblum.silk-robe-synthesis")?.conditions ?? "", /disc number/i);
  assert.deepEqual(recipe?.ingredients, [
    { itemId: "game-item.silk-shirt", quantity: 1 },
    { itemId: "game-item.bandana", quantity: 1 },
  ]);
  assert.equal(recipe?.cost.amount, 2000);
  assert.ok(silkShirt);
  assert.equal(silkShirt.cost?.amount, 400);
  assert.ok(bandana);
  assert.equal(bandana.cost?.amount, 500);
  assert.ok(itemCatalogCoverage.chapterIds.includes("disc-1.village-of-dali"));
  assert.ok(sources.some((source) => source.id === "cavesofnarshe-ff9-robes"));

  for (const path of [...silkRobePaths, ...(silkShirt ? [silkShirt] : []), ...(bandana ? [bandana] : [])]) {
    for (const sourceId of path.sourceIds) {
      assert.ok(sources.some((source) => source.id === sourceId), `${path.id} references unknown source ${sourceId}`);
    }
  }
  for (const sourceId of recipe?.sourceIds ?? []) {
    assert.ok(sources.some((source) => source.id === sourceId), `recipe references unknown source ${sourceId}`);
  }

});

test("Phoenix Pinion and Gysahl Greens have source-backed acquisition and recipe paths", () => {
  const pinionPaths = itemAcquisitionPaths.filter((path) => path.itemId === "game-item.phoenix-pinion");
  const pinionsById = new Map(pinionPaths.map((path) => [path.id, path]));
  const greenPaths = itemAcquisitionPaths.filter((path) => path.itemId === "game-item.gysahl-greens");
  const recipe = synthesisRecipes.find((entry) => entry.id === "synthesis-recipe.phoenix-pinion");
  const synthesisPath = pinionsById.get("item-path.disc-4.memoria.phoenix-pinion-hades-synthesis");
  const fixedCleyra = [
    "item-path.disc-2.cleyra.first-staircase-phoenix-pinion",
    "item-path.disc-2.cleyra.bridge-mushrooms-phoenix-pinion",
    "item-path.disc-2.cleyra.harproom-phoenix-pinion",
  ].map((id) => pinionsById.get(id));
  const bossDrops = pinionPaths.filter((path) => path.method === "drop");
  const redemption = pinionsById.get("item-path.disc-1.exploring-lindblum-kingdom.phoenix-pinion-mene-redemption");
  const kuponut = pinionsById.get("item-path.disc-4.return-to-gaia.phoenix-pinion-kupo-nut");
  const chocoFive = pinionsById.get("item-path.disc-2.outer-continent.phoenix-pinion-abandoned-beach");
  const chocoSeventeen = pinionsById.get("item-path.disc-3.aerial-exploration.phoenix-pinion-sea-at-dusk");
  const cavesItems = sources.find((source) => source.id === "cavesofnarshe-ff9-items");
  const cavesChocobo = sources.find((source) => source.id === "cavesofnarshe-ff9-chocobo-guide");

  assert.equal(pinionPaths.length, 74);
  assert.equal(pinionsById.get("item-path.disc-3.card-tournament.treno-catoblepas-phoenix-pinion-semi-rare-steal")?.availability, "one-time-encounter");
  for (const id of [
    "item-path.disc-4.memoria.behemoth-b.phoenix-pinion-common-steal",
    "item-path.disc-4.memoria.behemoth-b.phoenix-pinion-uncommon-steal",
    "item-path.disc-4.memoria.behemoth-b.phoenix-pinion-semi-rare-steal",
    "item-path.disc-4.memoria.behemoth-b.phoenix-pinion-rare-steal",
    "item-path.disc-4.memoria.maliris-b.phoenix-pinion-semi-rare-steal",
    "item-path.disc-4.memoria.maliris-b.phoenix-pinion-rare-steal",
  ]) assert.equal(pinionsById.get(id)?.availability, "repeatable");
  assert.equal(pinionsById.get("item-path.disc-1.alexandria.phoenix-pinion-starting")?.method, "starting-inventory");
  assert.equal(fixedCleyra.length, 3);
  assert.ok(fixedCleyra.every((path) => path?.availability === "single-use"));
  assert.equal(pinionsById.get("item-path.disc-2.cleyra.evacuation-cathedral-phoenix-pinion")?.availability, "conditional");
  assert.equal(pinionsById.get("item-path.disc-2.cleyra.stiltzkin-2-phoenix-pinion")?.cost?.amount, 444);
  assert.equal(pinionsById.get("item-path.disc-2.journey-to-outer-continent.stiltzkin-3-phoenix-pinion")?.cost?.amount, 555);
  assert.equal(chocoFive?.quantity, 9);
  assert.equal(chocoSeventeen?.quantity, 15);
  assert.equal(redemption?.method, "point-redemption");
  assert.match(redemption?.conditions ?? "", /150 Hot & Cold points/);
  assert.match(redemption?.conditions ?? "", /Phoenix Down/);
  assert.equal(kuponut?.availability, "conditional");
  assert.equal(bossDrops.length, 5);
  assert.ok(bossDrops.every((path) => path.availability === "one-time-encounter"));
  assert.ok(synthesisPath);
  assert.deepEqual(recipe?.ingredients, [
    { itemId: "game-item.phoenix-down", quantity: 1 },
    { itemId: "game-item.gysahl-greens", quantity: 1 },
  ]);
  assert.equal(recipe?.cost.amount, 300);
  assert.ok(equipmentAbilityClaims.some((claim) => claim.itemId === "game-item.phoenix-pinion" && claim.abilityName === "Phoenix"));

  assert.equal(greenPaths.length, 8);
  assert.equal(greenPaths.find((path) => path.method === "shop")?.cost?.amount, 80);
  assert.match(greenPaths.find((path) => path.method === "point-redemption")?.conditions ?? "", /10 Hot & Cold points/);
  assert.ok(cavesItems?.notes.includes("Earth Guardian, Kraken, Lich, Maliris, and Soulcage"));
  assert.ok(cavesChocobo?.notes.includes("Phoenix Down"));

  for (const path of [...pinionPaths, ...greenPaths]) {
    for (const sourceId of path.sourceIds) {
      assert.ok(sources.some((source) => source.id === sourceId), `${path.id} references unknown source ${sourceId}`);
    }
  }
  for (const sourceId of recipe?.sourceIds ?? []) {
    assert.ok(sources.some((source) => source.id === sourceId), `recipe references unknown source ${sourceId}`);
  }
});

test("Magician Shoes and Bone Wrist have sourced acquisition and recovery paths", () => {
  const magicianShoes = itemAcquisitionPaths.filter((path) => path.itemId === "game-item.magician-shoes");
  const lindblumDiscII = magicianShoes.find((path) => path.id === "item-path.disc-2.return-to-lindblum.magician-shoes-post-cleyra-synthesis");
  const boneWrist = itemAcquisitionPaths.filter((path) => path.itemId === "game-item.bone-wrist");
  const recipe = synthesisRecipes.find((entry) => entry.id === "synthesis-recipe.magician-shoes");
  const stealObjective = objectives.find((objective) => objective.id === "disc-2.journey-to-cleyra.ralvurahva-steals");
  const warning = missables.find((entry) => entry.id === "missable.disc-2.journey-to-cleyra.ralvurahva-steals");
  const shoesClaims = equipmentAbilityClaims.filter((claim) => claim.itemId === "game-item.magician-shoes");

  assert.equal(magicianShoes.length, 8);
  assert.equal(magicianShoes.filter((path) => path.method === "chest").length, 2);
  assert.equal(magicianShoes.filter((path) => path.method === "synthesis").length, 6);
  assert.equal(lindblumDiscII?.availability, "limited-window");
  assert.equal(lindblumDiscII?.recommendedBeforeChapterId, "disc-2.return-to-lindblum");
  assert.ok(lindblumDiscII?.walkthroughObjectiveIds?.includes("disc-2.return-to-lindblum.optional-shop-stock"));
  assert.ok(lindblumDiscII?.sourceIds.includes("gamefaqs-return-to-lindblum-71891"));
  assert.match(lindblumDiscII?.notes ?? "", /Current-release live stock is unverified/);
  assert.equal(boneWrist.length, 7);
  assert.equal(boneWrist.filter((path) => path.method === "shop").length, 6);
  assert.equal(boneWrist.find((path) => path.method === "steal")?.availability, "one-time-encounter");
  assert.deepEqual(recipe?.ingredients, [
    { itemId: "game-item.germinas-boots", quantity: 1 },
    { itemId: "game-item.bone-wrist", quantity: 1 },
  ]);
  assert.equal(recipe?.cost.amount, 1500);
  assert.equal(shoesClaims.length, 3);
  assert.deepEqual(new Set(shoesClaims.map((claim) => claim.abilityName)), new Set(["Blind", "Clear Headed", "MP+10%"]));
  assert.equal(equipmentAbilityClaims.find((claim) => claim.itemId === "game-item.bone-wrist")?.abilityName, "Add Status");
  assert.ok(stealObjective?.sourceIds.includes("gamefaqs-items-71891"));
  assert.ok(warning?.recovery?.includes("Bone Wrist"));
  assert.ok(warning?.recovery?.includes("Mythril Fork later at Conde Petie, Black Mage Village, Lindblum, or Esto Gaza"));
  assert.ok(itemCatalogCoverage.chapterIds.includes("disc-2.journey-to-cleyra"));

  for (const path of [...magicianShoes, ...boneWrist]) {
    for (const sourceId of path.sourceIds) {
      assert.ok(sources.some((source) => source.id === sourceId), `${path.id} references unknown source ${sourceId}`);
    }
  }
  for (const sourceId of recipe?.sourceIds ?? []) {
    assert.ok(sources.some((source) => source.id === sourceId), `recipe references unknown source ${sourceId}`);
  }
});

test("Silk Shirt has source-backed starting, encounter, reward, and shop routes", () => {
  const silkShirtPaths = itemAcquisitionPaths.filter((path) => path.itemId === "game-item.silk-shirt");
  const pathsById = new Map(silkShirtPaths.map((path) => [path.id, path]));
  const blankCopy = pathsById.get("item-path.disc-1.evil-forest.blank-silk-shirt");
  const blackWaltzSteal = pathsById.get("item-path.disc-1.ice-cavern.black-waltz-1-silk-shirt-steal");
  const swordfightReward = pathsById.get("item-path.disc-1.alexandria.swordfight-silk-shirt-reward");
  const shopPaths = [
    "item-path.disc-1.village-of-dali.silk-shirt-shop",
    "item-path.disc-2.treno.silk-shirt-shop",
    "item-path.disc-2.return-to-lindblum.silk-shirt-shop",
    "item-path.disc-2.outer-continent.silk-shirt-black-mage-village-shop",
  ].map((id) => pathsById.get(id));

  assert.equal(silkShirtPaths.length, 10);
  assert.equal(pathsById.get("item-path.disc-1.alexandria.steiner-pole-room-silk-shirt-steal")?.method, "steal");
  assert.equal(pathsById.get("item-path.disc-1.ice-cavern.garnet-starting-silk-shirt")?.method, "starting-equipment");
  assert.equal(pathsById.get("item-path.disc-2.madain-sari.eiko-starting-silk-shirt")?.method, "starting-equipment");
  assert.equal(blankCopy?.availability, "limited-window");
  assert.equal(blankCopy?.recommendedBeforeChapterId, "disc-1.evil-forest");
  assert.ok(blankCopy?.walkthroughObjectiveIds?.includes("disc-1.evil-forest.blank-equipment"));
  assert.equal(blackWaltzSteal?.availability, "one-time-encounter");
  assert.ok(blackWaltzSteal?.walkthroughObjectiveIds?.includes("disc-1.ice-cavern.boss-steals"));
  assert.equal(swordfightReward?.availability, "conditional");
  assert.match(swordfightReward?.conditions ?? "", /80–99 nobles/);
  assert.match(swordfightReward?.conditions ?? "", /100 nobles.*Moonstone #1/);
  assert.ok(shopPaths.every((path) => path?.method === "shop"));
  assert.deepEqual(shopPaths.map((path) => path?.availability), ["repeatable", "limited-window", "limited-window", "repeatable"]);
  assert.equal(shopPaths[2]?.recommendedBeforeChapterId, "disc-2.return-to-lindblum");
  assert.ok(shopPaths.every((path) => path?.cost?.amount === 400));
  assert.ok(itemCatalogCoverage.chapterIds.includes("disc-1.alexandria"));
  assert.ok(itemCatalogCoverage.chapterIds.includes("disc-1.evil-forest"));
  assert.ok(itemCatalogCoverage.chapterIds.includes("disc-1.ice-cavern"));
  assert.ok(itemCatalogCoverage.chapterIds.includes("disc-2.madain-sari"));

  for (const path of silkShirtPaths) {
    for (const sourceId of path.sourceIds) {
      assert.ok(sources.some((source) => source.id === sourceId), `${path.id} references unknown source ${sourceId}`);
    }
  }
});

test("Bandana has a hidden pickup and source-backed Disc II/III shop routes", () => {
  const bandanaPaths = itemAcquisitionPaths.filter((path) => path.itemId === "game-item.bandana");
  const pathsById = new Map(bandanaPaths.map((path) => [path.id, path]));
  const pickup = pathsById.get("item-path.disc-2.return-to-lindblum.dragon-gate-bandana-pickup");
  const cleyra = pathsById.get("item-path.disc-2.cleyra.bandana-shop");
  const fossilRoo = pathsById.get("item-path.disc-2.journey-to-outer-continent.fossil-roo-bandana-shop");
  const earlyBlackMageVillage = pathsById.get("item-path.disc-2.outer-continent.bandana-black-mage-village-shop");
  const shopPaths = [
    "item-path.disc-2.treno.bandana-shop",
    "item-path.disc-2.cleyra.bandana-shop",
    "item-path.disc-2.return-to-lindblum.bandana-shop",
    "item-path.disc-2.return-to-lindblum.dragon-gate-bandana-shop",
    "item-path.disc-2.journey-to-outer-continent.fossil-roo-bandana-shop",
    "item-path.disc-2.outer-continent.bandana-black-mage-village-shop",
    "item-path.disc-3-stock.black-mage-village.bandana",
  ].map((id) => pathsById.get(id));

  assert.equal(bandanaPaths.length, 8);
  assert.equal(pickup?.method, "hidden-pickup");
  assert.ok(pickup?.walkthroughObjectiveIds?.includes("disc-2.return-to-lindblum.treasure-sweep"));
  assert.equal(cleyra?.availability, "limited-window");
  assert.ok(cleyra?.walkthroughObjectiveIds?.includes("disc-2.cleyra.shop-stock"));
  assert.equal(fossilRoo?.availability, "limited-window");
  assert.equal(earlyBlackMageVillage?.availability, "repeatable");
  assert.ok(shopPaths.every((path) => path?.method === "shop" && path.cost?.amount === 500));
  assert.ok(itemCatalogCoverage.chapterIds.includes("disc-2.journey-to-outer-continent"));
  assert.ok(itemCatalogCoverage.chapterIds.includes("disc-2.outer-continent"));

  for (const path of bandanaPaths) {
    for (const sourceId of path.sourceIds) {
      assert.ok(sources.some((source) => source.id === sourceId), `${path.id} references unknown source ${sourceId}`);
    }
  }
});

test("Daguerreo Disc III stock paths preserve the complete cross-source inventory", () => {
  const expectedDrsliceRows = [
    ["item-path.disc-3.aerial-exploration.gladius-daguerreo-shop", "game-item.gladius", 2300],
    ["item-path.disc-3-stock.daguerreo.zorlin-shape", "game-item.zorlin-shape", 6000],
    ["item-path.disc-3-stock.daguerreo.rune-blade", "game-item.rune-blade", 8900],
    ["item-path.disc-3-stock.daguerreo.obelisk", "game-item.obelisk", 6000],
    ["item-path.disc-3-stock.daguerreo.tiger-fangs", "game-item.tiger-fangs", 13500],
    ["item-path.disc-3-stock.daguerreo.mythril-racket", "game-item.mythril-racket", 2250],
    ["item-path.disc-3-stock.daguerreo.asuras-rod", "game-item.asuras-rod", 3180],
    ["item-path.disc-3-stock.daguerreo.hamelin", "game-item.hamelin", 5700],
    ["item-path.disc-3-stock.daguerreo.octagon-rod", "game-item.octagon-rod", 4500],
    ["item-path.disc-3-stock.daguerreo.mage-masher", "game-item.mage-masher", 500],
    ["item-path.disc-3-stock.daguerreo.mythril-dagger", "game-item.mythril-dagger", 950],
    ["item-path.disc-3-stock.daguerreo.rising-sun", "game-item.rising-sun", 500],
    ["item-path.disc-3.aerial-exploration.bone-wrist-daguerreo-shop", "game-item.bone-wrist", 330],
    ["item-path.disc-3-stock.daguerreo.mythril-armlet", "game-item.mythril-armlet", 500],
    ["item-path.disc-3.aerial-exploration.chimera-armlet-daguerreo-shop", "game-item.chimera-armlet", 1200],
    ["item-path.disc-3-stock.daguerreo.egoists-armlet", "game-item.egoists-armlet", 2000],
    ["item-path.disc-3.aerial-exploration.n-kai-armlet-daguerreo-shop", "game-item.n-kai-armlet", 3000],
    ["item-path.disc-3.aerial-exploration.jade-armlet-daguerreo-shop", "game-item.jade-armlet", 3400],
    ["item-path.disc-3-stock.daguerreo.venetia-shield", "game-item.venetia-shield", 2800],
    ["item-path.disc-3-stock.daguerreo.defense-gloves", "game-item.defense-gloves", 6000],
    ["item-path.disc-3-stock.daguerreo.lamias-tiara", "game-item.lamias-tiara", 800],
    ["item-path.disc-3-stock.daguerreo.twist-headband", "game-item.twist-headband", 1200],
    ["item-path.disc-3-stock.daguerreo.golden-hairpin", "game-item.golden-hairpin", 3700],
    ["item-path.disc-3-stock.daguerreo.coronet", "game-item.coronet", 4400],
    ["item-path.disc-3-stock.daguerreo.diamond-helm", "game-item.diamond-helm", 3000],
    ["item-path.disc-3-stock.daguerreo.gaia-gear", "game-item.gaia-gear", 8700],
    ["item-path.disc-3-stock.daguerreo.demons-vest", "game-item.demons-vest", 10250],
    ["item-path.disc-3-stock.daguerreo.demons-mail", "game-item.demons-mail", 5900],
    ["item-path.disc-3-stock.daguerreo.diamond-armor", "game-item.diamond-armor", 8800],
  ];
  const drsliceRows = expectedDrsliceRows.map(([id]) => itemAcquisitionPaths.find((path) => path.id === id));
  const magicArmlet = itemAcquisitionPaths.find((path) => path.id === "item-path.disc-3-stock.daguerreo.magic-armlet");
  const magicRacket = itemAcquisitionPaths.find((path) => path.id === "item-path.disc-3-stock.daguerreo.magic-racket");
  const magicRacketItem = gameItems.find((item) => item.id === "game-item.magic-racket");
  const magicRacketRouteIds = [
    "item-path.disc-3.on-the-high-seas.magic-racket-lindblum-shop",
    "item-path.disc-3.forgotten-continent.magic-racket-oeilvert-mogshop",
    "item-path.disc-3.desert-palace.magic-racket-mogshop",
    "item-path.disc-3.lost-continent.magic-racket-esto-gaza-shop",
    "item-path.disc-3-stock.daguerreo.magic-racket",
  ];
  const magicRacketRoutes = magicRacketRouteIds.map((id) => itemAcquisitionPaths.find((path) => path.id === id));
  const magicRacketObjective = objectives.find((objective) => objective.id === "disc-3.magic-racket");
  const magicRacketTargets = sourceInventoryTargets.filter((target) => target.itemId === "game-item.magic-racket");
  const jeggedRackets = sources.find((source) => source.id === "jegged-rackets");
  const stockObjective = objectives.find((objective) => objective.id === "disc-3.aerial-exploration.daguerreo-stock");
  const eliteGrindlabDaguerreo = sources.find((source) => source.id === "elitegrindlab-daguerreo");
  const abilityObjective = objectives.find((objective) => objective.id === "disc-3.aerial-exploration.daguerreo-unique-abilities");
  const abilityWarning = missables.find((warning) => warning.id === "missable.disc-3.aerial-exploration.daguerreo-unique-abilities");
  const daguerreoShopStep = walkthroughChapters.find((chapter) => chapter.areaId === "disc-3.aerial-exploration")
    ?.sections.flatMap((section) => section.steps).find((step) => step.id === "aerial-daguerreo-weapon-shop");

  assert.equal(expectedDrsliceRows.length, 29);
  for (const [index, [id, itemId, price]] of expectedDrsliceRows.entries()) {
    const path = drsliceRows[index];
    assert.ok(path, `${id} exists`);
    assert.equal(path?.itemId, itemId);
    assert.equal(path?.cost?.amount, price);
    assert.equal(path?.method, "shop");
    assert.equal(path?.chapterId, "disc-3.aerial-exploration");
    assert.match(path?.shopName ?? "", /Daguerreo/i);
    assert.ok(path?.sourceIds.includes("drslice-daguerreo-armory"));
    assert.ok(path?.sourceIds.includes("rpgclassics-shops"));
    assert.ok(path?.walkthroughObjectiveIds?.includes("disc-3.aerial-exploration.daguerreo-stock"));
    assert.ok(path?.sourceIds.every((sourceId) => sources.some((source) => source.id === sourceId)));
  }

  assert.equal(magicArmlet?.cost?.amount, 1000);
  assert.equal(magicArmlet?.availability, "repeatable");
  assert.ok(magicArmlet?.sourceIds.includes("gamefaqs-shops-71891"));
  assert.ok(magicArmlet?.sourceIds.includes("rpgclassics-shops"));
  assert.ok(!magicArmlet?.sourceIds.includes("drslice-daguerreo-armory"));
  assert.equal(magicRacketItem?.category, "equipment");
  assert.equal(magicRacket?.cost?.amount, 1350);
  assert.equal(magicRacket?.availability, "limited-window");
  assert.match(magicRacket?.conditions ?? "", /separate from DrSlice and RPGClassics' Mythril Racket listing/);
  assert.ok(magicRacket?.notes?.includes("Mythril Racket"));
  assert.ok(magicRacket?.sourceIds.includes("gamefaqs-shops-71891"));
  assert.ok(!magicRacket?.sourceIds.includes("drslice-daguerreo-armory"));
  assert.ok(magicRacketItem?.sourceIds.includes("jegged-rackets"));
  assert.equal(magicRacketRoutes.length, 5);
  for (const path of magicRacketRoutes) {
    assert.ok(path, "each source-listed Magic Racket seller has a path");
    assert.equal(path?.itemId, "game-item.magic-racket");
    assert.equal(path?.cost?.amount, 1350);
    assert.ok(path?.sourceIds.includes("gamefaqs-items-71891"));
    assert.ok(path?.sourceIds.includes("gamefaqs-shops-71891"));
    assert.ok(path?.walkthroughObjectiveIds?.includes("disc-3.magic-racket"));
    assert.ok(path?.sourceIds.every((sourceId) => sources.some((source) => source.id === sourceId)));
  }
  assert.equal(magicRacketRoutes[0]?.availability, "repeatable");
  assert.deepEqual(magicRacketRoutes.slice(1).map((path) => path?.availability), [
    "limited-window", "limited-window", "limited-window", "limited-window",
  ]);
  assert.ok(magicRacketRoutes[1]?.conditions?.includes("exact point when the exterior shop stops being reachable"));
  assert.ok(magicRacketRoutes[2]?.conditions?.includes("Lindblum retains a later source"));
  assert.ok(magicRacketRoutes[3]?.conditions?.includes("Lindblum's later Disc III–IV stock"));
  assert.ok(magicRacketItem?.sourceIds.includes("gamefaqs-items-71891"));
  assert.ok(!magicRacketItem?.sourceIds.includes("drslice-daguerreo-armory"));
  assert.ok(magicRacketObjective?.chapterIds.includes("disc-3.on-the-high-seas"));
  assert.ok(magicRacketObjective?.chapterIds.includes("disc-4.final-preparations"));
  assert.equal(magicRacketTargets.find((target) => target.id.endsWith("magic-racket-end-inventory-3"))?.targetQuantity, 3);
  assert.equal(magicRacketTargets.find((target) => target.id.endsWith("magic-racket-end-inventory-3"))?.basis, "end-inventory");
  assert.equal(magicRacketTargets.find((target) => target.id.endsWith("magic-racket-buy-column-total-3"))?.targetQuantity, 3);
  assert.equal(magicRacketTargets.find((target) => target.id.endsWith("magic-racket-buy-column-total-3"))?.basis, "buy-column-total");
  assert.ok(jeggedRackets?.notes.includes("Protect where GameFAQs Items says Cure"));
  assert.ok(stockObjective?.sourceIds.includes("rpgclassics-shops"));
  assert.ok(eliteGrindlabDaguerreo?.notes.includes("confirmed in game"));
  assert.ok(eliteGrindlabDaguerreo?.notes.includes("gives no price or release/build"));
  assert.ok(eliteGrindlabDaguerreo?.notes.includes("preserve its Obelisk ability claim as a source conflict"));
  assert.ok(abilityObjective?.sourceIds.includes("elitegrindlab-daguerreo"));
  assert.ok(abilityWarning?.sourceIds.includes("elitegrindlab-daguerreo"));
  assert.match(abilityWarning?.note ?? "", /conflicts with the reviewed ability tables for Obelisk/);
  assert.ok(daguerreoShopStep?.detail.includes("EliteGrindLab marks the Rune Blade and Obelisk cutoff as confirmed in game"));
  assert.ok(daguerreoShopStep?.detail.includes("its Obelisk claim conflicts with the GameFAQs/RPGClassics tables"));
  for (const id of [
    "item-path.disc-3-stock.daguerreo.rune-blade",
    "item-path.disc-3-stock.daguerreo.obelisk",
    "item-path.disc-3-stock.daguerreo.zorlin-shape",
  ]) {
    const path = itemAcquisitionPaths.find((entry) => entry.id === id);
    assert.ok(path?.sourceIds.includes("elitegrindlab-daguerreo"), `${id} links EliteGrindLab's reported stock cutoff`);
  }
});

test("Feather Boots has sourced recovery routes for the Battle Boots ingredient chain", () => {
  const featherBootsPaths = itemAcquisitionPaths.filter((path) => path.itemId === "game-item.feather-boots");
  const pathsById = new Map(featherBootsPaths.map((path) => [path.id, path]));
  const chocograph = pathsById.get("item-path.disc-3.on-the-high-seas.feather-boots-abandoned-lagoon");
  const disc3Auction = pathsById.get("item-path.disc-3.on-the-high-seas.feather-boots-treno-auction");
  const disc4Auction = pathsById.get("item-path.disc-4.return-to-gaia.feather-boots-treno-auction");
  const tiamatSteal = pathsById.get("item-path.disc-4.memoria.tiamat-feather-boots-steal");
  const synthesisPaths = [
    "item-path.disc-3.the-home-front.feather-boots-alexandria-synthesis",
    "item-path.disc-3.on-the-high-seas.feather-boots-treno-synthesis",
    "item-path.disc-3.on-the-high-seas.feather-boots-lindblum-synthesis",
    "item-path.disc-3.aerial-exploration.feather-boots-daguerreo-synthesis",
  ].map((id) => pathsById.get(id));
  const recipe = synthesisRecipes.find((entry) => entry.id === "synthesis-recipe.battle-boots");
  const featherBootsRecipe = synthesisRecipes.find((entry) => entry.id === "synthesis-recipe.feather-boots");

  assert.equal(featherBootsPaths.length, 9);
  assert.equal(chocograph?.method, "chocograph");
  assert.equal(chocograph?.availability, "conditional");
  assert.ok(chocograph?.walkthroughObjectiveIds?.includes("disc-3.on-the-high-seas.chocographs"));
  assert.equal(disc3Auction?.availability, "conditional");
  assert.equal(disc4Auction?.availability, "conditional");
  assert.equal(disc3Auction?.cost, undefined);
  assert.ok(disc3Auction?.walkthroughObjectiveIds?.includes("disc-3.on-the-high-seas.auction-house"));
  assert.equal(tiamatSteal?.availability, "one-time-encounter");
  assert.ok(tiamatSteal?.walkthroughObjectiveIds?.includes("disc-4.memoria.tiamat-steals"));
  assert.ok(synthesisPaths.every((path) => path?.method === "synthesis" && path.availability === "repeatable"));
  assert.ok(synthesisPaths.every((path) => path?.recipeId === "synthesis-recipe.feather-boots"));
  assert.ok(synthesisPaths.every((path) => path?.cost?.amount === 4000));
  assert.deepEqual(featherBootsRecipe?.ingredients, [
    { itemId: "game-item.magician-shoes", quantity: 1 },
    { itemId: "game-item.phoenix-pinion", quantity: 1 },
  ]);
  assert.equal(featherBootsRecipe?.cost.amount, 4000);
  assert.deepEqual(recipe?.ingredients, [
    { itemId: "game-item.feather-boots", quantity: 1 },
    { itemId: "game-item.wing-edge", quantity: 1 },
  ]);
  assert.equal(recipe?.cost.amount, 6500);

  for (const path of featherBootsPaths) {
    for (const sourceId of path.sourceIds) {
      assert.ok(sources.some((source) => source.id === sourceId), `${path.id} references unknown source ${sourceId}`);
    }
  }
  for (const sourceId of featherBootsRecipe?.sourceIds ?? []) {
    assert.ok(sources.some((source) => source.id === sourceId), `Feather Boots recipe references unknown source ${sourceId}`);
  }
});

test("Wing Edge has sourced item, minigame, treasure, boss, and steal routes", () => {
  const wingEdge = gameItems.find((item) => item.id === "game-item.wing-edge");
  const wingEdgePaths = itemAcquisitionPaths.filter((path) => path.itemId === "game-item.wing-edge");
  const pathsById = new Map(wingEdgePaths.map((path) => [path.id, path]));
  const expectedPathIds = [
    "item-path.disc-3.lost-continent.esto-gaza-wing-edge",
    "item-path.disc-3.lost-continent.mount-gulug-wing-edge",
    "item-path.disc-1.exploring-lindblum-kingdom.wing-edge-hot-cold-digging",
    "item-path.disc-1.exploring-lindblum-kingdom.wing-edge-point-redemption",
    "item-path.disc-3.on-the-high-seas.wing-edge-chocograph-3",
    "item-path.disc-3.on-the-high-seas.wing-edge-chocograph-13",
    "item-path.disc-3.portal-to-another-world.bran-bal-wing-edge-chest",
    "item-path.disc-3.portal-to-another-world.silver-dragon-wing-edge-drop",
    "item-path.disc-4.second-battle-of-iifa-tree.nova-dragon-wing-edge-drop",
    "item-path.disc-4.memoria.tiamat-wing-edge-drop",
    "item-path.disc-4.memoria.tiamat-crystal-wing-edge-steal",
    "item-path.disc-4.memoria.tiamat-crystal-wing-edge-rare-steal",
    "item-path.disc-4.memoria.kraken-right-tentacle-wing-edge-steal",
    "item-path.disc-4.memoria.deathguise-wing-edge-drop",
    "item-path.disc-4.memoria.hades-wing-edge-drop",
  ];
  const sourceIds = [
    "gamefaqs-items-71891",
    "gamefaqs-item-locations-54996",
    "gamefaqs-chocobo-hot-cold-71891",
    "gamefaqs-enemy-list-71891",
    "gamefaqs-on-the-high-seas-71891",
    "gamefaqs-portal-to-another-world-71891",
    "gamefaqs-second-battle-iifa-tree-71891",
    "gamefaqs-memoria-71891",
    "gamefaqs-master-synthesist-71891",
  ];

  assert.ok(wingEdge);
  assert.equal(wingEdgePaths.length, 15);
  assert.ok(sourceIds.every((sourceId) => wingEdge?.sourceIds.includes(sourceId)));
  assert.equal(pathsById.get(expectedPathIds[2])?.method, "quest-reward");
  assert.equal(pathsById.get(expectedPathIds[2])?.availability, "repeatable");
  assert.match(pathsById.get(expectedPathIds[2])?.conditions ?? "", /16-point/);
  assert.equal(pathsById.get(expectedPathIds[3])?.method, "point-redemption");
  assert.match(pathsById.get(expectedPathIds[3])?.conditions ?? "", /3,500/);
  assert.equal(pathsById.get(expectedPathIds[4])?.quantity, 3);
  assert.equal(pathsById.get(expectedPathIds[5])?.quantity, 10);
  assert.ok(pathsById.get(expectedPathIds[4])?.walkthroughObjectiveIds?.includes("disc-3.on-the-high-seas.chocographs"));
  assert.equal(pathsById.get(expectedPathIds[6])?.method, "chest");

  for (const pathId of [expectedPathIds[7], expectedPathIds[8], expectedPathIds[9], expectedPathIds[13], expectedPathIds[14]]) {
    const path = pathsById.get(pathId);
    assert.equal(path?.method, "drop", `${pathId} should be a boss drop`);
    assert.equal(path?.availability, "one-time-encounter", `${pathId} should be one-time`);
  }
  assert.equal(pathsById.get(expectedPathIds[10])?.method, "steal");
  assert.equal(pathsById.get(expectedPathIds[10])?.availability, "repeatable");
  assert.equal(pathsById.get(expectedPathIds[10])?.enemyLootSlot, "semi-rare");
  assert.match(pathsById.get(expectedPathIds[10])?.notes ?? "", /conflict/);
  assert.equal(pathsById.get(expectedPathIds[11])?.method, "steal");
  assert.equal(pathsById.get(expectedPathIds[11])?.availability, "repeatable");
  assert.equal(pathsById.get(expectedPathIds[11])?.enemyLootSlot, "rare");
  assert.match(pathsById.get(expectedPathIds[11])?.notes ?? "", /conflict/);
  assert.equal(pathsById.get(expectedPathIds[12])?.method, "steal");
  assert.equal(pathsById.get(expectedPathIds[12])?.availability, "one-time-encounter");
  assert.match(pathsById.get(expectedPathIds[12])?.notes ?? "", /disputed/);

  for (const pathId of expectedPathIds) {
    const path = pathsById.get(pathId);
    assert.ok(path, `${pathId} is missing`);
    for (const sourceId of path?.sourceIds ?? []) {
      assert.ok(sources.some((source) => source.id === sourceId), `${pathId} references unknown source ${sourceId}`);
    }
    for (const objectiveId of path?.walkthroughObjectiveIds ?? []) {
      assert.ok(objectives.some((objective) => objective.id === objectiveId), `${pathId} references unknown objective ${objectiveId}`);
    }
  }
});

test("Germinas Boots recovery routes and both synthesis ingredients are source-linked", () => {
  const germinas = gameItems.find((item) => item.id === "game-item.germinas-boots");
  const desertBoots = gameItems.find((item) => item.id === "game-item.desert-boots");
  const fork = gameItems.find((item) => item.id === "game-item.fork");
  const germinasPaths = itemAcquisitionPaths.filter((path) => path.itemId === "game-item.germinas-boots");
  const desertBootsPaths = itemAcquisitionPaths.filter((path) => path.itemId === "game-item.desert-boots");
  const germinasRecipe = synthesisRecipes.find((recipe) => recipe.id === "synthesis-recipe.germinas-boots");
  const desertBootsRecipe = synthesisRecipes.find((recipe) => recipe.id === "synthesis-recipe.desert-boots");
  const missable = missables.find((entry) => entry.id === "missable.disc-1.burmecia.germinas-boots");
  const expectedSynthesisShops = [
    "item-path.disc-2.treno.germinas-boots-synthesis",
    "item-path.disc-2.return-to-lindblum.germinas-boots-synthesis",
    "item-path.disc-2.outer-continent.germinas-boots-synthesis",
    "item-path.disc-3.the-home-front.germinas-boots-synthesis",
    "item-path.disc-3.card-tournament.germinas-boots-treno-synthesis",
    "item-path.disc-3.on-the-high-seas.germinas-boots-lindblum-synthesis",
    "item-path.disc-4.return-to-gaia.germinas-boots-synthesis",
  ];

  assert.ok(germinas);
  assert.ok(desertBoots);
  assert.ok(fork);
  assert.equal(germinasPaths.length, 10);
  assert.equal(desertBootsPaths.length, 10);
  assert.ok(germinasPaths.some((path) => path.id === "item-path.disc-2.madain-sari.amarant-starting-germinas-boots"));
  assert.ok(germinasPaths.some((path) => path.id === "item-path.lindblum.streamside-germinas-boots" && path.quantity === 2));
  assert.ok(expectedSynthesisShops.every((id) => germinasPaths.some((path) => path.id === id)));
  assert.deepEqual(germinasRecipe?.ingredients, [
    { itemId: "game-item.desert-boots", quantity: 1 },
    { itemId: "game-item.fork", quantity: 1 },
  ]);
  assert.equal(germinasRecipe?.cost.amount, 900);
  assert.deepEqual(desertBootsRecipe?.ingredients, [
    { itemId: "game-item.leather-hat", quantity: 1 },
    { itemId: "game-item.leather-shirt", quantity: 1 },
  ]);
  assert.equal(desertBootsRecipe?.cost.amount, 300);
  assert.equal(itemAcquisitionPaths.find((path) => path.id === "item-path.disc-3.ipsens-castle.fork-chest")?.method, "chest");
  assert.ok(missable?.classification.includes("recoverable-later"));
  assert.doesNotMatch(missable?.classification.join(" ") ?? "", /permanently-missable/);
  assert.match(missable?.recovery ?? "", /Chocograph #1/);
  assert.match(missable?.recovery ?? "", /Amarant/);
  assert.ok(["Flee-Gil", "Protect", "Scan"].every((abilityName) => equipmentAbilityClaims.some((claim) => claim.itemId === "game-item.desert-boots" && claim.abilityName === abilityName)));
  assert.ok(["Alert", "Flee", "HP+10%"].every((abilityName) => equipmentAbilityClaims.some((claim) => claim.itemId === "game-item.germinas-boots" && claim.abilityName === abilityName)));

  for (const path of [...germinasPaths, ...desertBootsPaths, ...itemAcquisitionPaths.filter((entry) => entry.itemId === "game-item.fork" || entry.itemId === "game-item.leather-hat" || entry.itemId === "game-item.leather-shirt")]) {
    for (const sourceId of path.sourceIds) {
      assert.ok(sources.some((source) => source.id === sourceId), `${path.id} references unknown source ${sourceId}`);
    }
  }
  for (const recipe of [germinasRecipe, desertBootsRecipe]) {
    for (const sourceId of recipe?.sourceIds ?? []) {
      assert.ok(sources.some((source) => source.id === sourceId), `${recipe?.id} references unknown source ${sourceId}`);
    }
  }
});

test("Chain Plate, Leather Plate, and Mythril Vest have item-level earlier routes and recovery notes", () => {
  const expectedPathIds = [
    "item-path.disc-2.journey-to-cleyra.gargan-roo-chain-plate",
    "item-path.disc-2.treno.chain-plate-shop",
    "item-path.disc-2.cleyra.chain-plate-shop",
    "item-path.disc-2.return-to-lindblum.chain-plate-shop",
    "item-path.disc-2.return-to-lindblum.dragon-gate-chain-plate-shop",
    "item-path.disc-2.journey-to-outer-continent.fossil-roo-chain-plate-shop",
    "item-path.disc-2.outer-continent.chain-plate-black-mage-village-shop",
    "item-path.disc-1.lindblum.leather-plate-hidden-pickup",
    "item-path.disc-1.village-of-dali.leather-plate-black-waltz-2-steal",
    "item-path.disc-2.return-to-lindblum.leather-plate-shop",
    "item-path.disc-2.treno.leather-plate-shop",
    "item-path.disc-2.outer-continent.leather-plate-black-mage-village-shop",
    "item-path.disc-2.cleyra.mythril-vest-trunk-chest",
    "item-path.disc-2.pinnacle-rocks.mythril-vest-interior-chest",
    "item-path.disc-2.cleyra.mythril-vest-antlion-steal",
    "item-path.disc-2.cleyra.mythril-vest-shop",
    "item-path.disc-2.return-to-lindblum.dragon-gate-mythril-vest-shop",
    "item-path.disc-2.journey-to-outer-continent.fossil-roo-mythril-vest-shop",
    "item-path.disc-2.outer-continent.mythril-vest-black-mage-village-shop",
    "item-path.disc-3.lost-continent.esto-gaza-mythril-vest-shop",
  ];
  const newPaths = expectedPathIds.map((id) => itemAcquisitionPaths.find((path) => path.id === id));
  const lindblumLightningStaff = itemAcquisitionPaths.find((path) => path.id === "item-path.disc-2.return-to-lindblum.lightning-staff-shop");
  const pricedPaths = newPaths.filter((path) => path?.cost);
  const finalStockMissable = missables.find((entry) => entry.id === "missable.disc-3.aerial-exploration.daguerreo-stock");
  const garganMissable = missables.find((entry) => entry.id === "missable.disc-2.journey-to-cleyra.gargan-roo-chests");
  const daliMissable = missables.find((entry) => entry.id === "missable.disc-1.village-of-dali.black-waltz-2-steals");
  const antlionMissable = missables.find((entry) => entry.id === "missable.disc-2.cleyra.antlion-steals");
  const cleyraTreasureMissable = missables.find((entry) => entry.id === "missable.disc-2.cleyra.treasures");
  const pinnacleMissable = missables.find((entry) => entry.id === "missable.disc-2.pinnacle-rocks.treasure-sweep");

  assert.ok(newPaths.every(Boolean), "all 20 earlier/recovery paths should exist");
  assert.deepEqual(
    pricedPaths.map((path) => [path?.itemId, path?.cost?.amount]).sort(([aItem, aCost], [bItem, bCost]) => `${aItem}-${aCost}`.localeCompare(`${bItem}-${bCost}`)),
    [
      ...Array.from({ length: 6 }, () => ["game-item.chain-plate", 810]),
      ...Array.from({ length: 3 }, () => ["game-item.leather-plate", 530]),
      ...Array.from({ length: 5 }, () => ["game-item.mythril-vest", 1180]),
    ].sort(([aItem, aCost], [bItem, bCost]) => `${aItem}-${aCost}`.localeCompare(`${bItem}-${bCost}`)),
  );

  assert.equal(newPaths[0]?.method, "chest");
  assert.ok(newPaths[0]?.walkthroughObjectiveIds?.includes("disc-2.journey-to-cleyra.gargan-roo-chests"));
  assert.equal(newPaths[1]?.availability, "limited-window");
  assert.equal(newPaths[2]?.availability, "limited-window");
  assert.equal(newPaths[2]?.recommendedBeforeChapterId, "disc-2.cleyra");
  assert.ok(newPaths[2]?.walkthroughObjectiveIds?.includes("disc-2.cleyra.shop-stock"));
  assert.equal(newPaths[3]?.availability, "limited-window");
  assert.equal(newPaths[3]?.recommendedBeforeChapterId, "disc-2.return-to-lindblum");
  assert.equal(newPaths[4]?.availability, "limited-window");
  assert.equal(newPaths[4]?.recommendedBeforeChapterId, "disc-2.return-to-lindblum");
  assert.equal(newPaths[9]?.availability, "limited-window");
  assert.equal(newPaths[9]?.recommendedBeforeChapterId, "disc-2.return-to-lindblum");
  assert.equal(lindblumLightningStaff?.availability, "limited-window");
  assert.equal(lindblumLightningStaff?.recommendedBeforeChapterId, "disc-2.return-to-lindblum");
  assert.equal(newPaths[6]?.availability, "repeatable");

  assert.equal(newPaths[7]?.method, "hidden-pickup");
  assert.ok(newPaths[7]?.walkthroughObjectiveIds?.includes("disc-1.lindblum.first-visit-pickups"));
  assert.equal(newPaths[8]?.method, "steal");
  assert.ok(newPaths[8]?.walkthroughObjectiveIds?.includes("disc-1.village-of-dali.black-waltz-2-steals"));
  assert.equal(newPaths[11]?.availability, "repeatable");

  assert.equal(newPaths[12]?.method, "chest");
  assert.ok(newPaths[12]?.sourceIds.includes("cavesofnarshe-cleyra-walkthrough"));
  assert.equal(newPaths[13]?.method, "chest");
  assert.ok(newPaths[13]?.walkthroughObjectiveIds?.includes("disc-2.pinnacle-rocks.treasure-sweep"));
  assert.equal(newPaths[14]?.method, "steal");
  assert.ok(newPaths[14]?.walkthroughObjectiveIds?.includes("disc-2.cleyra.antlion-steals"));
  assert.equal(newPaths[15]?.availability, "limited-window");
  assert.ok(newPaths[15]?.walkthroughObjectiveIds?.includes("disc-2.cleyra.shop-stock"));
  assert.equal(newPaths[16]?.availability, "limited-window");
  assert.equal(newPaths[16]?.recommendedBeforeChapterId, "disc-2.return-to-lindblum");
  assert.equal(newPaths[18]?.availability, "repeatable");
  assert.equal(newPaths[19]?.availability, "limited-window");
  assert.equal(newPaths[19]?.recommendedBeforeChapterId, "disc-3.preparing-to-leave");
  assert.ok(newPaths[19]?.walkthroughObjectiveIds?.includes("disc-3.aerial-exploration.daguerreo-stock"));

  for (const path of newPaths) {
    for (const sourceId of path?.sourceIds ?? []) {
      assert.ok(sources.some((source) => source.id === sourceId), `${path?.id} references unknown source ${sourceId}`);
    }
    for (const objectiveId of path?.walkthroughObjectiveIds ?? []) {
      assert.ok(objectives.some((objective) => objective.id === objectiveId), `${path?.id} references unknown objective ${objectiveId}`);
    }
  }

  assert.match(garganMissable?.recovery ?? "", /Chain Plate's later shops can replace the armor/);
  assert.match(daliMissable?.recovery ?? "", /Leather Plate.*alternate routes/);
  assert.match(cleyraTreasureMissable?.recovery ?? "", /Other cataloged acquisition paths preserve the item types, not the original copies/);
  assert.match(antlionMissable?.recovery ?? "", /Mythril Vest has the Pinnacle Rocks chest and later shops/);
  assert.match(pinnacleMissable?.recovery ?? "", /Mythril Vest has later shop routes/);
  assert.match(finalStockMissable?.recovery ?? "", /no later purchase route for these items/);
});

test("Disc II Treno equipment targets preserve later recovery and optional stock semantics", () => {
  const equipment = [
    ["game-item.air-racket", 3],
    ["game-item.silver-gloves", 5],
    ["game-item.iron-helm", 6],
    ["game-item.chain-mail", 4],
  ];
  const expectedAbilities = [
    ["game-item.air-racket", "Scan"],
    ["game-item.air-racket", "Panacea"],
    ["game-item.silver-gloves", "Undead Killer"],
    ["game-item.iron-helm", "Bright Eyes"],
    ["game-item.iron-helm", "Level Up"],
    ["game-item.chain-mail", "Bird Killer"],
    ["game-item.chain-mail", "HP+10%"],
  ];
  const expectedWarnings = [
    "missable.disc-2.journey-to-treno.summit-station-equipment-stock",
    "missable.disc-2.treno.air-racket-purchase",
    "missable.disc-2.return-to-lindblum.chain-mail-stock",
  ];
  const requiredSourceIds = ["neoseeker-item-locations-182566", "gamefaqs-missables-71891", "gamefaqs-items-71891", "gamefaqs-shops-71891"];
  const routeIds = [
    "item-path.disc-2.journey-to-treno.summit-station-air-racket-shop",
    "item-path.disc-2.treno.air-racket-shop",
    "item-path.disc-3.ipsens-castle.air-racket-lift-chest",
    "item-path.disc-1.cargo-ship.silver-gloves-black-waltz-3-steal",
    "item-path.disc-1.lindblum.silver-gloves-synthesis-shop-pickup",
    "item-path.disc-1.lindblum.silver-gloves-shop",
    "item-path.disc-2.journey-to-treno.summit-station-silver-gloves-shop",
    "item-path.disc-1.evil-forest.iron-helm-plant-brain-steal",
    "item-path.disc-1.village-of-dali.iron-helm-underground-chest",
    "item-path.disc-1.lindblum.iron-helm-shop",
    "item-path.disc-2.journey-to-treno.summit-station-iron-helm-shop",
    "item-path.disc-2.treno.chain-mail-shop",
    "item-path.disc-2.cleyra.chain-mail-shop",
    "item-path.disc-2.cleyra.beatrix-chain-mail-equipped",
    "item-path.disc-2.return-to-lindblum.chain-mail-shop",
  ];
  const trenoChapter = walkthroughChapters.find((chapter) => chapter.areaId === "disc-2.treno");
  const cleyraChapter = walkthroughChapters.find((chapter) => chapter.areaId === "disc-2.cleyra");
  const lindblumChapter = walkthroughChapters.find((chapter) => chapter.areaId === "disc-2.return-to-lindblum");
  const trenoShopStep = trenoChapter?.sections.flatMap((section) => section.steps).find((step) => step.id === "treno-mogrich-letter");
  const trenoExitStep = trenoChapter?.sections.flatMap((section) => section.steps).find((step) => step.id === "treno-mythril-dagger-supersoft");
  const cleyraShopStep = cleyraChapter?.sections.flatMap((section) => section.steps).find((step) => step.id === "cleyra-shop-stock");
  const chainMailStep = lindblumChapter?.sections.flatMap((section) => section.steps).find((step) => step.id === "return-lindblum-perfect-chain-mail-stock");

  assert.ok(itemCatalogCoverage.chapterIds.includes("disc-2.return-to-lindblum"));
  assert.deepEqual(equipment.map(([itemId]) => itemAcquisitionPaths.filter((path) => path.itemId === itemId).length), equipment.map(([, count]) => count));
  assert.deepEqual(routeIds.map((id) => itemAcquisitionPaths.find((path) => path.id === id)?.id), routeIds);

  const airRacketIpsen = itemAcquisitionPaths.find((path) => path.id === routeIds[2]);
  const beatrixChainMail = itemAcquisitionPaths.find((path) => path.id === routeIds[13]);
  assert.equal(airRacketIpsen?.chapterId, "disc-3.ipsens-castle");
  assert.match(airRacketIpsen?.conditions ?? "", /restores one item copy/);
  assert.equal(beatrixChainMail?.method, "starting-equipment");
  assert.match(beatrixChainMail?.conditions ?? "", /not a copy available in the player's inventory/);

  const targets = [
    ["item-target.disc-2.treno.air-racket", 5],
    ["item-target.disc-2.journey-to-treno.silver-gloves", 4],
    ["item-target.disc-2.journey-to-treno.iron-helm", 3],
    ["item-target.disc-2.return-to-lindblum.chain-mail", 15],
  ];
  for (const [targetId, quantity] of targets) {
    const target = sourceInventoryTargets.find((entry) => entry.id === targetId);
    assert.ok(target, `${targetId} is missing`);
    assert.equal(target.targetQuantity, quantity);
    assert.ok(target.sourceIds.length > 0);
  }
  assert.match(sourceInventoryTargets.find((target) => target.id === targets[3][0])?.interpretation ?? "", /up to 12 Power Belts/);
  assert.match(sourceInventoryTargets.find((target) => target.id === targets[3][0])?.interpretation ?? "", /Beatrix's locked copy is excluded/);

  for (const [itemId, abilityName] of expectedAbilities) {
    const claim = equipmentAbilityClaims.find((entry) => entry.itemId === itemId && entry.abilityName === abilityName);
    assert.ok(claim, `${itemId} is missing ${abilityName}`);
    assert.equal(claim.verification, "partial");
  }

  for (const warningId of expectedWarnings) {
    const warning = missables.find((entry) => entry.id === warningId);
    assert.ok(warning, `${warningId} is missing`);
    assert.ok(!warning.classification.includes("permanently-missable"), `${warningId} overstates permanent item loss`);
    assert.ok(objectives.some((objective) => objective.id === warning.objectiveId));
  }
  assert.ok(missables.find((entry) => entry.id === expectedWarnings[1])?.classification.includes("recoverable-later"));
  assert.ok(trenoShopStep?.objectiveIds?.includes("disc-2.treno.air-racket-purchase"));
  assert.ok(trenoExitStep?.objectiveIds?.includes("disc-2.treno.supersoft"));
  assert.ok(!trenoExitStep?.objectiveIds?.includes("disc-2.treno.air-racket-purchase"));
  assert.ok(cleyraShopStep?.objectiveIds?.includes("disc-2.cleyra.shop-stock"));
  assert.ok(chainMailStep?.objectiveIds?.includes("disc-2.return-to-lindblum.chain-mail-stock"));

  for (const sourceId of requiredSourceIds) {
    assert.ok(sources.some((source) => source.id === sourceId), `unknown source ${sourceId}`);
  }
  for (const path of itemAcquisitionPaths.filter((entry) => routeIds.includes(entry.id))) {
    for (const sourceId of path.sourceIds) {
      assert.ok(sources.some((source) => source.id === sourceId), `${path.id} references unknown source ${sourceId}`);
    }
  }
});

test("Summit Station's limited-window shop paths link to the optional stock checkpoint", () => {
  const objectiveId = "disc-2.journey-to-treno.station-shop-stock";
  const expected = [
    ["item-path.disc-2.journey-to-treno.summit-station-air-racket-shop", "game-item.air-racket", 400, "disc-2.journey-to-treno"],
    ["item-path.disc-2.journey-to-treno.mythril-rod-summit-station", "game-item.mythril-rod", 560, "disc-2.journey-to-treno"],
    ["item-path.disc-2.journey-to-treno.glass-armlet-summit-station-shop", "game-item.glass-armlet", 250, "disc-2.journey-to-treno"],
    ["item-path.disc-2.journey-to-treno.summit-station-silver-gloves-shop", "game-item.silver-gloves", 720, "disc-2.journey-to-treno"],
    ["item-path.disc-2.journey-to-treno.summit-station-mythril-gloves-shop", "game-item.mythril-gloves", 980, "disc-2.journey-to-treno"],
    ["item-path.disc-2.journey-to-treno.steepled-hat-summit-station-shop", "game-item.steepled-hat", 260, "disc-2.journey-to-treno"],
    ["item-path.disc-2.journey-to-treno.headgear-summit-station-shop", "game-item.headgear", 330, "disc-2.journey-to-treno"],
    ["item-path.disc-2.journey-to-treno.magus-hat-summit-station-shop", "game-item.magus-hat", 400, "disc-2.journey-to-treno"],
    ["item-path.disc-2.journey-to-treno.rubber-helm-summit-station-shop", "game-item.rubber-helm", 250, "disc-2.journey-to-treno"],
    ["item-path.disc-2.journey-to-treno.summit-station-iron-helm-shop", "game-item.iron-helm", 450, "disc-2.journey-to-treno"],
    ["item-path.disc-2.journey-to-treno.summit-station-barbut-shop", "game-item.barbut", 600, "disc-2.journey-to-treno"],
    ["item-path.disc-2.journey-to-treno.summit-station-bronze-vest-shop", "game-item.bronze-vest", 670, "disc-2.journey-to-treno"],
    ["item-path.disc-2.journey-to-treno.summit-station-linen-cuirass-shop", "game-item.linen-cuirass", 800, "disc-2.journey-to-treno"],
    ["item-path.disc-2.journey-to-treno.summit-station-potion-shop", "game-item.potion", 50, "disc-2.journey-to-treno"],
    ["item-path.disc-2.journey-to-treno.summit-station-phoenix-down-shop", "game-item.phoenix-down", 150, "disc-2.journey-to-treno"],
    ["item-path.disc-2.journey-to-treno.summit-station-echo-screen-shop", "game-item.echo-screen", 50, "disc-2.journey-to-treno"],
    ["item-path.disc-2.journey-to-treno.summit-station-soft-shop", "game-item.soft", 100, "disc-2.journey-to-treno"],
    ["item-path.disc-2.journey-to-treno.summit-station-antidote-shop", "game-item.antidote", 50, "disc-2.journey-to-treno"],
    ["item-path.disc-2.journey-to-treno.summit-station-eye-drops-shop", "game-item.eye-drops", 50, "disc-2.journey-to-treno"],
    ["item-path.disc-2.journey-to-treno.summit-station-tent-shop", "game-item.tent", 800, "disc-2.journey-to-treno"],
  ];
  const stockObjective = objectives.find((objective) => objective.id === objectiveId);
  const stationShopStep = walkthroughChapters
    .find((chapter) => chapter.areaId === "disc-2.journey-to-treno")
    ?.sections.flatMap((section) => section.steps)
    .find((step) => step.id === "journey-treno-shop-stock-review");
  const shopsSource = sources.find((source) => source.id === "gamefaqs-shops-71891");

  assert.equal(stockObjective?.category, "collection");
  assert.ok(stockObjective?.chapterIds?.includes("disc-2.journey-to-treno"));
  assert.ok(stockObjective?.profileIds?.includes("comprehensive"));
  assert.ok(["gamefaqs-shops-71891", "gamefaqs-journey-to-treno-71891", "cour89-air-racket"]
    .every((sourceId) => stockObjective?.sourceIds.includes(sourceId)));
  assert.equal(expected.length, 20);
  assert.equal(itemAcquisitionPaths.filter((path) => path.shopId === "summit-station.weapon-shop").length, 20);
  assert.ok(stationShopStep?.objectiveIds?.includes(objectiveId));
  assert.match(stationShopStep?.text ?? "", /Air Racket \(400 Gil\), Mythril Rod \(560\), Glass Armlet \(250\), Silver Gloves \(720\), Mythril Gloves \(980\), Steepled Hat \(260\), Headgear \(330\), Magus Hat \(400\), Rubber Helm \(250\), Iron Helm \(450\), Barbut \(600\), Bronze Vest \(670\), and Linen Cuirass \(800\); plus Potion \(50\), Phoenix Down \(150\), Echo Screen \(50\), Soft \(100\), Antidote \(50\), Eye Drops \(50\), and Tent \(800\)/);
  assert.match(stationShopStep?.detail ?? "", /This closes the Summit seller window/);
  assert.match(stationShopStep?.detail ?? "", /tracks later sellers separately/);
  assert.match(stationShopStep?.detail ?? "", /count this Summit copy and buy only the shortfall/);
  assert.match(stationShopStep?.detail ?? "", /One more copy is in Ipsen's Castle/);
  assert.match(shopsSource?.notes ?? "", /Summit stock is first-visit only/);

  for (const [pathId, itemId, price, chapterId] of expected) {
    const path = itemAcquisitionPaths.find((entry) => entry.id === pathId);
    assert.ok(path, `${pathId} exists`);
    assert.equal(path?.itemId, itemId);
    assert.equal(path?.chapterId, chapterId);
    assert.equal(path?.method, "shop");
    assert.equal(path?.availability, "limited-window");
    assert.equal(path?.shopId, "summit-station.weapon-shop");
    assert.equal(path?.cost?.amount, price);
    assert.ok(path?.walkthroughObjectiveIds?.includes(objectiveId));
    assert.ok(path?.sourceIds.includes("gamefaqs-shops-71891"));
    for (const sourceId of path?.sourceIds ?? []) {
      assert.ok(sources.some((source) => source.id === sourceId), `${pathId} references source ${sourceId}`);
    }
  }
  assert.ok(itemAcquisitionPaths
    .find((path) => path.id === expected[0][0])
    ?.walkthroughObjectiveIds?.includes("disc-2.treno.air-racket-purchase"));
});

test("South Gate shop tables distinguish Summit equipment from consumables shops", () => {
  const source = sources.find((entry) => entry.id === "bradygames-ffix-official-guide");
  const neoseekerGuide = sources.find((entry) => entry.id === "neoseeker-item-locations-182566");
  const summitSilverGloves = itemAcquisitionPaths.find((path) => path.id === "item-path.disc-2.journey-to-treno.summit-station-silver-gloves-shop");
  const summitIronHelm = itemAcquisitionPaths.find((path) => path.id === "item-path.disc-2.journey-to-treno.summit-station-iron-helm-shop");
  const southGateSilverGloves = itemAcquisitionPaths.find((path) => path.id === "item-path.disc-3.aerial-exploration.south-gate.silver-gloves-candidate");
  const southGateIronHelm = itemAcquisitionPaths.find((path) => path.id === "item-path.disc-3.aerial-exploration.south-gate.iron-helm-candidate");
  const getStep = (chapterId, stepId) => walkthroughChapters.find((chapter) => chapter.areaId === chapterId)
    ?.sections.flatMap((section) => section.steps).find((step) => step.id === stepId);
  const summitStep = getStep("disc-2.journey-to-treno", "journey-treno-shop-stock-review");
  const southGateStep = walkthroughChapters.find((chapter) => chapter.areaId === "disc-3.aerial-exploration")
    ?.sections.flatMap((section) => section.steps)
    .find((step) => step.objectiveIds?.includes("disc-3.aerial-exploration.south-gate-equipment-candidate-check"));

  assert.match(source?.notes ?? "", /table of contents places Summit Station and South Gate, North Station under Disc Two/);
  assert.match(source?.notes ?? "", /North Station section identifies Item Shop VEGA and lists Potion, Phoenix Down, Antidote, Eye Drops, and Tent/);
  assert.match(source?.notes ?? "", /does not resolve Caves of Narshe's generic Disc III South Gate equipment listing/);
  assert.match(neoseekerGuide?.notes ?? "", /separately label Bohden Station Medicine Shop, Summit Station Shop, and South Gate North Station's Item Shop Vega/);
  assert.match(neoseekerGuide?.notes ?? "", /Direct retrieval returned 403; these excerpts provide table-heading context only/);
  assert.equal(summitSilverGloves?.cost?.amount, 720);
  assert.equal(summitIronHelm?.cost?.amount, 450);
  assert.match(summitStep?.detail ?? "", /BradyGames' 2001 official guide's table of contents places Summit Station under Disc Two/);
  assert.match(southGateStep?.detail ?? "", /does not rule out a separate accessible Disc III equipment counter/);
  assert.match(southGateStep?.detail ?? "", /Neoseeker's indexed Xenomic Item Location Guide also separates the Bohden Station Medicine Shop and North Station Item Shop VEGA consumables from its Summit Station equipment list/);
  assert.equal(southGateSilverGloves?.availability, "limited-window");
  assert.equal(southGateIronHelm?.availability, "limited-window");
  assert.ok(southGateSilverGloves?.sourceIds.includes("bradygames-ffix-official-guide"));
  assert.ok(southGateIronHelm?.sourceIds.includes("bradygames-ffix-official-guide"));
  assert.ok(southGateSilverGloves?.sourceIds.includes("neoseeker-item-locations-182566"));
  assert.ok(southGateIronHelm?.sourceIds.includes("neoseeker-item-locations-182566"));
});

test("Cour89's time-limited shop table supports both Summit equipment cutoffs through the item-name mapping", () => {
  const source = sources.find((entry) => entry.id === "cour89-limited-shops");
  const cour89Gloves = sources.find((entry) => entry.id === "cour89-silver-gloves");
  const translationGuide = sources.find((entry) => entry.id === "gamefaqs-equipment-translation-8240");
  const translations = sources.find((entry) => entry.id === "ffwiki-translations");
  const summitIronHelm = itemAcquisitionPaths.find((path) => path.id === "item-path.disc-2.journey-to-treno.summit-station-iron-helm-shop");
  const summitSilverGloves = itemAcquisitionPaths.find((path) => path.id === "item-path.disc-2.journey-to-treno.summit-station-silver-gloves-shop");
  const southGateIronHelm = itemAcquisitionPaths.find((path) => path.id === "item-path.disc-3.aerial-exploration.south-gate.iron-helm-candidate");
  const southGateSilverGloves = itemAcquisitionPaths.find((path) => path.id === "item-path.disc-3.aerial-exploration.south-gate.silver-gloves-candidate");
  const warning = missables.find((entry) => entry.id === "missable.disc-2.journey-to-treno.summit-station-equipment-stock");

  assert.equal(source?.url, "https://cour89.com/ff9/tips/goods.php");
  assert.match(source?.notes ?? "", /places アイアンヘルム and エスカッション at South Gate: Summit Station as the last purchase locations/);
  assert.match(cour89Gloves?.notes ?? "", /Lindblum pickup on Disc III–IV/);
  assert.match(translationGuide?.notes ?? "", /Esukashon \(Escutcheon\)/);
  assert.match(translations?.notes ?? "", /maps Japanese .* to English Silver Gloves and .* to English Soft/);
  assert.match(cour89Gloves?.notes ?? "", /used only to identify the Japanese item entry/);
  assert.match(source?.notes ?? "", /does not identify the counter behind Caves of Narshe's generic Disc III South Gate listing/);

  assert.equal(summitIronHelm?.availability, "limited-window");
  assert.ok(summitIronHelm?.sourceIds.includes("cour89-limited-shops"));
  assert.match(summitIronHelm?.conditions ?? "", /last purchase location before boarding the train/);
  assert.equal(summitSilverGloves?.availability, "limited-window");
  assert.ok(summitSilverGloves?.sourceIds.includes("cour89-limited-shops"));
  assert.ok(summitSilverGloves?.sourceIds.includes("cour89-silver-gloves"));
  assert.ok(summitSilverGloves?.sourceIds.includes("gamefaqs-equipment-translation-8240"));
  assert.ok(summitSilverGloves?.sourceIds.includes("ffwiki-translations"));
  assert.equal(southGateIronHelm?.availability, "limited-window");
  assert.ok(southGateIronHelm?.sourceIds.includes("cour89-limited-shops"));
  assert.match(southGateIronHelm?.conditions ?? "", /do not identify or disprove an accessible counter behind Caves' Disc III listing/);
  assert.equal(southGateSilverGloves?.availability, "limited-window");
  assert.ok(southGateSilverGloves?.sourceIds.includes("cour89-limited-shops"));
  assert.ok(southGateSilverGloves?.sourceIds.includes("ffwiki-translations"));
  assert.ok(warning?.sourceIds.includes("cour89-limited-shops"));
  assert.ok(warning?.sourceIds.includes("ffwiki-translations"));
  assert.match(warning?.note ?? "", /Japanese-to-English translation mapping/);
});

test("Black Mage Village Disc II–III weapon paths link to the Disc III stock review", () => {
  const objectiveId = "disc-3.aerial-exploration.black-mage-village-stock";
  const expected = [
    ["item-path.disc-2.magdalene-forest.black-mage-village-flame-staff-shop", "game-item.flame-staff", 1100],
    ["item-path.disc-2.magdalene-forest.black-mage-village-lightning-staff-shop", "game-item.lightning-staff", 1200],
    ["item-path.disc-2.outer-continent.glass-armlet-black-mage-village-shop", "game-item.glass-armlet", 250],
    ["item-path.disc-2.outer-continent.leather-wrist-black-mage-village-shop", "game-item.leather-wrist", 200],
    ["item-path.disc-2.outer-continent.black-mage-village-mythril-fork-shop", "game-item.mythril-fork", 4700],
    ["item-path.disc-2.outer-continent.feather-hat-shop", "game-item.feather-hat", 200],
    ["item-path.disc-2.outer-continent.magus-hat-shop", "game-item.magus-hat", 400],
    ["item-path.disc-2.outer-continent.mythril-dagger-black-mage-village-shop", "game-item.mythril-dagger", 950],
    ["item-path.disc-2.outer-continent.gladius-black-mage-village-shop", "game-item.gladius", 2300],
    ["item-path.disc-2.magdalene-forest.headgear-black-mage-village", "game-item.headgear", 330],
    ["item-path.disc-2.outer-continent.steepled-hat-black-mage-village-shop", "game-item.steepled-hat", 260],
    ["item-path.disc-2.outer-continent.adaman-vest-black-mage-village-shop", "game-item.adaman-vest", 1600],
    ["item-path.disc-2.outer-continent.oak-staff-black-mage-village-shop", "game-item.oak-staff", 2400],
  ];
  const stockObjective = objectives.find((objective) => objective.id === objectiveId);
  const stockStep = walkthroughChapters
    .find((chapter) => chapter.areaId === "disc-3.aerial-exploration")
    ?.sections.flatMap((section) => section.steps)
    .find((step) => step.id === "aerial-bmv-inventory");
  const aerialSource = sources.find((source) => source.id === "gamefaqs-aerial-exploration-71891");

  assert.equal(stockObjective?.category, "collection");
  assert.ok(stockObjective?.chapterIds?.includes("disc-3.aerial-exploration"));
  assert.ok(stockObjective?.profileIds?.includes("comprehensive"));
  assert.ok(["gamefaqs-aerial-exploration-71891", "gamefaqs-shops-71891", "gamefaqs-items-71891"]
    .every((sourceId) => stockObjective?.sourceIds.includes(sourceId)));
  assert.ok(stockStep?.objectiveIds?.includes(objectiveId));
  assert.match(stockStep?.text ?? "", /Item, Weapon, and Black Cat Synthesis shops/);
  assert.match(stockStep?.detail ?? "", /missable wares remain available for a while/);
  assert.match(stockStep?.detail ?? "", /separate Disc IV table shows a different weapon inventory/);
  assert.match(stockStep?.detail ?? "", /exact stock-change trigger/);
  assert.match(stockStep?.detail ?? "", /This checkpoint protects the Black Mage Village seller window only/);
  assert.match(aerialSource?.notes ?? "", /shops return with the initial Disc II wares/);
  assert.match(aerialSource?.notes ?? "", /without giving an exact stock-change trigger/);

  for (const [pathId, itemId, price] of expected) {
    const path = itemAcquisitionPaths.find((entry) => entry.id === pathId);
    assert.ok(path, `${pathId} exists`);
    assert.equal(path?.itemId, itemId);
    assert.equal(path?.method, "shop");
    assert.equal(path?.availability, "limited-window");
    assert.equal(path?.shopId, "black-mage-village.weapon-shop.disc-2-3");
    assert.equal(path?.cost?.amount, price);
    assert.ok(path?.walkthroughObjectiveIds?.includes(objectiveId));
    assert.ok(path?.sourceIds.includes("gamefaqs-shops-71891"));
    for (const sourceId of path?.sourceIds ?? []) {
      assert.ok(sources.some((source) => source.id === sourceId), `${pathId} references source ${sourceId}`);
    }
  }
});

test("Dragoos' pre-Cleyra stock paths link to the post-Festival purchase checkpoint", () => {
  const objectiveId = "disc-1.lindblum.pre-cleyra-stock";
  const expected = [
    ["item-path.disc-1.lindblum.silver-gloves-shop", "game-item.silver-gloves", 720],
    ["item-path.disc-1.lindblum.iron-helm-shop", "game-item.iron-helm", 450],
    ["item-path.disc-1.exploring-lindblum-kingdom.linen-cuirass-shop", "game-item.linen-cuirass", 800],
    ["item-path.disc-1.lindblum.glass-armlet-shop", "game-item.glass-armlet", 250],
    ["item-path.disc-1.lindblum.leather-wrist-shop", "game-item.leather-wrist", 200],
    ["item-path.disc-1.lindblum.mythril-dagger-shop", "game-item.mythril-dagger", 950],
    ["item-path.disc-1.lindblum.fork-shop", "game-item.fork", 1100],
    ["item-path.disc-1.lindblum.steepled-hat-shop", "game-item.steepled-hat", 260],
    ["item-path.disc-1.lindblum.headgear-dragoos-shop", "game-item.headgear", 330],
    ["item-path.disc-1.lindblum.javelin-shop", "game-item.javelin", 880],
  ];
  const stockObjective = objectives.find((objective) => objective.id === objectiveId);
  const stockStep = walkthroughChapters
    .find((chapter) => chapter.areaId === "disc-1.lindblum")
    ?.sections.flatMap((section) => section.steps)
    .find((step) => step.id === "lindblum-shop-synthesis-javelin");
  const shopsSource = sources.find((source) => source.id === "gamefaqs-shops-71891");
  const lindblumSource = sources.find((source) => source.id === "gamefaqs-lindblum-71891");

  assert.equal(stockObjective?.category, "collection");
  assert.match(stockObjective?.title ?? "", /weapon and armor stock/);
  assert.ok(stockObjective?.chapterIds?.includes("disc-1.lindblum"));
  assert.ok(stockObjective?.profileIds?.includes("comprehensive"));
  assert.ok(["gamefaqs-shops-71891", "gamefaqs-lindblum-71891"]
    .every((sourceId) => stockObjective?.sourceIds.includes(sourceId)));
  assert.ok(stockStep?.objectiveIds?.includes(objectiveId));
  assert.match(stockStep?.text ?? "", /Review Dragoos' pre-Cleyra weapon and armor stock/);
  assert.match(stockStep?.text ?? "", /Linen Cuirass \(800\)/);
  assert.match(stockStep?.detail ?? "", /inventories remain available until Cleyra is completed/);
  assert.match(stockStep?.detail ?? "", /checklist tracks that seller window only/);
  assert.match(stockStep?.detail ?? "", /does not say that missing the stock removes the item types/);
  assert.match(shopsSource?.notes ?? "", /Silver Gloves/);
  assert.match(lindblumSource?.notes ?? "", /After the Festival/);

  for (const [pathId, itemId, price] of expected) {
    const path = itemAcquisitionPaths.find((entry) => entry.id === pathId);
    assert.ok(path, `${pathId} exists`);
    assert.equal(path?.itemId, itemId);
    assert.equal(path?.chapterId, "disc-1.lindblum");
    assert.equal(path?.method, "shop");
    assert.equal(path?.availability, "limited-window");
    assert.ok(path?.shopId?.startsWith("lindblum.weapon-shop"));
    assert.equal(path?.cost?.amount, price);
    assert.ok(path?.walkthroughObjectiveIds?.includes(objectiveId));
    assert.ok(path?.sourceIds.includes("gamefaqs-shops-71891"));
    for (const sourceId of path?.sourceIds ?? []) {
      assert.ok(sources.some((source) => source.id === sourceId), `${pathId} references source ${sourceId}`);
    }
  }

  const javelinStartingPath = itemAcquisitionPaths.find((path) => path.id === "item-path.disc-1.lindblum.freya-starting-javelin");
  const javelinEndInventoryTarget = sourceInventoryTargets.find((target) => target.id === "item-target.disc-4.final-preparations.javelin-end-inventory-2");
  const javelinBuyTarget = sourceInventoryTargets.find((target) => target.id === "item-target.disc-4.final-preparations.javelin-buy-column-total-1");
  const javelinDragonKillerClaim = equipmentAbilityClaims.find((claim) => claim.id === "item-ability.javelin.dragon-killer");
  assert.equal(javelinStartingPath?.itemId, "game-item.javelin");
  assert.equal(javelinStartingPath?.method, "starting-equipment");
  assert.equal(javelinEndInventoryTarget?.targetQuantity, 2);
  assert.equal(javelinEndInventoryTarget?.basis, "end-inventory");
  assert.equal(javelinBuyTarget?.targetQuantity, 1);
  assert.equal(javelinBuyTarget?.basis, "buy-column-total");
  assert.ok(javelinBuyTarget?.interpretation.includes("separate from end-inventory #2"));
  assert.equal(javelinDragonKillerClaim?.abilityName, "Dragon Killer");
  assert.equal(javelinDragonKillerClaim?.verification, "partial");
  assert.ok(javelinDragonKillerClaim?.sourceIds.includes("gamefaqs-abilities-71891"));
});

test("Ipsen's source-reported limited Disc III Coronet route retains its displayed-stock check", () => {
  const objectiveId = "disc-3.ipsens-castle.coronet-mogshop-check";
  const objective = objectives.find((entry) => entry.id === objectiveId);
  const path = itemAcquisitionPaths.find((entry) =>
    entry.id === "item-path.disc-3.ipsens-castle.kumool-mogshop.coronet");
  const section = walkthroughChapters
    .find((chapter) => chapter.areaId === "disc-3.ipsens-castle")
    ?.sections.find((entry) => entry.id === "ipsens-entrance-and-kumool");
  const shopStep = section?.steps.find((entry) => entry.id === "ipsens-kumool-mognet-shop");

  assert.equal(objective?.category, "collection");
  assert.equal(objective?.verification, "partial");
  assert.ok(objective?.chapterIds?.includes("disc-3.ipsens-castle"));
  assert.ok(objective?.profileIds?.includes("comprehensive"));
  assert.ok(["comprehensive", "custom", "perfect"].every((profileId) => objective?.profileIds?.includes(profileId)));
  assert.ok([
    "gamefaqs-shops-71891",
    "gamefaqs-ipsens-castle-71891",
    "ffonline-ipsens-castle",
    "drslice-ff9-shops",
    "gamefaqs-equipment-33383",
    "rpgclassics-shops",
    "icksmehl-shops-disc-3",
    "icksmehl-shops-disc-4",
    "gamefaqs-moogle-faq-23306",
    "cavesofnarshe-ff9-disc-3-map",
    "cavesofnarshe-ff9-disc-4-map",
    "memoriasff-ff9-shops",
  ].every((sourceId) => objective?.sourceIds.includes(sourceId)));
  assert.equal(path?.availability, "limited-window");
  assert.equal(path?.method, "mogshop");
  assert.equal(path?.cost?.amount, 4400);
  assert.match(path?.conditions ?? "", /source-reported limited Disc III opportunity/);
  assert.match(path?.notes ?? "", /source-reported limited Disc III window/);
  assert.match(path?.conditions ?? "", /active stock and Disc IV continuation remain unverified/);
  assert.ok(path?.walkthroughObjectiveIds?.includes(objectiveId));
  assert.ok(path?.sourceIds.includes("gamefaqs-moogle-faq-23306"));
  assert.ok(path?.sourceIds.includes("memoriasff-ff9-shops"));
  assert.ok(gameItems.find((entry) => entry.id === "game-item.coronet")?.sourceIds.includes("memoriasff-ff9-shops"));
  assert.ok(gameItems.find((entry) => entry.id === "game-item.coronet")?.sourceIds.includes("cavesofnarshe-ff9-disc-3-map"));
  assert.ok(gameItems.find((entry) => entry.id === "game-item.coronet")?.sourceIds.includes("cavesofnarshe-ff9-disc-4-map"));
  assert.ok(path?.sourceIds.includes("cavesofnarshe-ff9-disc-3-map"));
  assert.ok(path?.sourceIds.includes("cavesofnarshe-ff9-disc-4-map"));
  assert.ok(shopStep?.objectiveIds?.includes(objectiveId));
  assert.match(shopStep?.text ?? "", /whether the 4,400-Gil item is actually listed/);
  assert.ok(["ffonline-ipsens-castle", "drslice-ff9-shops", "icksmehl-shops-disc-3", "icksmehl-shops-disc-4", "cavesofnarshe-ff9-disc-3-map", "cavesofnarshe-ff9-disc-4-map", "memoriasff-ff9-shops"]
    .every((sourceId) => section?.sourceIds.includes(sourceId)));
  assert.match(shopStep?.detail ?? "", /GameFAQs Shops lists Coronet for 4,400 Gil, but GameFAQs Items and RPGClassics do not/);
  assert.match(shopStep?.detail ?? "", /Caves of Narshe's search-indexed Disc III Ipsen table lists Needle Fork but omits Coronet/);
  assert.match(shopStep?.detail ?? "", /MemoriasFF's directly accessible general Ipsen table also lists 21 equipment products and omits Coronet/);
  assert.match(shopStep?.detail ?? "", /directly accessible Disc IV map area index labels Ipsen's Castle 'No Shops'/);
  assert.match(shopStep?.detail ?? "", /Moorock's Bran Bal shop for 4,400 Gil/);
  for (const sourceId of objective?.sourceIds ?? []) {
    assert.ok(sources.some((source) => source.id === sourceId), `objective source ${sourceId} exists`);
  }
});

test("Flactem's Disc IV Ipsen inventory crosswalks the 21 equipment rows and preserves scoped omissions", () => {
  const sourceId = "flactem-shops-disc-4";
  const source = sources.find((entry) => entry.id === sourceId);
  const expectedEquipmentItemIds = [
    "game-item.mage-masher",
    "game-item.iron-sword",
    "game-item.mythril-spear",
    "game-item.poison-knuckles",
    "game-item.multina-racket",
    "game-item.mythril-rod",
    "game-item.lamias-flute",
    "game-item.oak-staff",
    "game-item.needle-fork",
    "game-item.rising-sun",
    "game-item.n-kai-armlet",
    "game-item.jade-armlet",
    "game-item.venetia-shield",
    "game-item.red-hat",
    "game-item.golden-hairpin",
    "game-item.cross-helm",
    "game-item.diamond-helm",
    "game-item.power-vest",
    "game-item.gaia-gear",
    "game-item.shield-armor",
    "game-item.demons-mail",
  ];
  const expectedEquipmentSet = new Set(expectedEquipmentItemIds);
  const equipmentPaths = itemAcquisitionPaths.filter((path) =>
    path.shopId === "ipsens-castle.kumool-mogshop" && expectedEquipmentSet.has(path.itemId),
  );
  const coronetPath = itemAcquisitionPaths.find((path) => path.id === "item-path.disc-3.ipsens-castle.kumool-mogshop.coronet");
  const disc4SupplyPaths = itemAcquisitionPaths.filter((path) => path.id.startsWith("item-path.disc-4.return-to-gaia.kumool-mogshop."));
  const objective = objectives.find((entry) => entry.id === "disc-4.return-to-gaia.mognet-letter-24");
  const section = walkthroughChapters
    .find((chapter) => chapter.areaId === "disc-4.return-to-gaia")
    ?.sections.find((entry) => entry.id === "gaia-return-mognet-central");
  const mognetStep = section?.steps.find((entry) => entry.id === "gaia-return-mognet-letter-24");

  assert.equal(source?.url, "https://guides.flactem.com/final-fantasy-ix/shops/disc-4/");
  assert.match(source?.notes ?? "", /21 equipment products/);
  assert.match(source?.notes ?? "", /gives no prices/);
  assert.match(source?.notes ?? "", /omits Coronet/);
  assert.match(source?.notes ?? "", /omits Remedy/);
  assert.equal(new Set(equipmentPaths.map((path) => path.itemId)).size, 21);
  assert.ok(expectedEquipmentItemIds.every((itemId) => equipmentPaths.some((path) => path.itemId === itemId)));
  assert.ok(equipmentPaths.every((path) => path.sourceIds.includes(sourceId)));
  assert.equal(disc4SupplyPaths.length, 12);
  assert.ok(disc4SupplyPaths.every((path) => path.sourceIds.includes(sourceId)));
  assert.equal(coronetPath?.availability, "limited-window");
  assert.ok(coronetPath?.sourceIds.includes(sourceId));
  assert.ok(objective?.sourceIds.includes(sourceId));
  assert.ok(section?.sourceIds.includes(sourceId));
  assert.match(mognetStep?.detail ?? "", /Flactem’s explicitly labeled Disc IV Shops table also lists 21 equipment products/);
  for (const path of [...equipmentPaths, ...disc4SupplyPaths, ...(coronetPath ? [coronetPath] : [])]) {
    for (const linkedSourceId of path.sourceIds) {
      assert.ok(sources.some((entry) => entry.id === linkedSourceId), `${path.id} references source ${linkedSourceId}`);
    }
  }
});

test("Atla, Treno, Lindblum, Black Mage Village, and Esto Gaza shop paths link to their walkthrough stock checks", () => {
  const expected = [
    ["item-path.disc-1.burmecia.magus-hat-atla-shop", "game-item.magus-hat", "disc-1.burmecia", "mogshop", "burmecia.atla-mogshop", 400, "disc-1.burmecia.atla-mogshop-stock", "burmecia-atla-vault-mognet"],
    ["item-path.disc-1.burmecia.headgear-atla-mogshop", "game-item.headgear", "disc-1.burmecia", "mogshop", "burmecia.atla-mogshop", 330, "disc-1.burmecia.atla-mogshop-stock", "burmecia-atla-vault-mognet"],
    ["item-path.disc-2.treno.glass-armlet-shop", "game-item.glass-armlet", "disc-2.treno", "shop", "treno.weapon-shop.disc-2", 250, "disc-2.treno.shop-stock-window", "treno-mogrich-letter"],
    ["item-path.disc-2.outer-continent.bone-wrist-black-mage-village-shop", "game-item.bone-wrist", "disc-2.outer-continent", "shop", "black-mage-village.weapon-shop", 330, "disc-2.outer-continent.black-mage-village-bone-wrist-stock", "black-mage-village-shop-check", "disc-2.magdalene-forest"],
    ["item-path.disc-3.lost-continent.gladius-esto-gaza-shop", "game-item.gladius", "disc-3.lost-continent", "shop", "esto-gaza.weapon-shop.after-desert-palace", 2300, "disc-3.lost-continent.esto-gaza-stock", "lost-continent-esto-gaza-shop"],
  ];
  const getStep = (chapterId, stepId) => walkthroughChapters
    .find((chapter) => chapter.areaId === chapterId)
    ?.sections.flatMap((section) => section.steps)
    .find((step) => step.id === stepId);
  const checkpointPhrases = [
    ["disc-1.burmecia", "burmecia-atla-vault-mognet", /Headgear costs 330 Gil and Magus Hat 400 Gil/],
    ["disc-2.treno", "treno-mogrich-letter", /Glass Armlet at 250 Gil here/],
    ["disc-2.magdalene-forest", "black-mage-village-shop-check", /Bone Wrist \(330 Gil\)/],
    ["disc-3.lost-continent", "lost-continent-esto-gaza-shop", /Gladius \(2,300 Gil\)/],
  ];

  for (const [pathId, itemId, chapterId, method, shopId, price, objectiveId, stepId, stepChapterId = chapterId] of expected) {
    const path = itemAcquisitionPaths.find((entry) => entry.id === pathId);
    const objective = objectives.find((entry) => entry.id === objectiveId);
    const step = getStep(stepChapterId, stepId);
    assert.ok(path, `${pathId} exists`);
    assert.equal(path?.itemId, itemId);
    assert.equal(path?.chapterId, chapterId);
    assert.equal(path?.method, method);
    assert.equal(path?.availability, "limited-window");
    assert.equal(path?.shopId, shopId);
    assert.equal(path?.cost?.amount, price);
    assert.ok(path?.walkthroughObjectiveIds?.includes(objectiveId));
    assert.ok(objective?.chapterIds?.includes(chapterId));
    assert.ok(step?.objectiveIds?.includes(objectiveId));
    assert.ok(path?.sourceIds.includes("gamefaqs-shops-71891"));
    for (const sourceId of path?.sourceIds ?? []) {
      assert.ok(sources.some((source) => source.id === sourceId), `${pathId} references source ${sourceId}`);
    }
  }

  for (const [chapterId, stepId, phrase] of checkpointPhrases) {
    const step = getStep(chapterId, stepId);
    assert.match(`${step?.text ?? ""} ${step?.detail ?? ""}`, phrase);
  }
  const trenoGlassArmletPath = itemAcquisitionPaths.find((path) => path.id === "item-path.disc-2.treno.glass-armlet-shop");
  const trenoGlassArmletCandidate = itemAcquisitionPaths.find((path) => path.id === "item-path.disc-3.card-tournament.glass-armlet-treno-shop");
  const lindblumGlassArmletCandidate = itemAcquisitionPaths.find((path) => path.id === "item-path.disc-3.aerial-exploration.glass-armlet-lindblum-shop");
  const lindblumGlassArmletObjective = objectives.find((objective) => objective.id === "disc-3.aerial-exploration.glass-armlet-lindblum-stock-check");
  const lindblumGlassArmletSection = walkthroughChapters.find((chapter) => chapter.areaId === "disc-3.aerial-exploration")
    ?.sections.find((section) => section.id === "aerial-lindblum-and-airship");
  const lindblumGlassArmletStep = getStep("disc-3.aerial-exploration", "aerial-plan-route");
  const gamefaqsGlassArmletItemAbilitySource = sources.find((source) => source.id === "gamefaqs-item-ability-10332");
  const alexandriaGlassArmletPath = itemAcquisitionPaths.find((path) => path.id === "item-path.disc-3.the-home-front.glass-armlet-alexandria-shop");
  const nyusukeArmGear = sources.find((source) => source.id === "nyusuke-arm-gear");
  const drsliceTrenoArmory = sources.find((source) => source.id === "drslice-treno-armory");
  const drsliceAlexandriaArmory = sources.find((source) => source.id === "drslice-alexandria-armory");
  const drsliceLindblumDisc3Armory = sources.find((source) => source.id === "drslice-lindblum-disc3-armory");
  const drsliceTrenoDisc3Armory = sources.find((source) => source.id === "drslice-treno-disc3-armory");
  const neoseekerTrenoShops = sources.find((source) => source.id === "neoseeker-treno-shops");
  const neoseekerLindblumShops = sources.find((source) => source.id === "neoseeker-lindblum-shops");
  const cour89TrenoShops = sources.find((source) => source.id === "cour89-treno-shops");
  const cour89LindblumShops = sources.find((source) => source.id === "cour89-lindblum-shops");
  assert.ok(trenoGlassArmletPath?.sourceIds.includes("drslice-treno-armory"));
  assert.ok(trenoGlassArmletCandidate?.sourceIds.includes("drslice-treno-armory"));
  assert.ok(trenoGlassArmletPath?.sourceIds.includes("neoseeker-treno-shops"));
  assert.ok(trenoGlassArmletCandidate?.sourceIds.includes("neoseeker-treno-shops"));
  assert.ok(trenoGlassArmletPath?.sourceIds.includes("cour89-treno-shops"));
  assert.ok(trenoGlassArmletCandidate?.sourceIds.includes("cour89-treno-shops"));
  assert.equal(trenoGlassArmletCandidate?.availability, "limited-window");
  assert.ok(trenoGlassArmletCandidate?.walkthroughObjectiveIds?.includes("disc-3.card-tournament.glass-armlet-treno-stock-check"));
  assert.match(trenoGlassArmletPath?.conditions ?? "", /DrSlice independently lists it for 250 Gil under Treno \(Disk 2\)/);
  assert.match(trenoGlassArmletPath?.conditions ?? "", /Cour89 and Opa-Til's directly readable Japanese Treno map also list the 250-Gil Disc II purchase/);
  assert.ok(trenoGlassArmletPath?.sourceIds.includes("opatil-treno-shops"));
  assert.match(trenoGlassArmletCandidate?.conditions ?? "", /does not resolve the Disc III candidate/);
  assert.match(trenoGlassArmletCandidate?.conditions ?? "", /Neoseeker's search-indexed Treno tables omit the armlet from their later Treno tables/);
  assert.match(trenoGlassArmletCandidate?.conditions ?? "", /Cour89's Japanese table lists the 250-Gil Disc II sale and omits it from the combined Disc III–IV table/);
  assert.match(trenoGlassArmletCandidate?.conditions ?? "", /does not verify stock separately by build/);
  assert.match(neoseekerTrenoShops?.notes ?? "", /Disc II list includes Glass Armlet.*Disc III–IV table omits it/);
  assert.match(neoseekerTrenoShops?.notes ?? "", /returned 403/);
  assert.match(drsliceTrenoArmory?.notes ?? "", /Treno \(Disk 2\)/);
  assert.match(cour89TrenoShops?.notes ?? "", /Glass Armlet for 250 Gil in the Disc II old-woman inventory.*omits it from the combined Disc III–IV old-woman table/);
  assert.match(cour89TrenoShops?.notes ?? "", /does not verify the live menu/);
  assert.ok(alexandriaGlassArmletPath?.sourceIds.includes("drslice-alexandria-armory"));
  assert.match(alexandriaGlassArmletPath?.conditions ?? "", /DrSlice independently labels its 250-Gil listing Alexandria \(Disk 3\)/);
  assert.ok(alexandriaGlassArmletPath?.sourceIds.includes("nyusuke-arm-gear"));
  assert.match(alexandriaGlassArmletPath?.conditions ?? "", /NYUSUKE's Japanese arm-gear list also says the item can be bought in Alexandria for 250 Gil but gives no disc/);
  assert.match(nyusukeArmGear?.url ?? "", /nyusuke\.com\/game\/ff9\/ff9itemArm\.html/);
  assert.match(nyusukeArmGear?.notes ?? "", /Glass Armlet.*Alexandria for 250 Gil.*does not date the Alexandria purchase/);
  assert.equal(lindblumGlassArmletCandidate?.availability, "limited-window");
  assert.ok(lindblumGlassArmletCandidate?.sourceIds.includes("drslice-lindblum-disc3-armory"));
  assert.ok(lindblumGlassArmletCandidate?.sourceIds.includes("neoseeker-lindblum-shops"));
  assert.ok(lindblumGlassArmletCandidate?.sourceIds.includes("cour89-lindblum-shops"));
  assert.ok(lindblumGlassArmletCandidate?.sourceIds.includes("gamefaqs-item-ability-10332"));
  assert.ok(lindblumGlassArmletCandidate?.conditions.includes("not Disc III or Switch stock evidence"));
  assert.ok(lindblumGlassArmletObjective?.sourceIds.includes("gamefaqs-item-ability-10332"));
  assert.ok(lindblumGlassArmletSection?.sourceIds.includes("gamefaqs-item-ability-10332"));
  assert.match(gamefaqsGlassArmletItemAbilitySource?.notes ?? "", /hosted under GameFAQs' Nintendo Switch listing.*identifies itself as an Item \+ Ability FAQ for PlayStation \(PS\), version 0\.9\.2, updated 2001-01-20/);
  assert.match(gamefaqsGlassArmletItemAbilitySource?.notes ?? "", /Glass Armlet row lists a 250-Gil purchase at Lindblum and Burmecia without disc timing/);
  assert.match(lindblumGlassArmletStep?.detail ?? "", /PGregory's GameFAQs Item \+ Ability FAQ also lists a 250-Gil Lindblum purchase without disc timing.*does not confirm Disc III or Switch stock/);
  assert.ok(lindblumGlassArmletCandidate?.walkthroughObjectiveIds?.includes("disc-3.aerial-exploration.glass-armlet-lindblum-stock-check"));
  assert.match(lindblumGlassArmletCandidate?.conditions ?? "", /DrSlice's Disc III Dragoos's Armory table also omits it/);
  assert.match(lindblumGlassArmletCandidate?.conditions ?? "", /Neoseeker's search-indexed Lindblum page/);
  assert.match(lindblumGlassArmletCandidate?.conditions ?? "", /Cour89's current Lindblum table lists the 250-Gil armlet in both Disc I and Disc II but omits it from the combined Disc III–IV table/);
  assert.match(lindblumGlassArmletCandidate?.conditions ?? "", /does not establish release-specific inventory or live stock/);
  assert.match(neoseekerLindblumShops?.notes ?? "", /lists Glass Armlet.*Disc II.*omits it from the Disc III–IV/);
  assert.match(neoseekerLindblumShops?.notes ?? "", /returned 403/);
  assert.match(cour89LindblumShops?.notes ?? "", /Glass Armlet for 250 Gil in both the Disc I and Disc II inventories.*omit it from the combined Disc III–IV inventory/);
  assert.match(cour89LindblumShops?.notes ?? "", /does not verify the live menu/);
  assert.ok(trenoGlassArmletCandidate?.sourceIds.includes("drslice-treno-disc3-armory"));
  assert.match(trenoGlassArmletCandidate?.conditions ?? "", /DrSlice's Disc III Knight's Residence Armory list also omits it/);
  assert.ok(drsliceAlexandriaArmory?.url.includes("/shop/36"));
  assert.match(drsliceAlexandriaArmory?.notes ?? "", /Glass Armlet for 250 Gil.*Alexandria \(Disk 3\)/);
  assert.ok(drsliceLindblumDisc3Armory?.url.includes("/shop/14"));
  assert.match(drsliceLindblumDisc3Armory?.notes ?? "", /Lindblum \(Disk 3\).*does not list Glass Armlet/);
  assert.ok(drsliceTrenoDisc3Armory?.url.includes("/shop/21"));
  assert.match(drsliceTrenoDisc3Armory?.notes ?? "", /Treno \(Disk 3\).*does not list Glass Armlet/);
  assert.ok(gameItems.find((item) => item.id === "game-item.glass-armlet")?.sourceIds.includes("drslice-alexandria-armory"));
  assert.ok(gameItems.find((item) => item.id === "game-item.glass-armlet")?.sourceIds.includes("nyusuke-arm-gear"));
  assert.ok(gameItems.find((item) => item.id === "game-item.glass-armlet")?.sourceIds.includes("drslice-lindblum-disc3-armory"));
  assert.ok(gameItems.find((item) => item.id === "game-item.glass-armlet")?.sourceIds.includes("drslice-treno-disc3-armory"));
  assert.ok(gameItems.find((item) => item.id === "game-item.glass-armlet")?.sourceIds.includes("neoseeker-treno-shops"));
  assert.ok(gameItems.find((item) => item.id === "game-item.glass-armlet")?.sourceIds.includes("cour89-treno-shops"));
  assert.ok(gameItems.find((item) => item.id === "game-item.glass-armlet")?.sourceIds.includes("neoseeker-lindblum-shops"));
  assert.ok(gameItems.find((item) => item.id === "game-item.glass-armlet")?.sourceIds.includes("cour89-lindblum-shops"));
  assert.match(getStep("disc-2.treno", "treno-mogrich-letter")?.detail ?? "", /DrSlice independently lists it in the Treno Armory and labels the location Treno \(Disk 2\)/);
  assert.match(getStep("disc-2.treno", "treno-mogrich-letter")?.detail ?? "", /Cour89's Japanese table likewise lists the 250-Gil Disc II purchase/);
  assert.match(getStep("disc-2.treno", "treno-mogrich-letter")?.detail ?? "", /distinct from the unresolved later Treno listing/);
  assert.match(getStep("disc-3.card-tournament", "card-tournament-queen-stella")?.detail ?? "", /DrSlice's Disc III Knight's Residence Armory omit the armlet/);
  assert.match(getStep("disc-3.aerial-exploration", "aerial-plan-route")?.detail ?? "", /DrSlice's Disc III Dragoos's Armory table also omits it/);
  assert.match(getStep("disc-3.aerial-exploration", "aerial-plan-route")?.detail ?? "", /Cour89's current Japanese Lindblum table lists the 250-Gil armlet in Disc I and Disc II/);
  assert.ok(getStep("disc-3.aerial-exploration", "aerial-plan-route")?.objectiveIds?.includes("disc-3.aerial-exploration.glass-armlet-lindblum-stock-check"));
  assert.match(getStep("disc-3.card-tournament", "card-tournament-queen-stella")?.detail ?? "", /Neoseeker's indexed Treno page.*table-only counterevidence/);
  assert.match(getStep("disc-3.card-tournament", "card-tournament-queen-stella")?.detail ?? "", /Cour89's Japanese shop table also lists the 250-Gil Disc II sale/);
  assert.ok(getStep("disc-3.card-tournament", "card-tournament-queen-stella")?.objectiveIds?.includes("disc-3.card-tournament.glass-armlet-treno-stock-check"));
  assert.match(getStep("disc-3.aerial-exploration", "aerial-plan-route")?.detail ?? "", /Neoseeker's indexed Lindblum Disc III–IV.*not proof/);
  assert.ok(objectives.find((objective) => objective.id === "disc-2.treno.shop-stock-window")?.sourceIds.includes("neoseeker-treno-shops"));
  assert.ok(objectives.find((objective) => objective.id === "disc-2.treno.shop-stock-window")?.sourceIds.includes("cour89-treno-shops"));
  const disc3GlassArmletObjective = objectives.find((objective) => objective.id === "disc-3.card-tournament.glass-armlet-treno-stock-check");
  assert.ok(disc3GlassArmletObjective?.sourceIds.includes("cour89-treno-shops"));
  assert.ok(disc3GlassArmletObjective?.chapterIds.includes("disc-3.card-tournament"));
  assert.ok(objectives.find((objective) => objective.id === "disc-2.return-to-lindblum.arm-gear-stock")?.sourceIds.includes("neoseeker-lindblum-shops"));
  assert.ok(objectives.find((objective) => objective.id === "disc-2.return-to-lindblum.arm-gear-stock")?.sourceIds.includes("cour89-lindblum-shops"));
  assert.match(getStep("disc-2.magdalene-forest", "black-mage-village-shop-check")?.detail ?? "", /Alexandria remains a later seller/);
  const disc3LindblumGlassArmletObjective = objectives.find((objective) => objective.id === "disc-3.aerial-exploration.glass-armlet-lindblum-stock-check");
  assert.ok(disc3LindblumGlassArmletObjective?.sourceIds.includes("cour89-lindblum-shops"));
  assert.ok(disc3LindblumGlassArmletObjective?.chapterIds.includes("disc-3.aerial-exploration"));
  assert.ok(itemAcquisitionPaths.find((path) => path.id === "item-path.disc-1.lindblum.glass-armlet-shop")?.sourceIds.includes("cour89-lindblum-shops"));
  assert.ok(itemAcquisitionPaths.find((path) => path.id === "item-path.disc-2.return-to-lindblum.glass-armlet-shop")?.sourceIds.includes("cour89-lindblum-shops"));
  assert.match(getStep("disc-2.return-to-lindblum", "return-lindblum-shop-preparation")?.detail ?? "", /Cour89's current table likewise lists it for 250 Gil in Disc I and Disc II/);
});

test("post-Cleyra Linen Cuirass stock preserves the Lindblum source conflict", () => {
  const path = itemAcquisitionPaths.find((entry) => entry.id === "item-path.disc-2.return-to-lindblum.linen-cuirass-disc-ii-shop");
  const item = gameItems.find((entry) => entry.id === "game-item.linen-cuirass");
  const objective = objectives.find((entry) => entry.id === "disc-2.return-to-lindblum.cleyra-recovery-shops");
  const chapter = walkthroughChapters.find((entry) => entry.areaId === "disc-2.return-to-lindblum");
  const section = chapter?.sections.find((entry) => entry.id === "return-lindblum-business-district");
  const step = section?.steps.find((entry) => entry.id === "return-lindblum-shop-preparation");
  const rpgClassics = sources.find((entry) => entry.id === "rpgclassics-shops");
  const ffwiki = sources.find((entry) => entry.id === "ffwiki-lindblum");
  const neoseeker = sources.find((entry) => entry.id === "neoseeker-lindblum-shops");
  const cour89 = sources.find((entry) => entry.id === "cour89-lindblum-shops");
  const requiredSources = ["gamefaqs-shops-71891", "gamefaqs-items-71891", "gamefaqs-return-to-lindblum-71891", "rpgclassics-shops", "ffwiki-lindblum", "neoseeker-lindblum-shops", "cour89-lindblum-shops"];

  assert.ok(path);
  assert.equal(path?.itemId, "game-item.linen-cuirass");
  assert.equal(path?.availability, "limited-window");
  assert.equal(path?.chapterId, "disc-2.return-to-lindblum");
  assert.equal(path?.shopId, "lindblum.weapon-shop.disc-2");
  assert.equal(path?.cost?.amount, 800);
  assert.match(path?.conditions ?? "", /directly labeled Disc II Shops table lists Linen Cuirass for 800 Gil/);
  assert.match(path?.conditions ?? "", /substantial seller conflict/);
  assert.match(path?.conditions ?? "", /buy only if the displayed stock confirms it/);
  assert.match(path?.conditions ?? "", /active stock and release\/build parity remain unverified/);
  assert.ok(path?.walkthroughObjectiveIds?.includes("disc-2.return-to-lindblum.cleyra-recovery-shops"));
  assert.ok(requiredSources.every((sourceId) => path?.sourceIds.includes(sourceId)));
  assert.ok(requiredSources.every((sourceId) => item?.sourceIds.includes(sourceId)));
  assert.ok(requiredSources.every((sourceId) => objective?.sourceIds.includes(sourceId)));
  assert.ok(requiredSources.every((sourceId) => section?.sourceIds.includes(sourceId)));
  assert.match(rpgClassics?.notes ?? "", /post-attack Disc II Lindblum Dragoos table omits Linen Cuirass/);
  assert.match(ffwiki?.notes ?? "", /omits it from the Disc II Dragoos' Weapon Shop list/);
  assert.match(path?.conditions ?? "", /Neoseeker.*omits this row from post-attack stock/);
  assert.match(neoseeker?.notes ?? "", /lists Linen Cuirass for 800 Gil in the general Dragoos' Armory table but omits it from the separate Disc II/);
  assert.match(neoseeker?.notes ?? "", /returned 403/);
  assert.match(cour89?.notes ?? "", /Disc I table also lists Linen Cuirass for 800 Gil, while the Disc II table omits it/);
  assert.match(cour89?.notes ?? "", /omission does not prove absence/);
  assert.match(step?.detail ?? "", /Cour89's Japanese Lindblum table lists the 800-Gil item in Disc I but omits it from the Disc II Dragoos inventory/);
  assert.match(step?.detail ?? "", /source-reported limited window before leaving Middle Lindblum, while preserving the substantial seller conflict; buy only if it appears in the displayed stock/);
  for (const sourceId of path?.sourceIds ?? []) {
    assert.ok(sources.some((source) => source.id === sourceId), `${path?.id} references known source ${sourceId}`);
  }
});

test("Disc II Lindblum and Dragon's Gate shop paths link to the departure stock review", () => {
  const objectiveId = "disc-2.return-to-lindblum.optional-shop-stock";
  const expected = [
    ["item-path.disc-2.return-to-lindblum.bandana-shop", "game-item.bandana", 500, "Dragoos' Weapon Shop (Disc II)"],
    ["item-path.disc-2.return-to-lindblum.bone-wrist-shop", "game-item.bone-wrist", 330, "Lindblum Weapon Shop (Disc II)"],
    ["item-path.disc-2.return-to-lindblum.headgear-dragoos-shop", "game-item.headgear", 330, "Dragoos' Weapon Shop (Lindblum, Disc II)"],
    ["item-path.disc-2.return-to-lindblum.magus-hat-shop", "game-item.magus-hat", 400, "Lindblum Weapon Shop (Disc II)"],
    ["item-path.disc-2.return-to-lindblum.dragon-gate-bandana-shop", "game-item.bandana", 500, "Dragon's Gate Merchant (Disc II)"],
  ];
  const discIIGateWindowPathIds = [
    "item-path.disc-2.return-to-lindblum.dragon-gate-ice-brand-shop",
    "item-path.disc-2.return-to-lindblum.dragon-gate-chain-plate-shop",
    "item-path.disc-2.return-to-lindblum.dragon-gate-mythril-vest-shop",
    "item-path.disc-2.return-to-lindblum.adaman-vest-dragon-gate-shop",
  ];
  const stockObjective = objectives.find((objective) => objective.id === objectiveId);
  const chapter = walkthroughChapters.find((entry) => entry.areaId === "disc-2.return-to-lindblum");
  const shopStep = chapter?.sections.flatMap((section) => section.steps).find((step) => step.id === "return-lindblum-shop-preparation");
  const gateStep = chapter?.sections.flatMap((section) => section.steps).find((step) => step.id === "return-lindblum-moonte-bandana");
  const departureSection = chapter?.sections.find((section) => section.steps.some((step) => step.id === "return-lindblum-moonte-bandana"));
  const shopsSource = sources.find((source) => source.id === "gamefaqs-shops-71891");
  const routeSource = sources.find((source) => source.id === "gamefaqs-return-to-lindblum-71891");
  const strategyWikiSource = sources.find((source) => source.id === "strategywiki-lindblum");
  const neoseekerItemSource = sources.find((source) => source.id === "neoseeker-item-locations-182566");
  const remedyItemsSource = sources.find((source) => source.id === "gamefaqs-items-71891");
  const remedyAtadeoSource = sources.find((source) => source.id === "gamefaqs-walkthrough-9801");
  const remedyPath = itemAcquisitionPaths.find((path) => path.id === "item-path.disc-2.return-to-lindblum.dragon-gate-remedy-shop-candidate");

  assert.equal(stockObjective?.category, "collection");
  for (const pathId of discIIGateWindowPathIds) {
    const path = itemAcquisitionPaths.find((entry) => entry.id === pathId);
    assert.equal(path?.availability, "limited-window", `${pathId} is listed in the Disc II Dragon's Gate stock`);
    assert.equal(path?.recommendedBeforeChapterId, "disc-2.return-to-lindblum");
    assert.ok(path?.walkthroughObjectiveIds?.includes(objectiveId));
    assert.ok(["gamefaqs-shops-71891", "gamefaqs-return-to-lindblum-71891"].every((sourceId) => path?.sourceIds.includes(sourceId)));
    assert.match(path?.conditions ?? "", /source-reported Disc II seller window/);
  }
  assert.ok(stockObjective?.chapterIds?.includes("disc-2.return-to-lindblum"));
  assert.ok(stockObjective?.profileIds?.includes("comprehensive"));
  assert.ok(["gamefaqs-shops-71891", "gamefaqs-return-to-lindblum-71891"]
    .every((sourceId) => stockObjective?.sourceIds.includes(sourceId)));
  assert.ok(stockObjective?.sourceIds.includes("neoseeker-item-locations-182566"));
  assert.ok(shopStep?.objectiveIds?.includes(objectiveId));
  assert.ok(gateStep?.objectiveIds?.includes(objectiveId));
  assert.match(shopStep?.detail ?? "", /only the Dragon's Gate Merchant remains available until Disc III/);
  assert.match(gateStep?.detail ?? "", /separate free pickup from the Dragon's Gate Merchant's 500-Gil Bandana listing/);
  assert.match(shopsSource?.notes ?? "", /Disc II/);
  assert.match(routeSource?.notes ?? "", /Dragon's Gate/);
  assert.match(strategyWikiSource?.notes ?? "", /After the Hunt Dragon's Gate Merchant table lists seven supplies/);
  assert.match(strategyWikiSource?.notes ?? "", /does not resolve post-attack Disc II stock/);
  assert.match(neoseekerItemSource?.notes ?? "", /Lindblum \(Disc 2\) table lists Potion \(50 Gil\).*Remedy \(300\).*Tent \(800\) at Dragon's Gate Merchant/);
  assert.match(neoseekerItemSource?.notes ?? "", /Direct retrieval returned 403/);
  assert.ok(stockObjective?.sourceIds.includes("strategywiki-lindblum"));
  assert.ok(stockObjective?.sourceIds.includes("neoseeker-item-locations-182566"));
  assert.ok(departureSection?.sourceIds.includes("strategywiki-lindblum"));
  assert.ok(departureSection?.sourceIds.includes("neoseeker-item-locations-182566"));
  assert.equal(remedyPath?.availability, "limited-window");
  assert.equal(remedyPath?.recommendedBeforeChapterId, "disc-2.return-to-lindblum");
  assert.match(remedyPath?.conditions ?? "", /GameFAQs Items says Remedy is sold in most late-game item shops but does not name Dragon's Gate/);
  assert.match(remedyPath?.conditions ?? "", /RPGClassics' directly readable Disc II Dragon's Gate shop table and FFUniverse's directly readable Swedish Disc II Dragon's Gate Merchant table each list Remedy for 300 Gil/);
  assert.match(remedyPath?.conditions ?? "", /Neoseeker's search-indexed Disc II Lindblum Dragon's Gate table independently lists Remedy for 300 Gil/);
  assert.doesNotMatch(remedyPath?.conditions ?? "", /GameFAQs Items names the Disc II Dragon's Gate Merchant as a Remedy seller/);
  assert.match(remedyItemsSource?.notes ?? "", /For Remedy, the item row only says it is bought in most late-game item shops; it does not name Dragon's Gate\./);
  assert.match(remedyAtadeoSource?.notes ?? "", /GameFAQs Items says Remedy is bought in most late-game item shops without naming Dragon's Gate/);
  assert.ok(remedyPath?.sourceIds.includes("strategywiki-lindblum"));
  assert.ok(remedyPath?.sourceIds.includes("neoseeker-item-locations-182566"));
  assert.ok(remedyPath?.sourceIds.includes("rapla-ff9-shops"));
  assert.ok(stockObjective?.sourceIds.includes("rapla-ff9-shops"));
  assert.ok(gameItems.find((item) => item.id === "game-item.remedy")?.sourceIds.includes("neoseeker-item-locations-182566"));
  assert.match(remedyPath?.conditions ?? "", /earlier table does not resolve post-attack Disc II stock/);
  assert.match(gateStep?.detail ?? "", /GameFAQs Items says Remedy is sold in most late-game item shops but does not identify Dragon's Gate/);
  assert.match(gateStep?.detail ?? "", /StrategyWiki's search-indexed After the Hunt table also omits Remedy/);
  assert.match(gateStep?.detail ?? "", /Neoseeker's search-indexed Lindblum \(Disc 2\) Dragon's Gate list independently names the same eight priced supplies and adds Remedy for 300 Gil/);
  assert.match(gateStep?.detail ?? "", /not live-menu confirmation/);
  assert.match(gateStep?.detail ?? "", /RPGClassics maps Remedy to the Dragon's Gate counter covered by Rapla's before-Outer-Continent access note, so classify its seller route as a source-reported limited window/);
  assert.match(gateStep?.detail ?? "", /GameFAQs Shops and Xiamut omit Remedy, so product stock remains disputed; inspect displayed stock and price/);

  const neoseekerDiscIISupplyPathIds = [
    "item-path.disc-2.return-to-lindblum.dragon-gate-potion-shop",
    "item-path.disc-2.return-to-lindblum.dragon-gate-phoenix-down-shop",
    "item-path.disc-2.return-to-lindblum.dragon-gate-echo-screen-shop",
    "item-path.disc-2.return-to-lindblum.dragon-gate-soft-shop",
    "item-path.disc-2.return-to-lindblum.dragon-gate-antidote-shop",
    "item-path.disc-2.return-to-lindblum.dragon-gate-eye-drops-shop",
    "item-path.disc-2.return-to-lindblum.dragon-gate-annoyntment-shop",
    "item-path.disc-2.return-to-lindblum.dragon-gate-tent-shop",
  ];
  for (const pathId of neoseekerDiscIISupplyPathIds) {
    const path = itemAcquisitionPaths.find((entry) => entry.id === pathId);
    const item = gameItems.find((entry) => entry.id === path?.itemId);
    assert.equal(path?.availability, "limited-window");
    assert.equal(path?.recommendedBeforeChapterId, "disc-2.return-to-lindblum");
    assert.ok(path?.sourceIds.includes("rapla-ff9-shops"));
    assert.ok(path?.sourceIds.includes("neoseeker-item-locations-182566"));
    assert.ok(item?.sourceIds.includes("rapla-ff9-shops"));
    assert.ok(item?.sourceIds.includes("neoseeker-item-locations-182566"));
  }

  for (const [pathId, itemId, price, shopName] of expected) {
    const path = itemAcquisitionPaths.find((entry) => entry.id === pathId);
    assert.ok(path, `${pathId} exists`);
    assert.equal(path?.itemId, itemId);
    assert.equal(path?.chapterId, "disc-2.return-to-lindblum");
    assert.equal(path?.method, "shop");
    assert.equal(path?.availability, "limited-window");
    assert.equal(path?.shopName, shopName);
    assert.equal(path?.cost?.amount, price);
    assert.ok(path?.walkthroughObjectiveIds?.includes(objectiveId));
    assert.ok(path?.sourceIds.includes("gamefaqs-shops-71891"));
    for (const sourceId of path?.sourceIds ?? []) {
      assert.ok(sources.some((source) => source.id === sourceId), `${pathId} references source ${sourceId}`);
    }
  }
});

test("Rapla's Dragon's Gate table crosswalks 13 equipment paths without claiming live stock", () => {
  const equipmentItemIds = [
    "game-item.ice-brand", "game-item.partisan", "game-item.multina-racket", "game-item.stardust-rod",
    "game-item.mythril-armlet", "game-item.thunder-gloves", "game-item.bandana", "game-item.mages-hat",
    "game-item.mythril-helm", "game-item.chain-plate", "game-item.mythril-vest", "game-item.adaman-vest",
    "game-item.mythril-armor",
  ];
  const paths = itemAcquisitionPaths.filter((path) =>
    path.chapterId === "disc-2.return-to-lindblum" &&
    path.shopId === "lindblum.dragons-gate-merchant" &&
    equipmentItemIds.includes(path.itemId),
  );
  const pathByItem = new Map(paths.map((path) => [path.itemId, path]));
  const objective = objectives.find((entry) => entry.id === "disc-2.return-to-lindblum.optional-shop-stock");
  const chapter = walkthroughChapters.find((entry) => entry.areaId === "disc-2.return-to-lindblum");
  const businessSection = chapter?.sections.find((entry) => entry.id === "return-lindblum-business-district");
  const shopStep = businessSection?.steps.find((entry) => entry.id === "return-lindblum-shop-preparation");
  const gateSection = chapter?.sections.find((entry) => entry.steps.some((step) => step.id === "return-lindblum-moonte-bandana"));
  const gateStep = gateSection?.steps.find((entry) => entry.id === "return-lindblum-moonte-bandana");
  const rapla = sources.find((entry) => entry.id === "rapla-ff9-shops");
  const cutoffWarning = missables.find((entry) => entry.id === "missable.disc-2.return-to-lindblum.dragon-gate-equipment-stock");
  const supplyItemIds = [
    "game-item.potion", "game-item.phoenix-down", "game-item.echo-screen", "game-item.soft",
    "game-item.antidote", "game-item.eye-drops", "game-item.annoyntment", "game-item.tent",
  ];

  assert.equal(paths.length, 13);
  assert.equal(new Set(paths.map((path) => path.itemId)).size, 13);
  for (const itemId of equipmentItemIds) {
    const path = pathByItem.get(itemId);
    const item = gameItems.find((entry) => entry.id === itemId);
    assert.ok(path, `${itemId} has a Dragon's Gate route`);
    assert.ok(item?.sourceIds.includes("rapla-ff9-shops"), `${itemId} cites Rapla`);
    assert.ok(path?.sourceIds.includes("rapla-ff9-shops"));
    assert.ok(path?.sourceIds.includes("gamefaqs-shops-71891"));
    assert.ok(path?.walkthroughObjectiveIds?.includes("disc-2.return-to-lindblum.optional-shop-stock"));
    assert.equal(path?.availability, "limited-window");
    assert.equal(path?.recommendedBeforeChapterId, "disc-2.return-to-lindblum");
    assert.match(path?.conditions ?? "", /Rapla's Japanese Dragon's Gate table lists this equipment product and says the merchant is usable only before going to the Outer Continent/);
    assert.match(path?.conditions ?? "", /source-reported limited seller window/);
    assert.match(path?.conditions ?? "", /live stock and newer-release behavior remain unverified/);
  }
  assert.match(pathByItem.get("game-item.stardust-rod")?.conditions ?? "", /Rapla lists Stardust Rod for 760 Gil, versus 750 Gil in GameFAQs Shops/);
  assert.deepEqual(cutoffWarning?.classification, ["missable-opportunity", "recommended-now", "version-dependent"]);
  assert.equal(cutoffWarning?.objectiveId, "disc-2.return-to-lindblum.optional-shop-stock");
  assert.ok(cutoffWarning?.warningChapterIds?.includes("disc-2.return-to-lindblum"));
  assert.match(cutoffWarning?.consequence ?? "", /does not establish permanent loss of any item type/);
  assert.match(cutoffWarning?.title ?? "", /Lindblum and Dragon's Gate shop cutoffs/);
  assert.match(cutoffWarning?.action ?? "", /eight (?:listed |common )?supplies/);
  for (const itemId of supplyItemIds) {
    const path = itemAcquisitionPaths.find((entry) =>
      entry.chapterId === "disc-2.return-to-lindblum" &&
      entry.shopId === "lindblum.dragons-gate-merchant" &&
      entry.itemId === itemId,
    );
    const item = gameItems.find((entry) => entry.id === itemId);
    assert.equal(path?.availability, "limited-window", `${itemId} Dragon's Gate route uses the shop cutoff`);
    assert.equal(path?.recommendedBeforeChapterId, "disc-2.return-to-lindblum");
    assert.ok(path?.sourceIds.includes("rapla-ff9-shops"));
    assert.ok(path?.sourceIds.includes("gamefaqs-shops-71891"));
    assert.match(path?.conditions ?? "", /Rapla's separate shop-level note says the Dragon's Gate counter is usable only before going to the Outer Continent/);
    assert.match(path?.conditions ?? "", /its product table does not enumerate this supply/);
    assert.ok(item?.sourceIds.includes("rapla-ff9-shops"));
  }
  assert.ok(objective?.sourceIds.includes("rapla-ff9-shops"));
  assert.ok(businessSection?.sourceIds.includes("rapla-ff9-shops"));
  assert.ok(gateSection?.sourceIds.includes("rapla-ff9-shops"));
  assert.match(shopStep?.detail ?? "", /Rapla's Japanese Dragon's Gate table says this counter is usable only before going to the Outer Continent/);
  assert.match(shopStep?.detail ?? "", /See the gate checkpoint below for the Stardust Rod price conflict/);
  assert.match(gateStep?.detail ?? "", /published-table claims, not live-menu or newer-release verification/);
  assert.equal(rapla?.accessed, "2026-11-06");
  assert.match(rapla?.notes ?? "", /Dragon's Gate table lists all 13 equipment products/);
  assert.match(rapla?.notes ?? "", /only before going to the Outer Continent/);
  assert.match(rapla?.notes ?? "", /Stardust Rod for 760 Gil, versus 750 Gil in GameFAQs Shops/);
});

test("Power Belt and Glass Buckle recipes have complete Disc II recovery and ingredient paths", () => {
  const itemIds = ["game-item.power-belt", "game-item.glass-buckle", "game-item.glass-armlet", "game-item.leather-wrist"];
  const pathCounts = [8, 9, 12, 10];
  const powerBelt = synthesisRecipes.find((recipe) => recipe.id === "synthesis-recipe.power-belt");
  const glassBuckle = synthesisRecipes.find((recipe) => recipe.id === "synthesis-recipe.glass-buckle");
  const powerBeltPaths = itemAcquisitionPaths.filter((path) => path.itemId === itemIds[0]);
  const glassBucklePaths = itemAcquisitionPaths.filter((path) => path.itemId === itemIds[1]);
  const directReward = powerBeltPaths.find((path) => path.id === "item-path.disc-2.treno.power-belt-four-armed-man");
  const trenoChapter = walkthroughChapters.find((chapter) => chapter.areaId === "disc-2.treno");
  const lindblumChapter = walkthroughChapters.find((chapter) => chapter.areaId === "disc-2.return-to-lindblum");
  const interceptStep = trenoChapter?.sections.flatMap((section) => section.steps).find((step) => step.id === "treno-power-belt-intercept");
  const chainMailStep = lindblumChapter?.sections.flatMap((section) => section.steps).find((step) => step.id === "return-lindblum-perfect-chain-mail-stock");

  assert.deepEqual(gameItems.filter((item) => itemIds.includes(item.id)).map((item) => item.id).sort(), [...itemIds].sort());
  assert.deepEqual(itemIds.map((itemId) => itemAcquisitionPaths.filter((path) => path.itemId === itemId).length), pathCounts);
  assert.deepEqual(powerBelt?.ingredients, [
    { itemId: "game-item.glass-buckle", quantity: 1 },
    { itemId: "game-item.chain-mail", quantity: 1 },
  ]);
  assert.equal(powerBelt?.cost.amount, 2000);
  assert.deepEqual(glassBuckle?.ingredients, [
    { itemId: "game-item.glass-armlet", quantity: 1 },
    { itemId: "game-item.leather-wrist", quantity: 1 },
  ]);
  assert.equal(glassBuckle?.cost.amount, 500);

  assert.deepEqual(
    powerBeltPaths.filter((path) => path.method === "synthesis").map((path) => path.shopId).sort(),
    [
      "alexandria.synthesis-shop.disc-3",
      "black-mage-village.synthesis-shop.disc-2-3",
      "daguerreo.synthesis-expert",
      "daguerreo.synthesis-expert",
      "lindblum.synthesis-shop.disc-2",
      "lindblum.synthesis-shop.disc-3-4",
      "treno.synthesis-shop.disc-3-4",
    ].sort(),
  );
  assert.deepEqual(
    glassBucklePaths.map((path) => path.shopId).sort(),
    [
      "alexandria.alley-synthesist",
      "alexandria.synthesis-shop.disc-3",
      "black-mage-village.synthesis-shop.disc-2-3",
      "black-mage-village.synthesis-shop.disc-4",
      "lindblum.synthesis-shop.disc-1",
      "lindblum.synthesis-shop.disc-2",
      "lindblum.synthesis-shop.disc-3-4",
      "treno.synthesis-shop.disc-2",
      "treno.synthesis-shop.disc-3",
    ].sort(),
  );
  assert.equal(directReward?.availability, "limited-window");
  assert.match(directReward?.conditions ?? "", /Treno Tradition ATE/);
  assert.ok(directReward?.walkthroughObjectiveIds?.includes("disc-2.treno.power-belt"));
  assert.match(interceptStep?.detail ?? "", /requires viewing Treno Tradition/);
  assert.ok(interceptStep?.objectiveIds?.includes("disc-2.treno.power-belt"));
  assert.match(chainMailStep?.detail ?? "", /one Glass Buckle \+ one Chain Mail for 2,000 Gil/);
  assert.match(chainMailStep?.detail ?? "", /one Glass Armlet \+ one Leather Wrist for 500 Gil/);
  assert.ok(objectives.some((objective) => objective.id === "disc-1.evil-forest.prison-cage-steals"));
  assert.ok(walkthroughChapters.some((chapter) => chapter.areaId === "disc-1.evil-forest"));

  const expectedAbilities = [
    [itemIds[0], "Counter"], [itemIds[0], "Fira"], [itemIds[0], "MP Attack"],
    [itemIds[1], "Add Status"], [itemIds[1], "Antibody"], [itemIds[1], "Thunder"],
    [itemIds[2], "Steal Gil"], [itemIds[2], "Antibody"],
    [itemIds[3], "Beast Killer"], [itemIds[3], "Blizzard"],
  ];
  for (const [itemId, abilityName] of expectedAbilities) {
    assert.ok(equipmentAbilityClaims.some((claim) => claim.itemId === itemId && claim.abilityName === abilityName), `${itemId} is missing ${abilityName}`);
  }

  for (const path of itemAcquisitionPaths.filter((entry) => itemIds.includes(entry.itemId))) {
    for (const sourceId of path.sourceIds) {
      assert.ok(sources.some((source) => source.id === sourceId), `${path.id} references unknown source ${sourceId}`);
    }
    for (const objectiveId of path.walkthroughObjectiveIds ?? []) {
      assert.ok(objectives.some((objective) => objective.id === objectiveId), `${path.id} references unknown objective ${objectiveId}`);
    }
  }
  for (const recipe of [powerBelt, glassBuckle]) {
    assert.ok(recipe);
    for (const sourceId of recipe.sourceIds) {
      assert.ok(sources.some((source) => source.id === sourceId), `${recipe.id} references unknown source ${sourceId}`);
    }
  }
});

test("The Aftermath pickups and three potion quest items link to the shared checklist", () => {
  const expected = [
    ["item-path.disc-3.the-aftermath.elixir-guest-room", "game-item.elixir", "chest", "disc-3.the-aftermath.pickups"],
    ["item-path.disc-3.the-aftermath.egoists-armlet-guest-room", "game-item.egoists-armlet", "chest", "disc-3.the-aftermath.pickups"],
    ["item-path.disc-3.the-aftermath.remedy-dragons-gate", "game-item.remedy", "chest", "disc-3.the-aftermath.pickups"],
    ["item-path.disc-3.the-aftermath.elixir-card-freak-house", "game-item.elixir", "chest", "disc-3.the-aftermath.pickups"],
    ["item-path.disc-3.the-aftermath.remedy-card-freak-house", "game-item.remedy", "chest", "disc-3.the-aftermath.pickups"],
    ["item-path.disc-3.the-aftermath.lapis-lazuli-michaels-studio", "game-item.lapis-lazuli", "chest", "disc-3.the-aftermath.pickups"],
    ["item-path.disc-3.the-aftermath.beautiful-potion-alice", "game-item.beautiful-potion", "quest-reward", "disc-3.the-aftermath.potions"],
    ["item-path.disc-3.the-aftermath.strange-potion-michaels-studio", "game-item.strange-potion", "hidden-pickup", "disc-3.the-aftermath.potions"],
    ["item-path.disc-3.the-aftermath.unusual-potion-cinna", "game-item.unusual-potion", "quest-reward", "disc-3.the-aftermath.potions"],
  ];
  const routeSources = ["gamefaqs-the-aftermath-71891", "jegged-the-aftermath", "gamerguides-the-aftermath", "flactem-disc-3-lindblum"];

  assert.ok(itemCatalogCoverage.chapterIds.includes("disc-3.the-aftermath"));
  assert.ok(walkthroughChapters.some((chapter) => chapter.areaId === "disc-3.the-aftermath"));
  for (const [pathId, itemId, method, objectiveId] of expected) {
    const path = itemAcquisitionPaths.find((entry) => entry.id === pathId);
    assert.ok(path, `${pathId} is missing`);
    assert.equal(path.itemId, itemId);
    assert.equal(path.chapterId, "disc-3.the-aftermath");
    assert.equal(path.method, method);
    assert.ok(path.walkthroughObjectiveIds?.includes(objectiveId));
    assert.equal(path.availability, "single-use");
    for (const sourceId of routeSources) {
      assert.ok(path.sourceIds.includes(sourceId), `${pathId} is missing ${sourceId}`);
      assert.ok(sources.some((source) => source.id === sourceId), `unknown source ${sourceId}`);
    }
  }

  for (const itemId of ["game-item.beautiful-potion", "game-item.strange-potion", "game-item.unusual-potion"]) {
    assert.equal(gameItems.find((item) => item.id === itemId)?.category, "key-item");
    assert.ok(itemAcquisitionPaths.some((path) => path.itemId === itemId && path.chapterId === "disc-3.the-aftermath"));
  }

  const elixirPickups = itemAcquisitionPaths.filter((path) => path.itemId === "game-item.elixir" && path.chapterId === "disc-3.the-aftermath");
  const remedyPickups = itemAcquisitionPaths.filter((path) => path.itemId === "game-item.remedy" && path.chapterId === "disc-3.the-aftermath");
  assert.equal(elixirPickups.filter((path) => path.method === "chest").length, 2);
  assert.equal(remedyPickups.filter((path) => path.method === "chest").length, 2);
  assert.match(elixirPickups.find((path) => path.id.endsWith("card-freak-house"))?.conditions ?? "", /refilled for this Disc III visit/);

  const oreCandidate = itemAcquisitionPaths.find((path) => path.id === "item-path.disc-3.the-aftermath.ore-studio-recovery-candidate");
  assert.equal(oreCandidate?.availability, "conditional");
  assert.deepEqual(oreCandidate?.sourceIds, ["gamefaqs-the-aftermath-71891", "cour89-lindblum-town"]);
  assert.match(oreCandidate?.conditions ?? "", /lists studio Ore on Disc I and Disc II.*Lapis Lazuli.*no Ore.*Disc III–IV pickup table/);
  const oreStep = walkthroughChapters
    .find((chapter) => chapter.areaId === "disc-3.the-aftermath")
    ?.sections.flatMap((section) => section.steps)
    .find((step) => step.id === "aftermath-the-rally-ate");
  assert.match(oreStep?.detail ?? "", /Treat it as a conditional check/);
});

test("South Gate item paths separate the lost Potion chest from conditional Multina Racket recovery", () => {
  const expected = [
    ["item-path.disc-1.journey-to-burmecia.bohden-gate-multina-racket", "game-item.multina-racket", "disc-1.journey-to-burmecia", "single-use", "disc-1.journey-to-burmecia.south-gate-pickups", ["gamefaqs-journey-to-burmecia-71891", "jegged-gizamaluke", "elitegrindlab-south-gate"]],
    ["item-path.disc-1.journey-to-burmecia.bohden-station-potion", "game-item.potion", "disc-1.journey-to-burmecia", "single-use", "disc-1.journey-to-burmecia.south-gate-pickups", ["gamefaqs-journey-to-burmecia-71891", "jegged-gizamaluke", "elitegrindlab-south-gate"]],
    ["item-path.disc-3.on-the-high-seas.bohden-gate-multina-racket-recovery", "game-item.multina-racket", "disc-3.on-the-high-seas", "conditional", "disc-3.on-the-high-seas.south-gates", ["gamefaqs-on-the-high-seas-71891", "jegged-blue-narciss"]],
    ["item-path.disc-3.on-the-high-seas.treno-arch-elixir-front", "game-item.elixir", "disc-3.on-the-high-seas", "single-use", "disc-3.on-the-high-seas.south-gates", ["gamefaqs-on-the-high-seas-71891", "jegged-blue-narciss"]],
    ["item-path.disc-3.on-the-high-seas.treno-arch-elixir-rear", "game-item.elixir", "disc-3.on-the-high-seas", "single-use", "disc-3.on-the-high-seas.south-gates", ["gamefaqs-on-the-high-seas-71891", "jegged-blue-narciss"]],
  ];

  for (const [pathId, itemId, chapterId, availability, objectiveId, sourceIds] of expected) {
    const path = itemAcquisitionPaths.find((entry) => entry.id === pathId);
    assert.ok(path, `${pathId} is missing`);
    assert.equal(path.itemId, itemId);
    assert.equal(path.chapterId, chapterId);
    assert.equal(path.method, "chest");
    assert.equal(path.quantity, 1);
    assert.equal(path.availability, availability);
    assert.ok(path.walkthroughObjectiveIds?.includes(objectiveId));
    for (const sourceId of sourceIds) {
      assert.ok(path.sourceIds.includes(sourceId), `${pathId} is missing ${sourceId}`);
      assert.ok(sources.some((source) => source.id === sourceId), `unknown source ${sourceId}`);
    }
  }

  const racketRecovery = itemAcquisitionPaths.find((path) => path.id === expected[2][0]);
  const trenoArchElixirs = itemAcquisitionPaths.filter((path) => path.id.startsWith("item-path.disc-3.on-the-high-seas.treno-arch-elixir-"));
  const warning = missables.find((entry) => entry.id === "missable.disc-1.journey-to-burmecia.south-gate-pickups");
  assert.match(racketRecovery?.conditions ?? "", /only if the Disc I pickup was missed/);
  assert.match(racketRecovery?.conditions ?? "", /Elixir Card/);
  assert.equal(trenoArchElixirs.length, 2);
  assert.ok(trenoArchElixirs.every((path) => path.itemId === "game-item.elixir"));
  assert.ok(warning?.classification.includes("recoverable-later"));
  assert.match(warning?.consequence ?? "", /Potion chest/);
  assert.match(warning?.consequence ?? "", /existing copy remains at Bohden Gate/);
  assert.match(warning?.recovery ?? "", /Return to Bohden Gate on Disc III/);
  assert.ok(objectives.some((objective) => objective.id === "disc-1.journey-to-burmecia.south-gate-pickups"));
  assert.ok(objectives.some((objective) => objective.id === "disc-3.on-the-high-seas.south-gates"));

  const earlyRouteStep = walkthroughChapters
    .find((chapter) => chapter.areaId === "disc-1.journey-to-burmecia")
    ?.sections.flatMap((section) => section.steps)
    .find((step) => step.id === "journey-south-gate-station");
  const lateRouteStep = walkthroughChapters
    .find((chapter) => chapter.areaId === "disc-3.on-the-high-seas")
    ?.sections.flatMap((section) => section.steps)
    .find((step) => step.id === "high-seas-south-gates");
  assert.match(earlyRouteStep?.detail ?? "", /that chest copy does not return/);
  assert.match(earlyRouteStep?.detail ?? "", /still at Bohden Gate on the Disc III return/);
  assert.match(lateRouteStep?.text ?? "", /front and rear chests for two Elixirs/);
  assert.match(lateRouteStep?.detail ?? "", /Elixir Card is tracked in the card collection/);
});

test("Bohden Arch Ether and Moccha Coffee have separate sourced pickup records", () => {
  const expected = [
    ["item-path.disc-1.exploring-lindblum-kingdom.bohden-arch-ether", "game-item.ether", "disc-1.exploring-lindblum-kingdom.bohden-arch-ether", ["gamefaqs-exploring-lindblum-71891", "jegged-gizamaluke"]],
    ["item-path.disc-1.exploring-lindblum-kingdom.bohden-arch-moccha-coffee", "game-item.moccha-coffee", "disc-1.exploring-lindblum-kingdom.moccha-coffee", ["gamefaqs-exploring-lindblum-71891", "jegged-gizamaluke", "rpgclassics-coffee"]],
  ];

  for (const [pathId, itemId, objectiveId, sourceIds] of expected) {
    const path = itemAcquisitionPaths.find((entry) => entry.id === pathId);
    const item = gameItems.find((entry) => entry.id === itemId);
    assert.ok(path, `${pathId} is missing`);
    assert.equal(path.itemId, itemId);
    assert.equal(path.chapterId, "disc-1.exploring-lindblum-kingdom");
    assert.equal(path.method, "fixed-pickup");
    assert.equal(path.quantity, 1);
    assert.equal(path.availability, "single-use");
    assert.ok(path.walkthroughObjectiveIds?.includes(objectiveId));
    assert.ok(item, `${itemId} is missing from the item catalogue`);
    assert.ok(item.sourceIds.some((sourceId) => sourceIds.includes(sourceId)));
    for (const sourceId of sourceIds) {
      assert.ok(path.sourceIds.includes(sourceId), `${pathId} is missing ${sourceId}`);
      assert.ok(sources.some((source) => source.id === sourceId), `unknown source ${sourceId}`);
    }
    assert.ok(objectives.some((objective) => objective.id === objectiveId));
  }

  const ether = itemAcquisitionPaths.find((path) => path.id === expected[0][0]);
  const coffee = itemAcquisitionPaths.find((path) => path.id === expected[1][0]);
  const step = walkthroughChapters
    .find((chapter) => chapter.areaId === "disc-1.exploring-lindblum-kingdom")
    ?.sections.flatMap((section) => section.steps)
    .find((entry) => entry.id === "explore-bohden-arch-pickups");
  assert.match(ether?.conditions ?? "", /far end of Bohden Arch's bridge beside the right-hand post/);
  assert.match(coffee?.conditions ?? "", /base of the large tree on the far right/);
  assert.ok(step?.objectiveIds.includes(expected[0][2]));
  assert.ok(step?.objectiveIds.includes(expected[1][2]));
});

test("the first two Chocographs and early Pinnacle Rocks chests have item paths", () => {
  const sourcesForChocographs = ["gamefaqs-exploring-lindblum-71891", "gamefaqs-chocobo-hot-cold-71891", "jegged-chocographs"];
  const sourcesForPinnacleRocks = ["gamefaqs-exploring-lindblum-71891", "jegged-gizamaluke"];
  const expected = [
    ["item-path.disc-1.exploring-lindblum-kingdom.streamside-elixir", "game-item.elixir", 2, "chocograph", "disc-1.exploring-lindblum-kingdom.first-chocographs", sourcesForChocographs],
    ["item-path.disc-1.exploring-lindblum-kingdom.streamside-hi-potion", "game-item.hi-potion", 3, "chocograph", "disc-1.exploring-lindblum-kingdom.first-chocographs", sourcesForChocographs],
    ["item-path.disc-1.exploring-lindblum-kingdom.streamside-ether", "game-item.ether", 4, "chocograph", "disc-1.exploring-lindblum-kingdom.first-chocographs", sourcesForChocographs],
    ["item-path.lindblum.streamside-germinas-boots", "game-item.germinas-boots", 2, "chocograph", "disc-1.exploring-lindblum-kingdom.first-chocographs", sourcesForChocographs],
    ["item-path.disc-1.exploring-lindblum-kingdom.between-mountains-potion", "game-item.potion", 5, "chocograph", "disc-1.exploring-lindblum-kingdom.first-chocographs", sourcesForChocographs],
    ["item-path.disc-1.exploring-lindblum-kingdom.between-mountains-hi-potion", "game-item.hi-potion", 5, "chocograph", "disc-1.exploring-lindblum-kingdom.first-chocographs", sourcesForChocographs],
    ["item-path.disc-1.exploring-lindblum-kingdom.between-mountains-tent", "game-item.tent", 2, "chocograph", "disc-1.exploring-lindblum-kingdom.first-chocographs", sourcesForChocographs],
    ["item-path.disc-1.exploring-lindblum-kingdom.between-mountains-cotton-robe", "game-item.cotton-robe", 2, "chocograph", "disc-1.exploring-lindblum-kingdom.first-chocographs", sourcesForChocographs],
    ["item-path.disc-1.exploring-lindblum-kingdom.pinnacle-rocks-elixir", "game-item.elixir", 1, "chest", "disc-1.exploring-lindblum-kingdom.pinnacle-rocks-pickups", sourcesForPinnacleRocks],
    ["item-path.disc-1.exploring-lindblum-kingdom.pinnacle-rocks-phoenix-down", "game-item.phoenix-down", 1, "chest", "disc-1.exploring-lindblum-kingdom.pinnacle-rocks-pickups", sourcesForPinnacleRocks],
  ];

  for (const [pathId, itemId, quantity, method, objectiveId, sourceIds] of expected) {
    const path = itemAcquisitionPaths.find((entry) => entry.id === pathId);
    const item = gameItems.find((entry) => entry.id === itemId);
    assert.ok(path, `${pathId} is missing`);
    assert.equal(path.itemId, itemId);
    assert.equal(path.chapterId, "disc-1.exploring-lindblum-kingdom");
    assert.equal(path.method, method);
    assert.equal(path.quantity, quantity);
    assert.equal(path.availability, "single-use");
    assert.ok(path.walkthroughObjectiveIds?.includes(objectiveId));
    assert.ok(item, `${itemId} is missing from the item catalogue`);
    for (const sourceId of sourceIds) {
      assert.ok(path.sourceIds.includes(sourceId), `${pathId} is missing ${sourceId}`);
      assert.ok(item.sourceIds.includes(sourceId), `${itemId} is missing ${sourceId}`);
      assert.ok(sources.some((source) => source.id === sourceId), `unknown source ${sourceId}`);
    }
    assert.ok(objectives.some((objective) => objective.id === objectiveId));
  }

  const chocographStep = walkthroughChapters
    .find((chapter) => chapter.areaId === "disc-1.exploring-lindblum-kingdom")
    ?.sections.flatMap((section) => section.steps)
    .find((entry) => entry.id === "explore-first-two-chocographs");
  const pinnacleStep = walkthroughChapters
    .find((chapter) => chapter.areaId === "disc-1.exploring-lindblum-kingdom")
    ?.sections.flatMap((section) => section.steps)
    .find((entry) => entry.id === "explore-pinnacle-rocks-early-treasure");
  assert.match(chocographStep?.text ?? "", /2 Elixirs, 3 Hi-Potions, 4 Ethers, and 2 Germinas Boots/);
  assert.match(chocographStep?.text ?? "", /5 Potions, 5 Hi-Potions, 2 Tents, and 2 Cotton Robes/);
  assert.ok(pinnacleStep?.objectiveIds.includes("disc-1.exploring-lindblum-kingdom.pinnacle-rocks-pickups"));
});

test("all remaining GameFAQs Chocograph physical rewards have source-linked item paths", () => {
  const expected = [
    [3, "antidote", 10, "disc-3.on-the-high-seas"],
    [5, "phoenix-down", 5, "disc-2.outer-continent"],
    [6, "echo-screen", 5, "disc-3.on-the-high-seas"],
    [6, "hi-potion", 7, "disc-3.on-the-high-seas"],
    [6, "tent", 3, "disc-3.on-the-high-seas"],
    [7, "ether", 5, "disc-3.on-the-high-seas"],
    [7, "hi-potion", 7, "disc-3.on-the-high-seas"],
    [8, "potion", 37, "disc-3.on-the-high-seas"],
    [8, "magic-tag", 6, "disc-3.on-the-high-seas"],
    [8, "shield-armor", 1, "disc-3.on-the-high-seas"],
    [8, "gaia-gear", 1, "disc-3.on-the-high-seas"],
    [9, "soft", 6, "disc-3.on-the-high-seas"],
    [9, "ether", 4, "disc-3.on-the-high-seas"],
    [10, "potion", 8, "disc-3.on-the-high-seas"],
    [10, "phoenix-down", 4, "disc-3.on-the-high-seas"],
    [10, "ether", 3, "disc-3.on-the-high-seas"],
    [11, "remedy", 4, "disc-3.on-the-high-seas"],
    [11, "elixir", 2, "disc-3.on-the-high-seas"],
    [11, "rising-sun", 8, "disc-3.on-the-high-seas"],
    [13, "ether", 7, "disc-3.on-the-high-seas"],
    [13, "elixir", 2, "disc-3.on-the-high-seas"],
    [15, "phoenix-down", 12, "disc-3.on-the-high-seas"],
    [15, "ore", 14, "disc-3.on-the-high-seas"],
    [16, "ore", 17, "disc-3.on-the-high-seas"],
    [16, "ether", 5, "disc-3.on-the-high-seas"],
    [16, "opal", 14, "disc-3.on-the-high-seas"],
    [16, "demons-mail", 1, "disc-3.on-the-high-seas"],
    [18, "ore", 27, "disc-3.aerial-exploration"],
    [19, "opal", 9, "disc-3.on-the-high-seas"],
    [19, "sapphire", 15, "disc-3.on-the-high-seas"],
    [19, "topaz", 19, "disc-3.on-the-high-seas"],
    [21, "amethyst", 21, "disc-3.aerial-exploration"],
    [21, "garnet", 16, "disc-3.aerial-exploration"],
    [22, "sapphire", 11, "disc-3.aerial-exploration"],
    [23, "potion", 33, "disc-3.aerial-exploration"],
    [23, "annoyntment", 15, "disc-3.aerial-exploration"],
    [23, "holy-miter", 1, "disc-3.aerial-exploration"],
    [24, "amethyst", 13, "disc-3.aerial-exploration"],
  ];
  const sourceId = "gamefaqs-chocobo-hot-cold-71891";
  const source = sources.find((entry) => entry.id === sourceId);

  assert.equal(chocographItemRewardPaths.length, expected.length);
  assert.ok(source);
  for (const [number, slug, quantity, chapterId] of expected) {
    const itemId = `game-item.${slug}`;
    const pathId = `item-path.${chapterId}.chocograph-${number}-${slug}-reward`;
    const path = itemAcquisitionPaths.find((entry) => entry.id === pathId);
    const item = gameItems.find((entry) => entry.id === itemId);
    assert.ok(path, `${pathId} is missing`);
    assert.equal(path.itemId, itemId);
    assert.equal(path.chapterId, chapterId);
    assert.equal(path.method, "chocograph");
    assert.equal(path.quantity, quantity);
    assert.ok(path.conditions?.includes(`Chocograph #${number}:`));
    assert.ok(path.conditions?.includes("one-time Chocograph"));
    assert.ok(path.walkthroughObjectiveIds?.length);
    assert.ok(path.walkthroughObjectiveIds.every((objectiveId) => objectives.some((objective) => objective.id === objectiveId)));
    assert.ok(path.sourceIds.includes(sourceId));
    assert.ok(item?.sourceIds.includes(sourceId), `${itemId} is missing ${sourceId}`);
  }

  const physicalTreasurePaths = itemAcquisitionPaths.filter((path) =>
    path.method === "chocograph" && path.itemId !== "game-item.chocograph-piece" && !path.itemId.startsWith("game-item.chocograph-"),
  );
  assert.equal(physicalTreasurePaths.length, 72);
  assert.ok(chocographItemRewardPaths.find((path) => path.itemId === "game-item.antidote")?.notes?.includes("GameFAQs lists no ability requirement"));
  assert.ok(chocographItemRewardPaths.find((path) => path.itemId === "game-item.echo-screen")?.notes?.includes("RPG Site lists Reef"));
});
test("Chocograph rewards, Hot & Cold Ore, Venetia Shield chest, Kupo Nut ATE, and non-achievement objectives carry multi-source provenance while Trident/Six Dragons remains source-scoped", () => {
  assert.ok(chocographItemRewardPaths.every((path) => path.sourceIds.includes("ffwiki-chocograph")));
  assert.ok(itemAcquisitionPaths.find((path) => path.id === "item-path.disc-3.on-the-high-seas.magician-robe-chocograph-10")?.sourceIds.includes("ffwiki-chocograph"));
  assert.ok(itemAcquisitionPaths.find((path) => path.id === "item-path.disc-1.exploring-lindblum-kingdom.ore-hot-cold-redemption")?.sourceIds.includes("ffwiki-chocobo-hot-and-cold"));
  assert.ok(itemAcquisitionPaths.find((path) => path.id === "item-path.disc-3.desert-palace.venetia-shield-chest")?.sourceIds.includes("ffwiki-venetia-shield"));
  assert.ok(itemAcquisitionPaths.find((path) => path.id === "item-path.disc-1.lindblum.kupo-nut-vivi-shopping-ate")?.sourceIds.includes("ffwiki-kupo-nut"));

  const singleSourceAbilities = equipmentAbilityClaims.filter((claim) => claim.sourceIds.length === 1);
  assert.deepEqual(singleSourceAbilities.map((claim) => claim.id), ["item-ability.trident.six-dragons"]);
  assert.ok(equipmentAbilityClaims.find((claim) => claim.id === "item-ability.trident.luna")?.sourceIds.includes("ffwiki-trident"));
  assert.ok(equipmentAbilityClaims.find((claim) => claim.id === "item-ability.heavy-lance.six-dragons")?.sourceIds.includes("ffwiki-six-dragons"));
  const disputedTridentClaim = equipmentAbilityClaims.find((claim) => claim.id === "item-ability.trident.six-dragons");
  assert.match(disputedTridentClaim?.sourceConflict ?? "", /Single-source conflict/);
  assert.match(disputedTridentClaim?.sourceConflict ?? "", /Heavy Lance/);
  assert.match(disputedTridentClaim?.sourceConflict ?? "", /Use Heavy Lance for route planning/);

  const singleSourceNonAchievementObjectives = objectives.filter((objective) => objective.category !== "achievement" && objective.sourceIds.length === 1);
  assert.deepEqual(singleSourceNonAchievementObjectives, []);
});
test("remaining single-source item paths are limited to unsupported Disc IV Burmecia recovery claims", () => {
  const expected = [
    "item-path.disc-4.return-to-gaia.burmecia-ether-bedroom",
    "item-path.disc-4.return-to-gaia.burmecia-tent-uptown",
  ].sort();
  const singleSourcePaths = itemAcquisitionPaths.filter((path) => path.sourceIds.length === 1);
  assert.deepEqual(singleSourcePaths.map((path) => path.id).sort(), expected);
  assert.ok(itemAcquisitionPaths.find((path) => path.id === "item-path.disc-1.alexandria.dagger-zidane-starting-equipment")?.sourceIds.includes("ffwiki-dagger-weapon"));
  assert.deepEqual(itemAcquisitionPaths.find((path) => path.id === "item-path.disc-4.return-to-gaia.cachusha-black-mage-village-synthesis")?.sourceIds, ["ffmaster-synthesis", "cour89-black-mage-village-shops"]);
  assert.deepEqual(itemAcquisitionPaths.find((path) => path.id === "item-path.disc-1.alexandria.steiner-bronze-helm-starting-equipment")?.sourceIds, ["gamefaqs-items-71891", "cour89-steiner-character"]);
  assert.deepEqual(itemAcquisitionPaths.find((path) => path.id === "item-path.disc-1.ice-cavern.garnet-starting-silk-shirt")?.sourceIds, ["gamefaqs-items-71891", "cour89-garnet-character"]);
  assert.deepEqual(itemAcquisitionPaths.find((path) => path.id === "item-path.disc-2.madain-sari.eiko-starting-silk-shirt")?.sourceIds, ["gamefaqs-items-71891", "cour89-eiko-character"]);
  assert.deepEqual(itemAcquisitionPaths.find((path) => path.id === "item-path.disc-1.alexandria.leather-hat-zidane-vivi-starting-equipment")?.sourceIds, ["gamefaqs-items-71891", "cour89-zidane-character", "cour89-vivi-character"]);
  assert.deepEqual(itemAcquisitionPaths.find((path) => path.id === "item-path.disc-1.alexandria.leather-shirt-starting-equipment")?.sourceIds, ["gamefaqs-items-71891", "cour89-zidane-character", "cour89-vivi-character"]);
  assert.deepEqual(itemAcquisitionPaths.find((path) => path.id === "item-path.disc-1.alexandria.cinna-leather-hat-equipped")?.sourceIds, ["gamefaqs-items-71891", "gamefaqs-equipment-33383"]);
  assert.deepEqual(itemAcquisitionPaths.find((path) => path.id === "item-path.disc-1.evil-forest.blank-leather-hat-equipped")?.sourceIds, ["gamefaqs-items-71891", "gamefaqs-equipment-33383"]);
  assert.deepEqual(itemAcquisitionPaths.find((path) => path.id === "item-path.disc-2.cleyra.beatrix-iron-helm-equipped")?.sourceIds, ["gamefaqs-items-71891", "gamefaqs-beatrix-challenge-36934"]);
  assert.deepEqual(itemAcquisitionPaths.find((path) => path.id === "item-path.disc-2.cleyra.beatrix-mythril-gloves-equipped")?.sourceIds, ["gamefaqs-items-71891", "gamefaqs-beatrix-challenge-36934"]);
  assert.deepEqual(itemAcquisitionPaths.find((path) => path.id === "item-path.disc-2.cleyra.beatrix-desert-boots-equipped")?.sourceIds, ["gamefaqs-items-71891", "gamefaqs-beatrix-challenge-36934"]);
  assert.deepEqual(itemAcquisitionPaths.find((path) => path.id === "item-path.disc-4.return-to-gaia.burmecia-phoenix-down-uptown")?.sourceIds, ["megane-kangaroo-disc4-burmecia-recovery", "land-island-ff9-ps-route"]);
  for (const pathId of expected) {
    const path = itemAcquisitionPaths.find((entry) => entry.id === pathId);
    assert.match(path?.notes ?? "", /Still single-source/);
    assert.match(path?.notes ?? "", /not release-verified recovery/);
  }
});
test("complete equipment inventory includes the nine formerly missing records with source-backed acquisition and ability routes", () => {
  const expectedItems = [
    "game-item.straw-hat", "game-item.mantra-band", "game-item.dark-hat", "game-item.pearl-armlet", "game-item.aloha-t-shirt",
    "game-item.maximillian", "game-item.ancient-aroma", "game-item.maiden-prayer", "game-item.sandals",
  ];
  for (const itemId of expectedItems) {
    const item = gameItems.find((entry) => entry.id === itemId);
    assert.ok(item, `missing ${itemId}`);
    assert.equal(item.category, "equipment");
    assert.ok(item.sourceIds.length >= 2, `${itemId} needs independent provenance`);
    assert.ok(itemAcquisitionPaths.some((path) => path.itemId === itemId), `${itemId} needs an acquisition path`);
  }
  assert.equal(gameItems.filter((item) => item.category === "equipment").length, 235);
  assert.equal(itemAcquisitionPaths.filter((path) => expectedItems.includes(path.itemId)).length, 15);
  assert.equal(equipmentAbilityClaims.filter((claim) => expectedItems.includes(claim.itemId)).length, 7);
  assert.deepEqual(itemAcquisitionPaths.find((path) => path.id === "item-path.disc-3.on-the-high-seas.aloha-t-shirt-dive-spot-three")?.quantity, 7);
  assert.deepEqual(itemAcquisitionPaths.find((path) => path.id === "item-path.disc-4.return-to-gaia.aloha-t-shirt-kupo-nut-reward")?.quantity, 1);
});

test("Burmecia Arch's Hi-Potion and Tent chests have item paths", () => {
  const sourceIds = ["gamefaqs-journey-to-burmecia-71891", "jegged-gizamaluke"];
  const expected = [
    ["item-path.disc-1.journey-to-burmecia.burmecia-arch-hi-potion-chest", "game-item.hi-potion", /Hi-Potion.*North Gate/],
    ["item-path.disc-1.journey-to-burmecia.burmecia-arch-tent-chest", "game-item.tent", /Tent.*North Gate/],
  ];

  for (const [pathId, itemId, conditionPattern] of expected) {
    const path = itemAcquisitionPaths.find((entry) => entry.id === pathId);
    const item = gameItems.find((entry) => entry.id === itemId);
    assert.ok(path, `${pathId} is missing`);
    assert.equal(path.itemId, itemId);
    assert.equal(path.chapterId, "disc-1.journey-to-burmecia");
    assert.equal(path.method, "chest");
    assert.equal(path.quantity, 1);
    assert.equal(path.availability, "single-use");
    assert.match(path.conditions ?? "", conditionPattern);
    assert.ok(path.walkthroughObjectiveIds?.includes("disc-1.journey-to-burmecia.burmecia-arch-pickups"));
    assert.ok(item, `${itemId} is missing from the item catalog`);
    for (const sourceId of sourceIds) {
      assert.ok(path.sourceIds.includes(sourceId), `${pathId} is missing ${sourceId}`);
      assert.ok(item.sourceIds.includes(sourceId), `${itemId} is missing ${sourceId}`);
      assert.ok(sources.some((source) => source.id === sourceId), `unknown source ${sourceId}`);
    }
  }

  const objective = objectives.find((entry) => entry.id === "disc-1.journey-to-burmecia.burmecia-arch-pickups");
  const step = walkthroughChapters
    .find((chapter) => chapter.areaId === "disc-1.journey-to-burmecia")
    ?.sections.flatMap((section) => section.steps)
    .find((entry) => entry.id === "journey-burmecian-arch-pickups");
  assert.deepEqual(objective?.sourceIds, sourceIds);
  assert.ok(step?.objectiveIds.includes("disc-1.journey-to-burmecia.burmecia-arch-pickups"));
  assert.match(step?.text ?? "", /two chests for a Hi-Potion and Tent/);
});

test("Observatory Mountain's hidden Hi-Potion has a later missed-pickup check", () => {
  const sourceIds = ["gamefaqs-optional-route-47344", "gamefaqs-dali-71891", "jegged-ice-cavern", "gamerguides-dali"];
  const objectiveId = "disc-1.ice-cavern.observatory-pickups";
  const path = itemAcquisitionPaths.find((entry) => entry.id === "item-path.disc-1.ice-cavern.observatory-hidden-hi-potion");
  const item = gameItems.find((entry) => entry.id === "game-item.hi-potion");
  const objective = objectives.find((entry) => entry.id === objectiveId);
  const iceCavernStep = walkthroughChapters
    .find((chapter) => chapter.areaId === "disc-1.ice-cavern")
    ?.sections.flatMap((section) => section.steps)
    .find((entry) => entry.id === "observatory-mountain");
  const daliStep = walkthroughChapters
    .find((chapter) => chapter.areaId === "disc-1.village-of-dali")
    ?.sections.flatMap((section) => section.steps)
    .find((entry) => entry.id === "dali-observatory-recheck");

  assert.ok(path, "Observatory Mountain Hi-Potion path is missing");
  assert.equal(path.itemId, "game-item.hi-potion");
  assert.equal(path.chapterId, "disc-1.ice-cavern");
  assert.equal(path.method, "hidden-pickup");
  assert.equal(path.quantity, 1);
  assert.equal(path.availability, "single-use");
  assert.match(path.conditions ?? "", /by the entrance cart/);
  assert.match(path.conditions ?? "", /later switches to Steiner/);
  assert.match(path.notes ?? "", /calls the later Hi-Potion a chest.*unresolved/);
  assert.ok(path.walkthroughObjectiveIds?.includes(objectiveId));
  assert.ok(item, "Hi-Potion is missing from the item catalog");
  assert.deepEqual(objective?.sourceIds, sourceIds);
  for (const sourceId of sourceIds) {
    assert.ok(path.sourceIds.includes(sourceId), `${path.id} is missing ${sourceId}`);
    assert.ok(item.sourceIds.includes(sourceId), `${item.id} is missing ${sourceId}`);
    assert.ok(sources.some((source) => source.id === sourceId), `unknown source ${sourceId}`);
  }
  assert.ok(iceCavernStep?.objectiveIds.includes(objectiveId));
  assert.match(iceCavernStep?.text ?? "", /search the entrance cart area for a Hi-Potion/i);
  assert.match(iceCavernStep?.detail ?? "", /check this Hi-Potion location again when control switches to Steiner/i);
  assert.ok(daliStep?.objectiveIds.includes(objectiveId));
  assert.match(daliStep?.text ?? "", /check the entrance cart\/barrel area.*if either pickup is still unclaimed/i);
});

test("Gunitas Basin's North Gate/Melda Arch pickups and Potion shop stay distinct from South Gate", () => {
  const pickupSources = ["gamefaqs-evil-forest-71891", "jegged-evil-forest", "gamerguides-ice-cavern", "rpgclassics-ice-cavern"];
  const shopSources = [...pickupSources, "gamefaqs-shops-71891"];
  const objectiveId = "disc-1.ice-cavern.north-gate-detour";
  const expected = [
    ["item-path.disc-1.ice-cavern.north-gate-eye-drops-chest", "game-item.eye-drops", "chest", "single-use", pickupSources],
    ["item-path.disc-1.ice-cavern.north-gate-potion-chest", "game-item.potion", "chest", "single-use", pickupSources],
    ["item-path.disc-1.ice-cavern.north-gate-potion-shop", "game-item.potion", "shop", "limited-window", shopSources],
  ];
  const objective = objectives.find((entry) => entry.id === objectiveId);
  const chapter = walkthroughChapters.find((entry) => entry.areaId === "disc-1.ice-cavern");
  const section = chapter?.sections.find((entry) => entry.id === "gunitas-north-gate-detour");
  const routeEdge = gameRouteEdges.find((entry) => entry.id === "story.evil-forest-to-ice-cavern");

  assert.ok(objective);
  assert.ok(shopSources.every((sourceId) => objective.sourceIds.includes(sourceId)));
  assert.deepEqual(objective.chapterIds, ["disc-1.ice-cavern"]);
  assert.match(section?.title ?? "", /North Gate \/ Melda Arch/);
  assert.match(section?.steps.find((step) => step.id === "north-gate-eye-drops")?.text ?? "", /broken fence.*Eye Drops/);
  assert.match(section?.steps.find((step) => step.id === "north-gate-potion-chest")?.text ?? "", /second chest.*Potion/);
  assert.match(section?.steps.find((step) => step.id === "north-gate-potion-shop")?.text ?? "", /50 Gil/);
  assert.match(routeEdge?.summary ?? "", /North Gate\/Melda Arch.*separate from the Dali-side South Gate/);

  for (const [pathId, itemId, method, availability, sourceIds] of expected) {
    const path = itemAcquisitionPaths.find((entry) => entry.id === pathId);
    const item = gameItems.find((entry) => entry.id === itemId);
    assert.ok(path, `${pathId} is missing`);
    assert.equal(path.itemId, itemId);
    assert.equal(path.chapterId, "disc-1.ice-cavern");
    assert.equal(path.method, method);
    assert.equal(path.quantity, 1);
    assert.equal(path.availability, availability);
    assert.ok(path.walkthroughObjectiveIds?.includes(objectiveId));
    assert.ok(item, `${itemId} is missing from the item catalog`);
    for (const sourceId of sourceIds) {
      assert.ok(path.sourceIds.includes(sourceId), `${pathId} is missing ${sourceId}`);
      assert.ok(item.sourceIds.includes(sourceId), `${itemId} is missing ${sourceId}`);
      assert.ok(objective.sourceIds.includes(sourceId), `${objectiveId} is missing ${sourceId}`);
      assert.ok(sources.some((source) => source.id === sourceId), `unknown source ${sourceId}`);
    }
  }

  const meldaPotion = itemAcquisitionPaths.find((entry) => entry.id === "item-path.disc-1.ice-cavern.north-gate-potion-shop");
  assert.equal(meldaPotion?.shopId, "north-gate.melda-arch-shop");
  assert.equal(meldaPotion?.shopName, "Melda Arch Shop");
  assert.deepEqual(meldaPotion?.cost, { currency: "gil", amount: 50 });
  assert.match(meldaPotion?.notes ?? "", /source-reported limited window/);
  assert.match(meldaPotion?.notes ?? "", /precise final transaction cutoff.*newer-release parity/);
});

test("Black Waltz 2's guaranteed and chance-based Ether drops have separate sourced paths", () => {
  const objectiveId = "disc-1.village-of-dali.black-waltz-2-ether-drop";
  const expected = [
    ["always", "item-path.disc-1.village-of-dali.black-waltz-2-ether-always-drop", ["gamefaqs-dali-71891", "jegged-dali", "cavesofnarshe-dali-enemies"]],
    ["common", "item-path.disc-1.village-of-dali.black-waltz-2-ether-common-drop", ["gamefaqs-dali-71891", "cavesofnarshe-dali-enemies", "elitegrindlab-dali"]],
    ["uncommon", "item-path.disc-1.village-of-dali.black-waltz-2-ether-uncommon-drop", ["gamefaqs-dali-71891", "cavesofnarshe-dali-enemies", "elitegrindlab-dali"]],
    ["rare", "item-path.disc-1.village-of-dali.black-waltz-2-ether-rare-drop", ["gamefaqs-dali-71891", "cavesofnarshe-dali-enemies", "elitegrindlab-dali"]],
  ];
  const objective = objectives.find((entry) => entry.id === objectiveId);
  const item = gameItems.find((entry) => entry.id === "game-item.ether");
  const enemy = enemyRecords.find((entry) => entry.id === "enemy.black-waltz-2");
  const encounter = enemyEncounters.find((entry) => entry.id === "encounter.dali.black-waltz-2");
  const step = walkthroughChapters
    .find((chapter) => chapter.areaId === "disc-1.village-of-dali")
    ?.sections.flatMap((section) => section.steps)
    .find((entry) => entry.id === "dali-black-waltz-2-ether-drop");

  assert.ok(objective, "Black Waltz 2 Ether collection objective is missing");
  assert.ok(item?.sourceIds.includes("cavesofnarshe-dali-enemies"), "Ether item is missing the Black Waltz 2 enemy source");
  assert.deepEqual(enemy?.drops.map((slot) => slot.slot), expected.map(([slot]) => slot));
  assert.ok(encounter?.objectiveIds.includes(objectiveId));
  assert.ok(enemy?.routeObjectiveIds.includes(objectiveId));
  assert.ok(step?.objectiveIds.includes(objectiveId));
  assert.match(step?.text ?? "", /guaranteed Ether drop/);
  assert.match(step?.text ?? "", /each is chance-based/);
  assert.match(step?.detail ?? "", /Caves of Narshe summarizes.*Ether ×4, while Jegged lists a single Ether/);
  assert.match(enemy?.notes.join(" ") ?? "", /one guaranteed slot plus up to three conditional additional copies/);

  for (const [slot, pathId, sourceIds] of expected) {
    const path = itemAcquisitionPaths.find((entry) => entry.id === pathId);
    const dropSlot = enemy?.drops.find((entry) => entry.slot === slot && entry.itemId === "game-item.ether");
    const requiredProvenance = new Set([...(enemy?.sourceIds ?? []), ...(encounter?.sourceIds ?? []), ...(dropSlot?.sourceIds ?? [])]);
    assert.ok(path, `${slot} Ether drop path is missing`);
    assert.equal(path.itemId, "game-item.ether");
    assert.equal(path.chapterId, "disc-1.village-of-dali");
    assert.equal(path.method, "drop");
    assert.equal(path.quantity, 1);
    assert.equal(path.availability, "one-time-encounter");
    assert.equal(path.enemyId, "enemy.black-waltz-2");
    assert.equal(path.enemyLootSlot, slot);
    assert.deepEqual(path.encounterIds, ["encounter.dali.black-waltz-2"]);
    assert.ok(path.walkthroughObjectiveIds?.includes(objectiveId));
    assert.match(path.conditions ?? "", new RegExp(slot, "i"));
    if (slot === "always") {
      assert.match(path.conditions ?? "", /guaranteed/i);
      assert.match(path.notes ?? "", /only the guaranteed copy as unconditional/);
    } else {
      assert.match(path.conditions ?? "", /chance-based/);
      assert.match(path.conditions ?? "", /KO victory/);
      assert.match(path.notes ?? "", /not treated as guaranteed/);
    }
    for (const sourceId of requiredProvenance) {
      assert.ok(path.sourceIds.includes(sourceId), `${pathId} is missing enemy/encounter/slot source ${sourceId}`);
      assert.ok(sources.some((source) => source.id === sourceId), `unknown source ${sourceId}`);
    }
    for (const sourceId of sourceIds) {
      assert.ok(path.sourceIds.includes(sourceId), `${pathId} is missing ${sourceId}`);
      assert.ok(item.sourceIds.includes(sourceId), `Ether item is missing ${sourceId}`);
      assert.ok(objective.sourceIds.includes(sourceId), `${objectiveId} is missing ${sourceId}`);
      assert.ok(sources.some((source) => source.id === sourceId), `unknown source ${sourceId}`);
    }
  }
});

test("Black Waltz 2 steals link Common and Uncommon slots to their exact one-time paths", () => {
  const objectiveId = "disc-1.village-of-dali.black-waltz-2-steals";
  const sourceIds = ["gamefaqs-dali-71891", "gamefaqs-dali-79143", "jegged-dali", "cavesofnarshe-dali-enemies", "elitegrindlab-dali", "opatil-steal-list"];
  const expected = [
    { itemId: "game-item.steepled-hat", slot: "common", pathId: "item-path.disc-1.village-of-dali.steepled-hat-black-waltz-2-steal", rate: /70%.*100%/ },
    { itemId: "game-item.leather-plate", slot: "uncommon", pathId: "item-path.disc-1.village-of-dali.leather-plate-black-waltz-2-steal", rate: /23%.*25%/ },
  ];
  const objective = objectives.find((entry) => entry.id === objectiveId);
  const warning = missables.find((entry) => entry.id === "missable.disc-1.village-of-dali.black-waltz-2-steals");
  const enemy = enemyRecords.find((entry) => entry.id === "enemy.black-waltz-2");
  const encounter = enemyEncounters.find((entry) => entry.id === "encounter.dali.black-waltz-2");
  const step = walkthroughChapters
    .find((chapter) => chapter.areaId === "disc-1.village-of-dali")
    ?.sections.flatMap((section) => section.steps)
    .find((entry) => entry.id === "dali-black-waltz-2-steals");

  assert.ok(objective, "Black Waltz 2 steal objective is missing");
  assert.ok(warning, "Black Waltz 2 one-time steal warning is missing");
  assert.equal(encounter?.kind, "boss");
  assert.deepEqual(encounter?.formation, [{ enemyId: "enemy.black-waltz-2", quantity: 1 }]);
  assert.ok(encounter?.objectiveIds.includes(objectiveId));
  assert.ok(enemy?.routeObjectiveIds.includes(objectiveId));
  assert.ok(step?.objectiveIds.includes(objectiveId));
  assert.match(step?.text ?? "", /Common Steepled Hat and Uncommon Leather Plate/);
  assert.match(step?.text ?? "", /individual attempts can fail/);
  assert.match(step?.detail ?? "", /Jegged reports 70%\/23% per connected steal attempt/);
  assert.match(step?.detail ?? "", /EliteGrindLab and Opa-Til list 100%\/25%/);
  assert.match(warning.note, /Jegged reports 70%\/23% per connected steal attempt/);
  assert.match(warning.note, /EliteGrindLab and Opa-Til list 100%\/25%/);
  assert.match(enemy?.notes.join(" ") ?? "", /GameFAQs 71891 and 79143.*Common.*Uncommon/);

  for (const item of expected) {
    const path = itemAcquisitionPaths.find((entry) => entry.id === item.pathId);
    const itemRecord = gameItems.find((entry) => entry.id === item.itemId);
    const slot = enemy?.steals.find((entry) => entry.itemId === item.itemId && entry.slot === item.slot);
    assert.ok(path, `${item.pathId} is missing`);
    assert.equal(slot?.itemId, item.itemId);
    assert.equal(path.itemId, item.itemId);
    assert.equal(path.chapterId, "disc-1.village-of-dali");
    assert.equal(path.method, "steal");
    assert.equal(path.quantity, 1);
    assert.equal(path.availability, "one-time-encounter");
    assert.equal(path.enemyId, "enemy.black-waltz-2");
    assert.equal(path.enemyLootSlot, item.slot);
    assert.deepEqual(path.encounterIds, ["encounter.dali.black-waltz-2"]);
    assert.ok(path.walkthroughObjectiveIds?.includes(objectiveId));
    assert.match(path.conditions ?? "", /chance-based/);
    assert.match(path.conditions ?? "", /individual attempt can fail/);
    assert.match(path.notes ?? "", item.rate);
    for (const sourceId of sourceIds) {
      assert.ok(slot?.sourceIds.includes(sourceId), `${item.slot} slot is missing ${sourceId}`);
      assert.ok(path.sourceIds.includes(sourceId), `${item.pathId} is missing ${sourceId}`);
      assert.ok(itemRecord?.sourceIds.includes(sourceId), `${item.itemId} is missing ${sourceId}`);
      assert.ok(objective.sourceIds.includes(sourceId), `${objectiveId} is missing ${sourceId}`);
      assert.ok(warning.sourceIds.includes(sourceId), `Black Waltz 2 warning is missing ${sourceId}`);
      assert.ok(sources.some((source) => source.id === sourceId), `unknown source ${sourceId}`);
    }
  }
});

test("Plant Brain's guaranteed Phoenix Down and conditional Potion drops keep separate paths", () => {
  const objectiveId = "disc-1.evil-forest.plant-brain-drops";
  const expected = [
    ["always", "game-item.phoenix-down", "item-path.disc-1.evil-forest.plant-brain-phoenix-down-always-drop"],
    ["common", "game-item.potion", "item-path.disc-1.evil-forest.plant-brain-potion-common-drop"],
    ["uncommon", "game-item.potion", "item-path.disc-1.evil-forest.plant-brain-potion-uncommon-drop"],
    ["rare", "game-item.potion", "item-path.disc-1.evil-forest.plant-brain-potion-rare-drop"],
  ];
  const sourceIds = ["gamefaqs-evil-forest-71891", "gamefaqs-enemy-list-71891", "jegged-evil-forest"];
  const objective = objectives.find((entry) => entry.id === objectiveId);
  const enemy = enemyRecords.find((entry) => entry.id === "enemy.plant-brain");
  const encounter = enemyEncounters.find((entry) => entry.id === "encounter.evil-forest.plant-brain");
  const step = walkthroughChapters
    .find((chapter) => chapter.areaId === "disc-1.evil-forest")
    ?.sections.flatMap((section) => section.steps)
    .find((entry) => entry.id === "plant-brain-drops");

  assert.ok(objective, "Plant Brain drop objective is missing");
  assert.ok(encounter?.objectiveIds.includes(objectiveId));
  assert.ok(enemy?.routeObjectiveIds.includes(objectiveId));
  assert.ok(step?.objectiveIds.includes(objectiveId));
  assert.match(step?.text ?? "", /guaranteed Phoenix Down/);
  assert.match(step?.text ?? "", /chance-based/);
  assert.match(step?.detail ?? "", /37\.5%, 12\.5%, and 0\.4%.*different rarity labels/);
  assert.match(enemy?.notes.join(" ") ?? "", /exact slot mapping is unresolved/);
  assert.deepEqual(enemy?.drops.slice(0, 4).map((slot) => slot.slot), expected.map(([slot]) => slot));

  for (const [slot, itemId, pathId] of expected) {
    const path = itemAcquisitionPaths.find((entry) => entry.id === pathId);
    const item = gameItems.find((entry) => entry.id === itemId);
    const dropSlot = enemy?.drops.find((entry) => entry.slot === slot && entry.itemId === itemId);
    const requiredProvenance = new Set([...(encounter?.sourceIds ?? []), ...(dropSlot?.sourceIds ?? [])]);
    assert.ok(path, `${slot} Plant Brain drop path is missing`);
    assert.equal(path.itemId, itemId);
    assert.equal(path.chapterId, "disc-1.evil-forest");
    assert.equal(path.method, "drop");
    assert.equal(path.quantity, 1);
    assert.equal(path.availability, "one-time-encounter");
    assert.equal(path.enemyId, "enemy.plant-brain");
    assert.equal(path.enemyLootSlot, slot);
    assert.deepEqual(path.encounterIds, ["encounter.evil-forest.plant-brain"]);
    assert.ok(path.walkthroughObjectiveIds?.includes(objectiveId));
    assert.ok(item, `${itemId} is missing from the item catalog`);
    if (slot === "always") assert.match(path.conditions ?? "", /guaranteed/);
    else {
      assert.match(path.conditions ?? "", /chance-based/);
      assert.match(path.conditions ?? "", /KO victory/);
    }
    for (const sourceId of requiredProvenance) {
      assert.ok(path.sourceIds.includes(sourceId), `${pathId} is missing enemy/encounter/slot source ${sourceId}`);
      assert.ok(sources.some((source) => source.id === sourceId), `unknown source ${sourceId}`);
    }
    for (const sourceId of sourceIds) {
      assert.ok(path.sourceIds.includes(sourceId), `${pathId} is missing ${sourceId}`);
      assert.ok(item.sourceIds.includes(sourceId), `${itemId} is missing ${sourceId}`);
      assert.ok(objective.sourceIds.includes(sourceId), `${objectiveId} is missing ${sourceId}`);
      assert.ok(sources.some((source) => source.id === sourceId), `unknown source ${sourceId}`);
    }
  }
});

test("Plant Brain steals link Eye Drops and Iron Helm to exact slots and preserve the rarity conflict", () => {
  const enemyId = "enemy.plant-brain";
  const encounterId = "encounter.evil-forest.plant-brain";
  const objectiveId = "disc-1.evil-forest.plant-brain-steals";
  const warningId = "missable.disc-1.evil-forest.plant-brain-steals";
  const expected = [
    { pathId: "item-path.disc-1.evil-forest.plant-brain-eye-drops-common-steal", itemId: "game-item.eye-drops", slot: "common" },
    { pathId: "item-path.disc-1.evil-forest.iron-helm-plant-brain-steal", itemId: "game-item.iron-helm", slot: "uncommon" },
  ];
  const enemy = enemyRecords.find((entry) => entry.id === enemyId);
  const encounter = enemyEncounters.find((entry) => entry.id === encounterId);
  const objective = objectives.find((entry) => entry.id === objectiveId);
  const warning = missables.find((entry) => entry.id === warningId);
  const linkedStealPaths = itemAcquisitionPaths.filter((entry) => entry.enemyId === enemyId && entry.method === "steal");

  assert.equal(encounter?.kind, "boss");
  assert.deepEqual(encounter?.formation, [{ enemyId, quantity: 1 }]);
  assert.equal(linkedStealPaths.length, expected.length);
  assert.ok(objective, "Plant Brain steal objective is missing");
  assert.ok(warning, "Plant Brain steal warning is missing");
  assert.equal(warning?.objectiveId, objectiveId);
  assert.ok(encounter?.objectiveIds.includes(objectiveId));
  assert.ok(enemy?.routeObjectiveIds.includes(objectiveId));

  for (const item of expected) {
    const path = itemAcquisitionPaths.find((entry) => entry.id === item.pathId);
    const slot = enemy?.steals.find((entry) => entry.itemId === item.itemId && entry.slot === item.slot);
    const catalogItem = gameItems.find((entry) => entry.id === item.itemId);

    assert.ok(path, `${item.pathId} exists`);
    assert.ok(slot, `${item.slot} Plant Brain steal slot exists`);
    assert.ok(catalogItem, `${item.itemId} is missing from the item catalog`);
    assert.equal(path?.itemId, item.itemId);
    assert.equal(path?.chapterId, "disc-1.evil-forest");
    assert.equal(path?.method, "steal");
    assert.equal(path?.quantity, 1);
    assert.equal(path?.availability, "one-time-encounter");
    assert.equal(path?.enemyId, enemyId);
    assert.equal(path?.enemyLootSlot, item.slot);
    assert.deepEqual(path?.encounterIds, [encounterId]);
    assert.ok(path?.conditions?.includes("chance-based"));
    assert.ok(path?.conditions?.includes("can fail"));
    assert.ok(path?.walkthroughObjectiveIds?.includes(objectiveId));

    for (const sourceId of slot?.sourceIds ?? []) {
      assert.ok(path?.sourceIds.includes(sourceId), `${item.pathId} omits slot source ${sourceId}`);
      assert.ok(catalogItem?.sourceIds.includes(sourceId), `${item.itemId} omits slot source ${sourceId}`);
      assert.ok(objective?.sourceIds.includes(sourceId), `${objectiveId} omits slot source ${sourceId}`);
      assert.ok(warning?.sourceIds.includes(sourceId), `${warningId} omits slot source ${sourceId}`);
    }
    for (const sourceId of path?.sourceIds ?? []) {
      assert.ok(sources.some((source) => source.id === sourceId), `${item.pathId} has unknown source ${sourceId}`);
    }
  }

  const ironHelmPath = itemAcquisitionPaths.find((entry) => entry.id === "item-path.disc-1.evil-forest.iron-helm-plant-brain-steal");
  assert.match(ironHelmPath?.notes ?? "", /GameFAQs and Gamer Guides label Iron Helm Uncommon; Jegged labels it Rare and reports 6% per connected attempt/);
  assert.match(enemy?.notes.join(" ") ?? "", /GameFAQs and Gamer Guides label Plant Brain's Iron Helm steal Uncommon; Jegged labels it Rare and reports 6% per connected attempt/);
  assert.match(warning?.note ?? "", /GameFAQs and Gamer Guides label the Iron Helm steal Uncommon; Jegged labels it Rare and reports 6% per connected attempt/);
});

test("Taharka steals link all three items to their exact slots in the one-time Ipsen encounter", () => {
  const enemyId = "enemy.taharka";
  const encounterId = "encounter.ipsens-castle.taharka";
  const objectiveId = "disc-3.ipsens-castle.taharka-steals";
  const warningId = "missable.disc-3.ipsens-castle.taharka-steals";
  const expected = [
    { pathId: "item-path.disc-3.ipsens-castle.taharka-elixir-steal", itemId: "game-item.elixir", slot: "common" },
    { pathId: "item-path.disc-3.ipsens-castle.taharka-mythril-claws-steal", itemId: "game-item.mythril-claws", slot: "uncommon" },
    { pathId: "item-path.disc-3.ipsens-castle.taharka-orichalcon-steal", itemId: "game-item.orichalcon", slot: "semi-rare" },
  ];
  const enemy = enemyRecords.find((entry) => entry.id === enemyId);
  const encounter = enemyEncounters.find((entry) => entry.id === encounterId);
  const objective = objectives.find((entry) => entry.id === objectiveId);
  const warning = missables.find((entry) => entry.id === warningId);
  const linkedPaths = itemAcquisitionPaths.filter((entry) => entry.enemyId === enemyId && entry.method === "steal");
  const step = walkthroughChapters
    .find((chapter) => chapter.areaId === "disc-3.ipsens-castle")
    ?.sections.flatMap((section) => section.steps)
    .find((entry) => entry.id === "ipsens-taharka");

  assert.equal(encounter?.kind, "boss");
  assert.deepEqual(encounter?.formation, [{ enemyId, quantity: 1 }]);
  assert.equal(linkedPaths.length, expected.length);
  assert.ok(objective, "Taharka steal objective is missing");
  assert.ok(warning, "Taharka steal warning is missing");
  assert.ok(encounter?.objectiveIds.includes(objectiveId));
  assert.ok(enemy?.routeObjectiveIds.includes(objectiveId));
  assert.equal(warning?.objectiveId, objectiveId);

  for (const { pathId, itemId, slot: slotName } of expected) {
    const path = itemAcquisitionPaths.find((entry) => entry.id === pathId);
    const slot = enemy?.steals.find((entry) => entry.itemId === itemId && entry.slot === slotName);
    const item = gameItems.find((entry) => entry.id === itemId);
    const requiredSources = new Set([...(enemy?.sourceIds ?? []).filter((id) => !id.startsWith("ffsky-monster-encyclopedia-")), ...(encounter?.sourceIds ?? []), ...(slot?.sourceIds ?? [])]);

    assert.ok(path, `${pathId} exists`);
    assert.ok(slot, `${slotName} Taharka steal slot exists`);
    assert.ok(item, `${itemId} is missing from the item catalog`);
    assert.equal(path?.itemId, itemId);
    assert.equal(path?.chapterId, "disc-3.ipsens-castle");
    assert.equal(path?.method, "steal");
    assert.equal(path?.quantity, 1);
    assert.equal(path?.availability, "one-time-encounter");
    assert.equal(path?.enemyId, enemyId);
    assert.equal(path?.enemyLootSlot, slotName);
    assert.deepEqual(path?.encounterIds, [encounterId]);
    assert.match(path?.conditions ?? "", /chance-based/);
    assert.match(path?.conditions ?? "", /can fail/);
    assert.doesNotMatch(path?.conditions ?? "", /\d+(?:\.\d+)?%/);
    assert.ok(path?.walkthroughObjectiveIds?.includes(objectiveId));
    assert.ok([...requiredSources].every((sourceId) => path?.sourceIds.includes(sourceId)), `${pathId} includes enemy, encounter, and slot provenance`);

    for (const sourceId of slot?.sourceIds ?? []) {
      assert.ok(item?.sourceIds.includes(sourceId), `${itemId} omits slot source ${sourceId}`);
      assert.ok(objective?.sourceIds.includes(sourceId), `${objectiveId} omits slot source ${sourceId}`);
      assert.ok(warning?.sourceIds.includes(sourceId), `${warningId} omits slot source ${sourceId}`);
    }
    for (const sourceId of path?.sourceIds ?? []) {
      assert.ok(sources.some((source) => source.id === sourceId), `${pathId} has unknown source ${sourceId}`);
    }
    assert.ok(itemAcquisitionPaths.some((candidate) => candidate.itemId === itemId && candidate.chapterId !== "disc-3.ipsens-castle"), `${itemId} has a later recovery path`);
  }

  assert.match(step?.text ?? "", /Common Elixir, Uncommon Mythril Claws, and Semi-Rare Orichalcon/);
  assert.match(step?.text ?? "", /Each chance-based attempt can fail/);
  assert.doesNotMatch(`${step?.text ?? ""} ${step?.detail ?? ""}`, /\d+(?:\.\d+)?%/);
});

test("early Disc I boss drops have guaranteed source-linked item paths", () => {
  const scenarios = [
    {
      chapterId: "disc-1.ice-cavern",
      objectiveId: "disc-1.ice-cavern.boss-drops",
      encounterId: "encounter.ice-cavern.black-waltz-1-sealion",
      stepId: "ice-boss-guaranteed-drops",
      sourceIds: ["gamefaqs-ice-cavern-71891", "jegged-ice-cavern"],
      entries: [
        ["enemy.black-waltz-1", "game-item.hi-potion", "item-path.disc-1.ice-cavern.black-waltz-1-hi-potion-always-drop", "always"],
        ["enemy.sealion", "game-item.phoenix-down", "item-path.disc-1.ice-cavern.sealion-phoenix-down-always-drop", "always"],
      ],
    },
    {
      chapterId: "disc-1.journey-to-burmecia",
      objectiveId: "disc-1.journey-to-burmecia.gizamaluke-drops",
      encounterId: "encounter.gizamaluke-grotto.gizamaluke",
      stepId: "journey-gizamaluke-guaranteed-drop",
      sourceIds: ["cavesofnarshe-gizamaluke", "ffonline-gizamaluke-boss", "jegged-gizamaluke"],
      entries: [
        ["enemy.gizamaluke", "game-item.tent", "item-path.disc-1.journey-to-burmecia.gizamaluke-tent-always-drop", "always"],
      ],
    },
  ];

  for (const scenario of scenarios) {
    const objective = objectives.find((entry) => entry.id === scenario.objectiveId);
    const encounter = enemyEncounters.find((entry) => entry.id === scenario.encounterId);
    const step = walkthroughChapters
      .find((chapter) => chapter.areaId === scenario.chapterId)
      ?.sections.flatMap((section) => section.steps)
      .find((entry) => entry.id === scenario.stepId);

    assert.ok(objective, `${scenario.objectiveId} is missing`);
    assert.ok(encounter?.objectiveIds.includes(scenario.objectiveId));
    assert.ok(step?.objectiveIds.includes(scenario.objectiveId));
    assert.match(step?.text ?? "", /guaranteed/);
    for (const [enemyId, itemId, pathId, slotName] of scenario.entries) {
      const enemy = enemyRecords.find((entry) => entry.id === enemyId);
      const lootSlot = enemy?.drops.find((slot) => slot.slot === slotName && slot.itemId === itemId);
      const path = itemAcquisitionPaths.find((entry) => entry.id === pathId);
      const item = gameItems.find((entry) => entry.id === itemId);
      assert.ok(enemy?.routeObjectiveIds.includes(scenario.objectiveId));
      assert.ok(lootSlot, `${enemyId} has the ${slotName} ${itemId} drop slot`);
      assert.ok(path, `${pathId} is missing`);
      assert.equal(path.itemId, itemId);
      assert.equal(path.chapterId, scenario.chapterId);
      assert.equal(path.method, "drop");
      assert.equal(path.quantity, 1);
      assert.equal(path.availability, "one-time-encounter");
      assert.equal(path.enemyId, enemyId);
      assert.equal(path.enemyLootSlot, slotName);
      assert.deepEqual(path.encounterIds, [scenario.encounterId]);
      assert.match(path.conditions ?? "", /guaranteed/);
      assert.ok(path.walkthroughObjectiveIds?.includes(scenario.objectiveId));
      for (const sourceId of lootSlot?.sourceIds ?? []) assert.ok(path.sourceIds.includes(sourceId), `${pathId} is missing loot-slot source ${sourceId}`);
      assert.ok(item, `${itemId} is missing`);
      for (const sourceId of scenario.sourceIds) {
        assert.ok(path.sourceIds.includes(sourceId), `${pathId} is missing ${sourceId}`);
        assert.ok(item.sourceIds.includes(sourceId), `${itemId} is missing ${sourceId}`);
        assert.ok(objective.sourceIds.includes(sourceId), `${scenario.objectiveId} is missing ${sourceId}`);
        assert.ok(sources.some((source) => source.id === sourceId), `unknown source ${sourceId}`);
      }
    }
  }
});

test("Ice Cavern boss steals link every item path to its exact enemy slot and encounter", () => {
  const objectiveId = "disc-1.ice-cavern.boss-steals";
  const encounterId = "encounter.ice-cavern.black-waltz-1-sealion";
  const encounter = enemyEncounters.find((entry) => entry.id === encounterId);
  const objective = objectives.find((entry) => entry.id === objectiveId);
  const expected = [
    { enemyId: "enemy.black-waltz-1", itemId: "game-item.remedy", slot: "common", pathId: "item-path.disc-1.ice-cavern.black-waltz-1-remedy-steal" },
    { enemyId: "enemy.black-waltz-1", itemId: "game-item.silk-shirt", slot: "uncommon", pathId: "item-path.disc-1.ice-cavern.black-waltz-1-silk-shirt-steal" },
    { enemyId: "enemy.sealion", itemId: "game-item.ether", slot: "common", pathId: "item-path.disc-1.ice-cavern.sealion-ether-steal" },
    { enemyId: "enemy.sealion", itemId: "game-item.mythril-dagger", slot: "uncommon", pathId: "item-path.disc-1.ice-cavern.sealion-mythril-dagger-steal" },
  ];

  assert.equal(encounter?.kind, "boss");
  assert.ok(encounter?.objectiveIds.includes(objectiveId));
  assert.ok(objective, `${objectiveId} is missing`);
  for (const expectedPath of expected) {
    const enemy = enemyRecords.find((entry) => entry.id === expectedPath.enemyId);
    const slot = enemy?.steals.find((entry) => entry.slot === expectedPath.slot && entry.itemId === expectedPath.itemId);
    const path = itemAcquisitionPaths.find((entry) => entry.id === expectedPath.pathId);

    assert.ok(slot, `${expectedPath.enemyId} ${expectedPath.slot} ${expectedPath.itemId} slot is missing`);
    assert.ok(path, `${expectedPath.pathId} is missing`);
    assert.equal(path?.itemId, expectedPath.itemId);
    assert.equal(path?.method, "steal");
    assert.equal(path?.availability, "one-time-encounter");
    assert.equal(path?.enemyId, expectedPath.enemyId);
    assert.equal(path?.enemyLootSlot, expectedPath.slot);
    assert.deepEqual(path?.encounterIds, [encounterId]);
    assert.ok(path?.walkthroughObjectiveIds?.includes(objectiveId));
    assert.match(path?.conditions ?? "", /chance-based/);
    for (const sourceId of slot?.sourceIds ?? []) assert.ok(path?.sourceIds.includes(sourceId), `${expectedPath.pathId} is missing slot source ${sourceId}`);
    for (const sourceId of path?.sourceIds ?? []) assert.ok(sources.some((source) => source.id === sourceId), `${expectedPath.pathId} references unknown source ${sourceId}`);
  }
});

test("Gizamaluke item paths link all three steals and the guaranteed Tent to exact boss slots", () => {
  const enemyId = "enemy.gizamaluke";
  const encounterId = "encounter.gizamaluke-grotto.gizamaluke";
  const encounter = enemyEncounters.find((entry) => entry.id === encounterId);
  const enemy = enemyRecords.find((entry) => entry.id === enemyId);
  const expected = [
    { id: "item-path.disc-1.journey-to-burmecia.elixir-gizamaluke-steal", itemId: "game-item.elixir", method: "steal", slot: "common", objectiveId: "disc-1.journey-to-burmecia.gizamaluke-steals" },
    { id: "item-path.disc-1.journey-to-burmecia.magus-hat-gizamaluke-steal", itemId: "game-item.magus-hat", method: "steal", slot: "uncommon", objectiveId: "disc-1.journey-to-burmecia.gizamaluke-steals" },
    { id: "item-path.disc-1.journey-to-burmecia.ice-staff-gizamaluke-steal", itemId: "game-item.ice-staff", method: "steal", slot: "semi-rare", objectiveId: "disc-1.journey-to-burmecia.gizamaluke-steals" },
    { id: "item-path.disc-1.journey-to-burmecia.gizamaluke-tent-always-drop", itemId: "game-item.tent", method: "drop", slot: "always", objectiveId: "disc-1.journey-to-burmecia.gizamaluke-drops" },
  ];

  assert.equal(encounter?.kind, "boss");
  assert.deepEqual(encounter?.formation, [{ enemyId, quantity: 1 }]);
  for (const item of expected) {
    const path = itemAcquisitionPaths.find((entry) => entry.id === item.id);
    const lootTable = item.method === "steal" ? enemy?.steals : enemy?.drops;
    const slot = lootTable?.find((entry) => entry.slot === item.slot);
    const objective = objectives.find((entry) => entry.id === item.objectiveId);
    const requiredSources = new Set([...(enemy?.sourceIds ?? []), ...(encounter?.sourceIds ?? []), ...(slot?.sourceIds ?? [])]);

    assert.ok(path, `${item.id} exists`);
    assert.ok(slot, `${item.id} maps to a source-backed loot slot`);
    assert.equal(slot?.itemId, item.itemId);
    assert.equal(path?.itemId, item.itemId);
    assert.equal(path?.chapterId, "disc-1.journey-to-burmecia");
    assert.equal(path?.method, item.method);
    assert.equal(path?.quantity, 1);
    assert.equal(path?.availability, "one-time-encounter");
    assert.equal(path?.enemyId, enemyId);
    assert.equal(path?.enemyLootSlot, item.slot);
    assert.deepEqual(path?.encounterIds, [encounterId]);
    assert.ok(path?.walkthroughObjectiveIds?.includes(item.objectiveId));
    assert.ok(objective?.sourceIds.every((sourceId) => path?.sourceIds.includes(sourceId)));
    assert.ok([...requiredSources].every((sourceId) => path?.sourceIds.includes(sourceId)));
    assert.ok(path?.sourceIds.every((sourceId) => sources.some((source) => source.id === sourceId)));
    if (item.method === "steal") {
      assert.match(path?.conditions ?? "", /chance-based/);
      assert.doesNotMatch(`${path?.conditions ?? ""} ${path?.notes ?? ""}`, /\d+(?:\.\d+)?%/);
    } else {
      assert.match(path?.conditions ?? "", /Always/);
      assert.match(path?.conditions ?? "", /victory/);
    }
  }
});

test("Ice Cavern mist-jet steals and conditional drops are repeatable and slot-specific", () => {
  const sourceIds = ["gamefaqs-enemy-list-71891", "gamefaqs-ice-cavern-71891", "jegged-ice-cavern"];
  const encounterId = "encounter.ice-cavern.mist-jet-pool";
  const expected = [
    ["enemy.cave-imp", "steal", "common", "game-item.potion", "cave-imp-potion-common-steal"],
    ["enemy.cave-imp", "steal", "uncommon", "game-item.phoenix-down", "cave-imp-phoenix-down-uncommon-steal"],
    ["enemy.cave-imp", "drop", "common", "game-item.ore", "cave-imp-ore-common-drop"],
    ["enemy.cave-imp", "drop", "uncommon", "game-item.phoenix-down", "cave-imp-phoenix-down-uncommon-drop"],
    ["enemy.cave-imp", "drop", "rare", "game-item.tent", "cave-imp-tent-rare-drop"],
    ["enemy.flan-ice-cavern", "steal", "common", "game-item.potion", "flan-potion-common-steal"],
    ["enemy.flan-ice-cavern", "steal", "uncommon", "game-item.ore", "flan-ore-uncommon-steal"],
    ["enemy.flan-ice-cavern", "drop", "common", "game-item.potion", "flan-potion-common-drop"],
    ["enemy.flan-ice-cavern", "drop", "uncommon", "game-item.phoenix-down", "flan-phoenix-down-uncommon-drop"],
    ["enemy.wyerd", "steal", "common", "game-item.potion", "wyerd-potion-common-steal"],
    ["enemy.wyerd", "steal", "uncommon", "game-item.tent", "wyerd-tent-uncommon-steal"],
    ["enemy.wyerd", "steal", "semi-rare", "game-item.phoenix-down", "wyerd-phoenix-down-semi-rare-steal"],
    ["enemy.wyerd", "drop", "common", "game-item.potion", "wyerd-potion-common-drop"],
    ["enemy.wyerd", "drop", "uncommon", "game-item.ether", "wyerd-ether-uncommon-drop"],
  ];
  const encounter = enemyEncounters.find((entry) => entry.id === encounterId);
  const encounterPaths = itemAcquisitionPaths.filter((path) => path.encounterIds?.includes(encounterId));
  const section = walkthroughChapters
    .find((chapter) => chapter.areaId === "disc-1.ice-cavern")
    ?.sections.find((entry) => entry.id === "ice-cavern-lower-path");
  const step = section?.steps.find((entry) => entry.id === "ice-mist-jets");

  assert.deepEqual(encounter?.formation.map((entry) => entry.enemyId), ["enemy.cave-imp", "enemy.flan-ice-cavern", "enemy.wyerd"]);
  assert.ok(step?.detail?.includes("drops require a KO"));
  assert.ok(section?.sourceIds.includes("gamefaqs-enemy-list-71891"));
  assert.equal(expected.length, 14);
  assert.equal(encounterPaths.length, expected.length);

  for (const [enemyId, method, slotName, itemId, pathSuffix] of expected) {
    const enemy = enemyRecords.find((entry) => entry.id === enemyId);
    const item = gameItems.find((entry) => entry.id === itemId);
    const path = itemAcquisitionPaths.find((entry) => entry.id === `item-path.disc-1.ice-cavern.${pathSuffix}`);
    const slots = method === "steal" ? enemy?.steals : enemy?.drops;
    const lootSlot = slots?.find((entry) => entry.slot === slotName && entry.itemId === itemId);
    assert.ok(lootSlot, `${enemyId} ${slotName} ${method} slot is missing`);
    assert.ok(path, `${pathSuffix} path is missing`);
    assert.equal(path.itemId, itemId);
    assert.equal(path.chapterId, "disc-1.ice-cavern");
    assert.equal(path.method, method);
    assert.equal(path.quantity, 1);
    assert.equal(path.availability, "repeatable");
    assert.equal(path.enemyId, enemyId);
    assert.equal(path.enemyLootSlot, slotName);
    assert.deepEqual(path.encounterIds, [encounterId]);
    assert.ok(item?.sourceIds.includes("gamefaqs-enemy-list-71891"), `${itemId} is missing the enemy list source`);
    assert.ok(lootSlot.sourceIds.includes("gamefaqs-enemy-list-71891"), `${enemyId} ${slotName} slot is missing its loot-table source`);
    if (method === "drop") {
      assert.match(path.conditions ?? "", /normal KO defeat/);
      assert.match(path.conditions ?? "", /chance-based/);
      assert.match(path.conditions ?? "", /conditional/);
    } else {
      assert.match(path.conditions ?? "", /chance-based/);
      assert.match(path.conditions ?? "", /not guaranteed/);
    }
    for (const sourceId of sourceIds) {
      assert.ok(path.sourceIds.includes(sourceId), `${pathSuffix} is missing ${sourceId}`);
      assert.ok(enemy?.sourceIds.includes(sourceId), `${enemyId} is missing ${sourceId}`);
      assert.ok(encounter?.sourceIds.includes(sourceId), `mist-jet encounter is missing ${sourceId}`);
      assert.ok(sources.some((source) => source.id === sourceId), `unknown source ${sourceId}`);
    }
  }
});

test("Nolrich Heights combat loot preserves the regional roster and friendly Mu distinction", () => {
  const sourceIds = ["gamefaqs-enemy-list-71891", "gamefaqs-ice-cavern-71891", "jegged-ice-cavern"];
  const expected = [
    ["enemy.carve-spider", "steal", "common", "game-item.potion", "carve-spider-potion-common-steal"],
    ["enemy.carve-spider", "steal", "uncommon", "game-item.tent", "carve-spider-tent-uncommon-steal"],
    ["enemy.carve-spider", "steal", "semi-rare", "game-item.ore", "carve-spider-ore-semi-rare-steal"],
    ["enemy.carve-spider", "drop", "common", "game-item.ore", "carve-spider-ore-common-drop"],
    ["enemy.carve-spider", "drop", "uncommon", "game-item.eye-drops", "carve-spider-eye-drops-uncommon-drop"],
    ["enemy.carve-spider", "drop", "rare", "game-item.phoenix-down", "carve-spider-phoenix-down-rare-drop"],
    ["enemy.mu", "steal", "uncommon", "game-item.potion", "mu-potion-uncommon-steal"],
    ["enemy.mu", "drop", "common", "game-item.potion", "mu-potion-common-drop"],
    ["enemy.mu", "drop", "uncommon", "game-item.echo-screen", "mu-echo-screen-uncommon-drop"],
    ["enemy.mu", "drop", "rare", "game-item.phoenix-down", "mu-phoenix-down-rare-drop"],
    ["enemy.python", "steal", "common", "game-item.potion", "python-potion-common-steal"],
    ["enemy.python", "steal", "uncommon", "game-item.ore", "python-ore-uncommon-steal"],
    ["enemy.python", "steal", "semi-rare", "game-item.hi-potion", "python-hi-potion-semi-rare-steal"],
    ["enemy.python", "steal", "rare", "game-item.phoenix-pinion", "python-phoenix-pinion-rare-steal"],
    ["enemy.python", "drop", "uncommon", "game-item.phoenix-down", "python-phoenix-down-uncommon-drop"],
  ];
  const encounter = enemyEncounters.find((entry) => entry.id === "encounter.nolrich-heights.world-map-pool");
  const chapter = walkthroughChapters.find((entry) => entry.areaId === "disc-1.ice-cavern");
  const section = chapter?.sections.find((entry) => entry.id === "exit-and-nolrich-heights");
  const step = section?.steps.find((entry) => entry.id === "nolrich-heights-world-map-loot");
  const friendlyStep = section?.steps.find((entry) => entry.id === "friendly-mu");

  assert.deepEqual(encounter?.formation.map((entry) => entry.enemyId), ["enemy.carve-spider", "enemy.mu", "enemy.python"]);
  assert.match(encounter?.notes.join(" ") ?? "", /Gunitas Basin/);
  assert.match(step?.text ?? "", /standard battles/);
  assert.match(step?.text ?? "", /Leave a friendly Mu alone/);
  assert.match(step?.detail ?? "", /Mu\/Python under Gunitas Basin/);
  assert.ok(friendlyStep?.objectiveIds?.includes("disc-1.ice-cavern.mu-friendly-monster"));
  assert.ok(section?.sourceIds.includes("gamefaqs-enemy-list-71891"));
  assert.equal(expected.length, 15);

  for (const [enemyId, method, slotName, itemId, pathSuffix] of expected) {
    const enemy = enemyRecords.find((entry) => entry.id === enemyId);
    const item = gameItems.find((entry) => entry.id === itemId);
    const path = itemAcquisitionPaths.find((entry) => entry.id === `item-path.disc-1.ice-cavern.nolrich-${pathSuffix}`);
    const slots = method === "steal" ? enemy?.steals : enemy?.drops;
    const lootSlot = slots?.find((entry) => entry.slot === slotName && entry.itemId === itemId);
    const requiredSources = new Set([...sourceIds, ...(encounter?.sourceIds ?? []), ...(lootSlot?.sourceIds ?? [])]);
    assert.ok(lootSlot, `${enemyId} ${slotName} ${method} slot is missing`);
    assert.ok(path, `${pathSuffix} path is missing`);
    assert.equal(path.itemId, itemId);
    assert.equal(path.chapterId, "disc-1.ice-cavern");
    assert.equal(path.method, method);
    assert.equal(path.quantity, 1);
    assert.equal(path.availability, "repeatable");
    assert.equal(path.enemyId, enemyId);
    assert.equal(path.enemyLootSlot, slotName);
    assert.deepEqual(path.encounterIds, ["encounter.nolrich-heights.world-map-pool"]);
    assert.ok(item?.sourceIds.includes("gamefaqs-enemy-list-71891"), `${itemId} is missing the enemy list source`);
    if (method === "drop") {
      assert.match(path.conditions ?? "", /KO defeat/);
      assert.match(path.conditions ?? "", /conditional/);
    }
    for (const sourceId of requiredSources) {
      assert.ok(path.sourceIds.includes(sourceId), `${pathSuffix} is missing ${sourceId}`);
      assert.ok(sources.some((source) => source.id === sourceId), `unknown source ${sourceId}`);
    }
  }
});

test("Dali underground enemy loot has temporary paths and preserves the Skeleton dispute", () => {
  const sourceIds = [
    "gamefaqs-enemy-list-71891",
    "gamefaqs-dali-71891",
    "jegged-dali",
    "gamerguides-dali",
    "cavesofnarshe-dali-walkthrough",
    "elitegrindlab-dali",
  ];
  const expected = [
    ["enemy.ghost", "steal", "common", "game-item.potion", "ghost-potion-common-steal"],
    ["enemy.ghost", "steal", "uncommon", "game-item.ore", "ghost-ore-uncommon-steal"],
    ["enemy.ghost", "steal", "semi-rare", "game-item.hi-potion", "ghost-hi-potion-semi-rare-steal"],
    ["enemy.ghost", "steal", "rare", "game-item.phoenix-pinion", "ghost-phoenix-pinion-rare-steal"],
    ["enemy.ghost", "drop", "uncommon", "game-item.echo-screen", "ghost-echo-screen-uncommon-drop"],
    ["enemy.vice", "steal", "common", "game-item.echo-screen", "vice-echo-screen-common-steal"],
    ["enemy.vice", "steal", "uncommon", "game-item.potion", "vice-potion-uncommon-steal"],
    ["enemy.vice", "drop", "common", "game-item.potion", "vice-potion-common-drop"],
    ["enemy.vice", "drop", "uncommon", "game-item.echo-screen", "vice-echo-screen-uncommon-drop"],
    ["enemy.vice", "drop", "rare", "game-item.phoenix-down", "vice-phoenix-down-rare-drop"],
    ["enemy.skeleton", "steal", "common", "game-item.ore", "skeleton-ore-common-steal"],
    ["enemy.skeleton", "steal", "uncommon", "game-item.hi-potion", "skeleton-hi-potion-uncommon-steal"],
    ["enemy.skeleton", "steal", "rare", "game-item.ether", "skeleton-ether-rare-steal"],
    ["enemy.skeleton", "drop", "common", "game-item.potion", "skeleton-potion-common-drop"],
    ["enemy.skeleton", "drop", "uncommon", "game-item.phoenix-down", "skeleton-phoenix-down-uncommon-drop"],
  ];
  const encounter = enemyEncounters.find((entry) => entry.id === "encounter.dali-underground.random-pool");
  const section = walkthroughChapters
    .find((chapter) => chapter.areaId === "disc-1.village-of-dali")
    ?.sections.find((entry) => entry.id === "dali-underground-factory");
  const step = section?.steps.find((entry) => entry.id === "dali-underground-optional-loot");

  assert.deepEqual(encounter?.formation.map((entry) => entry.enemyId), ["enemy.ghost", "enemy.vice", "enemy.skeleton"]);
  assert.match(encounter?.notes.join(" ") ?? "", /Jegged and EliteGrindLab also include Skeleton/);
  assert.match(step?.text ?? "", /before the factory seals/);
  assert.match(step?.detail ?? "", /Skeleton.*source-disputed|source-disputed.*Skeleton/i);
  assert.ok(encounter?.sourceIds.includes("ffwiki-skeleton"));
  assert.ok(section?.sourceIds.includes("ffwiki-skeleton"));
  assert.ok(sources.some((source) => source.id === "ffwiki-skeleton"));
  assert.equal(expected.length, 15);

  for (const [enemyId, method, slotName, itemId, pathSuffix] of expected) {
    const enemy = enemyRecords.find((entry) => entry.id === enemyId);
    const item = gameItems.find((entry) => entry.id === itemId);
    const path = itemAcquisitionPaths.find((entry) => entry.id === "item-path.disc-1.village-of-dali.underground-" + pathSuffix);
    const slots = method === "steal" ? enemy?.steals : enemy?.drops;
    assert.ok(slots?.some((entry) => entry.slot === slotName && entry.itemId === itemId), enemyId + " " + slotName + " " + method + " slot is missing");
    assert.ok(path, pathSuffix + " path is missing");
    assert.equal(path.itemId, itemId);
    assert.equal(path.chapterId, "disc-1.village-of-dali");
    assert.equal(path.method, method);
    assert.equal(path.quantity, 1);
    assert.equal(path.availability, "limited-window");
    assert.equal(path.walkthroughObjectiveIds, undefined, "chance-based enemy loot must not become a guaranteed completion objective");
    assert.ok(item?.sourceIds.includes("gamefaqs-enemy-list-71891"), itemId + " is missing the enemy list source");
    if (method === "drop") {
      assert.match(path.conditions ?? "", /KO defeat/);
      assert.match(path.conditions ?? "", /conditional/);
    }
    if (enemyId === "enemy.skeleton") {
      assert.match(path.notes ?? "", /source-disputed/i);
      assert.match(path.notes ?? "", /Jegged and EliteGrindLab/);
      assert.ok(path.sourceIds.includes("ffwiki-skeleton"));
      assert.ok(enemy?.sourceIds.includes("ffwiki-skeleton"));
    }
    for (const sourceId of sourceIds) {
      assert.ok(path.sourceIds.includes(sourceId), pathSuffix + " is missing " + sourceId);
      assert.ok(enemy?.sourceIds.includes(sourceId), enemyId + " is missing " + sourceId);
      assert.ok(encounter?.sourceIds.includes(sourceId), "Dali underground encounter is missing " + sourceId);
      assert.ok(sources.some((source) => source.id === sourceId), "unknown source " + sourceId);
    }
  }
});

test("Gunitas Basin Goblin loot has repeatable sourced steal/drop paths", () => {
  const sourceIds = ["gamefaqs-enemy-list-71891", "gamefaqs-evil-forest-71891", "jegged-evil-forest"];
  const expected = [
    ["steal", "common", "game-item.potion", "potion-common-steal"],
    ["drop", "common", "game-item.potion", "potion-common-drop"],
    ["drop", "uncommon", "game-item.echo-screen", "echo-screen-uncommon-drop"],
    ["drop", "rare", "game-item.phoenix-down", "phoenix-down-rare-drop"],
  ];
  const goblin = enemyRecords.find((entry) => entry.id === "enemy.goblin");
  const encounter = enemyEncounters.find((entry) => entry.id === "encounter.gunitas-basin.world-map-pool");
  const section = walkthroughChapters
    .find((chapter) => chapter.areaId === "disc-1.ice-cavern")
    ?.sections.find((entry) => entry.id === "exit-and-nolrich-heights");
  const step = section?.steps.find((entry) => entry.id === "gunitas-basin-goblin-loot");

  assert.ok(encounter?.formation.some((entry) => entry.enemyId === "enemy.goblin"));
  assert.match(step?.text ?? "", /Gunitas Basin.*Goblin.*Mu.*Python/);
  assert.match(step?.detail ?? "", /exact encounter tiles, combinations, and rates are not published/);

  for (const [method, slotName, itemId, suffix] of expected) {
    const item = gameItems.find((entry) => entry.id === itemId);
    const slots = method === "steal" ? goblin?.steals : goblin?.drops;
    const path = itemAcquisitionPaths.find((entry) => entry.id === `item-path.disc-1.village-of-dali.gunitas-goblin-${suffix}`);
    assert.ok(slots?.some((entry) => entry.slot === slotName && entry.itemId === itemId));
    assert.ok(path, `Goblin ${method} ${slotName} path is missing`);
    assert.equal(path.itemId, itemId);
    assert.equal(path.chapterId, "disc-1.village-of-dali");
    assert.equal(path.method, method);
    assert.equal(path.availability, "repeatable");
    assert.equal(path.walkthroughObjectiveIds, undefined);
    assert.ok(item?.sourceIds.includes("gamefaqs-enemy-list-71891"));
    if (method === "drop") {
      assert.match(path.conditions ?? "", /KO victory/);
      assert.match(path.conditions ?? "", /conditional/);
    }
    for (const sourceId of sourceIds) {
      assert.ok(path.sourceIds.includes(sourceId), `Goblin path is missing ${sourceId}`);
      assert.ok(goblin?.sourceIds.includes(sourceId), `Goblin record is missing ${sourceId}`);
      assert.ok(encounter?.sourceIds.includes(sourceId), `Gunitas Basin encounter is missing ${sourceId}`);
      assert.ok(section?.sourceIds.includes(sourceId), `Gunitas Basin walkthrough is missing ${sourceId}`);
      assert.ok(sources.some((source) => source.id === sourceId), `unknown source ${sourceId}`);
    }
  }
});

test("Gunitas Basin Mu and Python have repeatable regional loot paths", () => {
  const sourceIds = ["gamefaqs-enemy-list-71891", "gamefaqs-evil-forest-71891", "jegged-evil-forest"];
  const expected = [
    ["enemy.mu", "steal", "uncommon", "game-item.potion", "mu-potion-uncommon-steal"],
    ["enemy.mu", "drop", "common", "game-item.potion", "mu-potion-common-drop"],
    ["enemy.mu", "drop", "uncommon", "game-item.echo-screen", "mu-echo-screen-uncommon-drop"],
    ["enemy.mu", "drop", "rare", "game-item.phoenix-down", "mu-phoenix-down-rare-drop"],
    ["enemy.python", "steal", "common", "game-item.potion", "python-potion-common-steal"],
    ["enemy.python", "steal", "uncommon", "game-item.ore", "python-ore-uncommon-steal"],
    ["enemy.python", "steal", "semi-rare", "game-item.hi-potion", "python-hi-potion-semi-rare-steal"],
    ["enemy.python", "steal", "rare", "game-item.phoenix-pinion", "python-phoenix-pinion-rare-steal"],
    ["enemy.python", "drop", "uncommon", "game-item.phoenix-down", "python-phoenix-down-uncommon-drop"],
  ];
  const encounter = enemyEncounters.find((entry) => entry.id === "encounter.gunitas-basin.world-map-pool");
  const section = walkthroughChapters
    .find((chapter) => chapter.areaId === "disc-1.ice-cavern")
    ?.sections.find((entry) => entry.id === "exit-and-nolrich-heights");
  const step = section?.steps.find((entry) => entry.id === "gunitas-basin-goblin-loot");

  assert.ok(encounter?.formation.some((entry) => entry.enemyId === "enemy.mu"));
  assert.ok(encounter?.formation.some((entry) => entry.enemyId === "enemy.python"));
  assert.match(step?.text ?? "", /separate steal and conditional drop slots/);
  assert.match(step?.detail ?? "", /friendly Mu belongs to the separate Friendly Monster task/);
  assert.equal(expected.length, 9);

  for (const [enemyId, method, slotName, itemId, pathSuffix] of expected) {
    const enemy = enemyRecords.find((entry) => entry.id === enemyId);
    const item = gameItems.find((entry) => entry.id === itemId);
    const slots = method === "steal" ? enemy?.steals : enemy?.drops;
    const path = itemAcquisitionPaths.find((entry) => entry.id === `item-path.disc-1.village-of-dali.gunitas-${pathSuffix}`);
    const lootSlot = slots?.find((entry) => entry.slot === slotName && entry.itemId === itemId);
    const requiredSources = new Set([...sourceIds, ...(encounter?.sourceIds ?? []), ...(lootSlot?.sourceIds ?? [])]);
    assert.ok(lootSlot, `${enemyId} ${slotName} ${method} slot is missing`);
    assert.ok(path, `${pathSuffix} path is missing`);
    assert.equal(path.itemId, itemId);
    assert.equal(path.chapterId, "disc-1.village-of-dali");
    assert.equal(path.method, method);
    assert.equal(path.quantity, 1);
    assert.equal(path.availability, "repeatable");
    assert.equal(path.enemyId, enemyId);
    assert.equal(path.enemyLootSlot, slotName);
    assert.deepEqual(path.encounterIds, ["encounter.gunitas-basin.world-map-pool"]);
    assert.equal(path.walkthroughObjectiveIds, undefined);
    assert.ok(item?.sourceIds.includes("gamefaqs-enemy-list-71891"));
    if (method === "drop") {
      assert.match(path.conditions ?? "", /KO defeat/);
      assert.match(path.conditions ?? "", /conditional/);
    }
    for (const sourceId of requiredSources) {
      assert.ok(path.sourceIds.includes(sourceId), `${pathSuffix} is missing ${sourceId}`);
      assert.ok(sources.some((source) => source.id === sourceId), `unknown source ${sourceId}`);
    }
  }
});

test("Evil Forest Dendrobium and Fang [A] have limited-window steal/drop paths", () => {
  const sourceIds = ["gamefaqs-enemy-list-71891", "gamefaqs-evil-forest-71891", "jegged-evil-forest"];
  const expected = [
    ["enemy.dendrobium", "steal", "common", "game-item.eye-drops", "dendrobium-eye-drops-common-steal"],
    ["enemy.dendrobium", "steal", "uncommon", "game-item.tent", "dendrobium-tent-uncommon-steal"],
    ["enemy.dendrobium", "steal", "semi-rare", "game-item.ore", "dendrobium-ore-semi-rare-steal"],
    ["enemy.dendrobium", "drop", "common", "game-item.eye-drops", "dendrobium-eye-drops-common-drop"],
    ["enemy.dendrobium", "drop", "uncommon", "game-item.potion", "dendrobium-potion-uncommon-drop"],
    ["enemy.dendrobium", "drop", "rare", "game-item.phoenix-down", "dendrobium-phoenix-down-rare-drop"],
    ["enemy.fang-a", "steal", "common", "game-item.potion", "fang-a-potion-common-steal"],
    ["enemy.fang-a", "steal", "uncommon", "game-item.phoenix-down", "fang-a-phoenix-down-uncommon-steal"],
    ["enemy.fang-a", "steal", "semi-rare", "game-item.hi-potion", "fang-a-hi-potion-semi-rare-steal"],
    ["enemy.fang-a", "steal", "rare", "game-item.phoenix-pinion", "fang-a-phoenix-pinion-rare-steal"],
    ["enemy.fang-a", "drop", "common", "game-item.eye-drops", "fang-a-eye-drops-common-drop"],
    ["enemy.fang-a", "drop", "uncommon", "game-item.phoenix-down", "fang-a-phoenix-down-uncommon-drop"],
  ];
  const encounter = enemyEncounters.find((entry) => entry.id === "encounter.evil-forest.random-pool");
  const section = walkthroughChapters
    .find((chapter) => chapter.areaId === "disc-1.evil-forest")
    ?.sections.find((entry) => entry.id === "forest-path-monty");
  const step = section?.steps.find((entry) => entry.id === "evil-forest-goblin-loot");

  assert.ok(["enemy.dendrobium", "enemy.fang-a", "enemy.goblin"].every((enemyId) =>
    encounter?.formation.some((entry) => entry.enemyId === enemyId)));
  assert.match(step?.text ?? "", /Dendrobium, Fang \[A\], and Goblin/);
  assert.match(step?.detail ?? "", /party escapes and the forest closes/);
  assert.equal(expected.length, 12);
  assert.equal(itemAcquisitionPaths.filter((entry) =>
    entry.id.startsWith("item-path.disc-1.evil-forest.dendrobium-") ||
    entry.id.startsWith("item-path.disc-1.evil-forest.fang-a-")).length, 12);

  for (const [enemyId, method, slotName, itemId, pathSuffix] of expected) {
    const enemy = enemyRecords.find((entry) => entry.id === enemyId);
    const item = gameItems.find((entry) => entry.id === itemId);
    const slots = method === "steal" ? enemy?.steals : enemy?.drops;
    const lootSlot = slots?.find((entry) => entry.slot === slotName && entry.itemId === itemId);
    const path = itemAcquisitionPaths.find((entry) => entry.id === `item-path.disc-1.evil-forest.${pathSuffix}`);
    assert.ok(lootSlot, `${enemyId} ${slotName} ${method} slot is missing`);
    assert.ok(path, `${pathSuffix} path is missing`);
    assert.equal(path.itemId, itemId);
    assert.equal(path.chapterId, "disc-1.evil-forest");
    assert.equal(path.method, method);
    assert.equal(path.quantity, 1);
    assert.equal(path.availability, "limited-window");
    assert.equal(path.walkthroughObjectiveIds, undefined);
    assert.equal(path.enemyId, enemyId);
    assert.equal(path.enemyLootSlot, slotName);
    assert.deepEqual(path.encounterIds, ["encounter.evil-forest.random-pool"]);
    assert.match(path.conditions ?? "", /chance-based/);
    assert.ok(path.conditions?.includes("before the area closes"));
    assert.ok(item?.sourceIds.includes("gamefaqs-enemy-list-71891"));
    if (method === "drop") {
      assert.match(path.conditions ?? "", /KO victory/);
      assert.match(path.conditions ?? "", /conditional/);
    }
    for (const sourceId of sourceIds) {
      assert.ok(path.sourceIds.includes(sourceId), `${pathSuffix} is missing ${sourceId}`);
      assert.ok(enemy?.sourceIds.includes(sourceId), `${enemyId} is missing ${sourceId}`);
      assert.ok(encounter?.sourceIds.includes(sourceId), `Evil Forest encounter is missing ${sourceId}`);
      assert.ok(section?.sourceIds.includes(sourceId), `Evil Forest walkthrough is missing ${sourceId}`);
      assert.ok(sources.some((source) => source.id === sourceId), `unknown source ${sourceId}`);
    }
    for (const sourceId of new Set([...(encounter?.sourceIds ?? []), ...(lootSlot?.sourceIds ?? [])])) {
      assert.ok(path.sourceIds.includes(sourceId), `${pathSuffix} is missing exact slot provenance ${sourceId}`);
      assert.ok(sources.some((source) => source.id === sourceId), `unknown source ${sourceId}`);
    }
  }
});

test("the forced three-Plant-Spider battle has one-time paths for every listed loot slot", () => {
  const enemyId = "enemy.plant-spider";
  const encounterId = "encounter.evil-forest.escape-plant-spiders";
  const expected = [
    ["steal", "common", "game-item.potion"],
    ["steal", "uncommon", "game-item.ore"],
    ["steal", "semi-rare", "game-item.hi-potion"],
    ["drop", "common", "game-item.potion"],
    ["drop", "uncommon", "game-item.eye-drops"],
    ["drop", "rare", "game-item.potion"],
  ];
  const enemy = enemyRecords.find((entry) => entry.id === enemyId);
  const encounter = enemyEncounters.find((entry) => entry.id === encounterId);
  const section = walkthroughChapters.find((chapter) => chapter.areaId === "disc-1.evil-forest")
    ?.sections.find((entry) => entry.id === "forest-escape-campsite");
  const step = section?.steps.find((entry) => entry.id === "plant-spider-chase");

  assert.equal(encounter?.kind, "fixed");
  assert.deepEqual(encounter?.formation, [{ enemyId, quantity: 3 }]);
  assert.equal(itemAcquisitionPaths.filter((path) => path.enemyId === enemyId).length, expected.length);
  assert.match(step?.detail ?? "", /Common Potion, Uncommon Ore, and Semi-Rare Hi-Potion steals/);
  assert.match(step?.detail ?? "", /Common Potion, Uncommon Eye Drops, and Rare Potion/);
  assert.match(step?.detail ?? "", /drops are chance-based after normal KO defeats/);
  assert.match(step?.detail ?? "", /encounter happens once/);

  for (const [method, slotName, itemId] of expected) {
    const lootTable = method === "steal" ? enemy?.steals : enemy?.drops;
    const slot = lootTable?.find((entry) => entry.slot === slotName && entry.itemId === itemId);
    const path = itemAcquisitionPaths.find((entry) => entry.enemyId === enemyId && entry.method === method && entry.enemyLootSlot === slotName && entry.itemId === itemId);
    const item = gameItems.find((entry) => entry.id === itemId);
    assert.ok(slot, `${enemyId} ${method} ${slotName} slot is present`);
    assert.ok(path, `${enemyId} ${method} ${slotName} path is present`);
    assert.equal(path?.chapterId, "disc-1.evil-forest");
    assert.equal(path?.quantity, 3);
    assert.equal(path?.availability, "one-time-encounter");
    assert.equal(path?.walkthroughObjectiveIds, undefined);
    assert.deepEqual(path?.encounterIds, [encounterId]);
    assert.match(path?.conditions ?? "", /three Plant Spiders/);
    assert.match(path?.conditions ?? "", /chance-based/);
    assert.match(path?.notes ?? "", /not a guaranteed count/);
    assert.match(path?.notes ?? "", /do not add together/);
    if (method === "drop") assert.match(path?.conditions ?? "", /normal KO victories/);
    const requiredSources = new Set([...(enemy?.sourceIds ?? []), ...(encounter?.sourceIds ?? []), ...(slot?.sourceIds ?? [])]);
    assert.ok([...requiredSources].every((sourceId) => path?.sourceIds.includes(sourceId)));
    assert.ok(item?.sourceIds.includes("gamefaqs-enemy-list-71891"));
    assert.ok([...requiredSources].every((sourceId) => sources.some((source) => source.id === sourceId)));
  }
});

test("Evil Forest Goblin loot has limited-window sourced steal/drop paths", () => {
  const sourceIds = ["gamefaqs-enemy-list-71891", "gamefaqs-evil-forest-71891", "jegged-evil-forest", "elitegrindlab-evil-forest"];
  const expected = [
    ["steal", "common", "game-item.potion", "potion-common-steal"],
    ["drop", "common", "game-item.potion", "potion-common-drop"],
    ["drop", "uncommon", "game-item.echo-screen", "echo-screen-uncommon-drop"],
    ["drop", "rare", "game-item.phoenix-down", "phoenix-down-rare-drop"],
  ];
  const goblin = enemyRecords.find((entry) => entry.id === "enemy.goblin");
  const encounter = enemyEncounters.find((entry) => entry.id === "encounter.evil-forest.random-pool");
  const section = walkthroughChapters
    .find((chapter) => chapter.areaId === "disc-1.evil-forest")
    ?.sections.find((entry) => entry.id === "forest-path-monty");
  const step = section?.steps.find((entry) => entry.id === "evil-forest-goblin-loot");

  assert.ok(encounter?.formation.some((entry) => entry.enemyId === "enemy.goblin"));
  assert.equal(itemAcquisitionPaths.filter((entry) => entry.id.startsWith("item-path.disc-1.evil-forest.goblin-")).length, 4);
  assert.match(step?.text ?? "", /Dendrobium, Fang \[A\], and Goblin/);
  assert.match(step?.detail ?? "", /forest closes/);

  for (const [method, slotName, itemId, suffix] of expected) {
    const item = gameItems.find((entry) => entry.id === itemId);
    const slots = method === "steal" ? goblin?.steals : goblin?.drops;
    const lootSlot = slots?.find((entry) => entry.slot === slotName && entry.itemId === itemId);
    const path = itemAcquisitionPaths.find((entry) => entry.id === `item-path.disc-1.evil-forest.goblin-${suffix}`);
    assert.ok(lootSlot);
    assert.ok(path, `Evil Forest Goblin ${method} ${slotName} path is missing`);
    assert.equal(path.itemId, itemId);
    assert.equal(path.chapterId, "disc-1.evil-forest");
    assert.equal(path.method, method);
    assert.equal(path.availability, "limited-window");
    assert.equal(path.walkthroughObjectiveIds, undefined);
    assert.equal(path.enemyId, "enemy.goblin");
    assert.equal(path.enemyLootSlot, slotName);
    assert.deepEqual(path.encounterIds, ["encounter.evil-forest.random-pool"]);
    assert.match(path.conditions ?? "", /chance-based/);
    assert.ok(path.conditions?.includes("before the area closes"));
    assert.ok(item?.sourceIds.includes("gamefaqs-enemy-list-71891"));
    if (method === "drop") {
      assert.match(path.conditions ?? "", /KO victory/);
      assert.match(path.conditions ?? "", /conditional/);
    }
    for (const sourceId of sourceIds) {
      assert.ok(path.sourceIds.includes(sourceId), `Evil Forest Goblin path is missing ${sourceId}`);
      assert.ok(goblin?.sourceIds.includes(sourceId), `Goblin record is missing ${sourceId}`);
      assert.ok(encounter?.sourceIds.includes(sourceId), `Evil Forest encounter is missing ${sourceId}`);
      assert.ok(section?.sourceIds.includes(sourceId), `Evil Forest walkthrough is missing ${sourceId}`);
      assert.ok(sources.some((source) => source.id === sourceId), `unknown source ${sourceId}`);
    }
    for (const sourceId of new Set([...(goblin?.sourceIds ?? []), ...(encounter?.sourceIds ?? []), ...(lootSlot?.sourceIds ?? [])])) {
      assert.ok(path.sourceIds.includes(sourceId), `Evil Forest Goblin path is missing exact slot provenance ${sourceId}`);
      assert.ok(sources.some((source) => source.id === sourceId), `unknown source ${sourceId}`);
    }
  }
});

test("Gizamaluke's Grotto loot paths separate the random pool from fixed Type A pairs", () => {
  const sourceIds = ["gamefaqs-enemy-list-71891", "gamefaqs-journey-to-burmecia-71891", "jegged-gizamaluke"];
  const expected = [
    ["enemy.hornet", "steal", "common", "game-item.potion", "hornet-potion-common-steal"],
    ["enemy.hornet", "drop", "common", "game-item.potion", "hornet-potion-common-drop"],
    ["enemy.hornet", "drop", "rare", "game-item.ether", "hornet-ether-rare-drop"],
    ["enemy.lamia", "steal", "common", "game-item.ore", "lamia-ore-common-steal"],
    ["enemy.lamia", "steal", "uncommon", "game-item.phoenix-down", "lamia-phoenix-down-uncommon-steal"],
    ["enemy.lamia", "drop", "always", "game-item.potion", "lamia-potion-always-drop"],
    ["enemy.lamia", "drop", "common", "game-item.phoenix-down", "lamia-phoenix-down-common-drop"],
    ["enemy.lamia", "drop", "uncommon", "game-item.ether", "lamia-ether-uncommon-drop"],
    ["enemy.skeleton", "steal", "common", "game-item.ore", "skeleton-ore-common-steal"],
    ["enemy.skeleton", "steal", "uncommon", "game-item.hi-potion", "skeleton-hi-potion-uncommon-steal"],
    ["enemy.skeleton", "steal", "rare", "game-item.ether", "skeleton-ether-rare-steal"],
    ["enemy.skeleton", "drop", "common", "game-item.potion", "skeleton-potion-common-drop"],
    ["enemy.skeleton", "drop", "uncommon", "game-item.phoenix-down", "skeleton-phoenix-down-uncommon-drop"],
    ["enemy.type-a", "steal", "common", "game-item.phoenix-down", "type-a-phoenix-down-common-steal"],
    ["enemy.type-a", "steal", "uncommon", "game-item.tent", "type-a-tent-uncommon-steal"],
    ["enemy.type-a", "drop", "common", "game-item.potion", "type-a-potion-common-drop"],
    ["enemy.type-a", "drop", "uncommon", "game-item.phoenix-down", "type-a-phoenix-down-uncommon-drop"],
    ["enemy.type-a", "drop", "rare", "game-item.ether", "type-a-ether-rare-drop"],
  ];
  const poolId = "encounter.gizamaluke-grotto.random-pool";
  const pairEncounters = [
    { id: "encounter.gizamaluke-grotto.type-a-first-pair", slug: "first-pair", label: "first scripted Type A pair" },
    { id: "encounter.gizamaluke-grotto.type-a-second-pair", slug: "second-pair", label: "second scripted Type A pair" },
  ];
  const encounterIds = [poolId, ...pairEncounters.map((entry) => entry.id)];
  const pool = enemyEncounters.find((entry) => entry.id === poolId);
  const pairs = pairEncounters.map((expectedPair) => enemyEncounters.find((entry) => entry.id === expectedPair.id));
  const typeA = enemyRecords.find((entry) => entry.id === "enemy.type-a");
  const section = walkthroughChapters
    .find((chapter) => chapter.areaId === "disc-1.journey-to-burmecia")
    ?.sections.find((entry) => entry.id === "journey-grotto-bells");
  const step = section?.steps.find((entry) => entry.id === "journey-grotto-regular-enemy-loot");
  const grottoLootPaths = itemAcquisitionPaths.filter((path) => path.encounterIds?.some((id) => encounterIds.includes(id)));
  const poolLootPaths = itemAcquisitionPaths.filter((path) => path.encounterIds?.includes(poolId));
  const fixedPairLootPaths = itemAcquisitionPaths.filter((path) => pairEncounters.some((pair) => path.encounterIds?.includes(pair.id)));

  assert.deepEqual(pool?.formation.map((entry) => entry.enemyId), ["enemy.hornet", "enemy.lamia", "enemy.skeleton"]);
  assert.deepEqual(typeA?.encounterIds, [
    "encounter.gizamaluke-grotto.type-a-first-pair",
    "encounter.gizamaluke-grotto.type-a-second-pair",
    "encounter.burmecia.type-a-pair",
  ]);
  assert.ok(pairs.every((entry) => entry?.kind === "fixed" && entry.formation.some((member) => member.enemyId === "enemy.type-a" && member.quantity === 2)));
  assert.match(step?.text ?? "", /Lamia's Always Potion is guaranteed on a KO/);
  assert.match(step?.text ?? "", /all Grotto drops require KO victories/);
  assert.match(step?.detail ?? "", /Type A item routes are linked to each fixed pair separately/);
  assert.match(step?.detail ?? "", /No random formation or encounter rate is inferred/);
  assert.equal(expected.length, 18);
  assert.equal(poolLootPaths.length, 13);
  assert.equal(fixedPairLootPaths.length, 10);
  assert.equal(grottoLootPaths.length, 23);

  for (const [enemyId, method, slotName, itemId, baseSuffix] of expected) {
    const enemy = enemyRecords.find((entry) => entry.id === enemyId);
    const item = gameItems.find((entry) => entry.id === itemId);
    const slots = method === "steal" ? enemy?.steals : enemy?.drops;
    const lootSlot = slots?.find((entry) => entry.slot === slotName && entry.itemId === itemId);
    assert.ok(lootSlot, `${enemyId} ${slotName} ${method} slot is missing`);
    assert.ok(item?.sourceIds.includes("gamefaqs-enemy-list-71891"));

    const isFixedPair = enemyId === "enemy.type-a";
    const linkedPairs = isFixedPair ? pairEncounters : [{ id: poolId, slug: "", label: "Grotto random pool" }];
    for (const pair of linkedPairs) {
      const pathSuffix = isFixedPair ? `type-a-${pair.slug}-${baseSuffix.slice("type-a-".length)}` : baseSuffix;
      const path = itemAcquisitionPaths.find((entry) => entry.id === `item-path.disc-1.journey-to-burmecia.grotto-${pathSuffix}`);
      const encounter = enemyEncounters.find((entry) => entry.id === pair.id);
      assert.ok(path, `${pathSuffix} path is missing`);
      assert.equal(path.itemId, itemId);
      assert.equal(path.chapterId, "disc-1.journey-to-burmecia");
      assert.equal(path.method, method);
      assert.equal(path.quantity, isFixedPair ? 2 : 1);
      assert.equal(path.availability, isFixedPair ? "one-time-encounter" : "repeatable");
      assert.equal(path.enemyId, enemyId);
      assert.equal(path.enemyLootSlot, slotName);
      assert.deepEqual(path.encounterIds, [pair.id]);
      assert.equal(path.walkthroughObjectiveIds, undefined);
      if (method === "steal") {
        assert.match(path.conditions ?? "", /chance-based/);
        assert.match(path.conditions ?? "", /not guaranteed/);
      } else {
        assert.match(path.conditions ?? "", /normal KO victory/);
        if (slotName === "always") {
          assert.match(path.conditions ?? "", /Always drop slot yields/);
          assert.doesNotMatch(path.conditions ?? "", /conditional/);
        } else {
          assert.match(path.conditions ?? "", /chance-based/);
          assert.match(path.conditions ?? "", /conditional/);
        }
      }
      if (isFixedPair) {
        assert.match(path.conditions ?? "", new RegExp(pair.label));
        assert.match(path.notes ?? "", /two.*loot opportunity/);
      }
      for (const sourceId of new Set([
        ...sourceIds,
        ...(enemy?.sourceIds ?? []),
        ...(encounter?.sourceIds ?? []),
        ...(lootSlot?.sourceIds ?? []),
      ])) {
        assert.ok(path.sourceIds.includes(sourceId), `${pathSuffix} is missing ${sourceId}`);
        assert.ok(sources.some((source) => source.id === sourceId), `unknown source ${sourceId}`);
      }
    }
  }
});

test("Burmecia's fixed Type A pair loot paths link exact slots to both enemies", () => {
  const expected = [
    { itemId: "game-item.phoenix-down", method: "steal", slot: "common", pathId: "item-path.disc-1.burmecia.type-a-pair-phoenix-down-common-steal" },
    { itemId: "game-item.tent", method: "steal", slot: "uncommon", pathId: "item-path.disc-1.burmecia.type-a-pair-tent-uncommon-steal" },
    { itemId: "game-item.potion", method: "drop", slot: "common", pathId: "item-path.disc-1.burmecia.type-a-pair-potion-common-drop" },
    { itemId: "game-item.phoenix-down", method: "drop", slot: "uncommon", pathId: "item-path.disc-1.burmecia.type-a-pair-phoenix-down-uncommon-drop" },
    { itemId: "game-item.ether", method: "drop", slot: "rare", pathId: "item-path.disc-1.burmecia.type-a-pair-ether-rare-drop" },
  ];
  const enemyId = "enemy.type-a";
  const encounterId = "encounter.burmecia.type-a-pair";
  const enemy = enemyRecords.find((entry) => entry.id === enemyId);
  const encounter = enemyEncounters.find((entry) => entry.id === encounterId);
  const section = walkthroughChapters.find((chapter) => chapter.areaId === "disc-1.burmecia")
    ?.sections.find((entry) => entry.id === "burmecia-lower-streets");
  const step = section?.steps.find((entry) => entry.id === "burmecia-type-a-pair-loot");
  const paths = itemAcquisitionPaths.filter((entry) => entry.encounterIds?.includes(encounterId));

  assert.equal(encounter?.kind, "fixed");
  assert.deepEqual(encounter?.formation, [{ enemyId, quantity: 2 }]);
  assert.ok(enemy?.encounterIds.includes(encounterId));
  assert.equal(paths.length, expected.length);
  assert.match(step?.text ?? "", /Common Phoenix Down and Uncommon Tent steals/);
  assert.match(step?.text ?? "", /either attempt can fail/);

  for (const item of expected) {
    const path = itemAcquisitionPaths.find((entry) => entry.id === item.pathId);
    const slots = item.method === "steal" ? enemy?.steals : enemy?.drops;
    const lootSlot = slots?.find((entry) => entry.itemId === item.itemId && entry.slot === item.slot);
    const catalogItem = gameItems.find((entry) => entry.id === item.itemId);
    const requiredSources = new Set([...(encounter?.sourceIds ?? []), ...(lootSlot?.sourceIds ?? [])]);

    assert.ok(path, `${item.pathId} exists`);
    assert.equal(path?.itemId, item.itemId);
    assert.equal(path?.method, item.method);
    assert.equal(path?.quantity, 2);
    assert.equal(path?.availability, "one-time-encounter");
    assert.equal(path?.enemyId, enemyId);
    assert.equal(path?.enemyLootSlot, item.slot);
    assert.deepEqual(path?.encounterIds, [encounterId]);
    assert.ok(path?.conditions?.includes("at most two"));
    if (item.method === "steal") {
      assert.ok(path?.conditions?.includes("chance-based"));
      assert.ok(path?.conditions?.includes("can fail"));
    } else {
      assert.ok(path?.conditions?.includes("normal KO victories"));
      assert.ok(path?.conditions?.includes("conditional"));
    }
    assert.ok(path?.notes?.includes("two per-enemy slot opportunities"));
    assert.ok(path?.notes?.includes("separate from the two Type A pairs in Gizamaluke's Grotto"));
    assert.ok([...requiredSources].every((sourceId) => path?.sourceIds.includes(sourceId)), `${item.pathId} preserves encounter and slot sources`);
    assert.ok([...requiredSources].every((sourceId) => catalogItem?.sourceIds.includes(sourceId)), `${item.itemId} includes acquisition provenance`);
    assert.ok([...requiredSources].every((sourceId) => section?.sourceIds.includes(sourceId)), `${section?.id} includes acquisition provenance`);
    assert.ok([...requiredSources].every((sourceId) => sources.some((source) => source.id === sourceId)), `${item.pathId} references known sources`);
  }
});

test("Burmecia's three Mimic chests link their loot slots to separate optional encounters", () => {
  const chests = [
    { slug: "suburb-balcony", encounterId: "encounter.burmecia.suburb.mimic-chest-1" },
    { slug: "suburb-stairwell", encounterId: "encounter.burmecia.suburb.mimic-chest-2" },
    { slug: "uptown", encounterId: "encounter.burmecia.uptown.mimic-chest" },
  ];
  const lootSlots = [
    { id: "steal-hi-potion", itemId: "game-item.hi-potion", method: "steal", slot: "common" },
    { id: "steal-antidote", itemId: "game-item.antidote", method: "steal", slot: "uncommon" },
    { id: "drop-ether-always", itemId: "game-item.ether", method: "drop", slot: "always" },
    { id: "drop-hi-potion-common", itemId: "game-item.hi-potion", method: "drop", slot: "common" },
    { id: "drop-phoenix-down-uncommon", itemId: "game-item.phoenix-down", method: "drop", slot: "uncommon" },
    { id: "drop-ether-rare", itemId: "game-item.ether", method: "drop", slot: "rare" },
  ];
  const enemyId = "enemy.mimic";
  const enemy = enemyRecords.find((entry) => entry.id === enemyId);
  const section = walkthroughChapters.find((chapter) => chapter.areaId === "disc-1.burmecia")
    ?.sections.find((entry) => entry.id === "burmecia-lower-streets");
  const step = section?.steps.find((entry) => entry.id === "burmecia-mimic-chest-loot");
  const expectedStepSources = [
    "gamefaqs-burmecia-71891", "jegged-burmecia", "gamerguides-burmecia", "elitegrindlab-burmecia",
    "gamefaqs-enemy-list-71891", "drslice-mimic", "opatil-drop-list", "megane-kangaroo-disc4-burmecia-recovery",
  ];

  assert.equal(step?.kind, "optional");
  assert.match(step?.text ?? "", /Common Hi-Potion and Uncommon Antidote/);
  assert.match(step?.text ?? "", /either steal can fail/);
  assert.match(step?.detail ?? "", /not requirements for the Burmecia treasure-sweep checklist/);
  assert.ok(expectedStepSources.every((sourceId) => section?.sourceIds.includes(sourceId)));

  for (const chest of chests) {
    const encounter = enemyEncounters.find((entry) => entry.id === chest.encounterId);
    const paths = itemAcquisitionPaths.filter((entry) => entry.encounterIds?.includes(chest.encounterId));

    assert.equal(encounter?.kind, "fixed");
    assert.deepEqual(encounter?.formation, [{ enemyId, quantity: 1 }]);
    assert.ok(enemy?.encounterIds.includes(chest.encounterId));
    assert.equal(paths.length, lootSlots.length);

    for (const expected of lootSlots) {
      const pathId = `item-path.disc-1.burmecia.mimic-${chest.slug}.${expected.id}`;
      const path = itemAcquisitionPaths.find((entry) => entry.id === pathId);
      const slotRecord = (expected.method === "steal" ? enemy?.steals : enemy?.drops)
        ?.find((entry) => entry.itemId === expected.itemId && entry.slot === expected.slot);
      const catalogItem = gameItems.find((entry) => entry.id === expected.itemId);
      const expectedSources = new Set([
        ...(enemy?.sourceIds ?? []).filter((id) => id !== "opatil-steal-list" && id !== "opatil-drop-list"), ...(encounter?.sourceIds ?? []), ...(slotRecord?.sourceIds ?? []),
        "drslice-mimic", ...(expected.method === "drop" ? ["opatil-drop-list"] : []),
      ]);

      assert.ok(path, `${pathId} exists`);
      assert.equal(path?.itemId, expected.itemId);
      assert.equal(path?.method, expected.method);
      assert.equal(path?.chapterId, "disc-1.burmecia");
      assert.equal(path?.quantity, 1);
      assert.equal(path?.availability, "one-time-encounter");
      assert.equal(path?.enemyId, enemyId);
      assert.equal(path?.enemyLootSlot, expected.slot);
      assert.deepEqual(path?.encounterIds, [chest.encounterId]);
      assert.equal(path?.walkthroughObjectiveIds, undefined);
      assert.match(path?.notes ?? "", /same encounter if its chest was left unopened earlier/);
      if (expected.method === "steal") {
        assert.match(path?.conditions ?? "", /chance-based and can fail/);
      } else {
        assert.match(path?.conditions ?? "", /KO defeat/);
        if (expected.slot === "always") {
          assert.match(path?.conditions ?? "", /Always drop slot yields Ether/);
          assert.doesNotMatch(path?.conditions ?? "", /conditional/);
        } else {
          assert.match(path?.conditions ?? "", /chance-based and conditional/);
        }
      }
      assert.ok(catalogItem?.sourceIds.includes("gamefaqs-enemy-list-71891"));
      assert.ok([...expectedSources].every((sourceId) => path?.sourceIds.includes(sourceId)), `${pathId} includes enemy, encounter, and slot provenance`);
      assert.ok([...expectedSources].every((sourceId) => sources.some((source) => source.id === sourceId)), `${pathId} references known sources`);
    }
  }
});

test("Burmecia's city-pool enemies have repeatable loot paths with the Magic Vice dispute retained", () => {
  const sourceIds = ["gamefaqs-enemy-list-71891", "gamefaqs-burmecia-71891", "jegged-burmecia"];
  const expected = [
    ["enemy.basilisk", "steal", "common", "game-item.soft", "basilisk-soft-common-steal"],
    ["enemy.basilisk", "steal", "uncommon", "game-item.hi-potion", "basilisk-hi-potion-uncommon-steal"],
    ["enemy.basilisk", "drop", "always", "game-item.potion", "basilisk-potion-always-drop"],
    ["enemy.basilisk", "drop", "common", "game-item.soft", "basilisk-soft-common-drop"],
    ["enemy.basilisk", "drop", "uncommon", "game-item.hi-potion", "basilisk-hi-potion-uncommon-drop"],
    ["enemy.basilisk", "drop", "rare", "game-item.soft", "basilisk-soft-rare-drop"],
    ["enemy.ironite", "steal", "common", "game-item.hi-potion", "ironite-hi-potion-common-steal"],
    ["enemy.ironite", "steal", "uncommon", "game-item.soft", "ironite-soft-uncommon-steal"],
    ["enemy.ironite", "drop", "always", "game-item.hi-potion", "ironite-hi-potion-always-drop"],
    ["enemy.ironite", "drop", "common", "game-item.phoenix-down", "ironite-phoenix-down-common-drop"],
    ["enemy.ironite", "drop", "uncommon", "game-item.soft", "ironite-soft-uncommon-drop"],
    ["enemy.ironite", "drop", "rare", "game-item.ether", "ironite-ether-rare-drop"],
    ["enemy.magic-vice", "steal", "common", "game-item.echo-screen", "magic-vice-echo-screen-common-steal"],
    ["enemy.magic-vice", "steal", "uncommon", "game-item.ether", "magic-vice-ether-uncommon-steal"],
    ["enemy.magic-vice", "steal", "semi-rare", "game-item.ether", "magic-vice-ether-semi-rare-steal"],
    ["enemy.magic-vice", "steal", "rare", "game-item.ether", "magic-vice-ether-rare-steal"],
    ["enemy.magic-vice", "drop", "common", "game-item.ether", "magic-vice-ether-common-drop"],
  ];
  const encounter = enemyEncounters.find((entry) => entry.id === "encounter.burmecia.city-random-pool");
  const section = walkthroughChapters.find((chapter) => chapter.areaId === "disc-1.burmecia")
    ?.sections.find((entry) => entry.id === "burmecia-lower-streets");
  const step = section?.steps.find((entry) => entry.id === "burmecia-city-regular-enemy-loot");

  assert.equal(expected.length, 17);
  assert.ok(["enemy.basilisk", "enemy.ironite", "enemy.magic-vice"].every((enemyId) =>
    encounter?.formation.some((entry) => entry.enemyId === enemyId && entry.quantity === null)));
  assert.match(step?.text ?? "", /defeat enemies with KO for their drop slots/);
  assert.match(step?.detail ?? "", /all 17 item-bearing steal and drop slots/);
  assert.match(step?.detail ?? "", /Magic Vice Common steal route follows the GameFAQs Enemy List and Jegged table/);
  assert.equal(step?.objectiveIds, undefined);

  for (const [enemyId, method, slotName, itemId, pathSuffix] of expected) {
    const enemy = enemyRecords.find((entry) => entry.id === enemyId);
    const item = gameItems.find((entry) => entry.id === itemId);
    const slots = method === "steal" ? enemy?.steals : enemy?.drops;
    const path = itemAcquisitionPaths.find((entry) => entry.id === `item-path.disc-1.burmecia.city-${pathSuffix}`);
    assert.ok(slots?.some((entry) => entry.slot === slotName && entry.itemId === itemId), `${enemyId} ${slotName} ${method} slot is missing`);
    assert.ok(path, `${pathSuffix} path is missing`);
    assert.equal(path.itemId, itemId);
    assert.equal(path.chapterId, "disc-1.burmecia");
    assert.equal(path.method, method);
    assert.equal(path.quantity, 1);
    assert.equal(path.availability, "repeatable");
    assert.equal(path.walkthroughObjectiveIds, undefined);
    assert.ok(item?.sourceIds.includes("gamefaqs-enemy-list-71891"));
    if (method === "drop") {
      assert.match(path.conditions ?? "", /KO victory/);
      if (slotName === "always") {
        assert.match(path.conditions ?? "", /Always drop slot yields/);
        assert.doesNotMatch(path.conditions ?? "", /conditional/);
      } else {
        assert.match(path.conditions ?? "", /conditional/);
      }
    }
    if (enemyId === "enemy.magic-vice" && slotName === "common" && method === "steal") {
      assert.match(path.notes ?? "", /GameFAQs and Jegged list Echo Screen.*EliteGrindLab lists Eye Drops/);
      assert.ok(path.sourceIds.includes("elitegrindlab-burmecia"));
    }
    for (const sourceId of sourceIds) {
      assert.ok(path.sourceIds.includes(sourceId), `${pathSuffix} is missing ${sourceId}`);
      assert.ok(enemy?.sourceIds.includes(sourceId), `${enemyId} is missing ${sourceId}`);
      assert.ok(encounter?.sourceIds.includes(sourceId), `Burmecia city encounter is missing ${sourceId}`);
      assert.ok(section?.sourceIds.includes(sourceId), `Burmecia walkthrough is missing ${sourceId}`);
      assert.ok(sources.some((source) => source.id === sourceId), `unknown source ${sourceId}`);
    }
  }
});

test("Burmecia's fixed Type A pair has separate one-time loot opportunities", () => {
  const sourceIds = ["gamefaqs-enemy-list-71891", "gamefaqs-burmecia-71891", "jegged-burmecia"];
  const expected = [
    ["steal", "common", "game-item.phoenix-down", "phoenix-down-common-steal"],
    ["steal", "uncommon", "game-item.tent", "tent-uncommon-steal"],
    ["drop", "common", "game-item.potion", "potion-common-drop"],
    ["drop", "uncommon", "game-item.phoenix-down", "phoenix-down-uncommon-drop"],
    ["drop", "rare", "game-item.ether", "ether-rare-drop"],
  ];
  const encounter = enemyEncounters.find((entry) => entry.id === "encounter.burmecia.type-a-pair");
  const enemy = enemyRecords.find((entry) => entry.id === "enemy.type-a");
  const section = walkthroughChapters.find((chapter) => chapter.areaId === "disc-1.burmecia")
    ?.sections.find((entry) => entry.id === "burmecia-lower-streets");
  const step = section?.steps.find((entry) => entry.id === "burmecia-type-a-pair-loot");

  assert.equal(expected.length, 5);
  assert.equal(encounter?.kind, "fixed");
  assert.ok(encounter?.formation.some((member) => member.enemyId === "enemy.type-a" && member.quantity === 2));
  assert.match(step?.text ?? "", /try each enemy's Common Phoenix Down and Uncommon Tent steals/);
  assert.match(step?.text ?? "", /either attempt can fail/);
  assert.match(step?.detail ?? "", /each listed slot has two per-enemy opportunities/);
  assert.match(step?.detail ?? "", /separate from the two fixed Type A pairs in Gizamaluke's Grotto/);
  assert.equal(step?.objectiveIds, undefined);

  for (const [method, slotName, itemId, pathSuffix] of expected) {
    const slots = method === "steal" ? enemy?.steals : enemy?.drops;
    const path = itemAcquisitionPaths.find((entry) => entry.id === `item-path.disc-1.burmecia.type-a-pair-${pathSuffix}`);
    assert.ok(slots?.some((slot) => slot.slot === slotName && slot.itemId === itemId), `${slotName} ${method} slot is missing`);
    assert.ok(path, `${pathSuffix} path is missing`);
    assert.equal(path.itemId, itemId);
    assert.equal(path.chapterId, "disc-1.burmecia");
    assert.equal(path.method, method);
    assert.equal(path.quantity, 2);
    assert.equal(path.availability, "one-time-encounter");
    assert.equal(path.walkthroughObjectiveIds, undefined);
    assert.match(path.notes ?? "", /two per-enemy slot opportunities/);
    assert.ok(gameItems.find((item) => item.id === itemId)?.sourceIds.includes("gamefaqs-enemy-list-71891"));
    if (method === "drop") {
      assert.match(path.conditions ?? "", /KO victories/);
      assert.match(path.conditions ?? "", /slot is conditional/);
    }
    for (const sourceId of sourceIds) {
      assert.ok(path.sourceIds.includes(sourceId), `${pathSuffix} is missing ${sourceId}`);
      assert.ok(enemy?.sourceIds.includes(sourceId), `Type A is missing ${sourceId}`);
      assert.ok(encounter?.sourceIds.includes(sourceId), `Burmecia Type A encounter is missing ${sourceId}`);
      assert.ok(section?.sourceIds.includes(sourceId), `Burmecia walkthrough is missing ${sourceId}`);
      assert.ok(sources.some((source) => source.id === sourceId), `unknown source ${sourceId}`);
    }
  }
});

test("Burmecia/Cleyra world-map enemies have repeatable paths for all item-bearing loot slots", () => {
  const sourceIds = [
    "gamefaqs-enemy-list-71891",
    "gamefaqs-journey-to-burmecia-71891",
    "jegged-gizamaluke",
    "cavesofnarshe-enemies",
    "elitegrindlab-burmecia",
  ];
  const expected = [
    ["enemy.lizard-man", "steal", "common", "game-item.ore"],
    ["enemy.lizard-man", "steal", "uncommon", "game-item.tent"],
    ["enemy.lizard-man", "drop", "common", "game-item.ore"],
    ["enemy.lizard-man", "drop", "uncommon", "game-item.phoenix-down"],
    ["enemy.lizard-man", "drop", "rare", "game-item.ether"],
    ["enemy.nymph", "steal", "common", "game-item.echo-screen"],
    ["enemy.nymph", "steal", "uncommon", "game-item.ore"],
    ["enemy.nymph", "steal", "semi-rare", "game-item.hi-potion"],
    ["enemy.nymph", "steal", "rare", "game-item.phoenix-pinion"],
    ["enemy.nymph", "drop", "common", "game-item.potion"],
    ["enemy.nymph", "drop", "uncommon", "game-item.annoyntment"],
    ["enemy.nymph", "drop", "rare", "game-item.ether"],
    ["enemy.sand-scorpion", "steal", "common", "game-item.ore"],
    ["enemy.sand-scorpion", "steal", "uncommon", "game-item.antidote"],
    ["enemy.sand-scorpion", "steal", "rare", "game-item.ether"],
    ["enemy.sand-scorpion", "drop", "always", "game-item.potion"],
    ["enemy.sand-scorpion", "drop", "common", "game-item.annoyntment"],
    ["enemy.sand-scorpion", "drop", "uncommon", "game-item.hi-potion"],
    ["enemy.sand-scorpion", "drop", "rare", "game-item.hi-potion"],
    ["enemy.skeleton", "steal", "common", "game-item.ore"],
    ["enemy.skeleton", "steal", "uncommon", "game-item.hi-potion"],
    ["enemy.skeleton", "steal", "rare", "game-item.ether"],
    ["enemy.skeleton", "drop", "common", "game-item.potion"],
    ["enemy.skeleton", "drop", "uncommon", "game-item.phoenix-down"],
    ["enemy.yeti", "steal", "common", "game-item.eye-drops"],
    ["enemy.yeti", "steal", "uncommon", "game-item.ore"],
    ["enemy.yeti", "steal", "semi-rare", "game-item.hi-potion"],
    ["enemy.yeti", "drop", "common", "game-item.potion"],
    ["enemy.yeti", "drop", "uncommon", "game-item.eye-drops"],
    ["enemy.yeti", "drop", "rare", "game-item.ether"],
  ];
  const encounter = enemyEncounters.find((entry) => entry.id === "encounter.burmecia-region.world-map-pool");
  const section = walkthroughChapters.find((chapter) => chapter.areaId === "disc-1.journey-to-burmecia")
    ?.sections.find((entry) => entry.id === "journey-daines-horse-basin-detours");
  const step = section?.steps.find((entry) => entry.id === "journey-burmecia-region-enemy-loot");

  assert.equal(expected.length, 30);
  assert.match(step?.text ?? "", /KO enemies if pursuing drops/);
  assert.match(step?.detail ?? "", /Only an enemy's Always item drop is guaranteed on a KO victory/);
  assert.match(step?.detail ?? "", /These optional loot chances are not completion objectives/);
  assert.equal(step?.objectiveIds, undefined);

  for (const [enemyId, method, slotName, itemId] of expected) {
    const enemy = enemyRecords.find((entry) => entry.id === enemyId);
    const item = gameItems.find((entry) => entry.id === itemId);
    const slots = method === "steal" ? enemy?.steals : enemy?.drops;
    const suffix = `${enemyId.replace("enemy.", "")}-${itemId.replace("game-item.", "")}-${slotName}-${method}`;
    const path = itemAcquisitionPaths.find((entry) => entry.id === `item-path.disc-1.journey-to-burmecia.region-${suffix}`);
    assert.ok(slots?.some((entry) => entry.slot === slotName && entry.itemId === itemId), `${enemyId} ${slotName} ${method} slot missing`);
    assert.ok(enemy?.encounterIds.includes("encounter.burmecia-region.world-map-pool"));
    assert.ok(path, `${suffix} item route missing`);
    assert.equal(path.itemId, itemId);
    assert.equal(path.chapterId, "disc-1.journey-to-burmecia");
    assert.equal(path.method, method);
    assert.equal(path.enemyId, enemyId);
    assert.equal(path.enemyLootSlot, slotName);
    assert.deepEqual(path.encounterIds, ["encounter.burmecia-region.world-map-pool"]);
    assert.equal(path.quantity, 1);
    assert.equal(path.availability, "repeatable");
    assert.equal(path.walkthroughObjectiveIds, undefined);
    assert.match(path.notes ?? "", /exact world-map tile/);
    assert.ok(item?.sourceIds.includes("gamefaqs-enemy-list-71891"));
    if (method === "drop") {
      assert.match(path.conditions ?? "", /KO victory/);
      if (slotName === "always") {
        assert.match(path.conditions ?? "", /Always drop slot yields/);
        assert.doesNotMatch(path.conditions ?? "", /conditional/);
      } else {
        assert.match(path.conditions ?? "", /conditional/);
      }
    } else {
      assert.match(path.conditions ?? "", /success is not guaranteed/);
    }
    for (const sourceId of sourceIds) {
      assert.ok(path.sourceIds.includes(sourceId), `${suffix} is missing ${sourceId}`);
      assert.ok(enemy?.sourceIds.includes(sourceId), `${enemyId} is missing ${sourceId}`);
      assert.ok(encounter?.sourceIds.includes(sourceId), `regional pool is missing ${sourceId}`);
      assert.ok(section?.sourceIds.includes(sourceId), `regional walkthrough is missing ${sourceId}`);
      assert.ok(sources.some((source) => source.id === sourceId), `unknown source ${sourceId}`);
    }
  }
});

test("Cactuar, Adamantoise, Catoblepas, and Jabberwock loot paths link exact slots and documented encounter pools", () => {
  const cactuarEncounterIds = ["encounter.outer-continent.dirt-pool", "encounter.forgotten-continent.blairsurpass-dirt-pool", "encounter.forgotten-continent.pilkiras-island-dirt-pool", "encounter.forgotten-continent.seaways-dirt-pool", "encounter.forgotten-continent.seaways-sunrise-dirt-pool", "encounter.forgotten-continent.gusty-valley-sunrise-dirt-pool", "encounter.return-to-gaia.outer-continent-world-map"];
  const adamantoiseEncounterIds = ["encounter.forgotten-continent.blairsurpass-marsh-pool", "encounter.forgotten-continent.seaways-sunrise-dirt-pool", "encounter.return-to-gaia.mist-continent-world-map", "encounter.return-to-gaia.forgotten-continent-world-map"];
  const catoblepasEncounterIds = [
    "encounter.forgotten-continent.yuanshao-peninsula-dirt-pool", "encounter.forgotten-continent.yuanshao-peninsula-mountain-pool",
    "encounter.forgotten-continent.hadris-basin-dirt-pool", "encounter.forgotten-continent.blairsurpass-dirt-pool",
    "encounter.forgotten-continent.blairsurpass-mountain-pool", "encounter.forgotten-continent.pilkiras-island-dirt-pool",
    "encounter.forgotten-continent.pilkiras-island-mountain-pool", "encounter.forgotten-continent.seaways-dirt-pool",
    "encounter.forgotten-continent.seaways-sunrise-dirt-pool", "encounter.forgotten-continent.seaways-mountain-pool",
    "encounter.forgotten-continent.gusty-valley-dirt-pool", "encounter.forgotten-continent.gusty-valley-sunrise-dirt-pool",
    "encounter.forgotten-continent.gusty-valley-mountain-pool",
  ];
  const jabberwockEncounterIds = [
    "encounter.forgotten-continent.yuanshao-peninsula-dirt-pool", "encounter.forgotten-continent.hadris-basin-dirt-pool",
    "encounter.forgotten-continent.blairsurpass-dirt-pool", "encounter.forgotten-continent.pilkiras-island-dirt-pool",
    "encounter.forgotten-continent.seaways-dirt-pool", "encounter.return-to-gaia.forgotten-continent-world-map",
  ];
  const expected = [
    ["enemy.cactuar", "steal", "common", "game-item.phoenix-down", "item-path.disc-2.outer-continent.cactuar-phoenix-down-common-steal", cactuarEncounterIds, ["gamefaqs-enemy-list-71891", "gamefaqs-monster-list-20490", "jegged-world-map-cactuar"]],
    ["enemy.cactuar", "steal", "uncommon", "game-item.tent", "item-path.disc-2.outer-continent.cactuar-tent-uncommon-steal", cactuarEncounterIds, ["gamefaqs-enemy-list-71891", "gamefaqs-monster-list-20490", "jegged-world-map-cactuar"]],
    ["enemy.cactuar", "steal", "rare", "game-item.ether", "item-path.disc-2.outer-continent.cactuar-ether-rare-steal", cactuarEncounterIds, ["gamefaqs-enemy-list-71891", "gamefaqs-monster-list-20490", "jegged-world-map-cactuar"]],
    ["enemy.cactuar", "drop", "always", "game-item.hi-potion", "item-path.disc-2.outer-continent.cactuar-hi-potion-always-drop", cactuarEncounterIds, ["gamefaqs-enemy-list-71891", "gamefaqs-monster-list-20490", "jegged-world-map-cactuar"]],
    ["enemy.cactuar", "drop", "common", "game-item.phoenix-down", "item-path.disc-2.outer-continent.cactuar-phoenix-down-common-drop", cactuarEncounterIds, ["gamefaqs-enemy-list-71891", "gamefaqs-monster-list-20490", "jegged-world-map-cactuar"]],
    ["enemy.cactuar", "drop", "uncommon", "game-item.tent", "item-path.disc-2.outer-continent.cactuar-tent-uncommon-drop", cactuarEncounterIds, ["gamefaqs-enemy-list-71891", "gamefaqs-monster-list-20490", "jegged-world-map-cactuar"]],
    ["enemy.cactuar", "drop", "rare", "game-item.ether", "item-path.disc-2.outer-continent.cactuar-ether-rare-drop", cactuarEncounterIds, ["gamefaqs-enemy-list-71891", "gamefaqs-monster-list-20490", "jegged-world-map-cactuar"]],
    ["enemy.adamantoise", "steal", "common", "game-item.tent", "item-path.disc-3.forgotten-continent.adamantoise-tent-common-steal", adamantoiseEncounterIds, ["gamefaqs-enemy-list-71891", "gamefaqs-monster-list-20490", "rpgclassics-bestiary-a-c"]],
    ["enemy.adamantoise", "steal", "uncommon", "game-item.hi-potion", "item-path.disc-3.forgotten-continent.adamantoise-hi-potion-uncommon-steal", adamantoiseEncounterIds, ["gamefaqs-enemy-list-71891", "gamefaqs-monster-list-20490", "rpgclassics-bestiary-a-c"]],
    ["enemy.adamantoise", "steal", "semi-rare", "game-item.phoenix-down", "item-path.disc-3.forgotten-continent.adamantoise-phoenix-down-semi-rare-steal", adamantoiseEncounterIds, ["gamefaqs-enemy-list-71891", "gamefaqs-monster-list-20490", "rpgclassics-bestiary-a-c"]],
    ["enemy.adamantoise", "drop", "always", "game-item.potion", "item-path.disc-3.forgotten-continent.adamantoise-potion-always-drop", adamantoiseEncounterIds, ["gamefaqs-enemy-list-71891", "gamefaqs-monster-list-20490", "rpgclassics-bestiary-a-c"]],
    ["enemy.adamantoise", "drop", "common", "game-item.hi-potion", "item-path.disc-3.forgotten-continent.adamantoise-hi-potion-common-drop", adamantoiseEncounterIds, ["gamefaqs-enemy-list-71891", "gamefaqs-monster-list-20490", "rpgclassics-bestiary-a-c"]],
    ["enemy.adamantoise", "drop", "uncommon", "game-item.echo-screen", "item-path.disc-3.forgotten-continent.adamantoise-echo-screen-uncommon-drop", adamantoiseEncounterIds, ["gamefaqs-enemy-list-71891", "gamefaqs-monster-list-20490", "rpgclassics-bestiary-a-c"]],
    ["enemy.adamantoise", "drop", "rare", "game-item.ether", "item-path.disc-3.forgotten-continent.adamantoise-ether-rare-drop", adamantoiseEncounterIds, ["gamefaqs-enemy-list-71891", "gamefaqs-monster-list-20490", "rpgclassics-bestiary-a-c"]],
    ["enemy.catoblepas", "steal", "common", "game-item.soft", "item-path.disc-3.forgotten-continent.catoblepas-soft-common-steal", catoblepasEncounterIds, ["gamefaqs-enemy-list-71891", "gamefaqs-monster-list-20490", "opatil-steal-list"]],
    ["enemy.catoblepas", "steal", "uncommon", "game-item.hi-potion", "item-path.disc-3.forgotten-continent.catoblepas-hi-potion-uncommon-steal", catoblepasEncounterIds, ["gamefaqs-enemy-list-71891", "gamefaqs-monster-list-20490", "opatil-steal-list"]],
    ["enemy.catoblepas", "steal", "semi-rare", "game-item.phoenix-pinion", "item-path.disc-3.forgotten-continent.catoblepas-phoenix-pinion-semi-rare-steal", catoblepasEncounterIds, ["gamefaqs-enemy-list-71891", "gamefaqs-monster-list-20490", "opatil-steal-list"]],
    ["enemy.catoblepas", "steal", "rare", "game-item.ether", "item-path.disc-3.forgotten-continent.catoblepas-ether-rare-steal", catoblepasEncounterIds, ["gamefaqs-enemy-list-71891", "gamefaqs-monster-list-20490", "opatil-steal-list"]],
    ["enemy.catoblepas", "drop", "common", "game-item.soft", "item-path.disc-3.forgotten-continent.catoblepas-soft-common-drop", catoblepasEncounterIds, ["gamefaqs-enemy-list-71891", "gamefaqs-monster-list-20490"]],
    ["enemy.catoblepas", "drop", "uncommon", "game-item.hi-potion", "item-path.disc-3.forgotten-continent.catoblepas-hi-potion-uncommon-drop", catoblepasEncounterIds, ["gamefaqs-enemy-list-71891", "gamefaqs-monster-list-20490"]],
    ["enemy.catoblepas", "drop", "rare", "game-item.hi-potion", "item-path.disc-3.forgotten-continent.catoblepas-hi-potion-rare-drop", catoblepasEncounterIds, ["gamefaqs-enemy-list-71891", "gamefaqs-monster-list-20490"]],
    ["enemy.jabberwock", "steal", "common", "game-item.echo-screen", "item-path.disc-3.forgotten-continent.jabberwock-echo-screen-common-steal", jabberwockEncounterIds, ["gamefaqs-enemy-list-71891", "gamefaqs-monster-list-20490"]],
    ["enemy.jabberwock", "steal", "uncommon", "game-item.hi-potion", "item-path.disc-3.forgotten-continent.jabberwock-hi-potion-uncommon-steal", jabberwockEncounterIds, ["gamefaqs-enemy-list-71891", "gamefaqs-monster-list-20490"]],
    ["enemy.jabberwock", "drop", "always", "game-item.potion", "item-path.disc-3.forgotten-continent.jabberwock-potion-always-drop", jabberwockEncounterIds, ["gamefaqs-enemy-list-71891", "gamefaqs-monster-list-20490"]],
    ["enemy.jabberwock", "drop", "common", "game-item.hi-potion", "item-path.disc-3.forgotten-continent.jabberwock-hi-potion-common-drop", jabberwockEncounterIds, ["gamefaqs-enemy-list-71891", "gamefaqs-monster-list-20490"]],
    ["enemy.jabberwock", "drop", "uncommon", "game-item.phoenix-down", "item-path.disc-3.forgotten-continent.jabberwock-phoenix-down-uncommon-drop", jabberwockEncounterIds, ["gamefaqs-enemy-list-71891", "gamefaqs-monster-list-20490"]],
    ["enemy.jabberwock", "drop", "rare", "game-item.echo-screen", "item-path.disc-3.forgotten-continent.jabberwock-echo-screen-rare-drop", jabberwockEncounterIds, ["gamefaqs-enemy-list-71891", "gamefaqs-monster-list-20490"]],
  ];

  assert.equal(expected.length, 27);
  for (const [enemyId, method, slotName, itemId, pathId, encounterIds, routeSources] of expected) {
    const enemy = enemyRecords.find((entry) => entry.id === enemyId);
    const path = itemAcquisitionPaths.find((entry) => entry.id === pathId);
    const slots = method === "steal" ? enemy?.steals : enemy?.drops;
    const slot = slots?.find((entry) => entry.slot === slotName && entry.itemId === itemId);
    assert.ok(slot, `${enemyId} ${method} ${slotName} item slot exists`);
    assert.ok(path, `${pathId} exists`);
    assert.equal(path.itemId, itemId);
    assert.equal(path.chapterId, enemyId === "enemy.cactuar" ? "disc-2.outer-continent" : "disc-3.forgotten-continent");
    assert.equal(path.method, method);
    assert.equal(path.availability, "repeatable");
    assert.equal(path.quantity, 1);
    assert.equal(path.enemyId, enemyId);
    assert.equal(path.enemyLootSlot, slotName);
    assert.deepEqual(path.encounterIds, encounterIds);
    assert.equal(path.walkthroughObjectiveIds, undefined);
    if (method === "drop") assert.match(path.conditions ?? "", /KO victory/);
    for (const encounterId of encounterIds) {
      const encounter = enemyEncounters.find((entry) => entry.id === encounterId);
      assert.ok(encounter?.formation.some((member) => member.enemyId === enemyId), `${encounterId} includes ${enemyId}`);
      assert.ok(enemy?.encounterIds.includes(encounterId), `${enemyId} links ${encounterId}`);
      assert.ok(encounter?.sourceIds.every((sourceId) => path.sourceIds.includes(sourceId)), `${pathId} includes ${encounterId} provenance`);
    }
    for (const sourceId of [...routeSources, ...(slot?.sourceIds ?? [])]) {
      assert.ok(path.sourceIds.includes(sourceId), `${pathId} includes ${sourceId}`);
      assert.ok(sources.some((source) => source.id === sourceId), `${sourceId} exists in the source registry`);
    }
    if (enemyId === "enemy.cactuar" && method === "steal") assert.match(path.conditions ?? "", /Jegged reports/);
    if (enemyId === "enemy.adamantoise" && method === "steal") assert.match(path.conditions ?? "", /No per-enemy rate is inferred/);
    if (enemyId === "enemy.catoblepas" && method === "steal") assert.match(path.conditions ?? "", /Opa-Til reports/);
    if (enemyId === "enemy.catoblepas" && method === "drop") assert.match(path.conditions ?? "", /generic .* drop-slot rate/);
    if (method === "drop" && slotName !== "always") assert.match(path.conditions ?? "", /conditional and not guaranteed/);
  }

  const forgottenPoolExpectations = [
    ["encounter.forgotten-continent.yuanshao-peninsula-dirt-pool", ["enemy.armstrong", "enemy.catoblepas", "enemy.jabberwock"]],
    ["encounter.forgotten-continent.yuanshao-peninsula-mountain-pool", ["enemy.armstrong", "enemy.catoblepas"]],
    ["encounter.forgotten-continent.yuanshao-peninsula-grass-pool", ["enemy.armstrong"]],
    ["encounter.forgotten-continent.yuanshao-peninsula-forest-pool", ["enemy.armstrong"]],
    ["encounter.forgotten-continent.hadris-basin-dirt-pool", ["enemy.armstrong", "enemy.catoblepas", "enemy.jabberwock"]],
    ["encounter.forgotten-continent.hadris-basin-grass-pool", ["enemy.armstrong"]],
    ["encounter.forgotten-continent.blairsurpass-dirt-pool", ["enemy.armstrong", "enemy.cactuar", "enemy.catoblepas", "enemy.jabberwock"]],
    ["encounter.forgotten-continent.blairsurpass-mountain-pool", ["enemy.armstrong", "enemy.catoblepas"]],
    ["encounter.forgotten-continent.blairsurpass-grass-pool", ["enemy.armstrong"]],
    ["encounter.forgotten-continent.blairsurpass-forest-pool", ["enemy.armstrong", "enemy.friendly-jabberwock"]],
    ["encounter.forgotten-continent.blairsurpass-marsh-pool", ["enemy.adamantoise"]],
    ["encounter.forgotten-continent.pilkiras-island-dirt-pool", ["enemy.armstrong", "enemy.cactuar", "enemy.catoblepas", "enemy.jabberwock"]],
    ["encounter.forgotten-continent.pilkiras-island-mountain-pool", ["enemy.armstrong", "enemy.catoblepas"]],
    ["encounter.forgotten-continent.pilkiras-island-forest-pool", ["enemy.armstrong", "enemy.friendly-jabberwock"]],
    ["encounter.forgotten-continent.seaways-dirt-pool", ["enemy.armstrong", "enemy.cactuar", "enemy.catoblepas", "enemy.jabberwock"]],
    ["encounter.forgotten-continent.seaways-sunrise-dirt-pool", ["enemy.adamantoise", "enemy.armstrong", "enemy.cactuar", "enemy.catoblepas"]],
    ["encounter.forgotten-continent.seaways-mountain-pool", ["enemy.armstrong", "enemy.catoblepas"]],
    ["encounter.forgotten-continent.seaways-grass-pool", ["enemy.armstrong"]],
    ["encounter.forgotten-continent.seaways-sunrise-grass-pool", ["enemy.armstrong", "enemy.friendly-jabberwock"]],
    ["encounter.forgotten-continent.seaways-forest-pool", ["enemy.armstrong", "enemy.friendly-jabberwock"]],
    ["encounter.forgotten-continent.gusty-valley-dirt-pool", ["enemy.armstrong", "enemy.catoblepas"]],
    ["encounter.forgotten-continent.gusty-valley-sunrise-dirt-pool", ["enemy.armstrong", "enemy.cactuar", "enemy.catoblepas"]],
    ["encounter.forgotten-continent.gusty-valley-mountain-pool", ["enemy.armstrong", "enemy.catoblepas"]],
    ["encounter.forgotten-continent.gusty-valley-grass-pool", ["enemy.armstrong"]],
    ["encounter.forgotten-continent.gusty-valley-forest-pool", ["enemy.armstrong", "enemy.zaghnol-b"]],
  ];
  assert.equal(enemyEncounters.filter((entry) => entry.id.startsWith("encounter.forgotten-continent.")).length, 25);
  const discIvForgottenPool = enemyEncounters.find((entry) => entry.id === "encounter.return-to-gaia.forgotten-continent-world-map");
  assert.ok(discIvForgottenPool?.formation.some((member) => member.enemyId === "enemy.jabberwock"));
  assert.ok(!discIvForgottenPool?.formation.some((member) => member.enemyId === "enemy.friendly-jabberwock"));
  for (const [encounterId, roster] of forgottenPoolExpectations) {
    const encounter = enemyEncounters.find((entry) => entry.id === encounterId);
    assert.ok(encounter, `${encounterId} exists`);
    assert.equal(encounter.kind, "random-pool");
    assert.equal(encounter.chapterId, "disc-3.forgotten-continent");
    assert.deepEqual(encounter.formation.map((member) => member.enemyId).sort(), [...roster].sort());
    assert.ok(encounter.formation.every((member) => member.quantity === null), `${encounterId} does not invent formation counts`);
    assert.ok(encounter.sourceIds.includes("gamefaqs-monster-list-20490"));
    for (const enemyId of roster) assert.ok(enemyRecords.find((entry) => entry.id === enemyId)?.encounterIds.includes(encounterId), `${enemyId} links ${encounterId}`);
  }
});

test("Cleyra Trunk enemies have limited-window paths for all item-bearing loot slots", () => {
  const sourceIds = [
    "gamefaqs-enemy-list-71891",
    "gamefaqs-cleyra-71891",
    "jegged-cleyra",
    "gamerguides-cleyra",
    "elitegrindlab-cleyra",
    "cavesofnarshe-enemies",
    "cavesofnarshe-cleyra-walkthrough",
    "gamefaqs-missables-71891",
    "jegged-missables",
  ];
  const expected = [
    ["enemy.carrion-worm", "steal", "common", "game-item.annoyntment"],
    ["enemy.carrion-worm", "steal", "uncommon", "game-item.tent"],
    ["enemy.carrion-worm", "drop", "always", "game-item.potion"],
    ["enemy.carrion-worm", "drop", "common", "game-item.eye-drops"],
    ["enemy.carrion-worm", "drop", "uncommon", "game-item.phoenix-down"],
    ["enemy.carrion-worm", "drop", "rare", "game-item.phoenix-down"],
    ["enemy.dragonfly", "steal", "common", "game-item.eye-drops"],
    ["enemy.dragonfly", "steal", "uncommon", "game-item.tent"],
    ["enemy.dragonfly", "drop", "common", "game-item.ore"],
    ["enemy.dragonfly", "drop", "uncommon", "game-item.echo-screen"],
    ["enemy.sand-golem", "steal", "common", "game-item.hi-potion"],
    ["enemy.sand-golem", "steal", "uncommon", "game-item.eye-drops"],
    ["enemy.sand-golem", "drop", "always", "game-item.potion"],
    ["enemy.sand-golem", "drop", "common", "game-item.phoenix-down"],
    ["enemy.sand-golem", "drop", "uncommon", "game-item.annoyntment"],
    ["enemy.sand-golem", "drop", "rare", "game-item.ether"],
    ["enemy.sand-golem-core", "steal", "common", "game-item.ore"],
    ["enemy.sand-golem-core", "steal", "uncommon", "game-item.hi-potion"],
    ["enemy.sand-golem-core", "drop", "common", "game-item.hi-potion"],
    ["enemy.sand-golem-core", "drop", "uncommon", "game-item.hi-potion"],
    ["enemy.sand-golem-core", "drop", "rare", "game-item.hi-potion"],
    ["enemy.zuu", "steal", "common", "game-item.potion"],
    ["enemy.zuu", "steal", "uncommon", "game-item.ore"],
    ["enemy.zuu", "steal", "semi-rare", "game-item.hi-potion"],
    ["enemy.zuu", "steal", "rare", "game-item.phoenix-pinion"],
    ["enemy.zuu", "drop", "always", "game-item.potion"],
    ["enemy.zuu", "drop", "common", "game-item.phoenix-down"],
    ["enemy.zuu", "drop", "uncommon", "game-item.ether"],
    ["enemy.zuu", "drop", "rare", "game-item.hi-potion"],
    ["enemy.sand-scorpion", "steal", "common", "game-item.ore"],
    ["enemy.sand-scorpion", "steal", "uncommon", "game-item.antidote"],
    ["enemy.sand-scorpion", "steal", "rare", "game-item.ether"],
    ["enemy.sand-scorpion", "drop", "always", "game-item.potion"],
    ["enemy.sand-scorpion", "drop", "common", "game-item.annoyntment"],
    ["enemy.sand-scorpion", "drop", "uncommon", "game-item.hi-potion"],
    ["enemy.sand-scorpion", "drop", "rare", "game-item.hi-potion"],
  ];
  const encounters = new Map(enemyEncounters.map((entry) => [entry.id, entry]));
  const section = walkthroughChapters.find((chapter) => chapter.areaId === "disc-2.cleyra")
    ?.sections.find((entry) => entry.id === "cleyra-trunk");
  const step = section?.steps.find((entry) => entry.id === "cleyra-trunk-enemy-loot");

  assert.equal(expected.length, 36);
  assert.match(step?.text ?? "", /every drop requires a KO victory/);
  assert.match(step?.detail ?? "", /does not say whether random encounters recur there/);
  assert.match(step?.detail ?? "", /Cleyra and its Trunk close after the post-Beatrix departure to the Red Rose/);
  assert.equal(step?.objectiveIds, undefined);

  for (const [enemyId, method, slotName, itemId] of expected) {
    const enemy = enemyRecords.find((entry) => entry.id === enemyId);
    const slots = method === "steal" ? enemy?.steals : enemy?.drops;
    const suffix = `${enemyId.replace("enemy.", "")}-${itemId.replace("game-item.", "")}-${slotName}-${method}`;
    const path = itemAcquisitionPaths.find((entry) => entry.id === `item-path.disc-2.cleyra.trunk-loot-${suffix}`);
    const item = gameItems.find((entry) => entry.id === itemId);
    const hasTrunkRandomPool = enemy?.encounterIds.some((id) => {
      const encounter = encounters.get(id);
      return id.startsWith("encounter.cleyra-trunk.") && encounter?.kind === "random-pool";
    });
    const expectedEncounterIds = enemyEncounters.filter((encounter) => encounter.chapterId === "disc-2.cleyra" &&
      encounter.id.startsWith("encounter.cleyra-trunk.") &&
      encounter.formation.some((member) => member.enemyId === enemyId)).map((encounter) => encounter.id);
    assert.ok(slots?.some((entry) => entry.slot === slotName && entry.itemId === itemId), `${enemyId} ${slotName} ${method} slot missing`);
    assert.ok(hasTrunkRandomPool, `${enemyId} is missing a Cleyra Trunk random pool`);
    assert.ok(path, `${suffix} item path missing`);
    assert.equal(path.itemId, itemId);
    assert.equal(path.chapterId, "disc-2.cleyra");
    assert.equal(path.method, method);
    assert.equal(path.enemyId, enemyId);
    assert.equal(path.enemyLootSlot, slotName);
    assert.deepEqual(path.encounterIds, expectedEncounterIds);
    assert.equal(path.quantity, 1);
    assert.equal(path.availability, "limited-window");
    assert.equal(path.walkthroughObjectiveIds, undefined);
    assert.match(path.notes ?? "", /Trunk/);
    assert.ok(item?.sourceIds.includes("gamefaqs-enemy-list-71891"));
    if (method === "drop") {
      assert.match(path.conditions ?? "", /KO victory/);
      if (slotName === "always") {
        assert.match(path.conditions ?? "", /Always drop slot yields/);
        assert.doesNotMatch(path.conditions ?? "", /conditional/);
      } else {
        assert.match(path.conditions ?? "", /conditional/);
      }
    } else {
      assert.match(path.conditions ?? "", /success is not guaranteed/);
    }
    if (["enemy.sand-golem", "enemy.sand-golem-core"].includes(enemyId) && method === "drop") {
      assert.match(path.notes ?? "", /Core/);
    }
    for (const sourceId of sourceIds) {
      assert.ok(path.sourceIds.includes(sourceId), `${suffix} is missing ${sourceId}`);
      assert.ok(section?.sourceIds.includes(sourceId), `Cleyra Trunk section is missing ${sourceId}`);
      assert.ok(sources.some((source) => source.id === sourceId), `unknown source ${sourceId}`);
    }
    for (const sourceId of sourceIds.slice(0, 7)) {
      assert.ok(enemy?.sourceIds.includes(sourceId), `${enemyId} is missing ${sourceId}`);
      assert.ok(enemy?.encounterIds.some((id) => encounters.get(id)?.sourceIds.includes(sourceId)), `${enemyId} encounters are missing ${sourceId}`);
    }
  }
});

test("Cleyra's fixed assault battles record per-enemy steal and conditional drop opportunities", () => {
  const sourceIds = [
    "gamefaqs-enemy-list-71891",
    "gamefaqs-cleyra-71891",
    "jegged-cleyra",
    "gamerguides-cleyra",
    "elitegrindlab-cleyra",
    "cavesofnarshe-enemies",
    "cavesofnarshe-cleyra-walkthrough",
    "gamefaqs-missables-71891",
    "jegged-missables",
  ];
  const groups = [
    ["entrance-type-b", "enemy.type-b", 1],
    ["first-soldiers", "enemy.soldier-a", 3],
    ["first-type-b-pair", "enemy.type-b", 2],
    ["soldiers-and-type-b", "enemy.soldier-a", 2],
    ["soldiers-and-type-b", "enemy.type-b", 1],
    ["final-soldiers", "enemy.soldier-a", 3],
  ];
  const encounters = new Map(enemyEncounters.map((entry) => [entry.id, entry]));
  const section = walkthroughChapters.find((chapter) => chapter.areaId === "disc-2.cleyra")
    ?.sections.find((entry) => entry.id === "cleyra-antlion-evacuation");
  const step = section?.steps.find((entry) => entry.id === "cleyra-assault-enemy-loot");
  const expected = groups.flatMap(([encounterSlug, enemyId, quantity]) => {
    const enemy = enemyRecords.find((entry) => entry.id === enemyId);
    return [
      ...(enemy?.steals ?? []).filter((entry) => entry.itemId).map((entry) => [encounterSlug, enemyId, quantity, "steal", entry.slot, entry.itemId]),
      ...(enemy?.drops ?? []).filter((entry) => entry.itemId).map((entry) => [encounterSlug, enemyId, quantity, "drop", entry.slot, entry.itemId]),
    ];
  });

  assert.equal(expected.length, 39);
  assert.equal(itemAcquisitionPaths.filter((entry) => entry.id.startsWith("item-path.disc-2.cleyra.assault-loot-")).length, 39);
  assert.match(step?.text ?? "", /try any desired steals before defeating each group/);
  assert.match(step?.text ?? "", /all listed item-bearing drops are conditional/);
  assert.match(step?.detail ?? "", /happen once before the post-Beatrix Red Rose departure closes Cleyra/);
  assert.match(step?.detail ?? "", /first pair count is unnumbered in Jegged but listed as two by Gamer Guides/);
  assert.equal(step?.objectiveIds, undefined);

  for (const [encounterSlug, enemyId, quantity, method, slotName, itemId] of expected) {
    const encounterId = `encounter.cleyra-assault.${encounterSlug}`;
    const encounter = encounters.get(encounterId);
    const enemy = enemyRecords.find((entry) => entry.id === enemyId);
    const slots = method === "steal" ? enemy?.steals : enemy?.drops;
    const suffix = `${encounterSlug}-${enemyId.replace("enemy.", "")}-${itemId.replace("game-item.", "")}-${slotName}-${method}`;
    const path = itemAcquisitionPaths.find((entry) => entry.id === `item-path.disc-2.cleyra.assault-loot-${suffix}`);
    assert.ok(encounter?.kind === "fixed" && encounter.formation.some((member) => member.enemyId === enemyId && member.quantity === quantity));
    assert.ok(enemy?.encounterIds.includes(encounterId));
    assert.ok(slots?.some((entry) => entry.slot === slotName && entry.itemId === itemId));
    assert.ok(path, `${suffix} path missing`);
    assert.equal(path.itemId, itemId);
    assert.equal(path.chapterId, "disc-2.cleyra");
    assert.equal(path.method, method);
    assert.equal(path.quantity, quantity);
    assert.equal(path.availability, "one-time-encounter");
    assert.equal(path.enemyId, enemyId);
    assert.equal(path.enemyLootSlot, slotName);
    assert.deepEqual(path.encounterIds, [encounterId]);
    assert.equal(path.walkthroughObjectiveIds, undefined);
    assert.match(path.notes ?? "", /per-enemy slot opportunities/);
    assert.ok(gameItems.find((entry) => entry.id === itemId)?.sourceIds.includes("gamefaqs-enemy-list-71891"));
    if (method === "steal") {
      assert.match(path.conditions ?? "", /success is not guaranteed/);
    } else {
      assert.match(path.conditions ?? "", /KO victories/);
      assert.match(path.conditions ?? "", /slot is conditional/);
    }
    for (const sourceId of sourceIds) {
      assert.ok(path.sourceIds.includes(sourceId), `${suffix} missing ${sourceId}`);
      assert.ok(section?.sourceIds.includes(sourceId), `Cleyra assault section missing ${sourceId}`);
      assert.ok(sources.some((source) => source.id === sourceId), `unknown source ${sourceId}`);
    }
    for (const sourceId of sourceIds.slice(0, 7)) {
      assert.ok(enemy?.sourceIds.includes(sourceId), `${enemyId} missing ${sourceId}`);
      assert.ok(encounter?.sourceIds.includes(sourceId), `${encounterId} missing ${sourceId}`);
    }
    const lootSlot = slots?.find((entry) => entry.slot === slotName && entry.itemId === itemId);
    assert.ok(lootSlot);
    for (const sourceId of new Set([...(encounter?.sourceIds ?? []), ...(lootSlot?.sourceIds ?? [])])) {
      assert.ok(path.sourceIds.includes(sourceId), `${suffix} missing linked enemy/encounter/slot provenance ${sourceId}`);
    }
  }
});

test("Cleyra's forced Trunk-return Soldier fights link each loot slot and retain the first-count caveat", () => {
  const sourceIds = [
    "gamefaqs-enemy-list-71891",
    "gamefaqs-cleyra-71891",
    "jegged-cleyra",
    "gamerguides-cleyra",
    "elitegrindlab-cleyra",
    "cavesofnarshe-enemies",
    "cavesofnarshe-cleyra-walkthrough",
    "gamefaqs-missables-71891",
    "jegged-missables",
  ];
  const groups = [
    ["whirlpool-soldiers", 2, /Jegged describes Soldiers at the whirlpool but does not print a count/],
    ["sand-pit-soldiers", 2, /Jegged and Gamer Guides report a pair/],
    ["bridge-cave-soldiers", 2, /Jegged and Gamer Guides report a pair/],
  ];
  const encounters = new Map(enemyEncounters.map((entry) => [entry.id, entry]));
  const section = walkthroughChapters.find((chapter) => chapter.areaId === "disc-2.cleyra")
    ?.sections.find((entry) => entry.id === "cleyra-antlion-evacuation");
  const step = section?.steps.find((entry) => entry.id === "cleyra-return-enemy-loot");
  const enemy = enemyRecords.find((entry) => entry.id === "enemy.soldier-a");
  const expected = groups.flatMap(([encounterSlug, quantity]) => [
    ...(enemy?.steals ?? []).filter((entry) => entry.itemId).map((entry) => [encounterSlug, quantity, "steal", entry.slot, entry.itemId]),
    ...(enemy?.drops ?? []).filter((entry) => entry.itemId).map((entry) => [encounterSlug, quantity, "drop", entry.slot, entry.itemId]),
  ]);

  assert.equal(expected.length, 21);
  assert.equal(itemAcquisitionPaths.filter((entry) => entry.id.startsWith("item-path.disc-2.cleyra.trunk-return-loot-")).length, 21);
  assert.match(step?.text ?? "", /try desired steals from each Soldier \[A\]/);
  assert.match(step?.text ?? "", /KO the enemies if pursuing drops/);
  assert.match(step?.text ?? "", /reported per-enemy opportunities rather than guaranteed items/);
  assert.match(step?.detail ?? "", /first, dormant-whirlpool fight/);
  assert.match(step?.detail ?? "", /GameFAQs confirms the three-fight sequence but does not print counts/);
  assert.equal(step?.objectiveIds, undefined);

  for (const [encounterSlug, quantity, method, slotName, itemId] of expected) {
    const encounterId = `encounter.cleyra-trunk.return.${encounterSlug}`;
    const encounter = encounters.get(encounterId);
    const suffix = `${encounterSlug}-soldier-a-${itemId.replace("game-item.", "")}-${slotName}-${method}`;
    const path = itemAcquisitionPaths.find((entry) => entry.id === `item-path.disc-2.cleyra.trunk-return-loot-${suffix}`);
    const slots = method === "steal" ? enemy?.steals : enemy?.drops;
    assert.ok(encounter?.kind === "fixed" && encounter.formation.some((member) => member.enemyId === "enemy.soldier-a" && member.quantity === quantity));
    assert.ok(enemy?.encounterIds.includes(encounterId));
    assert.ok(slots?.some((entry) => entry.slot === slotName && entry.itemId === itemId));
    assert.ok(path, `${suffix} path missing`);
    assert.equal(path.itemId, itemId);
    assert.equal(path.chapterId, "disc-2.cleyra");
    assert.equal(path.method, method);
    assert.equal(path.quantity, quantity);
    assert.equal(path.availability, "one-time-encounter");
    assert.equal(path.enemyId, "enemy.soldier-a");
    assert.equal(path.enemyLootSlot, slotName);
    assert.deepEqual(path.encounterIds, [encounterId]);
    assert.equal(path.walkthroughObjectiveIds, undefined);
    assert.match(path.notes ?? "", /source-reported per-enemy opportunities/);
    assert.match(path.notes ?? "", /Cleyra closes after the post-Beatrix departure/);
    const countNotePattern = groups.find(([slug]) => slug === encounterSlug)?.[2];
    assert.match(path.notes ?? "", countNotePattern);
    if (encounterSlug === "whirlpool-soldiers") {
      assert.match(path.notes ?? "", /Jegged describes Soldiers at the whirlpool but does not print a count/);
    }
    if (method === "steal") {
      assert.match(path.conditions ?? "", /success is not guaranteed/);
    } else {
      assert.match(path.conditions ?? "", /KO victory/);
      assert.match(path.conditions ?? "", /conditional/);
    }
    for (const sourceId of sourceIds) {
      assert.ok(path.sourceIds.includes(sourceId), `${suffix} missing ${sourceId}`);
      assert.ok(section?.sourceIds.includes(sourceId), `Cleyra Trunk return section missing ${sourceId}`);
      assert.ok(sources.some((source) => source.id === sourceId), `unknown source ${sourceId}`);
    }
    for (const sourceId of sourceIds.slice(0, 7)) {
      assert.ok(enemy?.sourceIds.includes(sourceId), `Soldier [A] missing ${sourceId}`);
      assert.ok(encounter?.sourceIds.includes(sourceId), `${encounterId} missing ${sourceId}`);
    }
    const lootSlot = slots?.find((entry) => entry.slot === slotName && entry.itemId === itemId);
    assert.ok(lootSlot);
    for (const sourceId of new Set([...(encounter?.sourceIds ?? []), ...(lootSlot?.sourceIds ?? [])])) {
      assert.ok(path.sourceIds.includes(sourceId), `${suffix} missing linked enemy/encounter/slot provenance ${sourceId}`);
    }
  }
});

test("Cleyra boss item paths link exact loot slots while keeping Antlion's Always drop outside its steal checklist", () => {
  const expected = [
    { pathId: "item-path.disc-2.cleyra.antlion-annoyntment-steal", enemyId: "enemy.antlion-cleyra", encounterId: "encounter.cleyra.antlion", slot: "common", itemId: "game-item.annoyntment", method: "steal", objectiveId: "disc-2.cleyra.antlion-steals" },
    { pathId: "item-path.disc-2.cleyra.mythril-vest-antlion-steal", enemyId: "enemy.antlion-cleyra", encounterId: "encounter.cleyra.antlion", slot: "uncommon", itemId: "game-item.mythril-vest", method: "steal", objectiveId: "disc-2.cleyra.antlion-steals" },
    { pathId: "item-path.disc-2.cleyra.antlion-gold-helm-steal", enemyId: "enemy.antlion-cleyra", encounterId: "encounter.cleyra.antlion", slot: "semi-rare", itemId: "game-item.gold-helm", method: "steal", objectiveId: "disc-2.cleyra.antlion-steals" },
    { pathId: "item-path.disc-2.cleyra.antlion-annoyntment-drop", enemyId: "enemy.antlion-cleyra", encounterId: "encounter.cleyra.antlion", slot: "always", itemId: "game-item.annoyntment", method: "drop", objectiveId: null },
    { pathId: "item-path.disc-2.cleyra.beatrix-phoenix-down-steal", enemyId: "enemy.beatrix-cleyra", encounterId: "encounter.cleyra.beatrix", slot: "common", itemId: "game-item.phoenix-down", method: "steal", objectiveId: "disc-2.cleyra.beatrix-steals" },
    { pathId: "item-path.disc-2.cleyra.beatrix-thunder-gloves-steal", enemyId: "enemy.beatrix-cleyra", encounterId: "encounter.cleyra.beatrix", slot: "uncommon", itemId: "game-item.thunder-gloves", method: "steal", objectiveId: "disc-2.cleyra.beatrix-steals" },
    { pathId: "item-path.disc-2.cleyra.beatrix-ice-brand-steal", enemyId: "enemy.beatrix-cleyra", encounterId: "encounter.cleyra.beatrix", slot: "semi-rare", itemId: "game-item.ice-brand", method: "steal", objectiveId: "disc-2.cleyra.beatrix-steals" },
  ];
  const encounters = new Map(enemyEncounters.map((entry) => [entry.id, entry]));

  for (const item of expected) {
    const enemy = enemyRecords.find((entry) => entry.id === item.enemyId);
    const encounter = encounters.get(item.encounterId);
    const lootTable = item.method === "steal" ? enemy?.steals : enemy?.drops;
    const lootSlot = lootTable?.find((entry) => entry.slot === item.slot && entry.itemId === item.itemId);
    const path = itemAcquisitionPaths.find((entry) => entry.id === item.pathId);
    assert.ok(enemy?.kind === "boss");
    assert.ok(encounter?.kind === "boss");
    assert.deepEqual(encounter?.formation, [{ enemyId: item.enemyId, quantity: 1 }]);
    assert.ok(enemy?.encounterIds.includes(item.encounterId));
    assert.ok(lootSlot, `${item.pathId} matches its exact enemy slot`);
    assert.ok(path, `${item.pathId} exists`);
    assert.equal(path.itemId, item.itemId);
    assert.equal(path.chapterId, "disc-2.cleyra");
    assert.equal(path.method, item.method);
    assert.equal(path.quantity, 1);
    assert.equal(path.availability, "one-time-encounter");
    assert.equal(path.enemyId, item.enemyId);
    assert.equal(path.enemyLootSlot, item.slot);
    assert.deepEqual(path.encounterIds, [item.encounterId]);
    if (item.objectiveId) assert.ok(path.walkthroughObjectiveIds?.includes(item.objectiveId));
    else assert.ok(!path.walkthroughObjectiveIds?.includes("disc-2.cleyra.antlion-steals"));
    if (item.method === "steal") assert.match(path.conditions ?? "", /each attempt can fail/);
    else {
      assert.match(path.conditions ?? "", /normal KO victory/);
      assert.match(path.conditions ?? "", /Always Annoyntment drop/);
      assert.match(path.notes ?? "", /independent of the Common Annoyntment steal/);
    }
    for (const sourceId of new Set([...(encounter?.sourceIds ?? []), ...(lootSlot?.sourceIds ?? [])])) {
      assert.ok(path.sourceIds.includes(sourceId), `${item.pathId} missing slot/encounter provenance ${sourceId}`);
      assert.ok(sources.some((source) => source.id === sourceId), `${item.pathId} cites known source ${sourceId}`);
    }
  }
  assert.equal(expected.length, 7);
});

test("Mount Gulug loot paths separate Meltigemini's four Vaccine slots and link Red Dragon's fixed Ether drops", () => {
  const meltigeminiExpected = [
    { pathId: "item-path.disc-3.lost-continent.meltigemini-vaccine-steal", slot: "common", method: "steal", itemId: "game-item.vaccine" },
    { pathId: "item-path.disc-3.lost-continent.meltigemini-golden-hairpin-steal", slot: "uncommon", method: "steal", itemId: "game-item.golden-hairpin" },
    { pathId: "item-path.disc-3.lost-continent.meltigemini-demons-vest-steal", slot: "semi-rare", method: "steal", itemId: "game-item.demons-vest" },
    { pathId: "item-path.disc-3.lost-continent.meltigemini-vaccine-drop", slot: "always", method: "drop", itemId: "game-item.vaccine" },
    { pathId: "item-path.disc-3.lost-continent.meltigemini-vaccine-common-drop", slot: "common", method: "drop", itemId: "game-item.vaccine" },
    { pathId: "item-path.disc-3.lost-continent.meltigemini-vaccine-uncommon-drop", slot: "uncommon", method: "drop", itemId: "game-item.vaccine" },
    { pathId: "item-path.disc-3.lost-continent.meltigemini-vaccine-rare-drop", slot: "rare", method: "drop", itemId: "game-item.vaccine" },
  ];
  const encounterMap = new Map(enemyEncounters.map((entry) => [entry.id, entry]));
  const meltigemini = enemyRecords.find((entry) => entry.id === "enemy.meltigemini");
  const meltigeminiEncounterId = "encounter.mount-gulug.meltigemini";
  const meltigeminiEncounter = encounterMap.get(meltigeminiEncounterId);
  assert.equal(meltigeminiExpected.length, 7);

  for (const item of meltigeminiExpected) {
    const lootTable = item.method === "steal" ? meltigemini?.steals : meltigemini?.drops;
    const lootSlot = lootTable?.find((entry) => entry.slot === item.slot && entry.itemId === item.itemId);
    const path = itemAcquisitionPaths.find((entry) => entry.id === item.pathId);
    assert.ok(meltigemini?.kind === "boss");
    assert.ok(meltigeminiEncounter?.kind === "boss");
    assert.deepEqual(meltigeminiEncounter?.formation, [{ enemyId: "enemy.meltigemini", quantity: 1 }]);
    assert.ok(meltigemini?.encounterIds.includes(meltigeminiEncounterId));
    assert.ok(lootSlot, `${item.pathId} matches its exact slot`);
    assert.ok(path, `${item.pathId} exists`);
    assert.equal(path.enemyId, "enemy.meltigemini");
    assert.equal(path.enemyLootSlot, item.slot);
    assert.deepEqual(path.encounterIds, [meltigeminiEncounterId]);
    assert.equal(path.itemId, item.itemId);
    assert.equal(path.method, item.method);
    assert.equal(path.availability, "one-time-encounter");
    if (item.method === "steal") {
      assert.match(path.conditions ?? "", /each attempt can fail/);
      assert.ok(path.walkthroughObjectiveIds?.includes("disc-3.lost-continent.meltigemini-steals"));
    } else {
      assert.ok(!path.walkthroughObjectiveIds?.includes("disc-3.lost-continent.meltigemini-steals"));
      if (item.slot === "always") assert.match(path.conditions ?? "", /normal KO victory.*Always drop slot guarantees one Vaccine/);
      else {
        assert.match(path.conditions ?? "", /normal KO victory/);
        assert.match(path.conditions ?? "", /source-reported, not release-verified/);
        assert.match(path.conditions ?? "", item.slot === "common" ? /96\/256 \(37\.5%\)/ : item.slot === "uncommon" ? /32\/256 \(12\.5%\)/ : /1\/256 \(~0\.391%\)/);
      }
    }
    for (const sourceId of new Set([...(meltigeminiEncounter?.sourceIds ?? []), ...(lootSlot?.sourceIds ?? [])])) {
      assert.ok(path.sourceIds.includes(sourceId), `${item.pathId} missing slot/encounter source ${sourceId}`);
    }
  }

  const redDragon = enemyRecords.find((entry) => entry.id === "enemy.red-dragon");
  const redDragonEncounterIds = [
    "encounter.mount-gulug.red-dragon-return-pair",
    "encounter.mount-gulug.red-dragon-mineshaft",
    "encounter.mount-gulug.red-dragon-lower-pair",
  ];
  const redDragonPath = itemAcquisitionPaths.find((entry) => entry.id === "item-path.disc-3.lost-continent.mount-gulug-red-dragon-ether-drop");
  const redDragonSlot = redDragon?.drops.find((entry) => entry.slot === "always" && entry.itemId === "game-item.ether");
  assert.ok(redDragon);
  assert.ok(redDragonSlot);
  assert.ok(redDragonPath);
  assert.deepEqual(redDragon?.encounterIds, redDragonEncounterIds);
  assert.equal(redDragonPath.enemyId, "enemy.red-dragon");
  assert.equal(redDragonPath.enemyLootSlot, "always");
  assert.deepEqual(redDragonPath.encounterIds, redDragonEncounterIds);
  assert.match(redDragonPath.conditions ?? "", /three or four encounters/);
  assert.match(redDragonPath.conditions ?? "", /does not claim a total copy count/);
  assert.equal(redDragonPath.walkthroughObjectiveIds, undefined);
  for (const encounterId of redDragonEncounterIds) {
    const encounter = encounterMap.get(encounterId);
    assert.ok(encounter?.kind === "fixed");
    assert.ok(encounter.formation.some((member) => member.enemyId === "enemy.red-dragon"));
    for (const sourceId of encounter.sourceIds) assert.ok(redDragonPath.sourceIds.includes(sourceId), `Red Dragon Ether path missing ${sourceId}`);
  }
  for (const sourceId of redDragonSlot?.sourceIds ?? []) assert.ok(redDragonPath.sourceIds.includes(sourceId));
});

test("Lani, Ark, and Quale loot paths link to exact one-time boss slots", () => {
  const laniExpected = [
    { pathId: "item-path.disc-2.journey-to-outer-continent.lani-ether-steal", itemId: "game-item.ether", slot: "common" },
    { pathId: "item-path.disc-2.journey-to-outer-continent.lani-gladius-steal", itemId: "game-item.gladius", slot: "uncommon" },
    { pathId: "item-path.disc-2.journey-to-outer-continent.lani-coral-sword-steal", itemId: "game-item.coral-sword", slot: "semi-rare" },
  ];
  const arkExpected = [
    { pathId: "item-path.disc-3.forgotten-continent.ark-elixir-steal", itemId: "game-item.elixir", method: "steal", slot: "common", objectiveId: "disc-3.forgotten-continent.ark-steals" },
    { pathId: "item-path.disc-3.forgotten-continent.ark-power-vest-steal", itemId: "game-item.power-vest", method: "steal", slot: "uncommon", objectiveId: "disc-3.forgotten-continent.ark-steals" },
    { pathId: "item-path.disc-3.forgotten-continent.ark-holy-lance-steal", itemId: "game-item.holy-lance", method: "steal", slot: "semi-rare", objectiveId: "disc-3.forgotten-continent.ark-steals" },
    { pathId: "item-path.disc-3.forgotten-continent.ark-ether-common-drop", itemId: "game-item.ether", method: "drop", slot: "common", rate: "96/256 (37.5%)" },
    { pathId: "item-path.disc-3.forgotten-continent.ark-ether-uncommon-drop", itemId: "game-item.ether", method: "drop", slot: "uncommon", rate: "32/256 (12.5%)" },
    { pathId: "item-path.disc-3.forgotten-continent.ark-ether-rare-drop", itemId: "game-item.ether", method: "drop", slot: "rare", rate: "1/256 (~0.391%)" },
    { pathId: "item-path.disc-3.forgotten-continent.ark-pumice-piece-drop", itemId: "game-item.pumice-piece", method: "drop", slot: "always", objectiveId: "disc-3.forgotten-continent.pumice-piece" },
  ];
  const lani = enemyRecords.find((entry) => entry.id === "enemy.lani");
  const laniEncounter = enemyEncounters.find((entry) => entry.id === "encounter.fossil-roo.lani");
  const laniObjective = objectives.find((entry) => entry.id === "disc-2.journey-to-outer-continent.lani-steals");
  const laniWarning = missables.find((entry) => entry.id === "missable.disc-2.journey-to-outer-continent.lani-steals");
  const ark = enemyRecords.find((entry) => entry.id === "enemy.ark");
  const arkEncounter = enemyEncounters.find((entry) => entry.id === "encounter.oeilvert.ark");

  assert.equal(lani?.kind, "boss");
  assert.equal(laniEncounter?.kind, "boss");
  assert.deepEqual(laniEncounter?.formation, [{ enemyId: "enemy.lani", quantity: 1 }]);
  assert.ok(laniObjective);
  assert.ok(laniWarning?.classification.includes("recoverable-later"));
  assert.ok(laniEncounter?.missableIds.includes("missable.disc-2.journey-to-outer-continent.lani-steals"));
  assert.ok(laniEncounter?.cutoffIds.includes("cutoff.fossil-roo.lani-steals"));
  assert.ok(lani?.stats.some((stat) => stat.field === "HP" && stat.value === 5709 && stat.verification === "disputed"));
  assert.ok(lani?.stats.some((stat) => stat.field === "HP" && stat.value === 5708 && stat.verification === "disputed"));

  for (const item of laniExpected) {
    const path = itemAcquisitionPaths.find((entry) => entry.id === item.pathId);
    const slot = lani?.steals.find((entry) => entry.itemId === item.itemId && entry.slot === item.slot);
    assert.ok(path, item.pathId + " exists");
    assert.ok(slot, item.slot + " Lani slot exists");
    assert.equal(path?.method, "steal");
    assert.equal(path?.enemyId, "enemy.lani");
    assert.equal(path?.enemyLootSlot, item.slot);
    assert.deepEqual(path?.encounterIds, ["encounter.fossil-roo.lani"]);
    assert.equal(path?.availability, "one-time-encounter");
    assert.ok(path?.walkthroughObjectiveIds?.includes("disc-2.journey-to-outer-continent.lani-steals"));
    assert.match(path?.conditions ?? "", /chance-based.*can fail/);
    for (const sourceId of new Set([...(lani?.sourceIds ?? []), ...(laniEncounter?.sourceIds ?? []), ...(slot?.sourceIds ?? [])])) {
      assert.ok(path?.sourceIds.includes(sourceId), item.pathId + " missing provenance " + sourceId);
      assert.ok(sources.some((source) => source.id === sourceId));
    }
  }

  assert.equal(ark?.kind, "boss");
  assert.equal(arkEncounter?.kind, "boss");
  assert.deepEqual(arkEncounter?.formation, [{ enemyId: "enemy.ark", quantity: 1 }]);
  assert.ok(arkEncounter?.missableIds.includes("missable.disc-3.forgotten-continent.ark-steals"));
  assert.ok(arkEncounter?.cutoffIds.includes("cutoff.oeilvert.ark-steals"));
  assert.equal(itemAcquisitionPaths.filter((entry) => entry.enemyId === "enemy.ark").length, arkExpected.length);
  assert.equal(ark?.drops.filter((entry) => entry.itemId === "game-item.ether").length, 3);
  assert.ok(ark?.drops.some((entry) => entry.slot === "always" && entry.itemId === "game-item.pumice-piece"));

  for (const item of arkExpected) {
    const path = itemAcquisitionPaths.find((entry) => entry.id === item.pathId);
    const slots = item.method === "steal" ? ark?.steals : ark?.drops;
    const slot = slots?.find((entry) => entry.slot === item.slot && entry.itemId === item.itemId);
    assert.ok(path, item.pathId + " exists");
    assert.ok(slot, item.slot + " Ark slot exists");
    assert.equal(path?.method, item.method);
    assert.equal(path?.enemyId, "enemy.ark");
    assert.equal(path?.enemyLootSlot, item.slot);
    assert.deepEqual(path?.encounterIds, ["encounter.oeilvert.ark"]);
    assert.equal(path?.availability, "one-time-encounter");
    if (item.objectiveId) assert.ok(path?.walkthroughObjectiveIds?.includes(item.objectiveId));
    if (item.method === "steal") assert.match(path?.conditions ?? "", /chance-based.*can fail/);
    if (item.method === "drop" && item.slot !== "always") {
      assert.ok(!path?.walkthroughObjectiveIds?.includes("disc-3.forgotten-continent.ark-steals"));
      assert.ok(path?.conditions?.includes(item.rate));
      assert.match(path?.conditions ?? "", /normal KO.*not guaranteed/);
      assert.match(path?.conditions ?? "", /source-reported, not release-verified/);
    }
    if (item.slot === "always") {
      assert.ok(path?.walkthroughObjectiveIds?.includes("disc-3.forgotten-continent.pumice-piece"));
      assert.match(path?.conditions ?? "", /Always slot guarantees.*normal KO/);
    }
    for (const sourceId of new Set([...(ark?.sourceIds ?? []), ...(arkEncounter?.sourceIds ?? []), ...(slot?.sourceIds ?? [])])) {
      assert.ok(path?.sourceIds.includes(sourceId), item.pathId + " missing provenance " + sourceId);
      assert.ok(sources.some((source) => source.id === sourceId));
    }
  }

  const quale = enemyRecords.find((entry) => entry.id === "enemy.quale");
  const qualeEncounter = enemyEncounters.find((entry) => entry.id === "encounter.qus-marsh.quale-99-frogs");
  assert.equal(quale?.chapterId, "disc-4.return-to-gaia");
  assert.equal(qualeEncounter?.chapterId, "disc-4.return-to-gaia");
  assert.match(qualeEncounter?.location ?? "", /whichever of the four Qu's Marsh ponds/);
  assert.match(qualeEncounter?.notes.join(" ") ?? "", /not a game restriction.*Disc III/);
  const qualeLootExpectations = [
    { method: "steal", slot: "common", itemId: "game-item.elixir", pathId: "item-path.disc-4.return-to-gaia.quale-elixir-steal", rate: "100% table rate" },
    { method: "steal", slot: "uncommon", itemId: "game-item.ninja-gear", pathId: "item-path.disc-4.return-to-gaia.quale-ninja-gear-steal", rate: "25% table rate" },
    { method: "steal", slot: "semi-rare", itemId: "game-item.gluttons-robe", pathId: "item-path.disc-2.outer-continent.quale-gluttons-robe-steal", rate: "6.25% table rate" },
    { method: "steal", slot: "rare", itemId: "game-item.robe-of-lords", pathId: "item-path.disc-4.return-to-gaia.quale-robe-of-lords-steal", rate: "0.39% table rate" },
    { method: "drop", slot: "always", itemId: "game-item.elixir", pathId: "item-path.disc-4.return-to-gaia.quale-elixir-always-drop" },
    { method: "drop", slot: "common", itemId: "game-item.elixir", pathId: "item-path.disc-4.return-to-gaia.quale-elixir-common-drop" },
    { method: "drop", slot: "uncommon", itemId: "game-item.elixir", pathId: "item-path.disc-4.return-to-gaia.quale-elixir-uncommon-drop" },
    { method: "drop", slot: "rare", itemId: "game-item.elixir", pathId: "item-path.disc-4.return-to-gaia.quale-elixir-rare-drop" },
  ];
  assert.equal(itemAcquisitionPaths.filter((entry) => entry.enemyId === "enemy.quale").length, qualeLootExpectations.length);
  for (const loot of qualeLootExpectations) {
    const slots = loot.method === "steal" ? quale?.steals : quale?.drops;
    const slot = slots?.find((entry) => entry.slot === loot.slot && entry.itemId === loot.itemId);
    const item = gameItems.find((entry) => entry.id === loot.itemId);
    const path = itemAcquisitionPaths.find((entry) => entry.id === loot.pathId);
    assert.ok(slot, `Quale ${loot.method} ${loot.slot} slot exists`);
    assert.ok(item, `${loot.itemId} item record exists`);
    assert.ok(path, `${loot.pathId} exists`);
    assert.equal(path?.itemId, loot.itemId);
    assert.equal(path?.chapterId, "disc-4.return-to-gaia");
    assert.equal(path?.method, loot.method);
    assert.equal(path?.quantity, 1);
    assert.equal(path?.availability, "one-time-encounter");
    assert.equal(path?.enemyId, "enemy.quale");
    assert.equal(path?.enemyLootSlot, loot.slot);
    assert.deepEqual(path?.encounterIds, ["encounter.qus-marsh.quale-99-frogs"]);
    assert.ok(path?.walkthroughObjectiveIds?.includes("disc-4.return-to-gaia.frog-catching"));
    assert.match(path?.conditions ?? "", /frog #99.*one-time/i);
    assert.match(path?.conditions ?? "", /can happen earlier/);
    if (loot.method === "steal") {
      assert.match(path?.conditions ?? "", new RegExp(loot.rate));
      assert.match(path?.conditions ?? "", /release-verified/);
    } else {
      assert.match(path?.conditions ?? "", /normal KO victory/);
      if (loot.slot === "always") {
        assert.match(path?.conditions ?? "", /guaranteed drop/);
        assert.match(path?.conditions ?? "", /up to four/);
      } else {
        assert.match(path?.conditions ?? "", /conditional Elixir outcome/);
        assert.match(path?.conditions ?? "", /does not publish an individual rate/);
      }
    }
    const requiredSources = new Set([...(quale?.sourceIds ?? []), ...(qualeEncounter?.sourceIds ?? []), ...(slot?.sourceIds ?? [])]);
    for (const sourceId of requiredSources) {
      assert.ok(path?.sourceIds.includes(sourceId), `${loot.pathId} missing provenance ${sourceId}`);
      assert.ok(item?.sourceIds.includes(sourceId), `${loot.itemId} missing provenance ${sourceId}`);
      assert.ok(sources.some((source) => source.id === sourceId), `unknown source ${sourceId}`);
    }
  }
});

test("Gizamaluke's three hidden equipment pickups have sourced paths", () => {
  const sourceIds = [
    "gamefaqs-journey-to-burmecia-71891",
    "jegged-gizamaluke",
    "opatil-gizamaluke-map",
    "elitegrindlab-gizamaluke",
  ];
  const objectiveId = "disc-1.journey-to-burmecia.grotto-hidden-equipment";
  const expected = [
    ["item-path.disc-1.journey-to-burmecia.bronze-vest-grotto-hidden-chest", "game-item.bronze-vest", /lower-left.*small door/i, "journey-grotto-type-a-and-bronze-vest"],
    ["item-path.disc-1.journey-to-burmecia.mythril-gloves-grotto-hidden-chest", "game-item.mythril-gloves", /Bell Room.*spiral stairs/i, "journey-grotto-mythril-magus-hat"],
    ["item-path.disc-1.journey-to-burmecia.magus-hat-grotto-chest", "game-item.magus-hat", /ledge beneath the bridge/i, "journey-grotto-mythril-magus-hat"],
  ];

  for (const [pathId, itemId, conditionPattern, stepId] of expected) {
    const path = itemAcquisitionPaths.find((entry) => entry.id === pathId);
    const item = gameItems.find((entry) => entry.id === itemId);
    assert.ok(path, `${pathId} is missing`);
    assert.equal(path.itemId, itemId);
    assert.equal(path.chapterId, "disc-1.journey-to-burmecia");
    assert.equal(path.method, "chest");
    assert.equal(path.quantity, 1);
    assert.equal(path.availability, "single-use");
    assert.match(path.conditions ?? "", conditionPattern);
    assert.ok(path.walkthroughObjectiveIds?.includes(objectiveId));
    assert.ok(item, `${itemId} is missing from the item catalog`);
    for (const sourceId of sourceIds) {
      assert.ok(path.sourceIds.includes(sourceId), `${pathId} is missing ${sourceId}`);
      assert.ok(item.sourceIds.includes(sourceId), `${itemId} is missing ${sourceId}`);
      assert.ok(sources.some((source) => source.id === sourceId), `unknown source ${sourceId}`);
    }
    const step = walkthroughChapters
      .find((chapter) => chapter.areaId === "disc-1.journey-to-burmecia")
      ?.sections.flatMap((section) => section.steps)
      .find((entry) => entry.id === stepId);
    assert.ok(step?.objectiveIds.includes(objectiveId), `${stepId} is not linked to ${objectiveId}`);
  }

  const objective = objectives.find((entry) => entry.id === objectiveId);
  assert.deepEqual(objective?.sourceIds, sourceIds);
});

test("the Disc I Kupo Nut reward has a Holy Bell key-item path", () => {
  const sourceIds = [
    "gamefaqs-journey-to-burmecia-71891",
    "gamefaqs-kupo-nuts-71891",
    "jegged-gizamaluke",
    "opatil-gizamaluke-map",
  ];
  const objectiveId = "disc-1.journey-to-burmecia.kupo-nut-holy-bell";
  const item = gameItems.find((entry) => entry.id === "game-item.holy-bell");
  const path = itemAcquisitionPaths.find((entry) => entry.id === "item-path.disc-1.journey-to-burmecia.holy-bell-kupo-nut-reward");
  assert.ok(item, "Holy Bell is missing from the key-item catalog");
  assert.equal(item.category, "key-item");
  assert.ok(path, "Holy Bell reward path is missing");
  assert.equal(path.itemId, item.id);
  assert.equal(path.chapterId, "disc-1.journey-to-burmecia");
  assert.equal(path.method, "quest-reward");
  assert.equal(path.quantity, 1);
  assert.equal(path.availability, "single-use");
  assert.match(path.conditions ?? "", /story Kupo Nut.*Mogmi.*Moguta.*Holy Bell/);
  assert.ok(path.walkthroughObjectiveIds?.includes(objectiveId));
  for (const sourceId of sourceIds) {
    assert.ok(path.sourceIds.includes(sourceId), `Holy Bell path is missing ${sourceId}`);
    assert.ok(item.sourceIds.includes(sourceId), `Holy Bell item is missing ${sourceId}`);
    assert.ok(sources.some((source) => source.id === sourceId), `unknown source ${sourceId}`);
  }

  const objective = objectives.find((entry) => entry.id === objectiveId);
  const step = walkthroughChapters
    .find((chapter) => chapter.areaId === "disc-1.journey-to-burmecia")
    ?.sections.flatMap((section) => section.steps)
    .find((entry) => entry.id === "journey-grotto-kupo-nut-and-holy-bell");
  assert.deepEqual(objective?.sourceIds, sourceIds);
  assert.ok(step?.objectiveIds.includes(objectiveId));
  assert.match(step?.text ?? "", /Moguta supplies the Holy Bell/);
});

test("Lindblum's first-visit pickups and rewards have item paths", () => {
  const sharedSources = ["gamefaqs-lindblum-71891", "jegged-lindblum"];
  const festivalSources = [...sharedSources, "gamefaqs-hunt-minigame-71891"];
  const expected = [
    ["item-path.disc-1.lindblum.ether-guest-room-chest", "game-item.ether", "chest", "single-use", "disc-1.lindblum.first-visit-pickups", sharedSources],
    ["item-path.disc-1.lindblum.hi-potion-business-district-chest", "game-item.hi-potion", "chest", "single-use", "disc-1.lindblum.first-visit-pickups", sharedSources],
    ["item-path.disc-1.lindblum.echo-screen-business-district-chest", "game-item.echo-screen", "chest", "single-use", "disc-1.lindblum.first-visit-pickups", sharedSources],
    ["item-path.disc-1.lindblum.tent-church-street-hidden-pickup", "game-item.tent", "hidden-pickup", "single-use", "disc-1.lindblum.first-visit-pickups", sharedSources],
    ["item-path.disc-1.lindblum.bronze-vest-industrial-district-pickup", "game-item.bronze-vest", "fixed-pickup", "single-use", "disc-1.lindblum.first-visit-pickups", sharedSources],
    ["item-path.disc-1.lindblum.ore-theater-district-chest", "game-item.ore", "chest", "single-use", "disc-1.lindblum.first-visit-pickups", sharedSources],
    ["item-path.disc-1.lindblum.mini-burmecia-hideout-hidden-pickup", "game-item.mini-burmecia", "hidden-pickup", "single-use", "disc-1.lindblum.first-visit-pickups", sharedSources],
    ["item-path.disc-1.lindblum.autograph-lowell-reward", "game-item.autograph", "quest-reward", "single-use", "disc-1.lindblum.autograph-moogle-suit", [...sharedSources, "gamefaqs-missables-71891", "gamefaqs-missables-21725"]],
    ["item-path.disc-1.lindblum.moogle-suit-theater-studio-hidden-pickup", "game-item.moogle-suit", "hidden-pickup", "single-use", "disc-1.lindblum.autograph-moogle-suit", [...sharedSources, "gamefaqs-missables-71891", "gamefaqs-missables-21725"]],
    ["item-path.disc-1.lindblum.kupo-nut-vivi-shopping-ate", "game-item.kupo-nut", "quest-reward", "single-use", "disc-1.lindblum.kupo-nut", ["gamefaqs-lindblum-71891"]],
    ["item-path.disc-1.lindblum.master-hunter-festival-reward", "game-item.master-hunter", "quest-reward", "single-use", "disc-1.lindblum.master-hunter", festivalSources],
    ["item-path.disc-1.lindblum.coral-ring-freya-festival-reward", "game-item.coral-ring", "quest-reward", "conditional", "disc-1.lindblum.festival-freya-win", festivalSources],
  ];

  assert.ok(itemCatalogCoverage.chapterIds.includes("disc-1.lindblum"));
  assert.ok(walkthroughChapters.some((chapter) => chapter.areaId === "disc-1.lindblum"));

  for (const [pathId, itemId, method, availability, objectiveId, sourceIds] of expected) {
    const path = itemAcquisitionPaths.find((entry) => entry.id === pathId);
    const item = gameItems.find((entry) => entry.id === itemId);
    assert.ok(path, `${pathId} is missing`);
    assert.equal(path.itemId, itemId);
    assert.equal(path.chapterId, "disc-1.lindblum");
    assert.equal(path.method, method);
    assert.equal(path.quantity, 1);
    assert.equal(path.availability, availability);
    assert.ok(path.walkthroughObjectiveIds?.includes(objectiveId));
    assert.ok(item, `${itemId} is missing from the item catalog`);
    for (const sourceId of sourceIds) {
      assert.ok(path.sourceIds.includes(sourceId), `${pathId} is missing ${sourceId}`);
      assert.ok(item.sourceIds.includes(sourceId), `${itemId} is missing ${sourceId}`);
      assert.ok(sources.some((source) => source.id === sourceId), `unknown source ${sourceId}`);
    }
    assert.ok(objectives.some((objective) => objective.id === objectiveId));
  }

  const lindblumSteps = walkthroughChapters
    .find((chapter) => chapter.areaId === "disc-1.lindblum")
    ?.sections.flatMap((section) => section.steps);
  const viviAte = lindblumSteps?.find((step) => step.id === "lindblum-vivis-shopping-ate");
  const firstVisitCheck = lindblumSteps?.find((step) => step.id === "lindblum-first-visit-pickup-check");
  const freyaPrize = itemAcquisitionPaths.find((path) => path.id === "item-path.disc-1.lindblum.coral-ring-freya-festival-reward");

  assert.match(viviAte?.text ?? "", /Vivi's Shopping ATE.*Kupo Nut/);
  assert.ok(viviAte?.objectiveIds?.includes("disc-1.lindblum.kupo-nut"));
  assert.ok(firstVisitCheck?.objectiveIds?.includes("disc-1.lindblum.first-visit-pickups"));
  assert.match(freyaPrize?.conditions ?? "", /Choose Freya/);
  assert.match(itemAcquisitionPaths.find((path) => path.id === "item-path.disc-1.lindblum.master-hunter-festival-reward")?.conditions ?? "", /with Zidane, Freya, or Vivi/);
});

test("Lindblum Plateau, lowlands, and first Qu's Marsh enemy loot slots have separate item paths", () => {
  const encounterIds = [
    "encounter.lindblum-plateau.mountain-pool",
    "encounter.lindblum-plateau.forest-pool",
    "encounter.lindblum-area.lowlands-pool",
    "encounter.qus-marsh.disc-1-interior-pool",
  ];
  const encounters = encounterIds.map((id) => enemyEncounters.find((entry) => entry.id === id));
  assert.ok(encounters.every(Boolean));

  const enemyIds = [...new Set(encounters.flatMap((entry) => entry.formation.map((member) => member.enemyId)))];
  const expectedSlots = [];
  for (const enemyId of enemyIds) {
    const enemy = enemyRecords.find((entry) => entry.id === enemyId);
    assert.ok(enemy, `${enemyId} is missing from the bestiary`);
    for (const [method, slots] of [["steal", enemy.steals], ["drop", enemy.drops]]) {
      for (const slot of slots.filter((entry) => entry.itemId)) {
        expectedSlots.push(`${enemyId}|${method}|${slot.slot}|${slot.itemId}`);
      }
    }
  }

  const paths = itemAcquisitionPaths.filter((path) =>
    path.chapterId === "disc-1.exploring-lindblum-kingdom" && path.enemyId);
  assert.equal(expectedSlots.length, 67);
  assert.equal(paths.length, expectedSlots.length);
  assert.deepEqual(paths.map((path) => `${path.enemyId}|${path.method}|${path.enemyLootSlot}|${path.itemId}`).sort(), expectedSlots.sort());
  assert.ok(itemCatalogCoverage.chapterIds.includes("disc-1.exploring-lindblum-kingdom"));

  for (const path of paths) {
    const enemy = enemyRecords.find((entry) => entry.id === path.enemyId);
    const slot = (path.method === "steal" ? enemy.steals : enemy.drops)
      .find((entry) => entry.slot === path.enemyLootSlot && entry.itemId === path.itemId);
    const item = gameItems.find((entry) => entry.id === path.itemId);
    const relatedEncounters = encounters.filter((encounter) =>
      encounter.formation.some((member) => member.enemyId === path.enemyId));

    assert.ok(slot, `${path.id} must match an enemy loot slot`);
    assert.equal(path.quantity, 1);
    assert.equal(path.availability, "repeatable");
    assert.deepEqual(path.encounterIds, relatedEncounters.map((entry) => entry.id));
    assert.ok(path.sourceIds.includes("gamefaqs-enemy-list-71891"));
    assert.ok(slot.sourceIds.every((sourceId) => path.sourceIds.includes(sourceId)));
    assert.ok(relatedEncounters.every((encounter) => encounter.sourceIds.every((sourceId) => path.sourceIds.includes(sourceId))));
    assert.ok(item, `${path.itemId} is missing from the item catalog`);
    assert.ok(path.sourceIds.every((sourceId) => sources.some((source) => source.id === sourceId)), `${path.id} has an unknown source`);
    assert.equal(path.walkthroughObjectiveIds, undefined, "chance-based loot must not become guaranteed checklist progress");
    assert.match(path.conditions ?? "", /chance-based/);
    if (path.method === "drop") {
      assert.match(path.conditions ?? "", /by KO/);
      assert.match(path.conditions ?? "", /not guaranteed/);
    } else {
      assert.match(path.conditions ?? "", /may fail/);
    }
  }

  const walkthroughStep = walkthroughChapters
    .find((chapter) => chapter.areaId === "disc-1.exploring-lindblum-kingdom")
    ?.sections.find((section) => section.id === "explore-lindblum-plateau")
    ?.steps.find((step) => step.id === "explore-lindblum-field-loot");
  assert.match(walkthroughStep?.text ?? "", /use Steal before ending a battle/);
  assert.match(walkthroughStep?.detail ?? "", /status victories do not award drops/);
});

test("Conde Petie Mountain Path, Lucid Plains, and Pualei Plains enemy loot has area-specific paths", () => {
  const pools = [
    {
      encounterId: "encounter.conde-petie-mountain-path.random-pool",
      chapterId: "disc-2.conde-petie-mountain-path",
    },
    {
      encounterId: "encounter.conde-petie-mountain-path.lucid-plains-pool",
      chapterId: "disc-2.conde-petie-mountain-path",
    },
    {
      encounterId: "encounter.journey-to-iifa-tree.pualei-plains-pool",
      chapterId: "disc-2.journey-to-iifa-tree",
    },
  ];
  const encounters = pools.map(({ encounterId }) => enemyEncounters.find((entry) => entry.id === encounterId));
  assert.ok(encounters.every(Boolean));

  const expected = pools.flatMap((pool) => {
    const encounter = enemyEncounters.find((entry) => entry.id === pool.encounterId);
    return encounter.formation.flatMap(({ enemyId }) => {
      const enemy = enemyRecords.find((entry) => entry.id === enemyId);
      assert.ok(enemy, `${enemyId} is missing from the bestiary`);
      return [
        ...enemy.steals.filter((slot) => slot.itemId).map((slot) => ({ pool, enemy, enemyId, method: "steal", slot })),
        ...enemy.drops.filter((slot) => slot.itemId).map((slot) => ({ pool, enemy, enemyId, method: "drop", slot })),
      ];
    });
  });
  assert.equal(expected.length, 31);
  assert.ok(itemCatalogCoverage.chapterIds.includes("disc-2.conde-petie-mountain-path"));
  assert.ok(itemCatalogCoverage.chapterIds.includes("disc-2.journey-to-iifa-tree"));

  const paths = itemAcquisitionPaths.filter((path) =>
    pools.some((pool) => path.encounterIds?.includes(pool.encounterId)));
  assert.equal(paths.length, expected.length);
  assert.deepEqual(
    paths.map((path) => `${path.encounterIds[0]}|${path.enemyId}|${path.method}|${path.enemyLootSlot}|${path.itemId}`).sort(),
    expected.map(({ pool, enemyId, method, slot }) => `${pool.encounterId}|${enemyId}|${method}|${slot.slot}|${slot.itemId}`).sort(),
  );

  for (const { pool, enemy, enemyId, method, slot } of expected) {
    const path = paths.find((entry) => entry.encounterIds?.[0] === pool.encounterId && entry.enemyId === enemyId &&
      entry.method === method && entry.enemyLootSlot === slot.slot && entry.itemId === slot.itemId);
    assert.ok(path, `${pool.encounterId} ${enemyId} ${method} ${slot.slot} path is missing`);
    assert.equal(path.chapterId, pool.chapterId);
    assert.equal(path.quantity, 1);
    assert.equal(path.availability, "repeatable");
    assert.deepEqual(path.encounterIds, [pool.encounterId]);
    assert.ok(path.sourceIds.includes("gamefaqs-enemy-list-71891"));
    assert.ok(enemy.sourceIds.every((sourceId) => path.sourceIds.includes(sourceId)));
    assert.ok(slot.sourceIds.every((sourceId) => path.sourceIds.includes(sourceId)));
    assert.ok(enemyEncounters.find((entry) => entry.id === pool.encounterId).sourceIds.every((sourceId) => path.sourceIds.includes(sourceId)));
    assert.ok(path.sourceIds.every((sourceId) => sources.some((source) => source.id === sourceId)));
    assert.equal(path.walkthroughObjectiveIds, undefined, "chance-based loot must not become guaranteed checklist progress");
    assert.match(path.conditions ?? "", /chance-based/);
    if (method === "drop") {
      assert.match(path.conditions ?? "", /by normal KO/);
      assert.match(path.conditions ?? "", /not guaranteed/);
    } else {
      assert.match(path.conditions ?? "", /may fail/);
    }
  }

  const gnoll = enemyRecords.find((entry) => entry.id === "enemy.gnoll");
  const sapphireDrop = gnoll.drops.find((slot) => slot.slot === "common");
  assert.equal(sapphireDrop?.itemId, "game-item.sapphire");
  assert.ok(sapphireDrop?.sourceIds.includes("elitegrindlab-conde-petie-mountain-path"));
  assert.ok(gameItems.find((item) => item.id === "game-item.sapphire")?.sourceIds.includes("gamefaqs-enemy-list-71891"));

  const chapter = (areaId) => walkthroughChapters.find((entry) => entry.areaId === areaId);
  const mountainPathStep = chapter("disc-2.conde-petie-mountain-path")?.sections
    .find((section) => section.id === "mountain-path-hilgigars-and-stones")?.steps
    .find((step) => step.id === "mountain-path-field-loot");
  const lucidPlainsStep = chapter("disc-2.conde-petie-mountain-path")?.sections
    .find((section) => section.id === "mountain-path-hilgigars-and-stones")?.steps
    .find((step) => step.id === "lucid-plains-field-loot");
  const pualeiPlainsStep = chapter("disc-2.journey-to-iifa-tree")?.sections
    .find((section) => section.id === "journey-iifa-mountain-path-return")?.steps
    .find((step) => step.id === "pualei-plains-field-loot");
  for (const step of [mountainPathStep, lucidPlainsStep, pualeiPlainsStep]) {
    assert.match(step?.text ?? "", /use Steal before/);
    assert.match(step?.text ?? "", /normal KO/);
    assert.match(step?.detail ?? "", /chance-based/);
    assert.doesNotMatch(step?.text ?? "", /objective|checklist/i);
  }
  assert.match(mountainPathStep?.detail ?? "", /Gnoll's Common drop is a Sapphire/);
});

test("Kraken body and tentacle loot paths link to the one-time encounter and preserve side conflicts", () => {
  const encounterId = "encounter.memoria.kraken";
  const objectiveId = "disc-4.memoria.kraken-steals";
  const expected = [
    { id: "item-path.disc-4.memoria.kraken-genji-helmet-steal", enemyId: "enemy.kraken-memoria", itemId: "game-item.genji-helmet", method: "steal", slot: "common", rates: ["100%", "70%"] },
    { id: "item-path.disc-4.memoria.kraken-wizard-rod-steal", enemyId: "enemy.kraken-memoria", itemId: "game-item.wizard-rod", method: "steal", slot: "uncommon", rates: ["25%", "23%"] },
    { id: "item-path.disc-4.memoria.kraken-gluttons-robe-steal", enemyId: "enemy.kraken-memoria", itemId: "game-item.gluttons-robe", method: "steal", slot: "rare", rates: ["0.39%", "0.4%"] },
    { id: "item-path.disc-4.memoria.kraken-phoenix-pinion-drop", enemyId: "enemy.kraken-memoria", itemId: "game-item.phoenix-pinion", method: "drop", slot: "always", rates: ["100%"] },
    { id: "item-path.disc-4.memoria.kraken-phoenix-down-drop", enemyId: "enemy.kraken-memoria", itemId: "game-item.phoenix-down", method: "drop", slot: "common", rates: ["37.5%"] },
    { id: "item-path.disc-4.memoria.kraken-ether-drop", enemyId: "enemy.kraken-memoria", itemId: "game-item.ether", method: "drop", slot: "uncommon", rates: ["12.5%"] },
    { id: "item-path.disc-4.memoria.kraken-elixir-drop", enemyId: "enemy.kraken-memoria", itemId: "game-item.elixir", method: "drop", slot: "rare", rates: ["0.39%", "0.4%"] },
    { id: "item-path.disc-4.memoria.kraken-right-tentacle-wing-edge-steal", enemyId: "enemy.kraken-right-tentacle", itemId: "game-item.wing-edge", alternateSlotItemId: "game-item.elixir", method: "steal", slot: "common", rates: ["100%"], disputed: true, labelNormalization: "Very Common" },
    { id: "item-path.disc-4.memoria.kraken-left-tentacle-elixir-steal", enemyId: "enemy.kraken-left-tentacle", itemId: "game-item.elixir", method: "steal", slot: "common", rates: ["100%"], labelNormalization: "Very Common" },
    { id: "item-path.disc-4.memoria.kraken-right-tentacle-elixir-steal", enemyId: "enemy.kraken-right-tentacle", itemId: "game-item.elixir", method: "steal", slot: "common", disputed: true },
  ];
  const encounter = enemyEncounters.find((entry) => entry.id === encounterId);
  const paths = itemAcquisitionPaths.filter((entry) => expected.some((item) => item.id === entry.id));

  assert.equal(paths.length, expected.length);
  assert.equal(encounter?.kind, "boss");
  assert.deepEqual(encounter?.formation, [
    { enemyId: "enemy.kraken-memoria", quantity: 1 },
    { enemyId: "enemy.kraken-left-tentacle", quantity: 1 },
    { enemyId: "enemy.kraken-right-tentacle", quantity: 1 },
  ]);

  for (const item of expected) {
    const path = itemAcquisitionPaths.find((entry) => entry.id === item.id);
    const enemy = enemyRecords.find((entry) => entry.id === item.enemyId);
    const lootTable = item.method === "steal" ? enemy?.steals : enemy?.drops;
    const slot = lootTable?.find((entry) => entry.slot === item.slot &&
      (entry.itemId === item.itemId || entry.itemId === item.alternateSlotItemId));
    const requiredSources = new Set([...(encounter?.sourceIds ?? []), ...(slot?.sourceIds ?? [])]);

    assert.ok(path, `${item.id} exists`);
    assert.ok(slot, `${item.id} maps to a source-backed loot slot`);
    if (item.alternateSlotItemId) {
      assert.equal(slot?.itemId, item.alternateSlotItemId);
      assert.match(slot?.note ?? "", /Wing Edge/);
    }
    assert.equal(path?.chapterId, "disc-4.memoria");
    assert.equal(path?.itemId, item.itemId);
    assert.equal(path?.method, item.method);
    assert.equal(path?.quantity, 1);
    assert.equal(path?.availability, "one-time-encounter");
    assert.equal(path?.enemyId, item.enemyId);
    assert.equal(path?.enemyLootSlot, item.slot);
    assert.deepEqual(path?.encounterIds, [encounterId]);
    assert.ok(path?.walkthroughObjectiveIds?.includes(objectiveId));
    assert.ok([...requiredSources].every((sourceId) => path?.sourceIds.includes(sourceId)), `${item.id} includes enemy, encounter, and slot provenance`);
    assert.ok(path?.sourceIds.every((sourceId) => sources.some((source) => source.id === sourceId)));
    for (const rate of item.rates ?? []) assert.ok(path?.conditions?.includes(rate), `${item.id} preserves source-reported ${rate}`);
    if (item.method === "steal") {
      assert.match(path?.conditions ?? "", /chance-based/);
      assert.ok(path?.sourceIds.includes("opatil-steal-list"));
    } else if (item.slot === "always") {
      assert.match(path?.conditions ?? "", /Always/);
      assert.match(path?.conditions ?? "", /victory/);
    } else {
      assert.match(path?.conditions ?? "", /conditional/);
      assert.match(path?.conditions ?? "", /normal KO/);
      assert.match(path?.conditions ?? "", /not guaranteed/);
      assert.ok(path?.sourceIds.includes("opatil-drop-list"));
    }
    if (item.disputed) assert.match(`${path?.conditions ?? ""} ${path?.notes ?? ""}`, /disputed/i);
    if (item.labelNormalization) {
      assert.match(`${path?.conditions ?? ""} ${path?.notes ?? ""}`, new RegExp(item.labelNormalization));
      assert.match(`${path?.conditions ?? ""} ${path?.notes ?? ""}`, /normaliz\w* to Common/i);
    }
  }

  const rightTentacle = enemyRecords.find((entry) => entry.id === "enemy.kraken-right-tentacle");
  const rightTentacleSlot = rightTentacle?.steals.find((slot) => slot.slot === "common");
  assert.equal(rightTentacle?.steals.filter((slot) => slot.slot === "common").length, 1);
  assert.ok(rightTentacleSlot?.itemId === "game-item.elixir");
  assert.ok(rightTentacleSlot?.sourceIds.includes("gamefaqs-memoria-71891"));
  assert.ok(["gamefaqs-monster-list-20490", "rpgclassics-kraken-bestiary", "opatil-steal-list"].every((sourceId) => rightTentacleSlot?.sourceIds.includes(sourceId)));
  assert.match(rightTentacleSlot?.note ?? "", /disputed/i);
  assert.match(rightTentacleSlot?.note ?? "", /Very Common.*normalizes.*Common/i);
  const leftTentacle = enemyRecords.find((entry) => entry.id === "enemy.kraken-left-tentacle");
  const leftTentacleSlot = leftTentacle?.steals.find((slot) => slot.slot === "common");
  assert.match(leftTentacleSlot?.note ?? "", /Very Common.*normalizes.*Common/i);
});

test("White Robe links the Sea at Dusk treasure, repeatable Daguerreo synthesis, and optional inventory targets", () => {
  const whiteRobePaths = itemAcquisitionPaths.filter((path) => path.itemId === "game-item.white-robe");
  const chocographPath = whiteRobePaths.find((path) => path.id === "item-path.disc-3.aerial-exploration.white-robe-sea-at-dusk");
  const synthesisPath = whiteRobePaths.find((path) => path.id === "item-path.disc-3.aerial-exploration.white-robe-daguerreo-synthesis");
  const kujaPath = whiteRobePaths.find((path) => path.id === "item-path.disc-4.the-final-battle.trance-kuja-white-robe-steal");
  const blackCatCandidate = whiteRobePaths.find((path) => path.id === "item-path.disc-4.return-to-gaia.white-robe-black-cat-synthesis");
  const recipe = synthesisRecipes.find((entry) => entry.id === "synthesis-recipe.white-robe");
  const objective = objectives.find((entry) => entry.id === "disc-3.white-robe");
  const targets = sourceInventoryTargets.filter((entry) => entry.itemId === "game-item.white-robe");
  const abilities = equipmentAbilityClaims.filter((entry) => entry.itemId === "game-item.white-robe");
  const steps = walkthroughChapters.flatMap((chapter) => chapter.sections.flatMap((section) => section.steps));

  assert.equal(whiteRobePaths.length, 4);
  assert.equal(chocographPath?.method, "chocograph");
  assert.equal(chocographPath?.availability, "single-use");
  assert.match(chocographPath?.conditions ?? "", /Chocograph #17: Sea at Dusk/);
  assert.equal(synthesisPath?.method, "synthesis");
  assert.equal(synthesisPath?.availability, "repeatable");
  assert.equal(synthesisPath?.recipeId, "synthesis-recipe.white-robe");
  assert.equal(synthesisPath?.cost?.amount, 8000);
  assert.equal(blackCatCandidate?.availability, "limited-window");
  assert.equal(blackCatCandidate?.cost?.amount, 8000);
  assert.ok(blackCatCandidate?.sourceIds.includes("icksmehl-shops-disc-4"));
  assert.ok(blackCatCandidate?.sourceIds.includes("gamefaqs-shops-71891"));
  assert.equal(recipe?.resultItemId, "game-item.white-robe");
  assert.equal(recipe?.cost.amount, 8000);
  assert.deepEqual(recipe?.ingredients.map((ingredient) => ingredient.itemId).sort(), ["game-item.gaia-gear", "game-item.jade-armlet"]);
  assert.ok(kujaPath?.walkthroughObjectiveIds?.includes("disc-3.white-robe"));
  assert.ok(objective?.chapterIds?.includes("disc-4.final-preparations"));
  assert.equal(targets.find((entry) => entry.basis === "end-inventory")?.targetQuantity, 3);
  assert.equal(targets.find((entry) => entry.basis === "buy-column-total")?.targetQuantity, 1);
  assert.deepEqual(abilities.map((entry) => entry.abilityName).sort(), ["Auto-Potion", "Holy", "Loudmouth"]);
  assert.ok(steps.find((step) => step.id === "high-seas-ocean-chocographs")?.text.includes("White Robe"));
  assert.ok(steps.find((step) => step.id === "aerial-daguerreo-rank-and-synthesis")?.detail?.includes("White Robe from Gaia Gear + Jade Armlet for 8,000 Gil"));
  assert.ok(steps.find((step) => step.id === "final-preparations-open-activities")?.objectiveIds?.includes("disc-3.white-robe"));
  for (const path of [chocographPath, synthesisPath, kujaPath]) {
    assert.ok(path?.walkthroughObjectiveIds?.includes("disc-3.white-robe"));
    assert.ok(path?.sourceIds.every((sourceId) => sources.some((source) => source.id === sourceId)));
  }
});

test("Reflect Ring and Madain's Ring link every listed recovery route, recipe, and optional quantity", () => {
  const reflectRingPaths = itemAcquisitionPaths.filter((path) => path.itemId === "game-item.reflect-ring");
  const madainRingPaths = itemAcquisitionPaths.filter((path) => path.itemId === "game-item.madain-ring");
  const reflectRecipe = synthesisRecipes.find((recipe) => recipe.id === "synthesis-recipe.reflect-ring");
  const madainRecipe = synthesisRecipes.find((recipe) => recipe.id === "synthesis-recipe.madain-ring");
  const reflectObjective = objectives.find((objective) => objective.id === "disc-2.reflect-ring");
  const madainObjective = objectives.find((objective) => objective.id === "disc-2.madain-ring");
  const reflectTargets = sourceInventoryTargets.filter((target) => target.itemId === "game-item.reflect-ring");
  const madainTargets = sourceInventoryTargets.filter((target) => target.itemId === "game-item.madain-ring");
  const reflectAbilities = equipmentAbilityClaims.filter((claim) => claim.itemId === "game-item.reflect-ring");
  const madainAbilities = equipmentAbilityClaims.filter((claim) => claim.itemId === "game-item.madain-ring");
  const steps = walkthroughChapters.flatMap((chapter) => chapter.sections.flatMap((section) => section.steps));
  const reflectSynthesisPaths = reflectRingPaths.filter((path) => path.method === "synthesis");
  const madainSynthesisPaths = madainRingPaths.filter((path) => path.method === "synthesis");
  const reflectAuction = reflectRingPaths.find((path) => path.method === "auction");
  const madainAuction = madainRingPaths.find((path) => path.method === "auction");
  const fossilPath = madainRingPaths.find((path) => path.id === "item-path.disc-2.journey-to-outer-continent.madain-ring-fossil-roo-digging");
  const crackPath = madainRingPaths.find((path) => path.id === "item-path.disc-3.forgotten-continent.madain-ring-near-landing-mountain-crack");
  const hadesPath = reflectRingPaths.find((path) => path.id === "item-path.disc-4.memoria.hades-reflect-ring-steal");

  assert.equal(gameItems.find((item) => item.id === "game-item.madain-ring")?.name, "Madain's Ring");
  assert.equal(reflectRingPaths.length, 7);
  assert.equal(madainRingPaths.length, 8);
  assert.equal(reflectAuction?.availability, "single-use");
  assert.match(reflectAuction?.conditions ?? "", /non-repeatable/);
  assert.equal(madainAuction?.availability, "repeatable");
  assert.equal(fossilPath?.availability, "conditional");
  assert.ok(fossilPath?.walkthroughObjectiveIds?.includes("disc-2.journey-to-outer-continent.one-ring"));
  assert.equal(crackPath?.availability, "single-use");
  assert.match(crackPath?.conditions ?? "", /#2.*#3/);
  assert.ok(crackPath?.walkthroughObjectiveIds?.includes("disc-3.forgotten-continent.mountain-cracks"));
  assert.equal(hadesPath?.method, "steal");
  assert.ok(hadesPath?.walkthroughObjectiveIds?.includes("disc-2.reflect-ring"));

  assert.deepEqual(reflectSynthesisPaths.map((path) => path.shopId).sort(), [
    "alexandria.synthesis-shop.disc-3-4",
    "black-mage-village.synthesis-shop.disc-2-3",
    "daguerreo.synthesis-expert",
    "lindblum.synthesis-shop.disc-3-4",
    "treno.synthesis-shop.disc-3-4",
  ].sort());
  assert.deepEqual(madainSynthesisPaths.map((path) => path.shopId).sort(), [
    "alexandria.synthesis-shop.disc-3-4",
    "black-mage-village.synthesis-shop.disc-2-3",
    "daguerreo.synthesis-expert",
    "lindblum.synthesis-shop.disc-3-4",
    "treno.synthesis-shop.disc-3-4",
  ].sort());
  for (const path of [...reflectSynthesisPaths, ...madainSynthesisPaths]) {
    assert.equal(path.availability, "repeatable");
    assert.ok(path.recipeId);
    assert.ok(path.walkthroughObjectiveIds?.some((id) => id === "disc-2.reflect-ring" || id === "disc-2.madain-ring"));
    assert.ok(path.sourceIds.every((sourceId) => sources.some((source) => source.id === sourceId)));
  }

  assert.equal(reflectRecipe?.resultItemId, "game-item.reflect-ring");
  assert.equal(reflectRecipe?.cost.amount, 7000);
  assert.deepEqual(reflectRecipe?.ingredients.map((ingredient) => ingredient.itemId).sort(), ["game-item.anklet", "game-item.madain-ring"]);
  assert.equal(madainRecipe?.resultItemId, "game-item.madain-ring");
  assert.equal(madainRecipe?.cost.amount, 3000);
  assert.deepEqual(madainRecipe?.ingredients.map((ingredient) => ingredient.itemId).sort(), ["game-item.bone-wrist", "game-item.stardust-rod"]);
  assert.ok(reflectObjective?.chapterIds?.includes("disc-4.memoria"));
  assert.ok(madainObjective?.chapterIds?.includes("disc-3.forgotten-continent"));
  assert.equal(reflectTargets.find((target) => target.basis === "end-inventory")?.targetQuantity, 9);
  assert.equal(reflectTargets.find((target) => target.basis === "buy-column-total")?.targetQuantity, 8);
  assert.equal(madainTargets.find((target) => target.basis === "end-inventory")?.targetQuantity, 9);
  assert.equal(madainTargets.find((target) => target.basis === "buy-column-total")?.targetQuantity, 22);
  assert.deepEqual(reflectAbilities.map((claim) => claim.abilityName).sort(), ["Auto-Reflect", "Distract", "Reflect"]);
  assert.deepEqual(madainAbilities.map((claim) => claim.abilityName).sort(), ["Body Temp", "Chemist", "Guardian Mog"]);

  assert.ok(steps.find((step) => step.id === "treno-fairy-earrings-auction")?.objectiveIds?.includes("disc-2.reflect-ring"));
  assert.ok(steps.find((step) => step.id === "fossil-roo-madains-ring")?.detail?.includes("later sources provide alternatives"));
  assert.ok(steps.find((step) => step.id === "forgotten-continent-mountain-cracks")?.objectiveIds?.includes("disc-2.madain-ring"));
  assert.ok(steps.find((step) => step.id === "aerial-daguerreo-rank-and-synthesis")?.detail?.includes("Reflect Ring (Anklet + Madain's Ring, 7,000 Gil)"));
  for (const path of [...reflectRingPaths, ...madainRingPaths]) {
    assert.ok(path.walkthroughObjectiveIds?.includes(path.itemId === "game-item.reflect-ring" ? "disc-2.reflect-ring" : "disc-2.madain-ring"));
    assert.ok(path.sourceIds.every((sourceId) => sources.some((source) => source.id === sourceId)));
  }
});

test("Rosetta Ring links its Stellazzio, Friendly Yan, Mountain Crack, and Disc IV synthesis routes", () => {
  const rosettaPaths = itemAcquisitionPaths.filter((path) => path.itemId === "game-item.rosetta-ring");
  const stellaPath = rosettaPaths.find((path) => path.id === "item-path.disc-3.aerial-exploration.rosetta-ring-stellazzio-reward");
  const yanPath = rosettaPaths.find((path) => path.id === "item-path.disc-3.aerial-exploration.rosetta-ring-friendly-yan-gift");
  const crackPath = rosettaPaths.find((path) => path.id === "item-path.disc-3.on-the-high-seas.rosetta-ring-mountain-crack-1");
  const synthesisPath = rosettaPaths.find((path) => path.id === "item-path.disc-4.return-to-gaia.rosetta-ring-black-mage-village-synthesis");
  const recipe = synthesisRecipes.find((entry) => entry.id === "synthesis-recipe.rosetta-ring");
  const objective = objectives.find((entry) => entry.id === "disc-3.aerial-exploration.rosetta-ring-stellazzio");
  const targets = sourceInventoryTargets.filter((target) => target.itemId === "game-item.rosetta-ring");
  const abilities = equipmentAbilityClaims.filter((claim) => claim.itemId === "game-item.rosetta-ring");
  const steps = walkthroughChapters.flatMap((chapter) => chapter.sections.flatMap((section) => section.steps));

  assert.equal(rosettaPaths.length, 4);
  assert.ok(stellaPath);
  assert.equal(stellaPath.method, "quest-reward");
  assert.equal(stellaPath.availability, "single-use");
  assert.ok(stellaPath.conditions.includes("ten Stellazzio"));
  assert.ok(stellaPath.walkthroughObjectiveIds.includes("disc-3.aerial-exploration.rosetta-ring-stellazzio"));
  assert.equal(yanPath?.method, "quest-reward");
  assert.equal(yanPath?.availability, "conditional");
  assert.match(yanPath?.conditions ?? "", /other eight.*Diamond/);
  assert.match(yanPath?.notes ?? "", /Always drop.*gift route.*not directly verified/);
  assert.ok(yanPath?.walkthroughObjectiveIds?.includes("disc-3.aerial-exploration.friendly-yan"));
  assert.equal(crackPath?.availability, "single-use");
  assert.ok(crackPath?.walkthroughObjectiveIds?.includes("disc-3.on-the-high-seas.mountain-crack"));
  assert.equal(synthesisPath?.availability, "repeatable");
  assert.equal(synthesisPath?.shopId, "black-mage-village.synthesis-shop.disc-4");
  assert.equal(synthesisPath?.cost?.amount, 24000);
  assert.ok(synthesisPath?.walkthroughObjectiveIds?.includes("disc-4.return-to-gaia.updated-shops"));

  assert.equal(recipe?.resultItemId, "game-item.rosetta-ring");
  assert.equal(recipe?.cost.amount, 24000);
  assert.deepEqual(recipe?.ingredients.map((ingredient) => ingredient.itemId).sort(), ["game-item.holy-lance", "game-item.madain-ring"]);
  assert.ok(objective?.chapterIds?.includes("disc-3.aerial-exploration"));
  assert.equal(targets.find((target) => target.basis === "end-inventory")?.targetQuantity, 9);
  assert.equal(targets.find((target) => target.basis === "buy-column-total")?.targetQuantity, 13);
  assert.deepEqual(abilities.map((claim) => claim.abilityName).sort(), ["Concentrate", "Level Up", "Reflectx2"]);
  assert.ok(steps.find((step) => step.id === "aerial-treno-stellazzio")?.objectiveIds?.includes("disc-3.aerial-exploration.rosetta-ring-stellazzio"));
  assert.ok(steps.find((step) => step.id === "aerial-friendly-yan-gift")?.text.includes("Rosetta Ring"));
  assert.ok(steps.find((step) => step.id === "gaia-return-shop-stock")?.detail?.includes("Rosetta Ring from Madain's Ring + Holy Lance (24,000)"));
  assert.ok(steps.find((step) => step.id === "final-preparations-open-activities")?.detail?.includes("Buy/Synth total 13"));
  for (const path of rosettaPaths) {
    assert.ok(path.sourceIds.every((sourceId) => sources.some((source) => source.id === sourceId)));
  }
});

test("Coral Ring keeps its Festival prize, synthesis recovery routes, abilities, and optional quantities distinct", () => {
  const coralPaths = itemAcquisitionPaths.filter((path) => path.itemId === "game-item.coral-ring");
  const coralSynthesisPaths = coralPaths.filter((path) => path.method === "synthesis");
  const festivalPath = coralPaths.find((path) => path.id === "item-path.disc-1.lindblum.coral-ring-freya-festival-reward");
  const lindblumPath = coralPaths.find((path) => path.id === "item-path.disc-2.return-to-lindblum.coral-ring-post-cleyra-synthesis");
  const trenoDisc2Path = coralPaths.find((path) => path.id === "item-path.disc-2.treno.coral-ring-synthesis");
  const laterTrenoPath = coralPaths.find((path) => path.id === "item-path.disc-3.on-the-high-seas.coral-ring-treno-synthesis");
  const disc4BlackMagePath = coralPaths.find((path) => path.id === "item-path.disc-4.return-to-gaia.coral-ring-black-mage-village-synthesis");
  const recipe = synthesisRecipes.find((entry) => entry.id === "synthesis-recipe.coral-ring");
  const targets = sourceInventoryTargets.filter((target) => target.itemId === "game-item.coral-ring");
  const abilities = equipmentAbilityClaims.filter((claim) => claim.itemId === "game-item.coral-ring");
  const item = gameItems.find((entry) => entry.id === "game-item.coral-ring");
  const returnLindblumSections = walkthroughChapters.flatMap((chapter) => chapter.sections);
  const returnLindblumStep = returnLindblumSections.flatMap((section) => section.steps)
    .find((step) => step.id === "return-lindblum-shop-preparation");
  const returnLindblumSection = returnLindblumSections.find((section) => section.id === "return-lindblum-business-district");
  const trenoSection = returnLindblumSections.find((section) => section.id === "treno-city-pickups-and-mognet");
  const trenoStep = trenoSection?.steps.find((step) => step.id === "treno-mogrich-letter");
  const trenoObjective = objectives.find((objective) => objective.id === "disc-2.treno.shop-stock-window");

  assert.equal(coralPaths.length, 10);
  assert.equal(coralSynthesisPaths.length, 9);
  assert.ok(coralSynthesisPaths.every((path) => path.recipeId === "synthesis-recipe.coral-ring" && path.cost?.amount === 1200));
  assert.equal(festivalPath?.method, "quest-reward");
  assert.equal(festivalPath?.availability, "conditional");
  assert.equal(lindblumPath?.availability, "repeatable");
  assert.equal(lindblumPath?.cost?.amount, 1200);
  assert.ok(lindblumPath?.walkthroughObjectiveIds?.includes("disc-2.return-to-lindblum.cleyra-recovery-shops"));
  assert.equal(trenoDisc2Path?.availability, "repeatable");
  assert.match(trenoDisc2Path?.conditions ?? "", /DrSlice.*Treno \(Disk 2\).*Coral Ring/i);
  assert.match(trenoDisc2Path?.conditions ?? "", /RPGClassics, Gamer Guides, and Final Fantasy Wiki/);
  assert.match(trenoDisc2Path?.conditions ?? "", /GameFAQs Shops omits Coral Ring.*source-table difference/i);
  assert.ok(trenoDisc2Path?.conditions?.includes("actual menu stock and release-specific behavior remain unverified"));
  assert.ok(["drslice-treno-synthesis-disc2", "ffwiki-treno", "gamerguides-treno", "rpgclassics-synthesis", "gamefaqs-shops-71891"]
    .every((sourceId) => trenoDisc2Path?.sourceIds.includes(sourceId)));
  assert.equal(laterTrenoPath?.availability, "repeatable");
  assert.equal(disc4BlackMagePath?.availability, "conditional");
  assert.equal(disc4BlackMagePath?.shopId, "black-mage-village.synthesis-shop.disc-4");
  assert.equal(disc4BlackMagePath?.cost?.amount, 1200);
  assert.deepEqual(disc4BlackMagePath?.sourceIds, ["ffmaster-synthesis", "cour89-black-mage-village-shops"]);
  assert.match(disc4BlackMagePath?.conditions ?? "", /Disc II–III table.*omits Coral Ring.*Disc IV table/);

  assert.equal(recipe?.resultItemId, "game-item.coral-ring");
  assert.equal(recipe?.cost.amount, 1200);
  assert.deepEqual(recipe?.ingredients.map((ingredient) => ingredient.itemId).sort(), ["game-item.lightning-staff", "game-item.rod"]);
  assert.equal(targets.find((target) => target.basis === "end-inventory")?.targetQuantity, 9);
  assert.equal(targets.find((target) => target.basis === "buy-column-total")?.targetQuantity, 8);
  assert.deepEqual(abilities.map((claim) => claim.abilityName).sort(), ["Insomniac", "Lancer", "Man Eater"]);
  assert.ok(item?.sourceIds.includes("rpgclassics-synthesis"));
  assert.ok(["drslice-treno-synthesis-disc2", "ffwiki-treno", "gamerguides-treno"]
    .every((sourceId) => item?.sourceIds.includes(sourceId) && recipe?.sourceIds.includes(sourceId)));
  assert.ok(returnLindblumStep?.detail?.includes("Lightning Staff + Rod for 1,200 Gil"));
  assert.ok(returnLindblumSection?.sourceIds?.includes("rpgclassics-synthesis"));
  assert.ok(trenoSection?.sourceIds?.includes("drslice-treno-synthesis-disc2"));
  assert.ok(trenoStep?.detail?.includes("GameFAQs Shops omits Coral Ring from its Disc II Treno recipe table"));
  assert.ok(trenoObjective?.sourceIds.includes("ffwiki-treno"));
  for (const path of coralPaths) {
    assert.ok(path.sourceIds.every((sourceId) => sources.some((source) => source.id === sourceId)));
  }
});

test("Rod links Garnet's starting copy, shop and chest sources, Coral Ring synthesis, and its abilities", () => {
  const rodPaths = itemAcquisitionPaths.filter((path) => path.itemId === "game-item.rod");
  const startingPath = rodPaths.find((path) => path.method === "starting-equipment");
  const daliPath = rodPaths.find((path) => path.id === "item-path.disc-1.village-of-dali.rod-shop");
  const lindblumPath = rodPaths.find((path) => path.id === "item-path.disc-1.lindblum.rod-pre-cleyra-shop");
  const ipsenPath = rodPaths.find((path) => path.id === "item-path.disc-3.ipsens-castle.rod-chest");
  const coralRecipe = synthesisRecipes.find((recipe) => recipe.id === "synthesis-recipe.coral-ring");
  const targets = sourceInventoryTargets.filter((target) => target.itemId === "game-item.rod");
  const abilities = equipmentAbilityClaims.filter((claim) => claim.itemId === "game-item.rod");

  assert.equal(rodPaths.length, 4);
  assert.equal(startingPath?.chapterId, "disc-1.alexandria");
  assert.equal(daliPath?.cost?.amount, 260);
  assert.equal(lindblumPath?.availability, "limited-window");
  assert.equal(lindblumPath?.cost?.amount, 260);
  assert.ok(lindblumPath?.walkthroughObjectiveIds?.includes("disc-1.lindblum.pre-cleyra-stock"));
  assert.equal(ipsenPath?.method, "chest");
  assert.ok(ipsenPath?.walkthroughObjectiveIds?.includes("disc-3.ipsens-castle.pickups"));
  assert.ok(coralRecipe?.ingredients.some((ingredient) => ingredient.itemId === "game-item.rod"));
  assert.equal(targets.find((target) => target.basis === "end-inventory")?.targetQuantity, 2);
  assert.equal(targets.find((target) => target.basis === "buy-column-total")?.targetQuantity, 8);
  assert.deepEqual(abilities.map((claim) => claim.abilityName).sort(), ["Cure", "Panacea", "Protect"]);
  for (const path of rodPaths) {
    assert.ok(path.sourceIds.every((sourceId) => sources.some((source) => source.id === sourceId)));
  }
});

test("Cour89's Daguerreo tables add modern-guide counterevidence without resolving Disc IV Tiger Fangs stock", () => {
  const source = sources.find((entry) => entry.id === "cour89-daguerreo-shops");
  const skaschSource = sources.find((entry) => entry.id === "skasch-perfect-save-guide");
  const item = gameItems.find((entry) => entry.id === "game-item.tiger-fangs");
  const disc3Path = itemAcquisitionPaths.find((entry) => entry.id === "item-path.disc-3-stock.daguerreo.tiger-fangs");
  const disc4Path = itemAcquisitionPaths.find((entry) => entry.id === "item-path.disc-4.return-to-gaia.tiger-fangs-daguerreo-shop");
  const shopObjective = objectives.find((entry) => entry.id === "disc-4.return-to-gaia.updated-shops");
  const finalStockObjective = objectives.find((entry) => entry.id === "disc-3.preparing-to-leave.final-stock-ability-review");
  const deathguiseWarning = missables.find((entry) => entry.id === "missable.disc-4.memoria.deathguise-steals");
  const finalStockWarning = missables.find((entry) => entry.id === "missable.disc-3.preparing-to-leave.final-stock-ability-review");
  const gaiaChapter = walkthroughChapters.find((entry) => entry.areaId === "disc-4.return-to-gaia");
  const shopSection = gaiaChapter?.sections.find((entry) => entry.steps.some((step) => step.id === "gaia-return-shop-stock"));
  const shopStep = shopSection?.steps.find((entry) => entry.id === "gaia-return-shop-stock");
  const memoriaSection = walkthroughChapters.find((entry) => entry.areaId === "disc-4.memoria")
    ?.sections.find((entry) => entry.steps.some((step) => step.id === "memoria-deathguise-steals"));
  const deathguiseStep = memoriaSection?.steps.find((entry) => entry.id === "memoria-deathguise-steals");

  assert.equal(source?.url, "https://cour89.com/ff9/shops/daguerreo.php");
  assert.match(source?.notes ?? "", /Disc III.*13,500 Gil.*Disc IV.*omits Tiger Fangs/);
  assert.match(source?.notes ?? "", /PS4, Switch, Xbox One, Steam, iOS, and Android/);
  assert.match(source?.notes ?? "", /does not compare behavior by release or build/);
  assert.match(source?.notes ?? "", /not proof that the item is unavailable in game/);
  assert.match(skaschSource?.notes ?? "", /defines a missable item as one that can no longer be purchased on Disc IV/);
  assert.match(skaschSource?.notes ?? "", /Tiger Fangs as P2 \(Amarant plus one inventory copy\) and B2 \(two bought at Daguerreo\)/);
  assert.match(skaschSource?.notes ?? "", /inference from the guide's definition, not direct inventory proof/);
  assert.equal(disc3Path?.availability, "limited-window");
  assert.equal(disc3Path?.cost?.amount, 13500);
  assert.ok(disc3Path?.sourceIds.includes("cour89-daguerreo-shops"));
  assert.ok(disc3Path?.sourceIds.includes("skasch-perfect-save-guide"));
  assert.match(disc3Path?.conditions ?? "", /skasch's perfect-save guide defines items unavailable to buy on Disc IV as missable/);
  assert.equal(disc4Path?.availability, "limited-window");
  assert.ok(disc4Path?.sourceIds.includes("cavesofnarshe-ff9-disc-4-map"));
  assert.ok(disc4Path?.sourceIds.includes("cour89-daguerreo-shops"));
  assert.ok(disc4Path?.sourceIds.includes("gamefaqs-daguerreo-71891"));
  assert.ok(disc4Path?.sourceIds.includes("skasch-perfect-save-guide"));
  assert.match(disc4Path?.conditions ?? "", /Cour89.*omit it from changed Disc IV stock/);
  assert.match(disc4Path?.conditions ?? "", /Disc III remains the safe purchase checkpoint/);
  assert.ok(item?.sourceIds.includes("cour89-daguerreo-shops"));
  assert.ok(shopObjective?.sourceIds.includes("cour89-daguerreo-shops"));
  assert.ok(finalStockObjective?.sourceIds.includes("cour89-daguerreo-shops"));
  assert.ok(finalStockWarning?.sourceIds.includes("cour89-daguerreo-shops"));
  assert.match(finalStockWarning?.consequence ?? "", /Cour89 lists Tiger Fangs in its Disc III table but omits it from the changed Disc IV table/);
  assert.match(finalStockWarning?.nextAvailability ?? "", /Cour89's Disc III\/IV tables list and omit it respectively/);
  assert.ok(deathguiseWarning?.sourceIds.includes("cour89-daguerreo-shops"));
  assert.ok(deathguiseWarning?.sourceIds.includes("skasch-perfect-save-guide"));
  assert.ok(deathguiseWarning?.sourceIds.includes("gamefaqs-daguerreo-71891"));
  assert.match(shopStep?.detail ?? "", /Cour89 lists it for 13,500 on Disc III but omits it from its changed Disc IV table/);
  assert.match(shopStep?.detail ?? "", /without verifying stock separately by build/);
  assert.ok(shopSection?.sourceIds.includes("skasch-perfect-save-guide"));
  assert.match(shopStep?.detail ?? "", /implying a Disc III cutoff from the table context without directly dating that row/);
  assert.ok(memoriaSection?.sourceIds.includes("gamefaqs-daguerreo-71891"));
  assert.ok(memoriaSection?.sourceIds.includes("skasch-perfect-save-guide"));
  assert.match(deathguiseStep?.detail ?? "", /GameFAQs' Disc IV Daguerreo route confirms changed weapon stock but does not enumerate Tiger Fangs/);
});

test("later Lindblum synthesis paths crosswalk all 25 GameFAQs Shops and RPGClassics recipes", () => {
  const shopId = "lindblum.synthesis-shop.disc-3-4";
  const objectiveId = "disc-3.on-the-high-seas.lindblum-synthesis";
  const expected = [
    ["game-item.the-ogre", "synthesis-recipe.the-ogre", 700],
    ["game-item.exploda", "synthesis-recipe.exploda", 1000],
    ["game-item.rune-tooth", "synthesis-recipe.rune-tooth", 2000],
    ["game-item.angel-bless", "synthesis-recipe.angel-bless", 9000],
    ["game-item.cotton-robe", "synthesis-recipe.cotton-robe", 1000],
    ["game-item.silk-robe", "synthesis-recipe.silk-robe", 2000],
    ["game-item.magician-robe", "synthesis-recipe.magician-robe", 3000],
    ["game-item.desert-boots", "synthesis-recipe.desert-boots", 300],
    ["game-item.yellow-scarf", "synthesis-recipe.yellow-scarf", 400],
    ["game-item.glass-buckle", "synthesis-recipe.glass-buckle", 500],
    ["game-item.germinas-boots", "synthesis-recipe.germinas-boots", 900],
    ["game-item.cachusha", "synthesis-recipe.cachusha", 1000],
    ["game-item.coral-ring", "synthesis-recipe.coral-ring", 1200],
    ["game-item.gold-choker", "synthesis-recipe.gold-choker", 1300],
    ["game-item.magician-shoes", "synthesis-recipe.magician-shoes", 1500],
    ["game-item.barette", "synthesis-recipe.barette", 1800],
    ["game-item.power-belt", "synthesis-recipe.power-belt", 2000],
    ["game-item.madain-ring", "synthesis-recipe.madain-ring", 3000],
    ["game-item.fairy-earrings", "synthesis-recipe.fairy-earrings", 3200],
    ["game-item.extension", "synthesis-recipe.extension", 3500],
    ["game-item.reflect-ring", "synthesis-recipe.reflect-ring", 7000],
    ["game-item.anklet", "synthesis-recipe.anklet", 4000],
    ["game-item.feather-boots", "synthesis-recipe.feather-boots", 4000],
    ["game-item.black-belt", "synthesis-recipe.black-belt", 4000],
    ["game-item.pearl-rouge", "synthesis-recipe.pearl-rouge", 5000],
  ];
  const shopPaths = itemAcquisitionPaths.filter((path) => path.shopId === shopId);
  const objective = objectives.find((entry) => entry.id === objectiveId);
  const highSeasChapter = walkthroughChapters.find((entry) => entry.areaId === "disc-3.on-the-high-seas");
  const lindblumStep = highSeasChapter?.sections.flatMap((section) => section.steps)
    .find((step) => step.id === "high-seas-lindblum-stock");

  assert.equal(shopPaths.length, expected.length);
  assert.equal(new Set(shopPaths.map((path) => path.itemId)).size, expected.length);
  assert.ok(objective);
  assert.ok(objective?.chapterIds.includes("disc-3.on-the-high-seas"));
  assert.ok(objective?.sourceIds.includes("gamefaqs-shops-71891"));
  assert.ok(objective?.sourceIds.includes("rpgclassics-synthesis"));
  assert.ok(lindblumStep?.objectiveIds?.includes(objectiveId));
  assert.match(lindblumStep?.detail ?? "", /25 recipes/);
  assert.match(lindblumStep?.detail ?? "", /Rune Tooth is cost-conflicted/);

  for (const [itemId, recipeId, cost] of expected) {
    const path = shopPaths.find((entry) => entry.itemId === itemId);
    const recipe = synthesisRecipes.find((entry) => entry.id === recipeId);
    assert.ok(path, `${itemId} has a later Lindblum synthesis path`);
    assert.ok(gameItems.some((item) => item.id === itemId), `${itemId} is cataloged`);
    assert.equal(path?.method, "synthesis");
    assert.equal(path?.availability, itemId === "game-item.gold-choker" ? "conditional" : "repeatable");
    assert.equal(path?.recipeId, recipeId);
    assert.equal(path?.cost?.amount, cost);
    assert.ok(path?.walkthroughObjectiveIds?.includes(objectiveId));
    assert.ok(path?.sourceIds.includes("gamefaqs-items-71891"));
    assert.ok(path?.sourceIds.includes("gamefaqs-shops-71891"));
    assert.ok(path?.sourceIds.includes("rpgclassics-synthesis"));
    assert.equal(recipe?.resultItemId, itemId);
    for (const ingredient of recipe?.ingredients ?? []) {
      assert.ok(gameItems.some((item) => item.id === ingredient.itemId), `${recipeId} ingredient ${ingredient.itemId} is cataloged`);
    }
  }

  assert.match(shopPaths.find((path) => path.itemId === "game-item.rune-tooth")?.conditions ?? "", /GameFAQs Shops lists 1,000 Gil.*RPGClassics lists 2,000/);
  assert.match(shopPaths.find((path) => path.itemId === "game-item.magician-robe")?.conditions ?? "", /GameFAQs Items' 4,000-Gil field is sell value, not a synthesis fee/);
  assert.match(shopPaths.find((path) => path.itemId === "game-item.extension")?.conditions ?? "", /GameFAQs Items' 5,000-Gil field is sell value, not a synthesis fee/);
});

test("Disc IV Gold Choker recovery cross-check preserves the Daguerreo uncertainty", () => {
  const goldChoker = gameItems.find((item) => item.id === "game-item.gold-choker");
  const goldChokerRecipe = synthesisRecipes.find((recipe) => recipe.id === "synthesis-recipe.gold-choker");
  const disc4Path = itemAcquisitionPaths.find((path) => path.id === "item-path.disc-4.return-to-gaia.gold-choker-synthesis");
  const daguerreoPath = itemAcquisitionPaths.find((path) => path.id === "item-path.disc-3.aerial-exploration.daguerreo-gold-choker-synthesis");
  const drSlice = sources.find((source) => source.id === "drslice-black-cat-synthesis-disc4");
  const ffmaster = sources.find((source) => source.id === "ffmaster-synthesis");
  const exodus = sources.find((source) => source.id === "ffexodus-synthesis");
  const itemAbilityFaq = sources.find((source) => source.id === "gamefaqs-item-ability-10332");
  const objective = objectives.find((entry) => entry.id === "disc-4.return-to-gaia.updated-shops");
  const daguerreoObjective = objectives.find((entry) => entry.id === "disc-3.aerial-exploration.daguerreo-stock");
  const shopStep = walkthroughChapters.find((chapter) => chapter.areaId === "disc-4.return-to-gaia")
    ?.sections.flatMap((section) => section.steps)
    .find((step) => step.id === "gaia-return-shop-stock");
  const daguerreoSection = walkthroughChapters.find((chapter) => chapter.areaId === "disc-3.aerial-exploration")
    ?.sections.find((section) => section.steps.some((step) => step.id === "aerial-gold-choker-menu-check"));
  const daguerreoMenuStep = daguerreoSection?.steps.find((step) => step.id === "aerial-gold-choker-menu-check");
  const exodusPathIds = [
    "item-path.disc-2.treno.gold-choker-synthesis",
    "item-path.disc-2.return-to-lindblum.gold-choker-synthesis",
    "item-path.disc-2.outer-continent.gold-choker-synthesis",
    "item-path.disc-3.the-home-front.gold-choker-synthesis",
    "item-path.disc-3.card-tournament.gold-choker-synthesis",
    "item-path.disc-3.on-the-high-seas.gold-choker-synthesis",
    "item-path.disc-3.aerial-exploration.daguerreo-gold-choker-synthesis",
    "item-path.disc-4.return-to-gaia.gold-choker-synthesis",
  ];
  const ffmasterPositivePathIds = [
    "item-path.disc-2.treno.gold-choker-synthesis",
    "item-path.disc-2.return-to-lindblum.gold-choker-synthesis",
    "item-path.disc-2.outer-continent.gold-choker-synthesis",
    "item-path.disc-3.the-home-front.gold-choker-synthesis",
    "item-path.disc-3.card-tournament.gold-choker-synthesis",
    "item-path.disc-4.return-to-gaia.gold-choker-synthesis",
  ];

  assert.ok(goldChoker?.sourceIds.includes("drslice-black-cat-synthesis-disc4"));
  assert.ok(goldChoker?.sourceIds.includes("ffmaster-synthesis"));
  assert.ok(goldChokerRecipe?.sourceIds.includes("ffmaster-synthesis"));
  assert.ok(goldChoker?.sourceIds.includes("ffexodus-synthesis"));
  assert.ok(goldChokerRecipe?.sourceIds.includes("ffexodus-synthesis"));
  assert.ok(disc4Path?.sourceIds.includes("ffexodus-synthesis"));
  assert.equal(exodusPathIds.length, 8);
  for (const pathId of exodusPathIds) {
    assert.ok(itemAcquisitionPaths.find((path) => path.id === pathId)?.sourceIds.includes("ffexodus-synthesis"), `${pathId} links Final Fantasy Exodus' matching table`);
  }
  assert.match(exodus?.notes ?? "", /Disc IV Black Cat lists the 1,300-Gil Linen Cuirass \+ Soft recipe.*detailed Disc III Daguerreo table.*omits Gold Choker/);
  assert.equal(disc4Path?.availability, "conditional");
  assert.equal(disc4Path?.cost?.amount, 1300);
  for (const sourceId of ["gamefaqs-item-ability-10332", "rpgclassics-synthesis", "drslice-black-cat-synthesis-disc4"]) {
    assert.ok(disc4Path?.sourceIds.includes(sourceId));
  }
  assert.ok(disc4Path?.sourceIds.includes("ffmaster-synthesis"));
  for (const pathId of ffmasterPositivePathIds) {
    assert.ok(itemAcquisitionPaths.find((path) => path.id === pathId)?.sourceIds.includes("ffmaster-synthesis"), `${pathId} links FFMASTER's matching shop table`);
  }
  assert.match(disc4Path?.conditions ?? "", /These are published tables, not direct live-menu verification/);
  assert.match(drSlice?.notes ?? "", /Black Cat Synth Shop \(Disk 4\).*Gold Choker for 1,300 Gil/);
  assert.match(itemAbilityFaq?.notes ?? "", /Gold Choker.*Black Mage Village, Lindblum, and Treno on Disc IV/);
  assert.ok(objective?.sourceIds.includes("drslice-black-cat-synthesis-disc4"));
  assert.ok(objective?.sourceIds.includes("ffexodus-synthesis"));
  assert.ok(shopStep?.detail?.includes("For Gold Choker, the GameFAQs Item + Ability FAQ, RPGClassics, DrSlice, and Final Fantasy Exodus"));
  assert.match(ffmaster?.notes ?? "", /Disc II Treno, Lindblum, and Black Mage Village.*Disc III Alexandria and Treno.*Disc IV Black Mage Village/);
  assert.match(ffmaster?.notes ?? "", /no Daguerreo shop table/);
  assert.equal(daguerreoPath?.availability, "limited-window");
  assert.match(daguerreoPath?.conditions ?? "", /check displayed stock before relying on it/);
  assert.ok(daguerreoPath?.sourceIds.includes("ffmaster-synthesis"));
  assert.match(daguerreoPath?.conditions ?? "", /FFMASTER.*omit the Daguerreo row.*substantial table conflict/);
  assert.match(daguerreoPath?.conditions ?? "", /Final Fantasy Exodus.*omit the Daguerreo row/);
  assert.ok(daguerreoObjective?.sourceIds.includes("ffexodus-synthesis"));
  assert.ok(daguerreoSection?.sourceIds.includes("ffexodus-synthesis"));
  assert.match(daguerreoMenuStep?.detail ?? "", /Final Fantasy Exodus.*omit Daguerreo/);
  assert.ok(daguerreoObjective?.sourceIds.includes("ffmaster-synthesis"));
  assert.ok(daguerreoSection?.sourceIds.includes("ffmaster-synthesis"));
  assert.match(daguerreoMenuStep?.detail ?? "", /FFMASTER.*omit Daguerreo/);
});

test("Final Fantasy Exodus Disc III Daguerreo table links every listed synthesis result", () => {
  const itemIds = [
    "game-item.angel-bless", "game-item.sargatanas", "game-item.cotton-robe", "game-item.silk-robe",
    "game-item.magician-robe", "game-item.gluttons-robe", "game-item.white-robe", "game-item.black-robe",
    "game-item.cachusha", "game-item.coral-ring", "game-item.magician-shoes", "game-item.barette",
    "game-item.power-belt", "game-item.madain-ring", "game-item.fairy-earrings", "game-item.extension",
    "game-item.reflect-ring", "game-item.anklet", "game-item.feather-boots", "game-item.black-belt",
    "game-item.pearl-rouge", "game-item.promist-ring", "game-item.battle-boots", "game-item.rebirth-ring",
    "game-item.angel-earrings", "game-item.garnet", "game-item.amethyst", "game-item.peridot",
    "game-item.sapphire", "game-item.opal", "game-item.topaz", "game-item.thief-gloves",
  ];
  const expectedPrices = {
    "game-item.angel-bless": 9000, "game-item.sargatanas": 12000, "game-item.cotton-robe": 1000,
    "game-item.silk-robe": 2000, "game-item.magician-robe": 3000, "game-item.gluttons-robe": 6000,
    "game-item.white-robe": 8000, "game-item.black-robe": 8000, "game-item.cachusha": 1000,
    "game-item.coral-ring": 1200, "game-item.magician-shoes": 1500, "game-item.barette": 1800,
    "game-item.power-belt": 2000, "game-item.madain-ring": 3000, "game-item.fairy-earrings": 3200,
    "game-item.extension": 3500, "game-item.reflect-ring": 7000, "game-item.anklet": 4000,
    "game-item.feather-boots": 4000, "game-item.black-belt": 4000, "game-item.pearl-rouge": 5000,
    "game-item.promist-ring": 6000, "game-item.battle-boots": 6500, "game-item.rebirth-ring": 7000,
    "game-item.angel-earrings": 8000, "game-item.garnet": 350, "game-item.amethyst": 200,
    "game-item.peridot": 100, "game-item.sapphire": 200, "game-item.opal": 100,
    "game-item.topaz": 100, "game-item.thief-gloves": 50000,
  };
  const exodus = sources.find((source) => source.id === "ffexodus-synthesis");

  assert.equal(itemIds.length, 32);
  assert.equal(Object.keys(expectedPrices).length, itemIds.length);
  assert.match(exodus?.notes ?? "", /detailed Disc III Daguerreo table lists many recipes but omits Gold Choker; the table lists 32 recipe outputs.*including Black Robe for 8,000 Gil/);
  for (const itemId of itemIds) {
    const item = gameItems.find((entry) => entry.id === itemId);
    const recipe = synthesisRecipes.find((entry) => entry.resultItemId === itemId);
    const paths = itemAcquisitionPaths.filter((entry) => entry.chapterId === "disc-3.aerial-exploration" &&
      entry.shopId === "daguerreo.synthesis-expert" && entry.itemId === itemId);

    assert.ok(item?.sourceIds.includes("ffexodus-synthesis"), `${itemId} item provenance`);
    assert.ok(recipe?.sourceIds.includes("ffexodus-synthesis"), `${itemId} recipe provenance`);
    assert.equal(paths.length, 1, `${itemId} has one Disc III Daguerreo synthesis route`);
    assert.ok(paths[0].sourceIds.includes("ffexodus-synthesis"), `${itemId} route provenance`);
    assert.equal(paths[0].recipeId, recipe?.id);
    assert.equal(recipe?.cost.amount, expectedPrices[itemId], `${itemId} synthesis recipe price`);
    assert.equal(paths[0].cost?.amount, expectedPrices[itemId], `${itemId} Daguerreo route price`);
  }

  const blackRobeDisc3 = itemAcquisitionPaths.find((entry) => entry.id === "item-path.disc-3.aerial-exploration.black-robe-daguerreo-synthesis");
  const blackRobeDisc4 = itemAcquisitionPaths.find((entry) => entry.id === "item-path.disc-4.return-to-gaia.black-robe-synthesis");
  const goldChokerDaguerreo = itemAcquisitionPaths.find((entry) => entry.id === "item-path.disc-3.aerial-exploration.daguerreo-gold-choker-synthesis");
  const daguerreoStep = walkthroughChapters.find((chapter) => chapter.areaId === "disc-3.aerial-exploration")
    ?.sections.flatMap((section) => section.steps)
    .find((step) => step.id === "aerial-daguerreo-rank-and-synthesis");
  assert.equal(blackRobeDisc3?.availability, "repeatable");
  assert.match(blackRobeDisc3?.conditions ?? "", /Final Fantasy Exodus's Disc III Daguerreo table lists Black Robe.*The Disc III route is repeatable in these published tables; current-release live stock remains unverified/);
  assert.ok(!blackRobeDisc4?.sourceIds.includes("ffexodus-synthesis"), "Disc III table evidence is not attached to the Disc IV path");
  assert.equal(goldChokerDaguerreo?.availability, "limited-window");
  assert.match(goldChokerDaguerreo?.conditions ?? "", /Final Fantasy Exodus.*omit the Daguerreo row.*substantial table conflict/);
  assert.match(daguerreoStep?.detail ?? "", /Final Fantasy Exodus's Disc III Daguerreo table also lists Black Robe.*source-reported and repeatable, though live-menu and release\/build stock remain unverified/);
  assert.match(goldChokerDaguerreo?.conditions ?? "", /source-reported Disc III window.*seller identity, active menu, and release\/build parity remain unverified/);
});

test("initial Lindblum synthesis paths crosswalk all six GameFAQs Shops and RPGClassics recipes", () => {
  const shopId = "lindblum.synthesis-shop.disc-1";
  const objectiveId = "disc-1.lindblum.initial-synthesis";
  const expected = [
    ["game-item.butterfly-sword", "synthesis-recipe.butterfly-sword", 300],
    ["game-item.the-ogre", "synthesis-recipe.the-ogre", 700],
    ["game-item.cotton-robe", "synthesis-recipe.cotton-robe", 1000],
    ["game-item.desert-boots", "synthesis-recipe.desert-boots", 300],
    ["game-item.yellow-scarf", "synthesis-recipe.yellow-scarf", 400],
    ["game-item.glass-buckle", "synthesis-recipe.glass-buckle", 500],
  ];
  const shopPaths = itemAcquisitionPaths.filter((path) => path.shopId === shopId);
  const objective = objectives.find((entry) => entry.id === objectiveId);
  const lindblumChapter = walkthroughChapters.find((entry) => entry.areaId === "disc-1.lindblum");
  const shopStep = lindblumChapter?.sections.flatMap((section) => section.steps)
    .find((step) => step.id === "lindblum-shop-square");

  assert.equal(shopPaths.length, expected.length);
  assert.equal(new Set(shopPaths.map((path) => path.itemId)).size, expected.length);
  assert.ok(objective?.chapterIds.includes("disc-1.lindblum"));
  assert.ok(objective?.sourceIds.includes("gamefaqs-shops-71891"));
  assert.ok(objective?.sourceIds.includes("rpgclassics-synthesis"));
  assert.ok(shopStep?.objectiveIds?.includes(objectiveId));
  assert.match(shopStep?.detail ?? "", /six initial synthesis recipes/);
  assert.match(shopStep?.detail ?? "", /GameFAQs Items' 2,000-Gil field is the robe's Sell Value, not a synthesis fee/);

  for (const [itemId, recipeId, cost] of expected) {
    const path = shopPaths.find((entry) => entry.itemId === itemId);
    const recipe = synthesisRecipes.find((entry) => entry.id === recipeId);
    assert.ok(path, `${itemId} has an initial Lindblum synthesis path`);
    assert.equal(path?.method, "synthesis");
    assert.equal(path?.chapterId, "disc-1.lindblum");
    assert.equal(path?.availability, "repeatable");
    assert.equal(path?.recipeId, recipeId);
    assert.equal(path?.cost?.amount, cost);
    assert.ok(path?.walkthroughObjectiveIds?.includes(objectiveId));
    assert.ok(path?.sourceIds.includes("gamefaqs-items-71891"));
    assert.ok(path?.sourceIds.includes("gamefaqs-shops-71891"));
    assert.ok(path?.sourceIds.includes("rpgclassics-synthesis"));
    assert.equal(recipe?.resultItemId, itemId);
    assert.equal(recipe?.cost.amount, cost);
  }

  assert.deepEqual(
    synthesisRecipes.find((recipe) => recipe.id === "synthesis-recipe.butterfly-sword")?.ingredients,
    [
      { itemId: "game-item.dagger", quantity: 1 },
      { itemId: "game-item.mage-masher", quantity: 1 },
    ],
  );
  assert.deepEqual(
    synthesisRecipes.find((recipe) => recipe.id === "synthesis-recipe.the-ogre")?.ingredients,
    [{ itemId: "game-item.mage-masher", quantity: 2 }],
  );
  assert.match(shopPaths.find((path) => path.itemId === "game-item.cotton-robe")?.conditions ?? "", /GameFAQs Items' 2,000-Gil field is the robe's Sell Value, not a synthesis fee/);
});

test("Kiera Desert Antlion [B] and Land Worm loot links the Disc III sand pool", () => {
  const antlion = enemyRecords.find((entry) => entry.id === "enemy.antlion-kiera-desert");
  const antlionEncounterIds = [
    "encounter.picking-up-trail.kiera-desert-sand-pool",
    "encounter.picking-up-trail.antlion-wrong-sandpit",
  ];
  const expectedAntlionSlots = [
    ["steal", "common", "game-item.annoyntment"],
    ["steal", "uncommon", "game-item.hi-potion"],
    ["steal", "rare", "game-item.ether"],
    ["drop", "common", "game-item.sapphire"],
    ["drop", "uncommon", "game-item.phoenix-down"],
  ];
  const antlionPaths = itemAcquisitionPaths.filter((path) => path.enemyId === "enemy.antlion-kiera-desert");
  const landWormPaths = itemAcquisitionPaths.filter((path) => path.enemyId === "enemy.land-worm");

  assert.equal(antlionPaths.length, expectedAntlionSlots.length);
  for (const [method, slot, itemId] of expectedAntlionSlots) {
    const path = antlionPaths.find((entry) => entry.method === method && entry.enemyLootSlot === slot);
    const enemySlots = method === "steal" ? antlion?.steals : antlion?.drops;
    assert.ok(path, `missing Antlion [B] ${slot} ${method} path`);
    assert.equal(path.itemId, itemId);
    assert.equal(path.chapterId, "disc-3.picking-up-the-trail");
    assert.deepEqual(path.encounterIds, antlionEncounterIds);
    assert.equal(path.availability, "repeatable");
    assert.ok(enemySlots?.some((entry) => entry.slot === slot && entry.itemId === itemId));
    assert.ok(path.sourceIds.includes("gamefaqs-enemy-list-71891"));
    assert.ok(path.sourceIds.includes("gamefaqs-monster-list-20490"));
    assert.ok(path.sourceIds.includes("gamefaqs-picking-up-trail-71891"));
    assert.ok(path.sourceIds.includes("rpgclassics-bestiary-a-c"));
    assert.match(path.notes ?? "", /source-reported, not live-verified/);
    if (method === "drop") assert.match(path.conditions ?? "", /normal KO victory/);
    if (method === "steal") assert.match(path.conditions ?? "", /each attempt can fail/);
  }

  assert.equal(landWormPaths.length, 7);
  for (const path of landWormPaths) {
    assert.deepEqual(path.encounterIds, [
      "encounter.picking-up-trail.kiera-desert-sand-pool",
      "encounter.return-to-gaia.outer-continent-world-map",
    ]);
    assert.ok(path.sourceIds.includes("gamefaqs-monster-list-20490"));
    assert.ok(path.sourceIds.includes("rpgclassics-kraken-bestiary"));
    assert.match(path.notes ?? "", /Kiera Desert/);
  }
});

test("Disc II Lindblum's 3,780-Gil weapon is cataloged as Ice Brand, not a second Iron Sword route", () => {
  const ironSwordDisc2Path = itemAcquisitionPaths.find((path) =>
    path.itemId === "game-item.iron-sword" &&
    path.chapterId === "disc-2.return-to-lindblum" &&
    path.shopId === "lindblum.weapon-shop.disc-2" &&
    path.cost?.amount === 3780,
  );
  const iceBrandPath = itemAcquisitionPaths.find((path) => path.id === "item-path.disc-2.return-to-lindblum.ice-brand-shop");
  const dragonGateIceBrandPath = itemAcquisitionPaths.find((path) => path.id === "item-path.disc-2.return-to-lindblum.dragon-gate-ice-brand-shop");
  const iceBrandPage = sources.find((source) => source.id === "ffwiki-ice-brand");
  const gorillaWiki = sources.find((source) => source.id === "gorillawiki-lindblum-shops");
  const wikiLindblum = sources.find((source) => source.id === "ffwiki-lindblum");
  const lindblumObjective = objectives.find((objective) => objective.id === "disc-2.return-to-lindblum.optional-shop-stock");
  const shoppingStep = walkthroughChapters.find((chapter) => chapter.areaId === "disc-2.return-to-lindblum")
    ?.sections.find((section) => section.id === "return-lindblum-business-district")
    ?.steps.find((step) => step.id === "return-lindblum-shop-preparation");

  assert.equal(ironSwordDisc2Path, undefined);
  assert.equal(iceBrandPath?.itemId, "game-item.ice-brand");
  assert.equal(iceBrandPath?.cost?.amount, 3780);
  assert.equal(iceBrandPath?.availability, "limited-window");
  assert.equal(iceBrandPath?.recommendedBeforeChapterId, "disc-2.return-to-lindblum");
  assert.equal(dragonGateIceBrandPath?.availability, "limited-window");
  assert.equal(dragonGateIceBrandPath?.recommendedBeforeChapterId, "disc-2.return-to-lindblum");
  assert.ok(iceBrandPath?.sourceIds.includes("ffwiki-ice-brand"));
  assert.ok(iceBrandPath?.sourceIds.includes("gorillawiki-lindblum-shops"));
  assert.ok(iceBrandPath?.sourceIds.includes("gamefaqs-shops-71891"));
  assert.ok(iceBrandPath?.sourceIds.includes("gamefaqs-synthesis-xiamut-38565"));
  assert.match(iceBrandPath?.conditions ?? "", /internal source label conflict, not a second Iron Sword route/);
  assert.match(iceBrandPage?.notes ?? "", /within-publisher cross-check/);
  assert.match(gorillaWiki?.notes ?? "", /アイスブランド \(Ice Brand\) for 3,780 Gil/);
  assert.match(wikiLindblum?.notes ?? "", /not a second Iron Sword acquisition route/);
  assert.ok(lindblumObjective?.sourceIds.includes("ffwiki-ice-brand"));
  assert.ok(lindblumObjective?.sourceIds.includes("gorillawiki-lindblum-shops"));
  assert.match(shoppingStep?.detail ?? "", /Treat this as an internal page-label conflict, not a second Iron Sword route/);
});

test("Masvega's Disc IV Black Cat table adds scoped counterevidence to all six robe candidates", () => {
  const source = sources.find((entry) => entry.id === "gamefaqs-boss-guide-37182");
  const objective = objectives.find((entry) => entry.id === "disc-4.return-to-gaia.updated-shops");
  const section = walkthroughChapters
    .find((chapter) => chapter.areaId === "disc-4.return-to-gaia")
    ?.sections.find((entry) => entry.id === "gaia-return-and-world-map");
  const cottonStep = section?.steps.find((step) => step.id === "gaia-return-cotton-robe-check");
  const robeStep = section?.steps.find((step) => step.id === "gaia-return-black-cat-robe-check");
  const candidates = [
    ["item-path.disc-4.return-to-gaia.cotton-robe-synthesis", "Cotton Robe"],
    ["item-path.disc-4.return-to-gaia.silk-robe-black-cat-synthesis", "Silk Robe"],
    ["item-path.disc-4.return-to-gaia.magician-robe-black-cat-synthesis", "Magician Robe"],
    ["item-path.disc-4.return-to-gaia.gluttons-robe-black-cat-synthesis", "Glutton's Robe"],
    ["item-path.disc-4.return-to-gaia.white-robe-black-cat-synthesis", "White Robe"],
    ["item-path.disc-4.return-to-gaia.black-robe-black-cat-synthesis", "Black Robe"],
  ];

  assert.equal(source?.accessed, "2026-11-21");
  assert.match(source?.notes ?? "", /Disc 4 appendix explicitly labels a Black Mage Village Synthesis Shop table/);
  assert.match(source?.notes ?? "", /lists many recipes including Light Robe/);
  assert.match(source?.notes ?? "", /omits Cotton Robe, Silk Robe, Magician Robe, Glutton's Robe, White Robe, and Black Robe/);
  assert.ok(objective?.sourceIds.includes("gamefaqs-boss-guide-37182"));
  assert.ok(section?.sourceIds.includes("gamefaqs-boss-guide-37182"));
  assert.match(cottonStep?.detail ?? "", /Masvega's PlayStation GameFAQs guide also labels a Disc 4 Black Mage Village synthesis table/);
  assert.match(robeStep?.detail ?? "", /Masvega.*omit these robes from detailed Disc IV Black Cat tables/);

  for (const [pathId, itemName] of candidates) {
    const path = itemAcquisitionPaths.find((entry) => entry.id === pathId);
    assert.equal(path?.availability, "limited-window", `${itemName} preserves its strongest published timing classification`);
    assert.ok(path?.sourceIds.includes("gamefaqs-boss-guide-37182"), `${itemName} links the GameFAQs table`);
    assert.match(path?.conditions ?? "", new RegExp(`Masvega.*omit(?:s)?(?: the Black Cat row| ${itemName})`), `${itemName} records Masvega's scoped table omission`);
    assert.match(path?.notes ?? "", /source-reported (?:limited )?(?:Disc IV|opportunity|limited window)/);
    assert.match(path?.notes ?? "", /release\/build parity remain unverified|release\/build parity remains unverified/);
  }
});
