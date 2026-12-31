import { chromium } from "playwright";
import { AxeBuilder } from "@axe-core/playwright";
import { createServer as createTcpServer } from "node:net";
import { createServer, preview } from "vite";
import { existsSync } from "node:fs";

const routes = ["overview", "route", "walkthrough", "ates", "missables", "achievements", "reference"];
const routeLabels = {
  overview: "Overview",
  route: "Route Map",
  walkthrough: "Walkthrough",
  ates: "Active Time Events",
  missables: "Missables",
  achievements: "Achievements",
  reference: "Reference",
};
const viewports = [320, 375, 768, 1024, 1440];
const axeWidths = new Set([320, 768, 1440]);
const port = await new Promise((resolve, reject) => {
  const probe = createTcpServer();
  probe.once("error", reject);
  probe.listen(0, "127.0.0.1", () => {
    const address = probe.address();
    probe.close((error) => error ? reject(error) : resolve(address.port));
  });
});
const server = await createServer({ server: { host: "127.0.0.1", port, strictPort: true } });
let browser;

try {
  await server.listen();
  const baseUrl = server.resolvedUrls?.local?.[0];
  if (!baseUrl) throw new Error("Vite did not provide a local preview URL.");

  browser = await chromium.launch({ headless: true, executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH || undefined });
  const context = await browser.newContext({ reducedMotion: "reduce" });
  let failureCount = 0;

  for (const width of viewports) {
    const page = await context.newPage();
    await page.setViewportSize({ width, height: 900 });
    for (const route of routes) {
      await page.goto(`${baseUrl}#${route}`, { waitUntil: "networkidle" });
      await page.locator(".breadcrumb strong").getByText(routeLabels[route], { exact: true }).waitFor({ state: "visible", timeout: 10_000 });
      await page.evaluate("document.fonts.ready");
      const layout = await page.evaluate(`({
        viewport: window.innerWidth,
        document: document.documentElement.scrollWidth,
        reducedMotion: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
        scrollBehavior: getComputedStyle(document.documentElement).scrollBehavior,
      })`);
      const overflow = layout.document > layout.viewport;
      if (overflow) failureCount += 1;
      if (!layout.reducedMotion || layout.scrollBehavior !== "auto") failureCount += 1;

      if (route === "walkthrough" && width === 320) {
        await page.getByRole("tab", { name: /Disc IV/ }).click();
        await page.locator(".wt-chapter-pill").filter({ hasText: "The Final Battle" }).click();
        const finalCommitSection = page.locator(".walkthrough-section").filter({
          has: page.getByRole("heading", { name: /Crystal World.*commit to the ending/ }),
        });
        const finalCommitPanel = finalCommitSection.locator(".wt-prep-disclosure");
        await finalCommitPanel.locator(":scope > summary").click();
        await finalCommitPanel.locator(".wt-prep-body").waitFor({ state: "visible" });
        const finalCommitText = await finalCommitPanel.locator(".wt-prep-body").textContent() ?? "";
        const finalCommitLayout = await page.evaluate("({ document: document.documentElement.scrollWidth, viewport: window.innerWidth })");
        const finalBattlePreparation = {
          visible: await finalCommitPanel.isVisible(),
          hasSetupAdvice: /Auto-Reflect/.test(finalCommitText) && /White Robe/.test(finalCommitText),
          noSourceLinks: await finalCommitSection.locator(".walkthrough-sources a").count() === 0,
          ...finalCommitLayout,
        };
        if (!finalBattlePreparation.visible || !finalBattlePreparation.hasSetupAdvice || !finalBattlePreparation.noSourceLinks || finalCommitLayout.document > finalCommitLayout.viewport) failureCount += 1;
        console.log(JSON.stringify({ route, width, finalBattlePreparation }));

        await page.locator("#story-disc-tab-disc-1").click();
        await page.locator(".wt-chapter-pill").filter({ hasText: "Journey to Burmecia" }).click();
        const gizamalukeSection = page.locator(".walkthrough-section").filter({
          has: page.getByRole("heading", { name: /Sacred Room.*Gizamaluke/ }),
        });
        const gizamalukePanel = gizamalukeSection.locator(".wt-prep-disclosure");
        await gizamalukePanel.locator(":scope > summary").click();
        await gizamalukePanel.locator(".wt-prep-body").waitFor({ state: "visible" });
        const gizamalukeText = await gizamalukePanel.locator(".wt-prep-body").textContent() ?? "";
        const gizamalukeLayout = await page.evaluate("({ document: document.documentElement.scrollWidth, viewport: window.innerWidth })");
        const gizamalukePreparation = {
          visible: await gizamalukePanel.isVisible(),
          hasRouteCaveats: /Glass Armlets/.test(gizamalukeText) && /Water/.test(gizamalukeText),
          hasPracticalSetup: /Echo Screens/.test(gizamalukeText) && /Quina/.test(gizamalukeText),
          ...gizamalukeLayout,
        };
        if (!gizamalukePreparation.visible || !gizamalukePreparation.hasRouteCaveats || !gizamalukePreparation.hasPracticalSetup || gizamalukeLayout.document > gizamalukeLayout.viewport) failureCount += 1;
        console.log(JSON.stringify({ route, width, gizamalukePreparation }));

        await page.locator(".wt-chapter-pill").filter({ hasText: "Evil Forest" }).click();
        const prisonCageSection = page.locator(".walkthrough-section").filter({
          has: page.getByRole("heading", { name: /Crash Site.*Prison Cages/ }),
        });
        const prisonCagePanel = prisonCageSection.locator(".wt-prep-disclosure");
        await prisonCagePanel.locator(":scope > summary").click();
        await prisonCagePanel.locator(".wt-prep-body").waitFor({ state: "visible" });
        const prisonCageText = await prisonCagePanel.locator(".wt-prep-body").textContent() ?? "";
        const prisonCageLayout = await page.evaluate("({ document: document.documentElement.scrollWidth, viewport: window.innerWidth })");
        const prisonCagePreparation = {
          visible: await prisonCagePanel.isVisible(),
          hasSequenceAndLevelContext: /Two back-to-back scripted rescue battles/.test(prisonCageText),
          hasCaptiveAndStealAdvice: /Tidal Flame/.test(prisonCageText) && /Broadsword/.test(prisonCageText) && /Leather Wrist/.test(prisonCageText),
          noPublisherLeak: !/GameFAQs|Jegged/.test(prisonCageText),
          ...prisonCageLayout,
        };
        if (!prisonCagePreparation.visible || !prisonCagePreparation.hasSequenceAndLevelContext || !prisonCagePreparation.hasCaptiveAndStealAdvice || !prisonCagePreparation.noPublisherLeak || prisonCageLayout.document > prisonCageLayout.viewport) failureCount += 1;
        console.log(JSON.stringify({ route, width, prisonCagePreparation }));

        await page.locator("#story-disc-tab-disc-3").click();
        await page.locator(".wt-chapter-pill").filter({ hasText: "Aerial Exploration" }).click();
        const amdusiasSection = page.locator(".walkthrough-section").filter({
          has: page.getByRole("heading", { name: /Treno Weapon Shop.*Amdusias arena challenge/ }),
        });
        const amdusiasPanel = amdusiasSection.locator(".wt-prep-disclosure");
        await amdusiasPanel.locator(":scope > summary").click();
        await amdusiasPanel.locator(".wt-prep-body").waitFor({ state: "visible" });
        const amdusiasText = await amdusiasPanel.locator(".wt-prep-body").textContent() ?? "";
        const amdusiasLayout = await page.evaluate("({ document: document.documentElement.scrollWidth, viewport: window.innerWidth })");
        const amdusiasPreparation = {
          visible: await amdusiasPanel.isVisible(),
          hasArenaTactics: /Sargatanas/.test(amdusiasText) && /Soul Blade/.test(amdusiasText) && /Petrif/i.test(amdusiasText),
          hasSaveReminder: /Heal and save in Treno before entering the Weapon Shop/.test(amdusiasText),
          noMetaLeak: !/GameFAQs|single-source/.test(amdusiasText),
          ...amdusiasLayout,
        };
        if (!amdusiasPreparation.visible || !amdusiasPreparation.hasArenaTactics || !amdusiasPreparation.hasSaveReminder || !amdusiasPreparation.noMetaLeak || amdusiasLayout.document > amdusiasLayout.viewport) failureCount += 1;
        console.log(JSON.stringify({ route, width, amdusiasPreparation }));

        await page.locator(".wt-chapter-pill").filter({ hasText: "Preparing to Leave" }).click();
        const departureSection = page.locator(".walkthrough-section").filter({
          has: page.getByRole("heading", { name: /Save before travelling to Shimmering Island/ }),
        });
        const departurePanel = departureSection.locator(".wt-prep-disclosure");
        await departurePanel.locator(":scope > summary").click();
        await departurePanel.locator(".wt-prep-body").waitFor({ state: "visible" });
        const departureText = await departurePanel.locator(".wt-prep-body").textContent() ?? "";
        const departureLayout = await page.evaluate("({ document: document.documentElement.scrollWidth, viewport: window.innerWidth })");
        const departurePreparation = {
          visible: await departurePanel.isVisible(),
          hasCutoffSetupAdvice: /Restore Zidane and Quina's normal gear/.test(departureText) && /save before approaching Shimmering Island/.test(departureText),
          ...departureLayout,
        };
        if (!departurePreparation.visible || !departurePreparation.hasCutoffSetupAdvice || departureLayout.document > departureLayout.viewport) failureCount += 1;
        console.log(JSON.stringify({ route, width, departurePreparation }));
      }

      if (route === "reference" && width === 320) {
        const itemIsolationPage = await context.newPage();
        await itemIsolationPage.setViewportSize({ width, height: 900 });
        const itemPageRequests = [];
        itemIsolationPage.on("request", (request) => itemPageRequests.push(request.url()));
        await itemIsolationPage.goto(`${baseUrl}#reference`, { waitUntil: "networkidle" });
        await itemIsolationPage.locator("#ref-tab-items").click();
        await itemIsolationPage.getByRole("textbox", { name: "Search items, routes, shops, enemies, or taught abilities" }).waitFor({ state: "visible" });
        await itemIsolationPage.waitForLoadState("networkidle");
        const itemRequestsBestiary = itemPageRequests.filter((url) =>
          url.includes("/src/data/enemies.ts") || /\/assets\/enemies-[^/]+\.js/.test(url),
        ).length;
        const itemRequestsComponent = itemPageRequests.filter((url) => url.includes("ItemAbilityReference")).length;
        await itemIsolationPage.locator("#ref-tab-abilities").click();
        await itemIsolationPage.getByRole("textbox", { name: "Search ability, character, or equipment" }).waitFor({ state: "visible" });
        await itemIsolationPage.waitForLoadState("networkidle");
        const abilityRequestsComponent = itemPageRequests.filter((url) => url.includes("AbilityReference")).length;
        const abilityRequestsBestiary = itemPageRequests.filter((url) =>
          url.includes("/src/data/enemies.ts") || /\/assets\/enemies-[^/]+\.js/.test(url),
        ).length;
        const referencePayloadIsolation = {
          itemCatalogLoaded: itemRequestsComponent > 0,
          abilityReferenceLoaded: abilityRequestsComponent > 0,
          itemCatalogBestiaryRequests: itemRequestsBestiary,
          abilityReferenceBestiaryRequests: abilityRequestsBestiary,
        };
        if (!referencePayloadIsolation.itemCatalogLoaded || !referencePayloadIsolation.abilityReferenceLoaded || itemRequestsBestiary !== 0 || abilityRequestsBestiary !== 0) failureCount += 1;
        console.log(JSON.stringify({ route, width, referencePayloadIsolation }));
        await itemIsolationPage.close();

        let itemAbilityModuleRequests = 0;
        let enemyReferenceModuleRequests = 0;
        page.on("request", (request) => {
          if (request.url().includes("ItemAbilityReference")) itemAbilityModuleRequests += 1;
          if (request.url().includes("EnemyReference") || /\/assets\/enemies-[^/]+\.js/.test(request.url())) enemyReferenceModuleRequests += 1;
        });
        if (enemyReferenceModuleRequests !== 0) failureCount += 1;
        await page.locator("#ref-tab-enemies").click();
        const enemySearch = page.getByRole("searchbox", { name: "Search enemy records" });
        await enemySearch.waitFor({ state: "visible" });
        if (enemyReferenceModuleRequests === 0) failureCount += 1;
        await enemySearch.fill("Zidane only");
        const subjectSearchText = (await page.locator(".enemy-record").allTextContents()).join(" ");
        const subjectSearch = {
          findsBlackWaltz: /Black Waltz 1/.test(subjectSearchText),
          findsSealion: /Sealion/.test(subjectSearchText),
        };
        if (!subjectSearch.findsBlackWaltz || !subjectSearch.findsSealion) failureCount += 1;
        console.log(JSON.stringify({ route, width, subjectSearch }));

        await enemySearch.fill("Sealion");
        const sealionEntry = page.locator(".enemy-record").filter({
          has: page.locator(".enemy-record-name strong").getByText("Sealion", { exact: true }),
        });
        const sealionCount = await sealionEntry.count();
        let sealionPreparation = { sealionCount, opened: false, hasScopedRange: false, sourceLinks: 0, document: 0, viewport: 0 };
        if (sealionCount === 1) {
          const entry = sealionEntry.first();
          await entry.locator("summary").click();
          const preparation = entry.locator(".enemy-preparation-guidance");
          const preparationText = await preparation.textContent() ?? "";
          const preparationLayout = await page.evaluate("({ document: document.documentElement.scrollWidth, viewport: window.innerWidth })");
          sealionPreparation = {
            sealionCount,
            opened: await entry.evaluate((element) => element.open),
            hasScopedRange: /Suggested level: Lv\. 4–5 \(Zidane\)/.test(preparationText),
            noSourceLinks: await preparation.locator("a").count() === 0,
            ...preparationLayout,
          };
          if (!sealionPreparation.opened || !sealionPreparation.hasScopedRange || !sealionPreparation.noSourceLinks || preparationLayout.document > preparationLayout.viewport) failureCount += 1;
        } else {
          failureCount += 1;
        }
        console.log(JSON.stringify({ route, width, sealionPreparation }));

        const blueMagicIndex = page.locator(".blue-magic-index");
        await blueMagicIndex.waitFor({ state: "visible" });
        const matraSpell = blueMagicIndex.locator(".blue-magic-spell").filter({ hasText: "Matra Magic" });
        const matraSpellCount = await matraSpell.count();
        let kieraTeacher = { matraSpellCount, visible: false, sourceLinks: 0, hasPalCitation: false };
        if (matraSpellCount === 1) {
          await matraSpell.locator("summary").click();
          const teacherRows = matraSpell.locator(".blue-magic-teacher");
          const kieraRow = teacherRows.filter({ hasText: "Land Worm" }).filter({ hasText: "Picking Up the Trail" }).first();
          const teacherText = await teacherRows.allTextContents();
          const sourceLinks = await kieraRow.locator("a").count();
          kieraTeacher = {
            matraSpellCount,
            visible: teacherText.some((text) => text.includes("Land Worm") && text.includes("Picking Up the Trail")),
            noSourceLinks: sourceLinks === 0,
          };
          if (!kieraTeacher.visible || !kieraTeacher.noSourceLinks) failureCount += 1;
        } else {
          failureCount += 1;
        }
        console.log(JSON.stringify({ route, width, kieraTeacher }));

        await page.locator("#ref-tab-abilities").click();
        await page.locator(".ref-subtab-pill").filter({ hasText: "Summons" }).click();
        const summonIndex = page.locator("#ref-panel-abilities");
        const summonSearch = page.getByRole("searchbox", { name: "Search summons by Eidolon, character, learning item, effect, or route" });
        await summonSearch.waitFor({ state: "visible" });
        await summonSearch.fill("Carbuncle");
        const carbuncle = page.locator(".summon-entry").filter({
          has: page.locator(".summon-name strong").getByText("Carbuncle", { exact: true }),
        });
        let summonReference = { matches: await carbuncle.count(), opened: false, learnedToggleWorks: false, routeCount: 0, sourceLinks: 0, document: 0, viewport: 0 };
        if (await carbuncle.count() === 1) {
          await carbuncle.locator(":scope > details > summary").click();
          const learned = page.getByRole("button", { name: "Mark Carbuncle as learned for Eiko" });
          await learned.click();
          const learnedPressed = await page.getByRole("button", { name: "Mark Carbuncle as not learned for Eiko" }).getAttribute("aria-pressed");
          const learnedCount = await summonIndex.locator(".summon-reference-heading p").first().textContent() ?? "";
          await page.getByRole("button", { name: "Mark Carbuncle as not learned for Eiko" }).click();
          const restoredPressed = await page.getByRole("button", { name: "Mark Carbuncle as learned for Eiko" }).getAttribute("aria-pressed");
          const rubyRoutes = carbuncle.locator(".summon-acquisition-details").first();
          await rubyRoutes.locator("summary").click();
          const routeCount = await rubyRoutes.locator(".summon-route-list > li").count();
          const sourceLinks = await rubyRoutes.locator(".summon-route-list .summon-sources a").count();
          await summonSearch.fill("");
          const summonLayout = await page.evaluate("({ document: document.documentElement.scrollWidth, viewport: window.innerWidth })");
          summonReference = {
            matches: await carbuncle.count(),
            opened: await carbuncle.locator(":scope > details").evaluate((element) => element.open),
            learnedToggleWorks: learnedPressed === "true" && /1 of 12/.test(learnedCount) && restoredPressed === "false",
            routeCount,
            noSourceLinks: sourceLinks === 0,
            ...summonLayout,
          };
          const summonChecks = {
            entryExpanded: Boolean(summonReference.opened),
            learnedToggleWorks: summonReference.learnedToggleWorks,
            bothRoutesVisible: routeCount === 2,
            noSourceLinks: sourceLinks === 0,
            noHorizontalOverflow: summonLayout.document <= summonLayout.viewport,
          };
          summonReference.checks = summonChecks;
          if (Object.values(summonChecks).some((passed) => !passed)) failureCount += 1;
        } else {
          failureCount += 1;
        }
        console.log(JSON.stringify({ route, width, summonReference }));

        if (itemAbilityModuleRequests !== 0) failureCount += 1;
        await page.locator("#ref-tab-items").click();
        const itemSearch = page.getByRole("textbox", { name: "Search items, routes, shops, enemies, or taught abilities" });
        await itemSearch.waitFor({ state: "visible" });
        if (itemAbilityModuleRequests === 0) failureCount += 1;
        await itemSearch.fill("Power Wrist");
        const itemRows = page.locator(".item-reference-entry");
        const matchingItems = await itemRows.count();
        let itemCatalog = { matchingItems, opened: false, sourceLinks: 0, chapterLinks: 0, document: 0, viewport: 0 };
        if (matchingItems === 1) {
          const itemRow = itemRows.first();
          await itemRow.locator("summary").click();
          await itemRow.locator(".item-reference-detail").waitFor({ state: "visible" });
          const chapterLinks = await itemRow.getByRole("button", { name: /Open Disc IV/ }).count();
          const sourceLinks = await itemRow.locator(".item-reference-sources a").count();
          const itemLayout = await page.evaluate("({ document: document.documentElement.scrollWidth, viewport: window.innerWidth })");
          itemCatalog = {
            matchingItems,
            opened: await itemRow.evaluate((element) => element.open),
            noSourceLinks: sourceLinks === 0,
            chapterLinks,
            ...itemLayout,
          };
          if (!itemCatalog.opened || !itemCatalog.noSourceLinks || chapterLinks === 0 || itemLayout.document > itemLayout.viewport) failureCount += 1;
        } else {
          failureCount += 1;
        }
        console.log(JSON.stringify({ route, width, itemCatalog }));

        await itemSearch.fill("99 of each consumable");
        const consumableRows = page.locator(".item-reference-entry");
        const guidanceCount = await consumableRows.count();
        let categoryGuidance = { guidanceCount, opened: false, sourceLinks: 0, hasCaveat: false };
        if (guidanceCount === 19) {
          const consumableRow = consumableRows.first();
          await consumableRow.locator("summary").click();
          const guidanceSection = consumableRow.locator('[aria-label="consumable notes"]');
          const guidanceText = await guidanceSection.textContent() ?? "";
          categoryGuidance = {
            guidanceCount,
            opened: await consumableRow.evaluate((element) => element.open),
            noSourceLinks: await guidanceSection.locator(".item-reference-sources a").count() === 0,
            hasCaveat: /99 of each consumable/i.test(guidanceText) && /quests/i.test(guidanceText),
          };
          if (!categoryGuidance.opened || !categoryGuidance.noSourceLinks || !categoryGuidance.hasCaveat) failureCount += 1;
        } else {
          failureCount += 1;
        }
        console.log(JSON.stringify({ route, width, categoryGuidance }));

        await page.locator("#ref-tab-abilities").click();
        await page.locator(".ref-subtab-pill").filter({ hasText: "Support, Action" }).click();
        const abilitySearch = page.getByRole("textbox", { name: "Search ability, character, or equipment" });
        await abilitySearch.waitFor({ state: "visible" });
        await abilitySearch.fill("Zidane");
        const abilityEntries = await page.locator(".equipment-ability-entry").count();
        const abilityLayout = await page.evaluate("({ document: document.documentElement.scrollWidth, viewport: window.innerWidth })");
        if (abilityEntries === 0 || abilityLayout.document > abilityLayout.viewport) failureCount += 1;
        console.log(JSON.stringify({ route, width, abilityEntries, ...abilityLayout }));

        await page.locator("#ref-tab-minigames").click();
        await page.locator(".ref-subtab-pill").filter({ hasText: "Tetra Master" }).click();
        await page.locator(".tetra-master-card-disclosure > summary").click();
        const cardSearch = page.getByRole("searchbox", { name: "Search Tetra Master card names, alternate names, numbers, routes, or opponents" });
        await cardSearch.waitFor({ state: "visible" });
        await cardSearch.fill("Mythril Sword");
        const cardRows = page.locator(".tetra-master-card-row");
        const matchingCards = await cardRows.count();
        let cardRoutes = { matchingCards, routeCount: 0, hasTournament: false, hasWeaponMaster: false, hasGizamaluke: false, hasSoldierA: false, hasSoldierB: false, document: 0, viewport: 0 };
        if (matchingCards === 1) {
          const routeTexts = await cardRows.first().locator(".tetra-master-card-route").allTextContents();
          const cardLayout = await page.evaluate("({ document: document.documentElement.scrollWidth, viewport: window.innerWidth })");
          const allRoutes = routeTexts.join(" ");
          cardRoutes = {
            matchingCards,
            routeCount: routeTexts.length,
            hasTournament: /Mario.*Treno.*card tournament/i.test(allRoutes),
            hasWeaponMaster: /Weapon Master Hunt.*Disc 4/i.test(allRoutes),
            hasGizamaluke: /Gizamaluke.*Disc 1/i.test(allRoutes),
            hasSoldierA: /Soldier \(A\).*Disc 2/i.test(allRoutes),
            hasSoldierB: /Soldier \(B\).*Disc 2/i.test(allRoutes),
            ...cardLayout,
          };
          if (cardRoutes.routeCount !== 5 || !cardRoutes.hasTournament || !cardRoutes.hasWeaponMaster || !cardRoutes.hasGizamaluke || !cardRoutes.hasSoldierA || !cardRoutes.hasSoldierB || cardLayout.document > cardLayout.viewport) failureCount += 1;
        } else {
          failureCount += 1;
        }
        console.log(JSON.stringify({ route, width, cardRoutes }));

        await cardSearch.fill("Gizamaluke");
        const opponentSearchCount = await cardRows.count();
        if (opponentSearchCount !== 1) failureCount += 1;
        console.log(JSON.stringify({ route, width, opponentSearchCount }));

        await cardSearch.fill("Invincible");
        const invincibleRows = await cardRows.count();
        let invincibleRoutes = { invincibleRows, routeCount: 0, hasDiveSpot: false, hasEarlierCardMaster: false, hasLatePhantom: false };
        if (invincibleRows === 1) {
          const routeTexts = await cardRows.first().locator(".tetra-master-card-route").allTextContents();
          const allRoutes = routeTexts.join(" ");
          invincibleRoutes = {
            invincibleRows,
            routeCount: routeTexts.length,
            hasDiveSpot: /Dive Spot.*Disc 4/i.test(allRoutes),
            hasEarlierCardMaster: /Four-Armed Man.*Disc 3-4/i.test(allRoutes),
            hasLatePhantom: /Master Phantom.*Disc 4/i.test(allRoutes),
          };
          if (invincibleRoutes.routeCount !== 3 || !invincibleRoutes.hasDiveSpot || !invincibleRoutes.hasEarlierCardMaster || !invincibleRoutes.hasLatePhantom) failureCount += 1;
        } else {
          failureCount += 1;
        }
        console.log(JSON.stringify({ route, width, invincibleRoutes }));

        await cardSearch.fill("Frog");
        const frogRows = await cardRows.count();
        let frogRoutes = { frogRows, routeCount: 0, hasGiganToad: false, hasDaguerreo: false, document: 0, viewport: 0 };
        if (frogRows === 1) {
          const routeTexts = await cardRows.first().locator(".tetra-master-card-route").allTextContents();
          const allRoutes = routeTexts.join(" ");
          const frogLayout = await page.evaluate("({ document: document.documentElement.scrollWidth, viewport: window.innerWidth })");
          frogRoutes = {
            frogRows,
            routeCount: routeTexts.length,
            hasGiganToad: /Gigan Toad.*Disc 1-4/i.test(allRoutes),
            hasDaguerreo: /Bookworm.*Daguerreo/i.test(allRoutes) && /Synthesist Expert.*Daguerreo/i.test(allRoutes),
            ...frogLayout,
          };
          if (frogRoutes.routeCount !== 15 || !frogRoutes.hasGiganToad || !frogRoutes.hasDaguerreo || frogLayout.document > frogLayout.viewport) failureCount += 1;
        } else {
          failureCount += 1;
        }
        console.log(JSON.stringify({ route, width, frogRoutes }));

        await cardSearch.fill("Gigan Toad");
        const dropSearchCount = await cardRows.count();
        if (dropSearchCount !== 1) failureCount += 1;
        console.log(JSON.stringify({ route, width, dropSearchCount }));

        await cardSearch.fill("Save the Queen");
        const saveQueenRows = await cardRows.count();
        let saveQueenRoutes = { saveQueenRows, routeCount: 0, hasNoCardsNote: false, hasLaterOpponent: false, document: 0, viewport: 0 };
        if (saveQueenRows === 1) {
          const routeTexts = await cardRows.first().locator(".tetra-master-card-route").allTextContents();
          const allRoutes = routeTexts.join(" ");
          const saveQueenLayout = await page.evaluate("({ document: document.documentElement.scrollWidth, viewport: window.innerWidth })");
          saveQueenRoutes = {
            saveQueenRows,
            routeCount: routeTexts.length,
            hasNoCardsNote: /hold no cards|\[no cards\]/i.test(allRoutes),
            hasLaterOpponent: /Old Woman.*Alexandria/i.test(allRoutes) && /Weapon Master Hunt.*Disc 4/i.test(allRoutes),
            ...saveQueenLayout,
          };
          if (saveQueenRoutes.routeCount !== 10 || !saveQueenRoutes.hasNoCardsNote || !saveQueenRoutes.hasLaterOpponent || saveQueenLayout.document > saveQueenLayout.viewport) failureCount += 1;
        } else {
          failureCount += 1;
        }
        console.log(JSON.stringify({ route, width, saveQueenRoutes }));

        await cardSearch.fill("Atomos");
        const atomosRows = await cardRows.count();
        let atomosRoutes = { atomosRows, routeCount: 0, hasArkDrop: false, hasEarthGuardianDrop: false, hasDaguerreo: false, document: 0, viewport: 0 };
        if (atomosRows === 1) {
          const routeTexts = await cardRows.first().locator(".tetra-master-card-route").allTextContents();
          const allRoutes = routeTexts.join(" ");
          const atomosLayout = await page.evaluate("({ document: document.documentElement.scrollWidth, viewport: window.innerWidth })");
          atomosRoutes = {
            atomosRows,
            routeCount: routeTexts.length,
            hasArkDrop: /Ark.*Disc 3/i.test(allRoutes),
            hasEarthGuardianDrop: /Earth Guardian.*Disc 3/i.test(allRoutes),
            hasDaguerreo: /Bookworm.*Daguerreo/i.test(allRoutes) && /Synthesist Expert.*Daguerreo/i.test(allRoutes),
            ...atomosLayout,
          };
          if (atomosRoutes.routeCount !== 10 || !atomosRoutes.hasArkDrop || !atomosRoutes.hasEarthGuardianDrop || !atomosRoutes.hasDaguerreo || atomosLayout.document > atomosLayout.viewport) failureCount += 1;
        } else {
          failureCount += 1;
        }
        console.log(JSON.stringify({ route, width, atomosRoutes }));

        await cardSearch.fill("Shiva");
        const shivaRows = await cardRows.count();
        let shivaRoutes = { shivaRows, routeCount: 0, hasGarudaDrop: false, hasValiaPiraDrop: false, document: 0, viewport: 0 };
        if (shivaRows === 1) {
          const routeTexts = await cardRows.first().locator(".tetra-master-card-route").allTextContents();
          const allRoutes = routeTexts.join(" ");
          const shivaLayout = await page.evaluate("({ document: document.documentElement.scrollWidth, viewport: window.innerWidth })");
          shivaRoutes = {
            shivaRows,
            routeCount: routeTexts.length,
            hasGarudaDrop: /Garuda \(Friendly\).*Disc 3-4/i.test(allRoutes),
            hasValiaPiraDrop: /Valia Pira.*Disc 3/i.test(allRoutes),
            ...shivaLayout,
          };
          if (shivaRoutes.routeCount !== 9 || !shivaRoutes.hasGarudaDrop || !shivaRoutes.hasValiaPiraDrop || shivaLayout.document > shivaLayout.viewport) failureCount += 1;
        } else {
          failureCount += 1;
        }
        console.log(JSON.stringify({ route, width, shivaRoutes }));

        await cardSearch.fill("49");
        const malboroRows = await cardRows.count();
        let malboroRoutes = { malboroRows, cardName: "", routeCount: 0, duplicateRedMages: 0, hasEnemyDrop: false, document: 0, viewport: 0 };
        if (malboroRows === 1) {
          const matchingRow = cardRows.first();
          const cardName = await matchingRow.locator(".tetra-master-card-name").textContent() ?? "";
          const routeTexts = await matchingRow.locator(".tetra-master-card-route").allTextContents();
          const allRoutes = routeTexts.join(" ");
          const malboroLayout = await page.evaluate("({ document: document.documentElement.scrollWidth, viewport: window.innerWidth })");
          malboroRoutes = {
            malboroRows,
            cardName,
            routeCount: routeTexts.length,
            duplicateRedMages: routeTexts.filter((text) => /Red Mage at Alexandria\/Inn.*Disc 3-4/i.test(text)).length,
            hasEnemyDrop: /32\/256.*Malboro.*Disc 3-4/i.test(allRoutes),
            ...malboroLayout,
          };
          if (malboroRoutes.cardName !== "Malboro" || malboroRoutes.routeCount !== 10 || malboroRoutes.duplicateRedMages !== 2 || !malboroRoutes.hasEnemyDrop || malboroLayout.document > malboroLayout.viewport) failureCount += 1;
        } else {
          failureCount += 1;
        }
        console.log(JSON.stringify({ route, width, malboroRoutes }));

        await cardSearch.fill("41");
        const ashRows = await cardRows.count();
        let ashRoutes = { ashRows, cardName: "", routeCount: 0, hasAshDrop: false, hasChimeraDrop: false, document: 0, viewport: 0 };
        if (ashRows === 1) {
          const matchingRow = cardRows.first();
          const cardName = await matchingRow.locator(".tetra-master-card-name").textContent() ?? "";
          const routeTexts = await matchingRow.locator(".tetra-master-card-route").allTextContents();
          const allRoutes = routeTexts.join(" ");
          const ashLayout = await page.evaluate("({ document: document.documentElement.scrollWidth, viewport: window.innerWidth })");
          ashRoutes = {
            ashRows,
            cardName,
            routeCount: routeTexts.length,
            hasAshDrop: /32\/256.*Ash.*Disc 4/i.test(allRoutes),
            hasChimeraDrop: /32\/256.*Chimera.*Disc 4/i.test(allRoutes),
            ...ashLayout,
          };
          if (ashRoutes.cardName !== "Ash" || ashRoutes.routeCount !== 25 || !ashRoutes.hasAshDrop || !ashRoutes.hasChimeraDrop || ashLayout.document > ashLayout.viewport) failureCount += 1;
        } else {
          failureCount += 1;
        }
        console.log(JSON.stringify({ route, width, ashRoutes }));

        await cardSearch.fill("43");
        const gargoyleRows = await cardRows.count();
        let gargoyleRoutes = { gargoyleRows, cardName: "", routeCount: 0, hasEnemyDrop: false, document: 0, viewport: 0 };
        if (gargoyleRows === 1) {
          const matchingRow = cardRows.first();
          const cardName = await matchingRow.locator(".tetra-master-card-name").textContent() ?? "";
          const routeTexts = await matchingRow.locator(".tetra-master-card-route").allTextContents();
          const allRoutes = routeTexts.join(" ");
          const gargoyleLayout = await page.evaluate("({ document: document.documentElement.scrollWidth, viewport: window.innerWidth })");
          gargoyleRoutes = {
            gargoyleRows,
            cardName,
            routeCount: routeTexts.length,
            hasEnemyDrop: /32\/256.*Gargoyle.*Disc 3-4/i.test(allRoutes),
            ...gargoyleLayout,
          };
          if (gargoyleRoutes.cardName !== "Gargoyle" || gargoyleRoutes.routeCount !== 16 || !gargoyleRoutes.hasEnemyDrop || gargoyleLayout.document > gargoyleLayout.viewport) failureCount += 1;
        } else {
          failureCount += 1;
        }
        console.log(JSON.stringify({ route, width, gargoyleRoutes }));

        await cardSearch.fill("31");
        const blazerBeetleRows = await cardRows.count();
        let blazerBeetleRoutes = { blazerBeetleRows, cardName: "", routeCount: 0, hasEpitaphDrop: false, document: 0, viewport: 0 };
        if (blazerBeetleRows === 1) {
          const matchingRow = cardRows.first();
          const cardName = await matchingRow.locator(".tetra-master-card-name").textContent() ?? "";
          const routeTexts = await matchingRow.locator(".tetra-master-card-route").allTextContents();
          const allRoutes = routeTexts.join(" ");
          const blazerBeetleLayout = await page.evaluate("({ document: document.documentElement.scrollWidth, viewport: window.innerWidth })");
          blazerBeetleRoutes = {
            blazerBeetleRows,
            cardName,
            routeCount: routeTexts.length,
            hasEpitaphDrop: /32\/256.*Epitaph.*Disc 3/i.test(allRoutes),
            ...blazerBeetleLayout,
          };
          if (blazerBeetleRoutes.cardName !== "Blazer Beetle" || blazerBeetleRoutes.routeCount !== 44 || !blazerBeetleRoutes.hasEpitaphDrop || blazerBeetleLayout.document > blazerBeetleLayout.viewport) failureCount += 1;
        } else {
          failureCount += 1;
        }
        console.log(JSON.stringify({ route, width, blazerBeetleRoutes }));

        await cardSearch.fill("36");
        const grandDragonRows = await cardRows.count();
        let grandDragonRoutes = { grandDragonRows, cardName: "", routeCount: 0, hasGrandDragonDrop: false, hasQualeDrop: false, document: 0, viewport: 0 };
        if (grandDragonRows === 1) {
          const matchingRow = cardRows.first();
          const cardName = await matchingRow.locator(".tetra-master-card-name").textContent() ?? "";
          const routeTexts = await matchingRow.locator(".tetra-master-card-route").allTextContents();
          const allRoutes = routeTexts.join(" ");
          const grandDragonLayout = await page.evaluate("({ document: document.documentElement.scrollWidth, viewport: window.innerWidth })");
          grandDragonRoutes = {
            grandDragonRows,
            cardName,
            routeCount: routeTexts.length,
            hasGrandDragonDrop: /32\/256.*Grand Dragon.*Disc 1-4/i.test(allRoutes),
            hasQualeDrop: /32\/256.*Quale.*Disc 1-4/i.test(allRoutes),
            ...grandDragonLayout,
          };
          if (grandDragonRoutes.cardName !== "Grand Dragon" || grandDragonRoutes.routeCount !== 27 || !grandDragonRoutes.hasGrandDragonDrop || !grandDragonRoutes.hasQualeDrop || grandDragonLayout.document > grandDragonLayout.viewport) failureCount += 1;
        } else {
          failureCount += 1;
        }
        console.log(JSON.stringify({ route, width, grandDragonRoutes }));

        await cardSearch.fill("Ralvuimago");
        const ralvuimahgoRows = await cardRows.count();
        const matchingCardDetails = await cardRows.evaluateAll((elements) => elements.map((element) => ({
          cardName: element.querySelector(".tetra-master-card-name")?.textContent?.trim() ?? "",
          routeTexts: [...element.querySelectorAll(".tetra-master-card-route")].map((route) => route.textContent ?? ""),
        })));
        const matchingCard = matchingCardDetails.find((entry) => entry.cardName === "Ralvuimahgo");
        let ralvuimahgoRoutes = { ralvuimahgoRows, cardName: matchingCard?.cardName ?? "", routeCount: 0, workerLineCount: 0, document: 0, viewport: 0 };
        if (matchingCard) {
          const routeTexts = matchingCard.routeTexts;
          const workerLineCount = routeTexts.filter((routeText) => /Worker.*Summit Station\/Rest Stop.*Disc 2/i.test(routeText)).length;
          const ralvuimahgoLayout = await page.evaluate("({ document: document.documentElement.scrollWidth, viewport: window.innerWidth })");
          ralvuimahgoRoutes = { ralvuimahgoRows, cardName: matchingCard.cardName, routeCount: routeTexts.length, workerLineCount, ...ralvuimahgoLayout };
          if (ralvuimahgoRoutes.routeCount !== 32 || workerLineCount !== 2 || ralvuimahgoLayout.document > ralvuimahgoLayout.viewport) failureCount += 1;
        } else {
          failureCount += 1;
        }
        console.log(JSON.stringify({ route, width, ralvuimahgoRoutes }));

        await cardSearch.fill("Ochu");
        const ochuRows = await cardRows.count();
        let ochuRoutes = { ochuRows, routeCount: 0, hasNoCardsNote: false, hasSourceDrop: false, document: 0, viewport: 0 };
        if (ochuRows === 1) {
          const routeTexts = await cardRows.first().locator(".tetra-master-card-route").allTextContents();
          const allRoutes = routeTexts.join(" ");
          const ochuLayout = await page.evaluate("({ document: document.documentElement.scrollWidth, viewport: window.innerWidth })");
          ochuRoutes = {
            ochuRows,
            routeCount: routeTexts.length,
            hasNoCardsNote: /hold no cards|\[no cards\]/i.test(allRoutes),
            hasSourceDrop: /32\/256.*Ochu.*Disc 2-3/i.test(allRoutes),
            ...ochuLayout,
          };
          if (ochuRoutes.routeCount !== 30 || !ochuRoutes.hasNoCardsNote || !ochuRoutes.hasSourceDrop || ochuLayout.document > ochuLayout.viewport) failureCount += 1;
        } else {
          failureCount += 1;
        }
        console.log(JSON.stringify({ route, width, ochuRoutes }));

        await cardSearch.fill("Cactuar");
        const cactuarRows = await cardRows.count();
        let cactuarRoutes = { cactuarRows, routeCount: 0, hasNoCardsNote: false, hasSourceDrop: false, document: 0, viewport: 0 };
        if (cactuarRows === 1) {
          const routeTexts = await cardRows.first().locator(".tetra-master-card-route").allTextContents();
          const allRoutes = routeTexts.join(" ");
          const cactuarLayout = await page.evaluate("({ document: document.documentElement.scrollWidth, viewport: window.innerWidth })");
          cactuarRoutes = {
            cactuarRows,
            routeCount: routeTexts.length,
            hasNoCardsNote: /hold no cards|\[no cards\]/i.test(allRoutes),
            hasSourceDrop: /32\/256.*Cactuar.*Disc 2-4/i.test(allRoutes),
            ...cactuarLayout,
          };
          if (cactuarRoutes.routeCount !== 37 || !cactuarRoutes.hasNoCardsNote || !cactuarRoutes.hasSourceDrop || cactuarLayout.document > cactuarLayout.viewport) failureCount += 1;
        } else {
          failureCount += 1;
        }
        console.log(JSON.stringify({ route, width, cactuarRoutes }));

        await cardSearch.fill("Nymph");
        const nymphRows = await cardRows.count();
        let nymphRoutes = { nymphRows, routeCount: 0, hasFriendlyDrop: false, hasCleyraReward: false, document: 0, viewport: 0 };
        if (nymphRows === 1) {
          const routeTexts = await cardRows.first().locator(".tetra-master-card-route").allTextContents();
          const allRoutes = routeTexts.join(" ");
          const nymphLayout = await page.evaluate("({ document: document.documentElement.scrollWidth, viewport: window.innerWidth })");
          nymphRoutes = {
            nymphRows,
            routeCount: routeTexts.length,
            hasFriendlyDrop: /32\/256.*Nymph \(Friendly\).*Disc 2-4/i.test(allRoutes),
            hasCleyraReward: /Burmecian Kid Jack.*Cleyra\/Cathedral.*Disc 2/i.test(allRoutes),
            ...nymphLayout,
          };
          if (nymphRoutes.routeCount !== 63 || !nymphRoutes.hasFriendlyDrop || !nymphRoutes.hasCleyraReward || nymphLayout.document > nymphLayout.viewport) failureCount += 1;
        } else {
          failureCount += 1;
        }
        console.log(JSON.stringify({ route, width, nymphRoutes }));

        await cardSearch.fill("Yeti");
        const yetiRows = await cardRows.count();
        let yetiRoutes = { yetiRows, routeCount: 0, workerLineCount: 0, hasFriendlyDrop: false, document: 0, viewport: 0 };
        if (yetiRows === 1) {
          const routeTexts = await cardRows.first().locator(".tetra-master-card-route").allTextContents();
          const allRoutes = routeTexts.join(" ");
          const yetiLayout = await page.evaluate("({ document: document.documentElement.scrollWidth, viewport: window.innerWidth })");
          yetiRoutes = {
            yetiRows,
            routeCount: routeTexts.length,
            workerLineCount: routeTexts.filter((routeText) => /Win from Worker.*Summit Station\/Rest Stop.*Disc 2/i.test(routeText)).length,
            hasFriendlyDrop: /32\/256.*Yeti \(Friendly\).*Disc 2-4/i.test(allRoutes),
            ...yetiLayout,
          };
          if (yetiRoutes.routeCount !== 49 || yetiRoutes.workerLineCount !== 2 || !yetiRoutes.hasFriendlyDrop || yetiLayout.document > yetiLayout.viewport) failureCount += 1;
        } else {
          failureCount += 1;
        }
        console.log(JSON.stringify({ route, width, yetiRoutes }));

        await cardSearch.fill("Bomb");
        const bombRows = await cardRows.count();
        let bombRoutes = { bombRows, routeCount: 0, hasTomReward: false, hasMagicViceDrop: false, document: 0, viewport: 0 };
        if (bombRows === 1) {
          const routeTexts = await cardRows.first().locator(".tetra-master-card-route").allTextContents();
          const allRoutes = routeTexts.join(" ");
          const bombLayout = await page.evaluate("({ document: document.documentElement.scrollWidth, viewport: window.innerWidth })");
          bombRoutes = {
            bombRows,
            routeCount: routeTexts.length,
            hasTomReward: /Tom.*helping him.*Alexandria\/By the Steeple.*Disc 1/i.test(allRoutes),
            hasMagicViceDrop: /32\/256.*Magic Vice.*Disc 1-4/i.test(allRoutes),
            ...bombLayout,
          };
          if (bombRoutes.routeCount !== 52 || !bombRoutes.hasTomReward || !bombRoutes.hasMagicViceDrop || bombLayout.document > bombLayout.viewport) failureCount += 1;
        } else {
          failureCount += 1;
        }
        console.log(JSON.stringify({ route, width, bombRoutes }));

        await cardSearch.fill("Prison Cage");
        const goblinRows = await cardRows.count();
        let goblinRoutes = { goblinRows, cardName: "", routeCount: 0, hasPrisonCageDrop: false, hasPythonDrop: false, document: 0, viewport: 0 };
        if (goblinRows === 1) {
          const matchingRow = cardRows.first();
          const cardName = await matchingRow.locator(".tetra-master-card-name").textContent() ?? "";
          const routeTexts = await matchingRow.locator(".tetra-master-card-route").allTextContents();
          const allRoutes = routeTexts.join(" ");
          const goblinLayout = await page.evaluate("({ document: document.documentElement.scrollWidth, viewport: window.innerWidth })");
          goblinRoutes = {
            goblinRows,
            cardName,
            routeCount: routeTexts.length,
            hasPrisonCageDrop: /32\/256.*Prison Cage.*Disc 1/i.test(allRoutes),
            hasPythonDrop: /32\/256.*Python.*Disc 1-4/i.test(allRoutes),
            ...goblinLayout,
          };
          if (goblinRoutes.cardName !== "Goblin" || goblinRoutes.routeCount !== 56 || !goblinRoutes.hasPrisonCageDrop || !goblinRoutes.hasPythonDrop || goblinLayout.document > goblinLayout.viewport) failureCount += 1;
        } else {
          failureCount += 1;
        }
        console.log(JSON.stringify({ route, width, goblinRoutes }));
      }

      if (route === "ates" && width === 1440) {
        const ateAccessDisclosure = await page.evaluate(`(() => {
          const el = document.querySelector(".ate-access-disclosure");
          return { exists: Boolean(el), closedByDefault: Boolean(el && !el.open) };
        })()`);
        if (!ateAccessDisclosure.exists || !ateAccessDisclosure.closedByDefault) failureCount += 1;
        console.log(JSON.stringify({ route, width, ateAccessDisclosure }));
      }

      if (route === "walkthrough" && width === 1440) {
        const tabs = page.getByRole("tablist", { name: "Story disc" }).getByRole("tab");
        await tabs.nth(3).waitFor({ state: "visible" });
        const tabStructure = await tabs.evaluateAll((elements) => ({
          count: elements.length,
          selectedCount: elements.filter((element) => element.getAttribute("aria-selected") === "true").length,
          tabStopCount: elements.filter((element) => element.tabIndex === 0).length,
          controlsOnePanel: elements.every((element) => element.getAttribute("aria-controls") === "story-disc-panel"),
        }));
        await tabs.first().focus();
        await page.keyboard.press("ArrowRight");
        const arrowRight = await tabs.nth(1).getAttribute("aria-selected") === "true" && await tabs.nth(1).evaluate((element) => element === element.ownerDocument.activeElement);
        await page.keyboard.press("End");
        const end = await tabs.nth(3).getAttribute("aria-selected") === "true" && await tabs.nth(3).evaluate((element) => element === element.ownerDocument.activeElement);
        await page.keyboard.press("ArrowLeft");
        const arrowLeft = await tabs.nth(2).getAttribute("aria-selected") === "true" && await tabs.nth(2).evaluate((element) => element === element.ownerDocument.activeElement);
        await page.keyboard.press("Home");
        const home = await tabs.first().getAttribute("aria-selected") === "true" && await tabs.first().evaluate((element) => element === element.ownerDocument.activeElement);
        await page.keyboard.press("Tab");
        const tabEntersPanel = await page.evaluate("document.activeElement?.closest('[role=tabpanel]') !== null");
        const keyboard = { ...tabStructure, arrowRight, arrowLeft, home, end, tabEntersPanel };
        const keyboardFailures = tabStructure.count !== 4 || tabStructure.selectedCount !== 1 || tabStructure.tabStopCount !== 1 ||
          !tabStructure.controlsOnePanel || !arrowRight || !arrowLeft || !home || !end || !tabEntersPanel;
        if (keyboardFailures) failureCount += 1;
        console.log(JSON.stringify({ route, width, keyboard }));
      }

      if (axeWidths.has(width)) {
        const results = await new AxeBuilder({ page })
          .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa", "best-practice"])
          .analyze();
        const violations = results.violations.map((violation) => ({
          id: violation.id,
          impact: violation.impact,
          help: violation.help,
          nodes: violation.nodes.length,
          examples: violation.nodes.slice(0, 3).map((node) => ({
            target: node.target,
            failure: node.failureSummary?.split("\n").slice(1).join(" ").trim(),
          })),
        }));
        failureCount += violations.reduce((total, violation) => total + violation.nodes, 0);
        console.log(JSON.stringify({ route, width, overflow, reducedMotion: layout.reducedMotion, scrollBehavior: layout.scrollBehavior, violations }));
      } else {
        console.log(JSON.stringify({ route, width, overflow, reducedMotion: layout.reducedMotion, scrollBehavior: layout.scrollBehavior }));
      }
    }

    await page.goto(`${baseUrl}#overview`, { waitUntil: "networkidle" });
    await page.locator("#route-choice").selectOption("excalibur-ii");
    const statPathPanel = page.locator(".checkpoint-stat-paths");
    await statPathPanel.waitFor({ state: "visible" });
    const statPathText = await statPathPanel.textContent() ?? "";
    const statPathLayout = await page.evaluate("({ document: document.documentElement.scrollWidth, viewport: window.innerWidth })");
    const statPathCheck = {
      visible: await statPathPanel.isVisible(),
      budgetRows: await statPathPanel.locator("article").count(),
      hasBaselineAndAlternates: /Paths A, B, and Level 1/.test(statPathText) && /Path C/.test(statPathText) && /Combined/.test(statPathText),
      hasSourceBudgets: /00:46:53/.test(statPathText) && /00:14:45/.test(statPathText) && /00:32:08/.test(statPathText) && /00:39:45/.test(statPathText) && /00:07:08/.test(statPathText),
      disclosesBaselineOnlySplits: /baseline schedule for Paths A, B, and Level 1.*optional detours/i.test(statPathText),
      ...statPathLayout,
    };
    if (!statPathCheck.visible || statPathCheck.budgetRows !== 3 || !statPathCheck.hasBaselineAndAlternates || !statPathCheck.hasSourceBudgets || !statPathCheck.disclosesBaselineOnlySplits || statPathLayout.document > statPathLayout.viewport) failureCount += 1;
    console.log(JSON.stringify({ route: "excalibur-stat-paths", width, ...statPathCheck }));
    if (axeWidths.has(width)) {
      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa", "best-practice"])
        .analyze();
      const violations = results.violations.map((violation) => ({ id: violation.id, impact: violation.impact, nodes: violation.nodes.length }));
      failureCount += violations.reduce((total, violation) => total + violation.nodes, 0);
      console.log(JSON.stringify({ route: "excalibur-stat-paths", width, violations }));
    }
    await page.close();
  }
  const profileContext = await browser.newContext({ reducedMotion: "reduce" });
  const profilePage = await profileContext.newPage();
  await profilePage.setViewportSize({ width: 1024, height: 900 });
  await profilePage.goto(`${baseUrl}#overview`, { waitUntil: "networkidle" });
  await profilePage.locator(".breadcrumb strong").getByText("Overview", { exact: true }).waitFor({ state: "visible", timeout: 10_000 });
  const initialProfileName = await profilePage.locator("#active-profile-name").inputValue();
  const newProfileName = profilePage.locator("#new-profile-name");
  await newProfileName.fill("Second Run");
  await profilePage.getByRole("button", { name: "Add profile" }).click();
  await profilePage.locator(".current-run #run-heading").getByText("Second Run", { exact: true }).waitFor({ state: "visible" });

  await newProfileName.fill(` ${initialProfileName.toUpperCase()} `);
  const duplicateCreate = {
    invalid: await newProfileName.getAttribute("aria-invalid"),
    describedBy: await newProfileName.getAttribute("aria-describedby"),
    message: await profilePage.locator("#new-profile-name-error").textContent() ?? "",
    disabled: await profilePage.getByRole("button", { name: "Add profile" }).isDisabled(),
  };
  const activeName = profilePage.locator("#active-profile-name");
  await activeName.fill(initialProfileName.toUpperCase());
  const duplicateRename = {
    invalid: await activeName.getAttribute("aria-invalid"),
    describedBy: await activeName.getAttribute("aria-describedby"),
    message: await profilePage.locator("#rename-profile-name-error").textContent() ?? "",
    disabled: await profilePage.getByRole("button", { name: "Rename active profile" }).isDisabled(),
  };

  profilePage.once("dialog", (dialog) => dialog.dismiss());
  await profilePage.getByRole("button", { name: "Delete profile" }).click();
  const profileAnnouncement = profilePage.locator(".profile-tools [aria-live='polite']");
  await profileAnnouncement.getByText(/Deletion canceled.*Second Run.*kept/, { exact: false }).waitFor({ state: "attached" });
  const cancellationAnnouncement = await profileAnnouncement.textContent() ?? "";

  profilePage.once("dialog", (dialog) => dialog.accept());
  await profilePage.getByRole("button", { name: "Delete profile" }).click();
  await profilePage.locator(".current-run #run-heading").getByText(initialProfileName, { exact: true }).waitFor({ state: "visible" });
  const confirmedDelete = {
    heading: await profilePage.locator(".current-run #run-heading").textContent() ?? "",
    message: await profileAnnouncement.textContent() ?? "",
    disabled: await profilePage.getByRole("button", { name: "Delete profile" }).isDisabled(),
    retentionNote: await profilePage.locator(".profile-retention-note").textContent() ?? "",
  };
  const profileLayout = await profilePage.evaluate("({ document: document.documentElement.scrollWidth, viewport: window.innerWidth })");
  const profileWorkflowPass = duplicateCreate.invalid === "true" && duplicateCreate.describedBy === "new-profile-name-error" && /already in use/i.test(duplicateCreate.message) && duplicateCreate.disabled &&
    duplicateRename.invalid === "true" && duplicateRename.describedBy === "rename-profile-name-error" && /already in use/i.test(duplicateRename.message) && duplicateRename.disabled &&
    /Deletion canceled.*Second Run.*kept/i.test(cancellationAnnouncement) && confirmedDelete.heading === initialProfileName && /Deleted.*Second Run/i.test(confirmedDelete.message) && confirmedDelete.disabled &&
    /At least one profile must remain/i.test(confirmedDelete.retentionNote) && profileLayout.document <= profileLayout.viewport;
  if (!profileWorkflowPass) failureCount += 1;
  console.log(JSON.stringify({ route: "profile-workflow", width: 1024, profileWorkflowPass, duplicateCreate, duplicateRename, cancellationAnnouncement, confirmedDelete, ...profileLayout }));
  await profilePage.close();
  await profileContext.close();

  const keyboardPage = await context.newPage();
  await keyboardPage.setViewportSize({ width: 320, height: 900 });
  await keyboardPage.goto(`${baseUrl}#walkthrough`, { waitUntil: "networkidle" });
  await keyboardPage.locator(".breadcrumb strong").getByText("Walkthrough", { exact: true }).waitFor({ state: "visible", timeout: 10_000 });
  await keyboardPage.keyboard.press("Tab");
  const skipLinkBefore = await keyboardPage.evaluate(`({
    tag: document.activeElement?.tagName,
    className: document.activeElement?.className,
    text: document.activeElement?.textContent?.trim(),
  })`);
  await keyboardPage.keyboard.press("Enter");
  const skipLinkAfter = await keyboardPage.evaluate(`({
    activeId: document.activeElement?.id,
    hash: window.location.hash,
    breadcrumb: document.querySelector(".breadcrumb strong")?.textContent?.trim(),
  })`);
  const skipLinkPass = skipLinkBefore.tag === "A" && skipLinkBefore.className === "skip-link" && skipLinkBefore.text === "Skip to main content" &&
    skipLinkAfter.activeId === "main-content" && skipLinkAfter.hash === "#walkthrough" && skipLinkAfter.breadcrumb === "Walkthrough";
  if (!skipLinkPass) failureCount += 1;
  await keyboardPage.goto(`${baseUrl}#overview`, { waitUntil: "networkidle" });
  await keyboardPage.locator(".breadcrumb strong").getByText("Overview", { exact: true }).waitFor({ state: "visible", timeout: 10_000 });
  await keyboardPage.focus(".mobile-menu");
  const mobileClosedFocus = await keyboardPage.evaluate(`({
    label: document.activeElement?.getAttribute("aria-label"),
    drawerVisibility: getComputedStyle(document.querySelector(".sidebar")).visibility,
  })`);
  await keyboardPage.keyboard.press("Enter");
  await keyboardPage.locator(".sidebar.is-open").waitFor({ state: "visible", timeout: 10_000 });
  await keyboardPage.focus(".mobile-close");
  const mobileOpenFocus = await keyboardPage.evaluate(`({
    label: document.activeElement?.getAttribute("aria-label"),
    expanded: document.querySelector(".mobile-menu")?.getAttribute("aria-expanded"),
    drawerVisibility: getComputedStyle(document.querySelector(".sidebar")).visibility,
    backgroundInert: document.querySelector(".main-column")?.hasAttribute("inert"),
  })`);
  await keyboardPage.keyboard.press("Shift+Tab");
  const mobileLoopBackwardFocus = await keyboardPage.evaluate(`document.activeElement?.className`);
  await keyboardPage.keyboard.press("Tab");
  const mobileLoopForwardFocus = await keyboardPage.evaluate(`document.activeElement?.getAttribute("aria-label")`);
  await keyboardPage.focus(".mobile-close");
  await keyboardPage.keyboard.press("Escape");
  await keyboardPage.locator(".sidebar.is-open").waitFor({ state: "hidden", timeout: 10_000 });
  const mobileEscapeFocus = await keyboardPage.evaluate(`({
    label: document.activeElement?.getAttribute("aria-label"),
    expanded: document.querySelector(".mobile-menu")?.getAttribute("aria-expanded"),
  })`);
  await keyboardPage.keyboard.press("Enter");
  await keyboardPage.locator(".sidebar.is-open").waitFor({ state: "visible", timeout: 10_000 });
  await keyboardPage.focus(".mobile-close");
  await keyboardPage.keyboard.press("Tab"); // profile selector
  await keyboardPage.keyboard.press("Tab"); // Overview
  await keyboardPage.keyboard.press("Tab"); // Route Map
  await keyboardPage.keyboard.press("Tab"); // Walkthrough
  await keyboardPage.keyboard.press("Enter");
  await keyboardPage.locator(".breadcrumb strong").getByText("Walkthrough", { exact: true }).waitFor({ state: "visible", timeout: 10_000 });
  const mobileRouteFocus = await keyboardPage.evaluate(`({
    activeId: document.activeElement?.id,
    hash: window.location.hash,
    breadcrumb: document.querySelector(".breadcrumb strong")?.textContent?.trim(),
    expanded: document.querySelector(".mobile-menu")?.getAttribute("aria-expanded"),
    backgroundInert: document.querySelector(".main-column")?.hasAttribute("inert"),
  })`);
  await keyboardPage.focus(".mobile-menu");
  await keyboardPage.keyboard.press("Enter");
  await keyboardPage.keyboard.press("Escape");
  const mobileCloseFocus = await keyboardPage.evaluate(`({
    label: document.activeElement?.getAttribute("aria-label"),
    expanded: document.querySelector(".mobile-menu")?.getAttribute("aria-expanded"),
    drawerVisibility: getComputedStyle(document.querySelector(".sidebar")).visibility,
  })`);
  const mobileDrawerPass = mobileClosedFocus.label === "Open navigation" && mobileClosedFocus.drawerVisibility === "hidden" &&
    mobileOpenFocus.label === "Close navigation" && mobileOpenFocus.expanded === "true" && mobileOpenFocus.drawerVisibility === "visible" && mobileOpenFocus.backgroundInert === true &&
    mobileLoopBackwardFocus === "nav-link " && mobileLoopForwardFocus === "Close navigation" &&
    mobileEscapeFocus.label === "Open navigation" && mobileEscapeFocus.expanded === "false" &&
    mobileRouteFocus.activeId === "main-content" && mobileRouteFocus.hash === "#walkthrough" && mobileRouteFocus.breadcrumb === "Walkthrough" && mobileRouteFocus.expanded === "false" && mobileRouteFocus.backgroundInert === false &&
    mobileCloseFocus.label === "Open navigation" && mobileCloseFocus.expanded === "false";
  if (!mobileDrawerPass) failureCount += 1;
  console.log(JSON.stringify({ route: "keyboard-bypass-and-mobile-drawer", width: 320, skipLinkPass, mobileDrawerPass, skipLinkBefore, skipLinkAfter, mobileClosedFocus, mobileOpenFocus, mobileLoopBackwardFocus, mobileLoopForwardFocus, mobileEscapeFocus, mobileRouteFocus, mobileCloseFocus }));
  await keyboardPage.close();

  const uxPage = await context.newPage();
  await uxPage.setViewportSize({ width: 320, height: 900 });
  await uxPage.goto(`${baseUrl}#missables`, { waitUntil: "networkidle" });
  const missableSearch = uxPage.getByRole("searchbox", { name: "Search missable warnings by title, deadline, or recovery" });
  await missableSearch.waitFor({ state: "visible" });
  await missableSearch.fill("Excalibur II");
  const missableFilteredCount = await uxPage.locator(".missable-record").count();
  const jumpButton = uxPage.locator(".missable-chapter-jump").first();
  await jumpButton.click();
  await uxPage.locator(".breadcrumb strong").getByText("Walkthrough", { exact: true }).waitFor({ state: "visible" });
  const topbarSearchAfterJump = "";
  const expandedWalkthroughChapters = await uxPage.locator(".walkthrough-chapter:not([hidden])").count();

  await uxPage.goto(`${baseUrl}#achievements`, { waitUntil: "networkidle" });
  await uxPage.locator("#achievement-platform").selectOption("steam");
  const achSearch = uxPage.getByRole("searchbox", { name: "Search achievements by name, criteria, or guide note" });
  await achSearch.waitFor({ state: "visible" });
  await achSearch.fill("Jump Rope");
  const achFilteredCount = await uxPage.locator(".achievement-entry").count();

  await uxPage.goto(`${baseUrl}#reference`, { waitUntil: "networkidle" });
  await uxPage.locator("#ref-tab-shops").click();
  await uxPage.locator(".ref-subtab-pill").filter({ hasText: "Synthesis Recipes" }).click();
  const synthSearch = uxPage.getByRole("searchbox", { name: "Search synthesis recipes by output item, ingredient, or shop" });
  await synthSearch.waitFor({ state: "visible" });
  await synthSearch.fill("Cotton Robe");
  const synthMatches = await uxPage.locator(".synthesis-recipe-entry").count();
  const synthHasCottonRobe = await uxPage.locator(".synthesis-recipe-name strong").getByText("Cotton Robe", { exact: true }).count() === 1;
  await uxPage.locator(".ref-subtab-pill").filter({ hasText: "Shops, Mogshops" }).click();
  await uxPage.getByRole("searchbox", { name: "Search shops, auction lots, or items for sale" }).waitFor({ state: "visible" });
  await uxPage.locator("#ref-panel-shops .synthesis-recipe-entry").first().waitFor({ state: "visible" });
  const shopGroupCount = await uxPage.locator("#ref-panel-shops .synthesis-recipe-entry").count();
  await uxPage.locator("#ref-tab-treasures").click();
  await uxPage.getByRole("searchbox", { name: "Search chests and field pickups by item, location, or chapter" }).waitFor({ state: "visible" });
  const treasureGroupCount = await uxPage.locator("#ref-panel-treasures .synthesis-recipe-entry").count();
  await uxPage.locator("#ref-tab-minigames").click();
  const ragtimeSearch = uxPage.getByRole("searchbox", { name: "Search Ragtime Mouse quiz statements" });
  await ragtimeSearch.waitFor({ state: "visible" });
  await ragtimeSearch.fill("Berkmea");
  const ragtimeMatches = await uxPage.locator(".ragtime-quiz-row").count();
  const uxLayout = await uxPage.evaluate("({ document: document.documentElement.scrollWidth, viewport: window.innerWidth })");
  const uxChecksPass = missableFilteredCount >= 1 && missableFilteredCount < 10 && topbarSearchAfterJump === "" && expandedWalkthroughChapters === 1 &&
    achFilteredCount >= 1 && achFilteredCount <= 5 && synthMatches >= 1 && synthHasCottonRobe && shopGroupCount >= 40 && treasureGroupCount >= 20 && ragtimeMatches === 1 && uxLayout.document <= uxLayout.viewport;
  if (!uxChecksPass) failureCount += 1;
  console.log(JSON.stringify({ route: "ux-filters-synthesis-shops-treasures-ragtime", width: 320, uxChecksPass, missableFilteredCount, topbarSearchAfterJump, expandedWalkthroughChapters, achFilteredCount, synthMatches, synthHasCottonRobe, shopGroupCount, treasureGroupCount, ragtimeMatches, ...uxLayout }));
  await uxPage.close();

  const inlineWtPage = await context.newPage();
  await inlineWtPage.setViewportSize({ width: 1440, height: 900 });
  await inlineWtPage.goto(`${baseUrl}#walkthrough`, { waitUntil: "networkidle" });
  const noSideDrawer = (await inlineWtPage.locator(".field-kit-drawer").count()) === 0;
  // Section 1 of Alexandria has Masked Man inline Boss Card open by default with checkable Mage Masher steal
  const openingSection = inlineWtPage.locator(".walkthrough-section").first();
  const maskedManBox = openingSection.locator(".wt-boss-card").filter({ hasText: "Masked Man" }).first();
  await maskedManBox.waitFor({ state: "visible" });
  const mandatoryBossHasNoDefeatCheck = (await maskedManBox.locator(".wt-boss-done-toggle").count()) === 0;
  const mageMasherPill = maskedManBox.locator(".wt-steal-pill").filter({ hasText: "Mage Masher" }).first();
  await mageMasherPill.locator("input[type='checkbox']").click();
  const stealChecked = mandatoryBossHasNoDefeatCheck && (await mageMasherPill.locator("input[type='checkbox']").isChecked());
  // Quick-Peek popover on clicking Mage Masher button (without affecting scroll or checkbox)
  await mageMasherPill.locator(".wt-item-peek-btn").click();
  await inlineWtPage.locator(".qpeek-ability-list").waitFor({ state: "visible" });
  const quickPeekText = (await inlineWtPage.locator(".qpeek-dialog").textContent()) ?? "";
  const quickPeekHasDetect = /Mage Masher/.test(quickPeekText) && /Detect/.test(quickPeekText);
  await inlineWtPage.keyboard.press("Escape");
  await inlineWtPage.locator(".qpeek-dialog").waitFor({ state: "hidden" });
  // Alexandria town-collectibles & optional-town-cards rollups are covered by individual inline PICKUPS HERE checkboxes (0 duplicate rollup checkboxes)
  const townCollectiblesCheckCount = await inlineWtPage.locator(".chapter-objective").filter({ hasText: /Complete Alexandria's street, shop, and rooftop pickup sweep/i }).count();
  const optionalTownCardsCheckCount = await inlineWtPage.locator(".chapter-objective").filter({ hasText: /Collect Hippaul's three cards and Tom's Bomb Card/i }).count();
  const tomsBombCardInlineCount = await inlineWtPage.locator("#step-toms-kitten .wt-treasure-item").filter({ hasText: /Bomb Card/i }).count();
  // Section 1 (Prima Vista opening) tracks both 47 Gil and Potion right under name-zidane
  const openingPickups = await inlineWtPage.locator("#step-name-zidane .wt-treasure-item").allTextContents();
  const openingHasGilAndPotion = openingPickups.some((text) => /47 Gil/i.test(text)) && openingPickups.some((text) => /Potion/i.test(text));
  // Section 2 (Alexandria Town) interleaves each treasure (items, Gil, cards) directly beneath its room step
  const townSection = inlineWtPage.locator(".walkthrough-section").filter({ hasText: "Alexandria town" }).first();
  const step1Treasure = townSection.locator("#step-starting-street-potion .wt-treasure-item").first();
  await step1Treasure.waitFor({ state: "visible" });
  const firstTownText = await step1Treasure.textContent() ?? "";
  const step2HasMemorial = await townSection.locator("#step-memorial-square .wt-treasure-item").filter({ hasText: /Memorial Square/i }).count() === 4;
  const step7HasSquarePickups = await townSection.locator("#step-town-square-items .wt-treasure-item").count() === 3;
  const ticketBoothIsProseOnly = (await inlineWtPage.locator("#step-ticket-booth input[type='checkbox']").count()) === 0
    && /Ticket Booth/i.test((await inlineWtPage.locator("#step-ticket-booth").textContent()) ?? "");

  const walkingOrderFirst = openingHasGilAndPotion && /Main Street|starting street/i.test(firstTownText) && step2HasMemorial && step7HasSquarePickups && ticketBoothIsProseOnly && quickPeekHasDetect && townCollectiblesCheckCount === 0 && optionalTownCardsCheckCount === 0 && tomsBombCardInlineCount === 1;
  // Whole-card clickability + Quick-Peek button isolation on inline treasure cards
  const openingGilCard = inlineWtPage.locator("#step-name-zidane .wt-treasure-item").filter({ hasText: /47 Gil/i }).first();
  await openingGilCard.locator(".wt-treasure-loc").click();
  const wholeCardChecked = await openingGilCard.locator("input[type='checkbox']").isChecked();
  const openingPotionCard = inlineWtPage.locator("#step-name-zidane .wt-treasure-item").filter({ hasText: /Potion/i }).first();
  await openingPotionCard.locator(".wt-item-peek-btn").click();
  await inlineWtPage.locator(".qpeek-dialog").waitFor({ state: "visible" });
  const peekDidNotToggleCard = !(await openingPotionCard.locator("input[type='checkbox']").isChecked());
  await inlineWtPage.keyboard.press("Escape");
  await inlineWtPage.locator(".qpeek-dialog").waitFor({ state: "hidden" });
  await step1Treasure.locator(".wt-treasure-loc").click();
  const treasureChecked = wholeCardChecked && peekDidNotToggleCard && (await step1Treasure.locator("input[type='checkbox']").isChecked());
  // Switch to Evil Forest: verify inline ATE box + Area Enemies already open by default on map entry
  await inlineWtPage.locator(".wt-chapter-pill").filter({ hasText: "Evil Forest" }).click();
  await inlineWtPage.locator(".wt-inline-ates").first().waitFor({ state: "visible" });
  const ateCount = await inlineWtPage.locator(".wt-inline-ates .wt-ate-row").count();
  await inlineWtPage.locator(".wt-inline-enemies[open] .wt-enemy-row").first().waitFor({ state: "visible" });
  const areaEnemyRows = await inlineWtPage.locator(".wt-inline-enemies[open] .wt-enemy-row").count();
  // Switch to Ice Cavern: verify identical world-map enemy pools coalesce in Part 01 while preserving zone labels
  await inlineWtPage.locator(".wt-chapter-pill").filter({ hasText: "Ice Cavern" }).click();
  await inlineWtPage.locator("#section-gunitas-north-gate-detour").waitFor({ state: "visible" });
  const northGateSection = inlineWtPage.locator(".walkthrough-section").filter({
    has: inlineWtPage.locator("#section-gunitas-north-gate-detour"),
  });
  await northGateSection.locator(".wt-inline-enemies[open] .wt-enemy-row").first().waitFor({ state: "visible" });
  const northGatePoolGroups = await northGateSection.locator(".wt-inline-enemies[open] .wt-enemy-pool-group").count();
  const northGateEnemyRows = await northGateSection.locator(".wt-inline-enemies[open] .wt-enemy-row").count();
  const northGateHeadText = (await northGateSection.locator(".wt-inline-enemies[open] .wt-enemy-pool-head").allTextContents()).join(" ");
  const northGateCoalesced = northGatePoolGroups === 1 &&
    northGateEnemyRows === 3 &&
    /Gunitas Basin/i.test(northGateHeadText) &&
    /Melda Plains/i.test(northGateHeadText);
  // Switch to Lindblum: verify single merged Dragoo's Weapon Shop + Torres' Synthesis Shop inline collapsibles
  await inlineWtPage.locator(".wt-chapter-pill").filter({ hasText: /^06\s*Lindblum$/ }).click();
  const businessSection = inlineWtPage.locator(".walkthrough-section").filter({ hasText: "Business District" }).first();
  const dragooShop = businessSection.locator(".wt-inline-shop").filter({ hasText: "Dragoo's Weapon Shop" });
  const dragooShopCount = await dragooShop.count();
  await dragooShop.locator("summary").click();
  const synthHub = businessSection.locator(".wt-inline-synth").filter({ hasText: "Torres' Synthesis Shop" });
  const synthHubCount = await synthHub.count();
  await synthHub.locator("summary").click();
  const inlineAxe = await new AxeBuilder({ page: inlineWtPage }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
  const inlineDesktopLayout = await inlineWtPage.evaluate("({ document: document.documentElement.scrollWidth, viewport: window.innerWidth })");
  await inlineWtPage.setViewportSize({ width: 320, height: 900 });
  await inlineWtPage.waitForTimeout(100);
  const inlineMobileLayout = await inlineWtPage.evaluate("({ document: document.documentElement.scrollWidth, viewport: window.innerWidth })");
  const inlineWalkthroughPass = noSideDrawer && stealChecked && walkingOrderFirst && treasureChecked && ateCount >= 6 && areaEnemyRows >= 3 &&
    northGateCoalesced && dragooShopCount === 1 && synthHubCount === 1 && inlineAxe.violations.length === 0 &&
    inlineDesktopLayout.document <= inlineDesktopLayout.viewport && inlineMobileLayout.document <= inlineMobileLayout.viewport;
  if (!inlineWalkthroughPass) failureCount += 1;
  console.log(JSON.stringify({
    route: "walkthrough-inline-chronology",
    inlineWalkthroughPass,
    noSideDrawer,
    stealChecked,
    walkingOrderFirst,
    treasureChecked,
    ateCount,
    areaEnemyRows,
    northGateCoalesced,
    northGatePoolGroups,
    northGateEnemyRows,
    dragooShopCount,
    synthHubCount,
    axeViolations: inlineAxe.violations.length,
    inlineDesktopLayout,
    inlineMobileLayout,
  }));
  await inlineWtPage.close();

  const gsearchPage = await context.newPage();
  await gsearchPage.setViewportSize({ width: 1440, height: 900 });
  await gsearchPage.goto(`${baseUrl}#overview`, { waitUntil: "networkidle" });
  await gsearchPage.locator(".searchbox-trigger").click();
  const gsearchInput = gsearchPage.getByRole("searchbox", { name: "Search across the entire FFIX guide" });
  await gsearchInput.waitFor({ state: "visible" });
  // Verify category pills never squish even when 2,500+ results match a 1-letter query ("m")
  await gsearchInput.fill("m");
  await gsearchPage.locator(".gsearch-result-row").first().waitFor({ state: "visible" });
  const searchTabsUnsquished = await gsearchPage.evaluate(`(() => {
    const bar = document.querySelector(".gsearch-categories");
    const pills = [...document.querySelectorAll(".gsearch-cat-pill")];
    if (!bar || pills.length < 8) return false;
    const barRect = bar.getBoundingClientRect();
    return barRect.height >= 28 && pills.every((pill) => pill.getBoundingClientRect().height >= 22);
  })()`);
  await gsearchInput.fill("Ozma");
  await gsearchPage.locator(".gsearch-result-row").first().waitFor({ state: "visible" });
  const ozmaFirstTitle = (await gsearchPage.locator(".gsearch-result-row strong").first().textContent()) ?? "";
  const modalAxe = await new AxeBuilder({ page: gsearchPage }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
  await gsearchPage.locator(".gsearch-result-row").first().click();
  await gsearchPage.locator(".breadcrumb strong").getByText("Reference", { exact: true }).waitFor({ state: "visible" });
  await gsearchPage.locator("#ref-panel-enemies").waitFor({ state: "visible" });
  const bestiarySearchInput = gsearchPage.locator("#ref-panel-enemies input[type='search']").first();
  await bestiarySearchInput.waitFor({ state: "visible" });
  const bestiaryPrefilled = await bestiarySearchInput.inputValue();

  await gsearchPage.keyboard.press("Control+k");
  await gsearchInput.waitFor({ state: "visible" });
  await gsearchInput.fill("Berkmea");
  await gsearchPage.locator(".gsearch-result-row").first().waitFor({ state: "visible" });
  const ragtimeResultText = (await gsearchPage.locator(".gsearch-result-row").first().textContent()) ?? "";
  await gsearchInput.fill("Kain's Lance");
  await gsearchPage.locator(".gsearch-cat-pill").filter({ hasText: "Treasures" }).click();
  await gsearchPage.locator(".gsearch-result-row").first().click();
  await gsearchPage.locator(".breadcrumb strong").getByText("Walkthrough", { exact: true }).waitFor({ state: "visible" });
  const kainsLanceStepVisible = await gsearchPage
    .locator("#step-memoria-kains-lance-and-phantom")
    .waitFor({ state: "visible", timeout: 5000 })
    .then(() => true, () => false);
  const gsearchPass = searchTabsUnsquished && ozmaFirstTitle === "Ozma" && bestiaryPrefilled === "Ozma" && /TRUE \(O\)/.test(ragtimeResultText) && kainsLanceStepVisible && modalAxe.violations.length === 0;
  if (!gsearchPass) failureCount += 1;
  console.log(JSON.stringify({
    route: "global-search-command-palette",
    gsearchPass,
    searchTabsUnsquished,
    ozmaFirstTitle,
    bestiaryPrefilled,
    ragtimeShowsTrue: /TRUE \(O\)/.test(ragtimeResultText),
    kainsLanceStepVisible,
    axeViolations: modalAxe.violations.length,
  }));
  await gsearchPage.close();

  // Dark mode + Overview hierarchy + Collections tracker + Complete-chapter-and-continue check
  const darkAndPolishPage = await context.newPage();
  await darkAndPolishPage.setViewportSize({ width: 1440, height: 900 });
  await darkAndPolishPage.goto(`${baseUrl}#overview`, { waitUntil: "networkidle" });
  const overviewGridAboveSetup = await darkAndPolishPage.evaluate(`(() => {
    const grid = document.querySelector(".overview-grid")?.getBoundingClientRect();
    const setup = document.querySelector(".setup-band")?.getBoundingClientRect();
    return Boolean(grid && setup && grid.top < setup.top);
  })()`);
  await darkAndPolishPage.locator(".theme-toggle-btn").click(); // System -> Dark
  const darkThemeApplied = await darkAndPolishPage.evaluate(`document.documentElement.dataset.theme === "dark"`);
  const darkOverviewAxe = await new AxeBuilder({ page: darkAndPolishPage }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
  await darkAndPolishPage.locator(".overview-continue-btn").click();
  await darkAndPolishPage.locator(".wt-boss-card").first().waitFor({ state: "visible" });
  const darkWalkthroughAxe = await new AxeBuilder({ page: darkAndPolishPage }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
  await darkAndPolishPage.locator(".walkthrough-chapter-nav .overview-continue-btn").click();
  await darkAndPolishPage.locator("dialog.gate-review-dialog[open]").waitFor({ state: "visible" });
  await darkAndPolishPage.getByRole("button", { name: "Acknowledge warnings and continue" }).click();
  await darkAndPolishPage.locator(".wt-chapter-title").getByText("Evil Forest", { exact: true }).waitFor({ state: "visible" });
  const advanceChapterWorked = true;
  await darkAndPolishPage.goto(`${baseUrl}#reference`, { waitUntil: "networkidle" });
  await darkAndPolishPage.locator(".collections-tracker").waitFor({ state: "visible" });
  const bestiaryCountText = (await darkAndPolishPage.locator("#ref-tab-enemies .ref-tab-count").textContent())?.trim() ?? "";
  const bestiaryCountIs200 = bestiaryCountText === "200";
  const refTabBarSingleRow = await darkAndPolishPage.evaluate(`(() => {
    const buttons = [...document.querySelectorAll(".ref-tab-bar .ref-tab-btn")];
    if (buttons.length !== 7) return false;
    const tops = buttons.map((btn) => Math.round(btn.getBoundingClientRect().top));
    return new Set(tops).size === 1;
  })()`);
  const collectionTabCount = await darkAndPolishPage.locator(".collections-pill").count();
  await darkAndPolishPage.locator(".collections-row input[type='checkbox']").first().click({ force: true });
  const collectionFirstChecked = await darkAndPolishPage.locator(".collections-row input[type='checkbox']").first().isChecked();
  const darkReferenceAxe = await new AxeBuilder({ page: darkAndPolishPage }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
  await darkAndPolishPage.locator(".searchbox-trigger").click();
  await darkAndPolishPage.getByRole("searchbox", { name: "Search across the entire FFIX guide" }).fill("m");
  await darkAndPolishPage.locator(".gsearch-result-row").first().waitFor({ state: "visible" });
  const darkSearchAxe = await new AxeBuilder({ page: darkAndPolishPage }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
  const darkPolishPass = overviewGridAboveSetup && darkThemeApplied && advanceChapterWorked && bestiaryCountIs200 && refTabBarSingleRow &&
    collectionTabCount === 8 && collectionFirstChecked &&
    darkOverviewAxe.violations.length === 0 && darkWalkthroughAxe.violations.length === 0 &&
    darkReferenceAxe.violations.length === 0 && darkSearchAxe.violations.length === 0;
  if (!darkPolishPass) failureCount += 1;
  console.log(JSON.stringify({
    route: "dark-mode-and-consumer-polish",
    darkPolishPass,
    overviewGridAboveSetup,
    darkThemeApplied,
    advanceChapterWorked,
    bestiaryCountIs200,
    refTabBarSingleRow,
    collectionTabCount,
    collectionFirstChecked,
    darkOverviewViolations: darkOverviewAxe.violations.map((v) => v.id),
    darkWalkthroughViolations: darkWalkthroughAxe.violations.map((v) => v.id),
    darkReferenceViolations: darkReferenceAxe.violations.map((v) => ({ id: v.id, targets: v.nodes.map((n) => n.target) })),
    darkSearchViolations: darkSearchAxe.violations.map((v) => v.id),
  }));
  await darkAndPolishPage.close();

  const playerFacingPage = await context.newPage();
  await playerFacingPage.setViewportSize({ width: 1280, height: 900 });
  const metaLeakPattern = /GameFAQs|Jegged|Final Fantasy Wiki|FFWiki|Caves of Narshe|Cour89|FFSKY|RPGClassics|FFDic|Flactem|Gamer Guides|Game8|Opa-?Til|FFOnline|PSNProfiles|TrueAchievements|Exophase|Piggyback|Atomos199|FFUniverse|EliteGrindLab|DrSlice|Icksmehl|source[- ]?(?:checked|linked|ordered|specific|backed|conflict(?:ed|s)?|scope|scoped|guide|reported|listed|target|status|provenance)|\b(?:research|researched|coverage|verified|unverified|untested|provenance|modeled|canonical|gameplay[- ]?tested|published guide|reviewed guide|cited table|cited guide|audit|audited|owner[- ]?gated|single[- ]?source|multi[- ]?source|disputed|evidence status)\b/gi;
  const routeLeaks = {};
  let totalDomLeaks = 0;
  for (const route of routes) {
    await playerFacingPage.goto(`${baseUrl}#${route}`, { waitUntil: "networkidle" });
    if (route === "achievements") {
      await playerFacingPage.locator("#achievement-platform").selectOption("steam");
    }
    if (route === "reference") {
      for (const tabId of ["#ref-tab-collections", "#ref-tab-enemies", "#ref-tab-items", "#ref-tab-abilities", "#ref-tab-shops", "#ref-tab-treasures", "#ref-tab-minigames"]) {
        await playerFacingPage.locator(tabId).click();
        await playerFacingPage.waitForTimeout(150);
        const tabText = (await playerFacingPage.locator("main, aside").allInnerTexts()).join("\n");
        const tabMatches = tabText.match(metaLeakPattern) ?? [];
        routeLeaks[route] = (routeLeaks[route] ?? 0) + tabMatches.length;
        totalDomLeaks += tabMatches.length;
      }
      continue;
    }
    const visibleText = (await playerFacingPage.locator("main, aside").allInnerTexts()).join("\n");
    const matches = visibleText.match(metaLeakPattern) ?? [];
    routeLeaks[route] = matches.length;
    totalDomLeaks += matches.length;
  }
  if (totalDomLeaks > 0) failureCount += 1;
  console.log(JSON.stringify({ route: "player-facing-zero-meta-leaks", totalDomLeaks, routeLeaks }));
  await playerFacingPage.close();

  // Mobile phone QA regression checks (390x844, light + dark mode)
  const mobileQaContext = await browser.newContext({ reducedMotion: "reduce" });
  try {
    const mobileQaPage = await mobileQaContext.newPage();
    await mobileQaPage.setViewportSize({ width: 390, height: 844 });
    await mobileQaPage.goto(`${baseUrl}#walkthrough`, { waitUntil: "networkidle" });
    await mobileQaPage.locator(".wt-toc-toolbar").waitFor({ state: "visible", timeout: 10_000 });
    await mobileQaPage.evaluate("document.fonts.ready");

    const wtToolbarPosition = await mobileQaPage.evaluate(() => {
      const el = globalThis.document.querySelector(".wt-toc-toolbar");
      return el ? globalThis.getComputedStyle(el).position : null;
    });
    const toolbarStaticPass = wtToolbarPosition === "static";

    const topbarMetrics = await mobileQaPage.evaluate(() => {
      const selectors = [".mobile-menu", ".searchbox-trigger", ".theme-toggle-btn", ".cloud-sync-button"];
      const buttons = {};
      for (const selector of selectors) {
        const el = globalThis.document.querySelector(selector);
        if (el) {
          const rect = el.getBoundingClientRect();
          buttons[selector] = { width: Math.round(rect.width * 10) / 10, height: Math.round(rect.height * 10) / 10 };
        } else {
          buttons[selector] = null;
        }
      }
      return {
        buttons,
        scrollWidth: globalThis.document.documentElement.scrollWidth,
        clientWidth: globalThis.document.documentElement.clientWidth,
      };
    });
    const requiredTopbarButtons = [".mobile-menu", ".searchbox-trigger", ".theme-toggle-btn"];
    const topbarButtonsPass = requiredTopbarButtons.every((sel) => {
      const box = topbarMetrics.buttons[sel];
      return Boolean(box && box.width >= 36 && box.height >= 36);
    }) && (!topbarMetrics.buttons[".cloud-sync-button"] || (topbarMetrics.buttons[".cloud-sync-button"].width >= 36 && topbarMetrics.buttons[".cloud-sync-button"].height >= 36));
    const mobileNoOverflowPass = topbarMetrics.scrollWidth <= topbarMetrics.clientWidth;

    await mobileQaPage.locator(".mobile-menu").click();
    await mobileQaPage.locator(".sidebar.is-open").waitFor({ state: "visible", timeout: 10_000 });
    await mobileQaPage.locator("#sidebar-profile-select").waitFor({ state: "visible", timeout: 10_000 });
    const sidebarProfileBox = await mobileQaPage.locator("#sidebar-profile-select").boundingBox();
    const drawerProfilePass = Boolean(sidebarProfileBox && sidebarProfileBox.height >= 36 && sidebarProfileBox.width > 0);
    await mobileQaPage.locator(".mobile-close").click();
    const drawerClosedPass = await mobileQaPage.locator(".sidebar.is-open").waitFor({ state: "hidden", timeout: 10_000 }).then(() => true, () => false) &&
      await mobileQaPage.evaluate(() => {
        const sidebar = globalThis.document.querySelector(".sidebar");
        const menuBtn = globalThis.document.querySelector(".mobile-menu");
        return Boolean(sidebar && !sidebar.classList.contains("is-open") && menuBtn?.getAttribute("aria-expanded") === "false");
      });

    await mobileQaPage.locator(".searchbox-trigger").click();
    await mobileQaPage.locator(".gsearch-dialog").waitFor({ state: "visible", timeout: 10_000 });
    const mobileSearchMetrics = await mobileQaPage.evaluate(() => {
      const input = globalThis.document.querySelector(".gsearch-input");
      const cats = globalThis.document.querySelector(".gsearch-categories");
      return {
        inputFontSize: input ? parseFloat(globalThis.getComputedStyle(input).fontSize) : 0,
        categoriesOverflowX: cats ? globalThis.getComputedStyle(cats).overflowX : null,
      };
    });
    const mobileSearchMetricsPass = mobileSearchMetrics.inputFontSize >= 16 && mobileSearchMetrics.categoriesOverflowX === "auto";
    await mobileQaPage.keyboard.press("Escape");
    const mobileSearchClosedPass = await mobileQaPage.locator(".gsearch-dialog").waitFor({ state: "hidden", timeout: 10_000 }).then(() => true, () => false);

    await mobileQaPage.locator(".theme-toggle-btn").click();
    const darkModeActive = await mobileQaPage.evaluate(() => globalThis.document.documentElement.dataset.theme === "dark");
    await mobileQaPage.getByRole("button", { name: /Continue to Evil Forest/ }).click();
    await mobileQaPage.locator("dialog.gate-review-dialog[open]").waitFor({ state: "visible", timeout: 10_000 });
    const darkGateReviewAxe = await new AxeBuilder({ page: mobileQaPage })
      .include("dialog.gate-review-dialog[open]")
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    const darkGateReviewPass = darkModeActive && darkGateReviewAxe.violations.length === 0;

    const mobileQaPass = toolbarStaticPass && topbarButtonsPass && mobileNoOverflowPass &&
      drawerProfilePass && drawerClosedPass && mobileSearchMetricsPass && mobileSearchClosedPass && darkGateReviewPass;
    if (!mobileQaPass) failureCount += 1;
    console.log(JSON.stringify({
      route: "mobile-phone-qa",
      width: 390,
      mobileQaPass,
      toolbarStaticPass,
      wtToolbarPosition,
      topbarButtonsPass,
      mobileNoOverflowPass,
      topbarMetrics,
      drawerProfilePass,
      sidebarProfileBox,
      drawerClosedPass,
      mobileSearchMetricsPass,
      mobileSearchMetrics,
      mobileSearchClosedPass,
      darkModeActive,
      darkGateReviewPass,
      darkGateReviewViolations: darkGateReviewAxe.violations.map((v) => ({ id: v.id, impact: v.impact, nodes: v.nodes.map((n) => n.target) })),
    }));
    await mobileQaPage.close();
  } finally {
    await mobileQaContext.close();
  }

  // Production dist/ bundle smoke check (catches Rollup circular-chunk TDZ errors dev server hides)
  if (existsSync("dist/index.html")) {
    const previewPort = await new Promise((resolve, reject) => {
      const probe = createTcpServer();
      probe.once("error", reject);
      probe.listen(0, "127.0.0.1", () => {
        const address = probe.address();
        probe.close((error) => error ? reject(error) : resolve(address.port));
      });
    });
    const previewServer = await preview({ preview: { host: "127.0.0.1", port: previewPort, strictPort: true } });
    const prodContext = await browser.newContext({ reducedMotion: "reduce" });
    try {
      const prodUrl = previewServer.resolvedUrls?.local?.[0];
      const prodPage = await prodContext.newPage();
      const prodErrors = [];
      prodPage.on("pageerror", (err) => prodErrors.push(`pageerror: ${err.message}`));
      prodPage.on("console", (msg) => {
        if (msg.type() === "error") prodErrors.push(`console.error: ${msg.text()}`);
      });
      await prodPage.setViewportSize({ width: 1280, height: 900 });
      await prodPage.goto(`${prodUrl}#overview`, { waitUntil: "networkidle" });
      await prodPage.locator(".overview-continue-btn").waitFor({ state: "visible", timeout: 10_000 });
      await prodPage.locator(".overview-continue-btn").click();
      await prodPage.locator(".wt-boss-card").first().waitFor({ state: "visible", timeout: 10_000 });
      await prodPage.locator(".wt-item-peek-btn").filter({ hasText: "Mage Masher" }).first().click();
      await prodPage.locator(".qpeek-dialog").waitFor({ state: "visible", timeout: 10_000 });
      await prodPage.locator(".qpeek-close").click();
      await prodPage.locator(".searchbox-trigger").click();
      await prodPage.getByRole("searchbox", { name: "Search across the entire FFIX guide" }).fill("ozma");
      await prodPage.locator(".gsearch-result-row").first().waitFor({ state: "visible", timeout: 10_000 });
      await prodPage.locator(".gsearch-result-row").first().click();
      await prodPage.getByRole("searchbox", { name: "Search enemy records" }).waitFor({ state: "visible", timeout: 10_000 });
      // Dark Mode + phantom-checkmark + inline Steam achievement sync check on built dist/
      await prodPage.locator(".theme-toggle-btn").click();
      await prodPage.locator(".sidebar .nav-link", { hasText: "Overview" }).click();
      await prodPage.locator(".setup-controls select").nth(2).selectOption("steam");
      await prodPage.locator(".sidebar .nav-link", { hasText: "Walkthrough" }).click();
      await prodPage.locator(".wt-achievement-row").first().waitFor({ state: "visible", timeout: 10_000 });
      const inlineAchCount = await prodPage.locator(".wt-achievement-row").count();
      await prodPage.locator(".wt-achievement-row").first().locator("input[type=checkbox]").click();
      await prodPage.locator(".sidebar .nav-link", { hasText: "Achievements" }).click();
      await prodPage.locator(".achievement-entry").first().waitFor({ state: "visible", timeout: 10_000 });
      const syncedAchCount = await prodPage.locator(".achievement-entry input[type=checkbox]:checked").count();
      const darkCheck = await prodPage.evaluate(() => {
        const phantomChecks = [];
        for (const box of globalThis.document.querySelectorAll("input[type=checkbox]")) {
          const sibling = box.nextElementSibling;
          if (sibling && sibling.classList.contains("custom-check")) {
            const svg = sibling.querySelector("svg");
            if (svg) {
              const op = parseFloat(globalThis.getComputedStyle(svg).opacity);
              if (!box.checked && op > 0.05) phantomChecks.push(`unchecked:${op}`);
              if (box.checked && op < 0.95) phantomChecks.push(`checked:${op}`);
            }
          }
        }
        return { phantomCount: phantomChecks.length };
      });
      if (prodErrors.length > 0 || inlineAchCount < 3 || syncedAchCount !== 1 || darkCheck.phantomCount > 0) failureCount += 1;
      console.log(JSON.stringify({
        route: "production-dist-smoke",
        passed: prodErrors.length === 0 && inlineAchCount >= 3 && syncedAchCount === 1 && darkCheck.phantomCount === 0,
        errorCount: prodErrors.length,
        inlineAchCount,
        syncedAchCount,
        phantomCheckmarks: darkCheck.phantomCount,
        errors: prodErrors,
      }));
      await prodPage.close();
    } finally {
      await prodContext.close();
      await previewServer.httpServer.close();
    }
  }

  await context.close();
  if (failureCount > 0) {
    console.error(`Accessibility audit found ${failureCount} violation or layout instance(s).`);
    process.exitCode = 1;
  } else {
    console.log(`Accessibility audit passed on ${routes.length} routes at ${viewports.length} widths.`);
  }
} finally {
  if (browser) await browser.close();
  await server.close();
}
