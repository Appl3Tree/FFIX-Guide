import { chromium } from "playwright";
import { createServer, preview } from "vite";
import { createServer as createTcpServer } from "node:net";
import { existsSync } from "node:fs";
import { mkdir, writeFile } from "node:fs/promises";

const widths = [390, 360];
const heights = { 390: 844, 360: 800 };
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
const chaptersByDisc = {
  "disc-1": [
    "Alexandria",
    "Evil Forest",
    "Ice Cavern",
    "Village of Dali",
    "Cargo Ship",
    "Lindblum",
    "Exploring Lindblum Kingdom",
    "Journey to Burmecia",
    "Burmecia",
  ],
  "disc-2": [
    "Journey to Treno",
    "Treno",
    "Journey to Cleyra",
    "Cleyra",
    "Return to Alexandria",
    "Pinnacle Rocks",
    "Return to Lindblum",
    "Journey to the Outer Continent",
    "Outer Continent",
    "Magdalene Forest",
    "Conde Petie Mountain Path",
    "Madain Sari",
    "Journey to the Iifa Tree",
    "Iifa Tree",
    "Return to Madain Sari",
    "Battle of the Iifa Tree",
  ],
  "disc-3": [
    "The Home Front",
    "Card Tournament",
    "Trouble on the Home Front",
    "The Aftermath",
    "On the High Seas",
    "Picking Up the Trail",
    "Forgotten Continent",
    "Desert Palace",
    "Lost Continent",
    "Aerial Exploration",
    "Ipsen's Castle",
    "Breaking the Seal",
    "Preparing to Leave",
    "Portal to Another World",
  ],
  "disc-4": [
    "Return to Gaia",
    "Second Battle of the Iifa Tree",
    "Memoria",
    "Final Preparations",
    "The Final Battle",
  ],
};
const referenceTabs = [
  { id: "collections", label: "Quests & Collections", subs: ["Iconic Quest Trackers (8)", "Full Side-Content Index"] },
  { id: "enemies", label: "Bestiary", subs: [] },
  { id: "items", label: "Items & Gear", subs: [] },
  { id: "abilities", label: "Abilities", subs: ["Support, Action & Blue Magic", "Summons / Eidolons", "Character Commands & Trance", "Combat & Boss Steals"] },
  { id: "shops", label: "Shops & Synth", subs: ["Shops, Mogshops & Auction", "Synthesis Recipes"] },
  { id: "treasures", label: "Treasures", subs: [] },
  { id: "minigames", label: "Minigames & Cards", subs: ["Ragtime Quiz", "Chocographs", "Frog Catching", "Tetra Master"] },
];
const outputRoot = "artifacts/mobile-visual";
const reportPath = "artifacts/mobile-visual-report.json";
const maxScreenshotsPerState = 6;
const tallPageSegmentThreshold = 6;
const maxTotalScreenshots = 1000;
const skippedControls = [
  { control: "Cloud Sync account authentication", status: "skipped", reason: "External Firebase authentication is not deterministic in QA; the visible Cloud Sync control and auth entry point are observed without submitting credentials." },
  { control: "Cloud Sync Google sign-in", status: "skipped", reason: "External OAuth popup/network flow is intentionally not opened." },
  { control: "Progress export/import", status: "skipped", reason: "File download/upload is an external filesystem operation; visual state is covered by the visible backup controls." },
  { control: "Profile deletion", status: "skipped", reason: "Destructive confirmation and data deletion are excluded from visual QA." },
];

const slug = (value) => value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 100) || "state";
const round = (value) => Math.round(value * 10) / 10;
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function freePort() {
  return await new Promise((resolve, reject) => {
    const probe = createTcpServer();
    probe.once("error", reject);
    probe.listen(0, "127.0.0.1", () => {
      const address = probe.address();
      probe.close((error) => error ? reject(error) : resolve(address.port));
    });
  });
}

function routeUrl(baseUrl, hash) {
  return `${baseUrl.replace(/\/?$/, "/")}#${hash}`;
}

async function waitForReferencePanel(page, tabId, subLabel = "") {
  await page.locator(`#ref-panel-${tabId}`).waitFor({ state: "visible", timeout: 15000 });
  if (tabId === "collections") {
    if (subLabel.includes("Side-Content")) {
      await page.locator(".side-content-list").waitFor({ state: "visible", timeout: 15000 });
    } else {
      await page.locator(".collections-tracker").waitFor({ state: "visible", timeout: 15000 });
    }
  } else if (tabId === "enemies") {
    await page.locator(".enemy-reference-list").waitFor({ state: "visible", timeout: 15000 });
  } else if (tabId === "items") {
    await page.locator(".item-reference-entry").first().waitFor({ state: "visible", timeout: 15000 });
  } else if (tabId === "abilities") {
    if (subLabel.includes("Summons")) {
      await page.locator(".summon-entry").first().waitFor({ state: "visible", timeout: 15000 });
    } else if (subLabel.includes("Commands")) {
      await page.locator(".character-command-index-list").waitFor({ state: "visible", timeout: 15000 });
    } else if (subLabel.includes("Combat")) {
      await page.locator("#combat-mechanics-heading").waitFor({ state: "visible", timeout: 15000 });
    } else {
      await page.locator(".equipment-ability-index-list").waitFor({ state: "visible", timeout: 15000 });
    }
  } else if (tabId === "shops") {
    if (subLabel.includes("Synthesis")) {
      await page.locator(".synthesis-reference-list .synthesis-recipe-entry").first().waitFor({ state: "visible", timeout: 15000 });
    } else {
      await page.locator(".directory-group-list .synthesis-recipe-entry").first().waitFor({ state: "visible", timeout: 15000 });
    }
  } else if (tabId === "treasures") {
    await page.locator(".directory-group-list .synthesis-recipe-entry").first().waitFor({ state: "visible", timeout: 15000 });
  } else if (tabId === "minigames") {
    if (subLabel.includes("Chocographs")) {
      await page.locator(".chocograph-list").waitFor({ state: "visible", timeout: 15000 });
    } else if (subLabel.includes("Frog")) {
      await page.locator(".frog-catching-reward-list").waitFor({ state: "visible", timeout: 15000 });
    } else if (subLabel.includes("Tetra")) {
      await page.locator(".tetra-master-card-index").waitFor({ state: "visible", timeout: 15000 });
    } else {
      await page.locator(".ragtime-quiz-list").waitFor({ state: "visible", timeout: 15000 });
    }
  }
  await sleep(60);
}

async function dismissOpenOverlays(page) {
  const openCount = await page.locator('dialog[open], .auth-dialog[role="dialog"], .gsearch-dialog, .qpeek-dialog, .sidebar.is-open').count();
  if (openCount === 0) return;

  if (await page.locator(".qpeek-dialog").count() > 0) {
    const closeBtn = page.locator(".qpeek-dialog .qpeek-close");
    if (await closeBtn.count() > 0) await closeBtn.first().click();
    else await page.keyboard.press("Escape");
    await page.locator(".qpeek-dialog").waitFor({ state: "detached", timeout: 5000 }).catch(() => {});
  }
  if (await page.locator(".gsearch-dialog").count() > 0) {
    await page.keyboard.press("Escape");
    await page.locator(".gsearch-dialog").waitFor({ state: "detached", timeout: 5000 }).catch(() => {});
  }
  if (await page.locator('.auth-dialog[role="dialog"]').count() > 0) {
    const closeBtn = page.locator('.auth-dialog[role="dialog"] .sync-dialog-close, .auth-dialog[role="dialog"] button[aria-label*="Close" i]');
    if (await closeBtn.count() > 0) await closeBtn.first().click();
    else await page.keyboard.press("Escape");
    await page.locator('.auth-dialog[role="dialog"]').waitFor({ state: "detached", timeout: 5000 }).catch(() => {});
  }
  if (await page.locator("dialog[open]").count() > 0) {
    const closeBtn = page.locator("dialog[open] .sync-dialog-close, dialog[open] .secondary-button, dialog[open] button[aria-label*='Close' i]");
    if (await closeBtn.count() > 0) await closeBtn.first().click();
    else await page.keyboard.press("Escape");
    await page.locator("dialog[open]").waitFor({ state: "detached", timeout: 5000 }).catch(() => {});
  }
  if (await page.locator(".sidebar.is-open").count() > 0) {
    const closeBtn = page.locator(".sidebar.is-open .mobile-close");
    if (await closeBtn.count() > 0) await closeBtn.first().click();
    else await page.locator(".mobile-scrim").first().click({ force: true });
    await page.locator(".sidebar.is-open").waitFor({ state: "detached", timeout: 5000 }).catch(() => {});
  }
}

async function openRoute(page, baseUrl, route) {
  await dismissOpenOverlays(page);
  await page.goto(routeUrl(baseUrl, route), { waitUntil: "domcontentloaded" });
  await page.locator("main").waitFor({ state: "visible", timeout: 15000 });
  await page.waitForFunction(() => !document.querySelector(".auth-session-loading"), { timeout: 15000 });
  await page.locator(".breadcrumb strong").getByText(routeLabels[route], { exact: true }).waitFor({ state: "visible", timeout: 15000 });
  if (route === "walkthrough") {
    await page.locator(".wt-chapter-title").waitFor({ state: "visible", timeout: 15000 });
  } else if (route === "achievements") {
    await page.locator("#achievement-platform").waitFor({ state: "visible", timeout: 15000 });
  } else if (route === "reference") {
    await page.locator(".ref-tab-bar").waitFor({ state: "visible", timeout: 15000 });
  }
  await page.evaluate(() => document.fonts?.ready);
  await page.evaluate(() => window.scrollTo(0, 0));
  await sleep(60);
}

async function ensureTheme(page, targetTheme) {
  for (let attempt = 0; attempt < 4; attempt += 1) {
    const current = await page.evaluate(() => document.documentElement.dataset.theme || "light");
    if (current === targetTheme) return;
    await page.locator(".theme-toggle-btn").click();
    await sleep(40);
  }
  const finalTheme = await page.evaluate(() => document.documentElement.dataset.theme || "light");
  if (finalTheme !== targetTheme) {
    throw new Error(`Could not switch theme to ${targetTheme} (got ${finalTheme}).`);
  }
}

async function inspectSegment(page, targetY, targetViewportHeight) {
  return await page.evaluate(async ({ targetY: requestedY, targetViewportHeight: requestedHeight }) => {
    const docHeight = Math.max(document.documentElement.scrollHeight, document.body?.scrollHeight || 0);
    const maxScroll = Math.max(0, docHeight - requestedHeight);
    const scrollY = Math.min(requestedY, maxScroll);
    if (Math.abs(window.scrollY - scrollY) > 0.5) {
      window.scrollTo(0, scrollY);
      await new Promise((resolve) => requestAnimationFrame(() => setTimeout(resolve, 0)));
    }

    const roundLocal = (value) => Math.round(value * 10) / 10;
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    const rectData = (rect) => ({
      left: roundLocal(rect.left),
      top: roundLocal(rect.top),
      right: roundLocal(rect.right),
      bottom: roundLocal(rect.bottom),
      width: roundLocal(rect.width),
      height: roundLocal(rect.height),
    });

    const hiddenCache = new WeakMap();
    const isNodeAndAncestorsVisible = (start) => {
      const chain = [];
      let hidden = false;
      for (let current = start; current && current !== document.body; current = current.parentElement) {
        const cached = hiddenCache.get(current);
        if (cached !== undefined) {
          hidden = cached;
          break;
        }
        chain.push(current);
        if (
          current.getAttribute("aria-hidden") === "true" ||
          current.classList.contains("sr-only") ||
          current.hasAttribute("hidden") ||
          current.hasAttribute("inert")
        ) {
          hidden = true;
          break;
        }
        const s = getComputedStyle(current);
        if (s.display === "none" || s.visibility === "hidden" || parseFloat(s.opacity) === 0) {
          hidden = true;
          break;
        }
      }
      for (const node of chain) hiddenCache.set(node, hidden);
      return !hidden;
    };

    const isElementRendered = (element) => {
      if (element.matches(":disabled, [aria-disabled=true]")) return false;
      if (!isNodeAndAncestorsVisible(element)) return false;
      for (let current = element; current && current !== document.body; current = current.parentElement) {
        if (current.tagName === "DETAILS" && !current.open && !element.closest("summary")) return false;
      }
      return true;
    };
    const inViewport = (rect) => rect.width > 0 && rect.height > 0 && rect.right > 0 && rect.bottom > 0 && rect.left < viewportWidth && rect.top < viewportHeight;

    const interactiveSelector = "button, a[href], input, select, textarea, summary, [role='tab'], [role='button'], [role='checkbox'], [role='radio']";
    const clippedControls = [];
    const zeroSizeControls = [];
    for (const element of document.querySelectorAll(interactiveSelector)) {
      const rect = element.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > viewportHeight) continue;
      if (!isElementRendered(element)) continue;
      const label = (element.getAttribute("aria-label") || element.textContent || element.getAttribute("title") || "").trim().replace(/\s+/g, " ").slice(0, 120);
      if (rect.width < 1 || rect.height < 1) {
        zeroSizeControls.push({ tag: element.tagName.toLowerCase(), label, rect: rectData(rect) });
        continue;
      }
      if (!inViewport(rect)) continue;

      let seenScrollX = false;
      let seenScrollY = false;
      let ancestorClipped = false;
      for (let ancestor = element.parentElement; ancestor && ancestor !== document.body; ancestor = ancestor.parentElement) {
        const ancestorStyle = getComputedStyle(ancestor);
        const ox = ancestorStyle.overflowX;
        const oy = ancestorStyle.overflowY;
        const parentRect = ancestor.getBoundingClientRect();
        if (!seenScrollX && (ox === "hidden" || ox === "clip") && (rect.left < parentRect.left - 1 || rect.right > parentRect.right + 1)) {
          clippedControls.push({ tag: element.tagName.toLowerCase(), label, axis: "x", ancestor: String(ancestor.className || ancestor.tagName.toLowerCase()).slice(0, 100), rect: rectData(rect), ancestorRect: rectData(parentRect) });
          ancestorClipped = true;
          break;
        }
        if (!seenScrollY && (oy === "hidden" || oy === "clip") && (rect.top < parentRect.top - 1 || rect.bottom > parentRect.bottom + 1)) {
          clippedControls.push({ tag: element.tagName.toLowerCase(), label, axis: "y", ancestor: String(ancestor.className || ancestor.tagName.toLowerCase()).slice(0, 100), rect: rectData(rect), ancestorRect: rectData(parentRect) });
          ancestorClipped = true;
          break;
        }
        if (ox === "auto" || ox === "scroll") seenScrollX = true;
        if (oy === "auto" || oy === "scroll") seenScrollY = true;
      }
      if (!ancestorClipped && !seenScrollX && (rect.left < -1 || rect.right > viewportWidth + 1)) {
        clippedControls.push({ tag: element.tagName.toLowerCase(), label, axis: "viewport-x", rect: rectData(rect) });
      }
    }

    const textOverflow = [];
    for (const root of document.querySelectorAll("main, dialog[open], .gsearch-dialog, .qpeek-dialog")) {
      if (root.parentElement?.closest("main, dialog[open], .gsearch-dialog, .qpeek-dialog")) continue;
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT, {
        acceptNode(node) {
          const tag = node.tagName;
          if (tag === "SVG" || tag === "SCRIPT" || tag === "STYLE") return NodeFilter.FILTER_REJECT;
          if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || tag === "BUTTON") return NodeFilter.FILTER_SKIP;
          return NodeFilter.FILTER_ACCEPT;
        },
      });
      for (let element = walker.nextNode(); element; element = walker.nextNode()) {
        if (!(element.scrollWidth > element.clientWidth + 2)) continue;
        const rect = element.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > viewportHeight || !inViewport(rect)) continue;
        if (!isElementRendered(element)) continue;
        const style = getComputedStyle(element);
        if (style.overflowX === "visible") continue;
        const text = (element.textContent || "").trim().replace(/\s+/g, " ");
        if (!text || text.length < 2) continue;
        textOverflow.push({ tag: element.tagName.toLowerCase(), className: String(element.className || "").slice(0, 100), text: text.slice(0, 140), clientWidth: element.clientWidth, scrollWidth: element.scrollWidth });
      }
    }

    const overlays = [];
    const overlapFindings = [];
    const main = document.querySelector("main");
    const mainRect = main?.getBoundingClientRect();
    const mainInert = Boolean(document.querySelector(".main-column")?.inert);
    const activeEl = document.activeElement && document.activeElement !== document.body && document.activeElement !== document.documentElement
      ? document.activeElement
      : null;
    const activeRect = activeEl && isElementRendered(activeEl) ? activeEl.getBoundingClientRect() : null;

    const isExpectedOverlay = (element, rect) => {
      if (element.matches(".topbar") && rect.top <= 1 && rect.height <= 84) return true;
      if (element.matches(".scroll-top-fab, .mobile-scrim, dialog[open], .gsearch-backdrop, .qpeek-backdrop")) return true;
      if (element.closest(".topbar, .scroll-top-fab, .mobile-scrim, dialog[open], .gsearch-backdrop, .qpeek-backdrop")) return true;
      if (mainInert && (element.matches(".sidebar.is-open") || element.closest(".sidebar.is-open"))) return true;
      return false;
    };

    const overlaySelector = ".topbar, .wt-toc-toolbar, .scroll-top-btn, .scroll-top-fab, .sidebar, .mobile-scrim, .skip-link, dialog[open], [role='dialog'], .gsearch-backdrop, .qpeek-backdrop";
    for (const element of document.querySelectorAll(overlaySelector)) {
      const rect = element.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > viewportHeight || !inViewport(rect)) continue;
      if (!isElementRendered(element)) continue;
      const style = getComputedStyle(element);
      if (style.position !== "fixed" && style.position !== "sticky") continue;
      const overlapsFocused = Boolean(
        activeRect &&
        activeEl &&
        !element.contains(activeEl) &&
        !activeEl.contains(element) &&
        Math.min(rect.right, activeRect.right) > Math.max(rect.left, activeRect.left) &&
        Math.min(rect.bottom, activeRect.bottom) > Math.max(rect.top, activeRect.top),
      );
      const overlay = {
        tag: element.tagName.toLowerCase(),
        className: String(element.className || "").slice(0, 120),
        position: style.position,
        zIndex: style.zIndex,
        rect: rectData(rect),
        overlapsFocused,
      };
      overlays.push(overlay);
      if (!mainRect || isExpectedOverlay(element, rect)) continue;
      const left = Math.max(rect.left, mainRect.left, 0);
      const right = Math.min(rect.right, mainRect.right, viewportWidth);
      const top = Math.max(rect.top, mainRect.top, 0);
      const bottom = Math.min(rect.bottom, mainRect.bottom, viewportHeight);
      if (right <= left || bottom <= top) continue;

      const samplePoints = [
        [(left + right) / 2, (top + bottom) / 2],
        [left + 2, top + 2],
        [right - 2, bottom - 2],
      ];
      const previousPointerEvents = element.style.pointerEvents;
      element.style.pointerEvents = "none";
      let underlyingMain = null;
      for (const [sx, sy] of samplePoints) {
        const hit = document.elementFromPoint(sx, sy);
        if (hit && (hit === main || main.contains(hit))) {
          underlyingMain = hit.tagName.toLowerCase();
          break;
        }
      }
      element.style.pointerEvents = previousPointerEvents;
      if (underlyingMain) {
        overlapFindings.push({
          ...overlay,
          overlap: { left: roundLocal(left), top: roundLocal(top), right: roundLocal(right), bottom: roundLocal(bottom) },
          underlying: underlyingMain,
          obscuring: true,
        });
      }
    }

    const modalOutsideViewport = [];
    for (const element of document.querySelectorAll("dialog[open], [role='dialog']")) {
      if (!isElementRendered(element)) continue;
      const rect = element.getBoundingClientRect();
      if (rect.left < -1 || rect.right > viewportWidth + 1 || rect.top < -1 || rect.bottom > viewportHeight + 1) {
        modalOutsideViewport.push({ className: String(element.className || ""), rect: rectData(rect) });
      }
    }

    const finalHeight = Math.max(document.documentElement.scrollHeight, document.body?.scrollHeight || 0);
    return {
      scrollY,
      maxScroll,
      docHeight,
      finalHeight,
      metrics: {
        documentWidth: document.documentElement.scrollWidth,
        viewportWidth,
        viewportHeight,
        documentHeight: finalHeight,
        overlays,
        overlapFindings,
        clippedControls,
        zeroSizeControls,
        textOverflow,
        modalOutsideViewport,
        horizontalOverflow: document.documentElement.scrollWidth > viewportWidth + 1,
      },
    };
  }, { targetY, targetViewportHeight });
}

function segmentHasFailure(metrics) {
  return (
    metrics.horizontalOverflow ||
    metrics.clippedControls.length > 0 ||
    metrics.modalOutsideViewport.length > 0 ||
    metrics.overlapFindings.length > 0
  );
}

async function observeState(page, width, state, screenshotBudget) {
  const height = heights[width];
  const safe = slug(state.id);
  const stateDir = `${outputRoot}/${width}`;
  await mkdir(stateDir, { recursive: true });
  const segments = [];
  let stateScreenshots = 0;
  let previousHeight = -1;
  let previousScrollY = -1;
  let estimatedSegments = null;
  let isTallPage = false;
  let middleIndex = 0;

  for (let guard = 0; guard < 160; guard += 1) {
    const { scrollY, maxScroll, docHeight, finalHeight, metrics } = await inspectSegment(page, guard * height, height);
    if (estimatedSegments === null) {
      estimatedSegments = maxScroll === 0 ? 1 : Math.ceil(maxScroll / height) + 1;
      isTallPage = estimatedSegments > tallPageSegmentThreshold;
      middleIndex = Math.floor((estimatedSegments - 1) / 2);
    }
    const segmentIndex = segments.length;
    const isBottom = scrollY >= Math.max(0, finalHeight - height);
    const hasFailure = segmentHasFailure(metrics);

    let screenshot = null;
    let screenshotSkippedReason = null;
    const underTotalCap = screenshotBudget.used < maxTotalScreenshots;
    let shouldTakeScreenshot = false;
    if (hasFailure) {
      shouldTakeScreenshot = true;
    } else if (underTotalCap) {
      if (isTallPage) {
        shouldTakeScreenshot = segmentIndex === 0 || segmentIndex === middleIndex || isBottom;
      } else {
        shouldTakeScreenshot = stateScreenshots < maxScreenshotsPerState - 1 || (isBottom && stateScreenshots < maxScreenshotsPerState);
      }
    }

    if (shouldTakeScreenshot) {
      screenshot = `${stateDir}/${safe}-${String(segmentIndex).padStart(3, "0")}.png`;
      await page.screenshot({ path: screenshot });
      stateScreenshots += 1;
      screenshotBudget.used += 1;
    } else {
      screenshotSkippedReason = !underTotalCap ? "global-cap" : isTallPage ? "tall-page-sampling" : "per-state-cap";
      screenshotBudget.skipped += 1;
    }

    segments.push({
      index: segmentIndex,
      scrollY: round(scrollY),
      screenshot,
      ...(screenshotSkippedReason ? { screenshotSkippedReason } : {}),
      metrics,
    });

    // Viewport-contained overlays lock or mask the document scroll. Their complete visible
    // geometry is inspected in one segment; scrolling the inert background adds no coverage.
    const viewportContainedOverlay = state.category === "global-search"
      || state.category === "quick-peek"
      || state.category === "mobile-drawer"
      || state.category === "dark-dialog"
      || (state.category === "cloud-sync" && await page.locator('.auth-dialog[role="dialog"]').count() > 0);
    if (viewportContainedOverlay) break;

    const scrollLocked = guard > 0 && scrollY === previousScrollY;
    if (isBottom || scrollLocked || docHeight === previousHeight) {
      if (scrollLocked || finalHeight <= docHeight + 1 || scrollY >= finalHeight - height) break;
    }
    previousScrollY = scrollY;
    previousHeight = docHeight;
  }

  state.segments = segments;
  state.screenshots = segments.map((segment) => segment.screenshot).filter(Boolean);
  state.failures = [];
  for (const segment of segments) {
    const metrics = segment.metrics;
    if (metrics.horizontalOverflow) state.failures.push({ type: "horizontal-overflow", segment: segment.index, documentWidth: metrics.documentWidth, viewportWidth: metrics.viewportWidth });
    if (metrics.clippedControls.length > 0) state.failures.push({ type: "clipped-enabled-control", segment: segment.index, controls: metrics.clippedControls });
    if (metrics.modalOutsideViewport.length > 0) state.failures.push({ type: "modal-outside-viewport", segment: segment.index, modals: metrics.modalOutsideViewport });
    if (metrics.overlapFindings.length > 0) state.failures.push({ type: "content-obscuring-fixed-sticky-overlap", segment: segment.index, overlaps: metrics.overlapFindings });
  }
  state.tested = true;
  return state;
}

async function addState(page, width, states, screenshotBudget, id, category, route, setup) {
  const state = { id, category, route, width, theme: "light", tested: false, interactions: [], segments: [], screenshots: [], failures: [] };
  const t0 = Date.now();
  try {
    await setup(state);
    state.theme = await page.evaluate(() => document.documentElement.dataset.theme || "light");
    await observeState(page, width, state, screenshotBudget);
  } catch (error) {
    state.tested = true;
    state.failures = [{ type: "state-error", message: error instanceof Error ? error.message : String(error) }];
  }
  if (Date.now() - t0 > 3000) {
    process.stderr.write(`[mobile-visual] [${width}] slow state ${id}: ${Date.now() - t0}ms (${state.segments.length} segs, ${state.failures.length} fails)\n`);
  }
  states.push(state);
}

const allStates = [];
const screenshotBudget = { used: 0, skipped: 0 };
let browser;
let closeServer = async () => {};
let baseUrl = process.env.MOBILE_QA_BASE_URL?.trim().replace(/\/$/, "");
try {
  if (!baseUrl) {
    const port = await freePort();
    if (existsSync("dist/index.html")) {
      const previewServer = await preview({ preview: { host: "127.0.0.1", port, strictPort: true } });
      baseUrl = previewServer.resolvedUrls?.local?.[0]?.replace(/\/$/, "");
      if (!baseUrl) throw new Error("Vite preview did not provide a local URL.");
      closeServer = async () => {
        await new Promise((resolve) => previewServer.httpServer.close(resolve));
      };
    } else {
      const viteServer = await createServer({ server: { host: "127.0.0.1", port, strictPort: true } });
      await viteServer.listen();
      baseUrl = viteServer.resolvedUrls?.local?.[0]?.replace(/\/$/, "");
      if (!baseUrl) throw new Error("Vite did not provide a local URL.");
      closeServer = async () => {
        await viteServer.close();
      };
    }
  }
  await mkdir(outputRoot, { recursive: true });
  browser = await chromium.launch({ headless: true });

  for (const width of widths) {
    process.stderr.write(`[mobile-visual] Starting ${width}x${heights[width]} sweep...\n`);
    const context = await browser.newContext({ reducedMotion: "reduce", colorScheme: "light" });
    const page = await context.newPage();
    page.setDefaultTimeout(10000);
    await page.setViewportSize({ width, height: heights[width] });

    for (const route of routes) {
      await addState(page, width, allStates, screenshotBudget, `${route}-route`, "route", route, async (state) => {
        await openRoute(page, baseUrl, route);
        state.interactions.push(`Opened #${route} (${routeLabels[route]}).`);
      });
    }
    process.stderr.write(`[mobile-visual] [${width}] Routes complete (${allStates.length} states).\n`);

    // All 44 Walkthrough chapters across Discs I–IV.
    for (const [disc, chapterTitles] of Object.entries(chaptersByDisc)) {
      await openRoute(page, baseUrl, "walkthrough");
      await page.locator(`#story-disc-tab-${disc}`).click();
      await page.locator(".wt-disc-panel").waitFor({ state: "visible", timeout: 15000 });
      for (const title of chapterTitles) {
        await addState(page, width, allStates, screenshotBudget, `walkthrough-${disc}-${slug(title)}`, "walkthrough-chapter", "walkthrough", async (state) => {
          await page.evaluate(() => window.scrollTo(0, 0));
          const chapter = page.locator(".wt-chapter-pill").filter({
            has: page.locator(".wt-chapter-pill-title").getByText(title, { exact: true }),
          }).first();
          await chapter.click();
          await page.locator(".wt-chapter-title").getByText(title, { exact: true }).waitFor({ state: "visible", timeout: 15000 });
          await sleep(55);
          state.interactions.push(`Selected ${disc} chapter ${title}.`);
        });
      }
      process.stderr.write(`[mobile-visual] [${width}] Walkthrough ${disc} complete (${allStates.length} states).\n`);
    }

    // Every Reference primary tab and every nested subtab.
    for (const tab of referenceTabs) {
      await addState(page, width, allStates, screenshotBudget, `reference-${tab.id}`, "reference-primary-tab", "reference", async (state) => {
        await openRoute(page, baseUrl, "reference");
        await page.locator(`#ref-tab-${tab.id}`).click();
        await waitForReferencePanel(page, tab.id);
        state.interactions.push(`Opened Reference primary tab ${tab.label}.`);
      });
      for (const sub of tab.subs) {
        await addState(page, width, allStates, screenshotBudget, `reference-${tab.id}-${slug(sub)}`, "reference-subtab", "reference", async (state) => {
          await openRoute(page, baseUrl, "reference");
          await page.locator(`#ref-tab-${tab.id}`).click();
          await page.locator(`#ref-panel-${tab.id}`).waitFor({ state: "visible", timeout: 15000 });
          await page.locator(".ref-subtab-pill").filter({ hasText: sub }).first().click();
          await waitForReferencePanel(page, tab.id, sub);
          state.interactions.push(`Opened ${tab.label} subtab ${sub}.`);
        });
      }
    }
    process.stderr.write(`[mobile-visual] [${width}] Reference tabs & subtabs complete (${allStates.length} states).\n`);

    await addState(page, width, allStates, screenshotBudget, "ates-bonus-disclosure", "ate-bonus-disclosure", "ates", async (state) => {
      await openRoute(page, baseUrl, "ates");
      const disclosure = page.locator(".ate-access-disclosure");
      await disclosure.waitFor({ state: "visible", timeout: 15000 });
      await disclosure.locator(":scope > summary").click();
      await disclosure.locator(".ate-access-disclosure-body").waitFor({ state: "visible", timeout: 15000 });
      state.interactions.push("Opened ATE bonus unlocks and prerequisites disclosure.");
    });

    // Representative opened records across Missable, Achievement, Bestiary, Ability, Shop, Treasure, and Minigame views.
    await addState(page, width, allStates, screenshotBudget, "missable-record", "representative-record", "missables", async (state) => {
      await openRoute(page, baseUrl, "missables");
      await page.locator(".missable-record").first().waitFor({ state: "visible", timeout: 15000 });
      state.interactions.push("Observed first missable warning record.");
    });
    await addState(page, width, allStates, screenshotBudget, "achievement-record", "representative-record", "achievements", async (state) => {
      await openRoute(page, baseUrl, "achievements");
      await page.locator("#achievement-platform").selectOption("steam");
      await page.locator(".achievement-entry").first().waitFor({ state: "visible", timeout: 15000 });
      const detail = page.locator(".achievement-entry details.achievement-guide-links > summary").first();
      if (await detail.count() > 0) {
        await detail.click();
        state.interactions.push("Selected Steam and opened first achievement guide-sections disclosure.");
      } else {
        state.interactions.push("Selected Steam and observed achievement records.");
      }
    });
    await addState(page, width, allStates, screenshotBudget, "bestiary-record-sealion", "representative-record", "reference", async (state) => {
      await openRoute(page, baseUrl, "reference");
      await page.locator("#ref-tab-enemies").click();
      await waitForReferencePanel(page, "enemies");
      await page.getByRole("searchbox", { name: "Search enemy records" }).fill("Sealion");
      const entry = page.locator(".enemy-record").first();
      await entry.locator(":scope > summary").click();
      await entry.locator(".enemy-record-body").waitFor({ state: "visible", timeout: 15000 });
      state.interactions.push("Searched Sealion and opened its bestiary record.");
    });
    await addState(page, width, allStates, screenshotBudget, "ability-record-auto-potion", "representative-record", "reference", async (state) => {
      await openRoute(page, baseUrl, "reference");
      await page.locator("#ref-tab-abilities").click();
      await waitForReferencePanel(page, "abilities");
      await page.locator(".equipment-ability-search input").fill("Auto-Potion");
      const entry = page.locator(".equipment-ability-entry").first();
      await entry.locator(":scope > summary").click();
      await entry.locator(".equipment-ability-mastery").first().waitFor({ state: "visible", timeout: 15000 });
      state.interactions.push("Searched Auto-Potion and opened its ability record.");
    });
    await addState(page, width, allStates, screenshotBudget, "shop-record-potion", "representative-record", "reference", async (state) => {
      await openRoute(page, baseUrl, "reference");
      await page.locator("#ref-tab-shops").click();
      await waitForReferencePanel(page, "shops");
      await page.getByRole("searchbox", { name: "Search shops, auction lots, or items for sale" }).fill("Potion");
      const entry = page.locator(".directory-group-list .synthesis-recipe-entry").first();
      await entry.locator(":scope > details > summary").click();
      await entry.locator(".directory-stock-list").waitFor({ state: "visible", timeout: 15000 });
      state.interactions.push("Searched Potion and opened a shop listing record.");
    });
    await addState(page, width, allStates, screenshotBudget, "treasure-record-potion", "representative-record", "reference", async (state) => {
      await openRoute(page, baseUrl, "reference");
      await page.locator("#ref-tab-treasures").click();
      await waitForReferencePanel(page, "treasures");
      await page.getByRole("searchbox", { name: "Search chests and field pickups by item, location, or chapter" }).fill("Potion");
      const entry = page.locator(".directory-group-list .synthesis-recipe-entry").first();
      await entry.locator(":scope > details > summary").click();
      await entry.locator(".directory-stock-list").waitFor({ state: "visible", timeout: 15000 });
      state.interactions.push("Searched Potion and opened a treasure chapter record.");
    });
    await addState(page, width, allStates, screenshotBudget, "minigame-record-chocograph", "representative-record", "reference", async (state) => {
      await openRoute(page, baseUrl, "reference");
      await page.locator("#ref-tab-minigames").click();
      await page.locator("#ref-panel-minigames").waitFor({ state: "visible", timeout: 15000 });
      await page.locator(".ref-subtab-pill").filter({ hasText: "Chocographs" }).click();
      await waitForReferencePanel(page, "minigames", "Chocographs");
      const details = page.locator(".chocograph-map-details").first();
      await details.locator(":scope > summary").click();
      await details.locator(".chocograph-map-body").waitFor({ state: "visible", timeout: 15000 });
      state.interactions.push("Opened first Chocograph route and rewards record.");
    });

    process.stderr.write(`[mobile-visual] [${width}] Representative records complete (${allStates.length} states).\n`);

    // Interactive overlays and controls (light mode).
    await addState(page, width, allStates, screenshotBudget, "mobile-drawer-open", "mobile-drawer", "overview", async (state) => {
      await openRoute(page, baseUrl, "overview");
      await page.locator(".mobile-menu").click();
      await page.locator(".sidebar.is-open").waitFor({ state: "visible", timeout: 15000 });
      state.interactions.push("Opened mobile navigation drawer.");
    });
    await addState(page, width, allStates, screenshotBudget, "global-search-open", "global-search", "overview", async (state) => {
      await openRoute(page, baseUrl, "overview");
      await page.locator(".searchbox-trigger").click();
      await page.locator(".gsearch-dialog").waitFor({ state: "visible", timeout: 15000 });
      await page.getByRole("searchbox", { name: "Search across the entire FFIX guide" }).fill("Ozma");
      await page.locator(".gsearch-result-row").first().waitFor({ state: "visible", timeout: 15000 });
      state.interactions.push("Opened Global Search and searched Ozma.");
    });
    await addState(page, width, allStates, screenshotBudget, "quick-peek-open", "quick-peek", "walkthrough", async (state) => {
      await openRoute(page, baseUrl, "walkthrough");
      const trigger = page.locator(".wt-item-peek-btn").first();
      await trigger.waitFor({ state: "visible", timeout: 15000 });
      await trigger.click();
      await page.locator(".qpeek-dialog").waitFor({ state: "visible", timeout: 15000 });
      state.interactions.push(`Opened Item Quick Peek for ${(await trigger.textContent() || "an item").trim()}.`);
    });
    await addState(page, width, allStates, screenshotBudget, "cloud-sync-control", "cloud-sync", "overview", async (state) => {
      await openRoute(page, baseUrl, "overview");
      const signIn = page.locator(".cloud-sync-button").filter({ hasText: "Sign in" });
      if (await signIn.count() && !(await signIn.isDisabled().catch(() => true))) {
        await signIn.click();
        await page.locator('.auth-dialog[role="dialog"]').waitFor({ state: "visible", timeout: 15000 });
        state.interactions.push("Opened Cloud Sync sign-in dialog; credential submission skipped as documented external control.");
      } else {
        state.interactions.push("Observed Cloud Sync local/config-incomplete status; external authentication entry point unavailable.");
      }
    });

    // Dark mode variants for dialogs (Gate Review, Global Search, Quick Peek) and one long page.
    await addState(page, width, allStates, screenshotBudget, "gate-review-dark", "dark-dialog", "walkthrough", async (state) => {
      await openRoute(page, baseUrl, "overview");
      await page.evaluate(() => localStorage.clear());
      await page.reload({ waitUntil: "domcontentloaded" });
      await page.locator("main").waitFor({ state: "visible", timeout: 15000 });
      await ensureTheme(page, "dark");
      await page.locator(".overview-continue-btn").click();
      await page.locator(".wt-chapter-title").waitFor({ state: "visible", timeout: 15000 });
      await page.locator(".walkthrough-chapter-nav .overview-continue-btn").click();
      await page.locator("dialog.gate-review-dialog[open]").waitFor({ state: "visible", timeout: 15000 });
      state.interactions.push("Enabled dark theme on fresh profile, advanced from Alexandria, and opened Gate Review dialog.");
    });
    await addState(page, width, allStates, screenshotBudget, "global-search-dark", "dark-dialog", "overview", async (state) => {
      await openRoute(page, baseUrl, "overview");
      await ensureTheme(page, "dark");
      await page.locator(".searchbox-trigger").click();
      await page.locator(".gsearch-dialog").waitFor({ state: "visible", timeout: 15000 });
      await page.getByRole("searchbox", { name: "Search across the entire FFIX guide" }).fill("Ozma");
      await page.locator(".gsearch-result-row").first().waitFor({ state: "visible", timeout: 15000 });
      state.interactions.push("Enabled dark theme, opened Global Search dialog, and searched Ozma.");
    });
    await addState(page, width, allStates, screenshotBudget, "quick-peek-dark", "dark-dialog", "walkthrough", async (state) => {
      await openRoute(page, baseUrl, "walkthrough");
      await ensureTheme(page, "dark");
      const trigger = page.locator(".wt-item-peek-btn").first();
      await trigger.waitFor({ state: "visible", timeout: 15000 });
      await trigger.click();
      await page.locator(".qpeek-dialog").waitFor({ state: "visible", timeout: 15000 });
      state.interactions.push(`Enabled dark theme and opened Item Quick Peek dialog for ${(await trigger.textContent() || "an item").trim()}.`);
    });
    await addState(page, width, allStates, screenshotBudget, "walkthrough-long-dark", "dark-long-page", "walkthrough", async (state) => {
      await openRoute(page, baseUrl, "walkthrough");
      await ensureTheme(page, "dark");
      await page.locator("#story-disc-tab-disc-4").click();
      const finalChapter = page.locator(".wt-chapter-pill").filter({
        has: page.locator(".wt-chapter-pill-title").getByText("The Final Battle", { exact: true }),
      }).first();
      await finalChapter.click();
      await page.locator(".wt-chapter-title").getByText("The Final Battle", { exact: true }).waitFor({ state: "visible", timeout: 15000 });
      await sleep(55);
      state.interactions.push("Enabled dark theme and swept the long Final Battle walkthrough page.");
    });

    process.stderr.write(`[mobile-visual] [${width}] Overlays & dark mode complete (${allStates.length} states).\n`);
    await context.close();
  }
  process.stderr.write(`[mobile-visual] Writing report (${allStates.length} states)...\n`);

  const testedStates = allStates.filter((state) => state.tested).length;
  const failedStates = allStates.filter((state) => state.failures.length > 0).length;
  const segments = allStates.reduce((sum, state) => sum + state.segments.length, 0);
  const screenshots = allStates.reduce((sum, state) => sum + state.screenshots.length, 0);
  const report = {
    generatedBy: "scripts/mobile-visual-sweep.mjs",
    baseUrl,
    viewports: widths.map((width) => ({ width, height: heights[width] })),
    screenshotPolicy: {
      maxPerState: maxScreenshotsPerState,
      tallPageSegmentThreshold,
      tallPageCapture: "first-middle-last-and-findings",
      maxTotal: maxTotalScreenshots,
      alwaysCaptureFirstLastAndFailures: true,
    },
    states: allStates,
    skippedControls,
    counts: {
      states: { tested: testedStates, skipped: 0, failed: failedStates, total: allStates.length },
      segments,
      screenshots,
      screenshotsSkippedByCap: screenshotBudget.skipped,
      horizontalOverflowFindings: allStates.reduce((sum, state) => sum + state.failures.filter((failure) => failure.type === "horizontal-overflow").length, 0),
      clippedControlFindings: allStates.reduce((sum, state) => sum + state.failures.filter((failure) => failure.type === "clipped-enabled-control").length, 0),
      zeroSizeControlFindings: allStates.reduce((sum, state) => sum + state.segments.reduce((s, seg) => s + seg.metrics.zeroSizeControls.length, 0), 0),
      textOverflowFindings: allStates.reduce((sum, state) => sum + state.segments.reduce((s, seg) => s + seg.metrics.textOverflow.length, 0), 0),
      modalOutsideViewportFindings: allStates.reduce((sum, state) => sum + state.failures.filter((failure) => failure.type === "modal-outside-viewport").length, 0),
      contentObscuringOverlapFindings: allStates.reduce((sum, state) => sum + state.failures.filter((failure) => failure.type === "content-obscuring-fixed-sticky-overlap").length, 0),
      stateErrors: allStates.reduce((sum, state) => sum + state.failures.filter((failure) => failure.type === "state-error").length, 0),
    },
  };
  await mkdir("artifacts", { recursive: true });
  await writeFile(reportPath, `${JSON.stringify(report, null, 2)}\n`, "utf8");
  const failureCount = report.counts.states.failed;
  console.log(`Mobile visual sweep: ${testedStates} tested states, 0 skipped states, ${failureCount} failed states; ${segments} segments observed, ${screenshots} screenshots saved (${screenshotBudget.skipped} capped).`);
  console.log(`Mobile visual findings: ${report.counts.horizontalOverflowFindings} horizontal overflow, ${report.counts.clippedControlFindings} clipped controls, ${report.counts.modalOutsideViewportFindings} modal viewport failures, ${report.counts.contentObscuringOverlapFindings} obscuring overlaps, ${report.counts.stateErrors} state errors.`);
  if (failureCount > 0) process.exitCode = 1;
} catch (error) {
  console.error(`Mobile visual sweep failed: ${error instanceof Error ? error.stack || error.message : String(error)}`);
  process.exitCode = 1;
} finally {
  if (browser) await browser.close();
  await closeServer();
}
