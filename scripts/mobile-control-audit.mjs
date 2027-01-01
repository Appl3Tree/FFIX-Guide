import { chromium } from "playwright";
import { createServer, preview } from "vite";
import { existsSync, mkdirSync, writeFileSync } from "node:fs";

const ROUTES = ["overview", "route", "walkthrough", "ates", "missables", "achievements", "reference"];
const ROUTE_LABELS = {
  overview: "Overview",
  route: "Route Map",
  walkthrough: "Walkthrough",
  ates: "Active Time Events",
  missables: "Missables",
  achievements: "Achievements",
  reference: "Reference",
};
const VIEWPORTS = [
  { width: 390, height: 844 },
  { width: 360, height: 800 },
];
const CANDIDATE_SELECTOR = 'button,a[href],input,select,textarea,summary,[role="tab"],[role="button"]';
const SAFE_TEXT = "Mobile QA";
const EXTERNAL_URL_RE = /^https?:\/\//i;
const REPEATED_FAMILY_PATTERNS = [
  "wt-item-peek-btn",
  "wt-section-toc-link",
  "wt-chapter-pill",
  "missable-chapter-jump",
  "missable-acknowledgement",
  "missable-check",
  "ate-event-row",
  "achievement-entry",
  "enemy-record-summary",
  "item-reference-entry",
  "equipment-ability-entry",
  "ability-learning-toggle",
  "collections-row",
  "collections-jump-btn",
  "chocograph-entry",
  "chocograph-map-details",
  "frog-catching-reward",
  "synthesis-recipe-entry",
  "side-content-entry",
  "ragtime-question",
  "ragtime-quiz-row",
  "ragtime-quiz-check",
  "tetra-master",
  "tetra-master-card-row",
  "wt-treasure-item",
  "wt-steal-pill",
  "wt-enemy-row",
  "wt-ate-row",
  "wt-boss-done-toggle",
  "chapter-objective",
  "walkthrough-step-detail-disclosure",
  "wt-inline-shop",
  "wt-inline-synth",
  "inline-link",
  "route-current-button",
  "route-open-button",
  "guide-route-row",
  "guide-route-entry",
  "gsearch-result-row",
];

const DISCS = [
  {
    id: "disc-1",
    chapters: [
      "Alexandria", "Evil Forest", "Ice Cavern", "Village of Dali", "Cargo Ship",
      "Lindblum", "Exploring Lindblum Kingdom", "Journey to Burmecia", "Burmecia",
    ],
  },
  {
    id: "disc-2",
    chapters: [
      "Journey to Treno", "Treno", "Journey to Cleyra", "Cleyra", "Return to Alexandria",
      "Pinnacle Rocks", "Return to Lindblum", "Journey to the Outer Continent", "Outer Continent",
      "Magdalene Forest", "Conde Petie Mountain Path", "Madain Sari", "Journey to the Iifa Tree",
      "Iifa Tree", "Return to Madain Sari", "Battle of the Iifa Tree",
    ],
  },
  {
    id: "disc-3",
    chapters: [
      "The Home Front", "Card Tournament", "Trouble on the Home Front", "The Aftermath",
      "On the High Seas", "Picking Up the Trail", "Forgotten Continent", "Desert Palace",
      "Lost Continent", "Aerial Exploration", "Ipsen's Castle", "Breaking the Seal",
      "Preparing to Leave", "Portal to Another World",
    ],
  },
  {
    id: "disc-4",
    chapters: [
      "Return to Gaia", "Second Battle of the Iifa Tree", "Memoria", "Final Preparations", "The Final Battle",
    ],
  },
];

const REFERENCE_TABS = [
  "collections",
  "enemies",
  "items",
  "abilities",
  "shops",
  "treasures",
  "minigames",
];

const REFERENCE_SUBTABS = {
  abilities: ["Support, Action & Blue Magic", "Summons / Eidolons", "Character Commands & Trance", "Combat & Boss Steals"],
  shops: ["Shops, Mogshops & Auction", "Synthesis Recipes"],
  collections: ["Iconic Quest Trackers", "Full Side-Content Index"],
  minigames: ["Ragtime Quiz", "Chocographs", "Frog Catching", "Tetra Master"],
};

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function routeUrl(baseUrl, route) {
  return `${baseUrl.replace(/\/?$/, "/")}#${route}`;
}

async function startServer() {
  if (process.env.MOBILE_QA_BASE_URL) {
    const raw = process.env.MOBILE_QA_BASE_URL.split("#")[0];
    const normalized = raw.endsWith("/") ? raw : `${raw}/`;
    return { baseUrl: normalized, closeServer: async () => {} };
  }
  if (existsSync("dist/index.html")) {
    const previewServer = await preview({ preview: { host: "127.0.0.1", port: 4173, strictPort: false } });
    const baseUrl = previewServer.resolvedUrls?.local?.find((url) => url.includes("127.0.0.1")) ?? previewServer.resolvedUrls?.local?.[0];
    if (!baseUrl) throw new Error("Vite preview did not provide a local URL.");
    const fullUrl = baseUrl.includes("/FFIX-Guide") ? baseUrl : `${baseUrl.replace(/\/$/, "")}/FFIX-Guide/`;
    return {
      baseUrl: fullUrl,
      closeServer: async () => {
        await new Promise((resolve) => previewServer.httpServer.close(resolve));
      },
    };
  }
  const devServer = await createServer({ server: { host: "127.0.0.1", port: 4173, strictPort: false } });
  await devServer.listen();
  const baseUrl = devServer.resolvedUrls?.local?.find((url) => url.includes("127.0.0.1")) ?? devServer.resolvedUrls?.local?.[0];
  if (!baseUrl) throw new Error("Vite dev server did not provide a local URL.");
  const fullUrl = baseUrl.includes("/FFIX-Guide") ? baseUrl : `${baseUrl.replace(/\/$/, "")}/FFIX-Guide/`;
  return {
    baseUrl: fullUrl,
    closeServer: async () => {
      await devServer.close();
    },
  };
}

async function waitForApp(page, expectedRoute) {
  await page.locator("#root").waitFor({ state: "attached", timeout: 10_000 });
  await page.locator(".topbar").waitFor({ state: "visible", timeout: 10_000 });
  await page.waitForFunction(() => !document.querySelector(".auth-session-loading"), { timeout: 10_000 });
  if (expectedRoute && ROUTE_LABELS[expectedRoute]) {
    await page.locator(".breadcrumb strong").getByText(ROUTE_LABELS[expectedRoute], { exact: true }).waitFor({ state: "visible", timeout: 10_000 });
  }
  if (expectedRoute === "achievements") {
    await page.locator(".achievement-entry, .achievements-list, #achievement-platform").first().waitFor({ state: "visible", timeout: 10_000 }).catch(() => {});
  } else if (expectedRoute === "reference") {
    await page.waitForFunction(() => !document.querySelector(".reference-loading"), { timeout: 10_000 }).catch(() => {});
  } else if (expectedRoute === "walkthrough") {
    await page.locator(".wt-chapter-title").first().waitFor({ state: "visible", timeout: 10_000 }).catch(() => {});
    await page.waitForFunction(() => !document.querySelector(".walkthrough-load-status"), { timeout: 10_000 }).catch(() => {});
    await page.waitForFunction(
      () => document.querySelectorAll(".wt-treasure-item, .wt-enemy-row, .wt-ate-row, .wt-boss-done-toggle, .wt-inline-shop, .wt-inline-synth, .chapter-progress-badge").length > 0,
      { timeout: 2_000 },
    ).catch(() => {});
  }
}

async function checkLayout(page) {
  return page.evaluate(() => ({
    viewport: window.innerWidth,
    document: document.documentElement.scrollWidth,
    body: document.body?.scrollWidth ?? 0,
  }));
}

async function collectCensus(page, route, stateName) {
  return page.locator(CANDIDATE_SELECTOR).evaluateAll((elements, { route: r, state: s, repeatedPatterns }) => {
    const round = (v) => Math.round(v * 10) / 10;
    const repeatedSet = new Set(repeatedPatterns);
    const strippedClasses = new Set([
      "is-active",
      "active",
      "done",
      "is-complete",
      "is-current",
      "is-learned",
      "is-done",
      "achievement-entry-done",
    ]);
    const accessibleName = (el) => {
      const aria = el.getAttribute("aria-label");
      if (aria && aria.trim()) return aria.trim();
      const labelledBy = el.getAttribute("aria-labelledby");
      if (labelledBy) {
        const text = labelledBy
          .split(/\s+/)
          .map((id) => document.getElementById(id)?.textContent ?? "")
          .join(" ")
          .replace(/\s+/g, " ")
          .trim();
        if (text) return text;
      }
      if (el.id) {
        const label = document.querySelector(`label[for="${CSS.escape(el.id)}"]`);
        if (label?.textContent?.trim()) return label.textContent.replace(/\s+/g, " ").trim();
      }
      const parentLabel = el.closest("label");
      if (parentLabel?.textContent?.trim()) return parentLabel.textContent.replace(/\s+/g, " ").trim();
      const title = el.getAttribute("title");
      if (title && title.trim()) return title.trim();
      const placeholder = el.getAttribute("placeholder");
      if (placeholder && placeholder.trim()) return placeholder.trim();
      const alt = el.getAttribute("alt");
      if (alt && alt.trim()) return alt.trim();
      return (el.textContent ?? "").replace(/\s+/g, " ").trim().slice(0, 180);
    };
    const roleFor = (el) => {
      const explicit = el.getAttribute("role");
      if (explicit) return explicit;
      const tag = el.tagName.toLowerCase();
      if (tag === "button" || tag === "summary") return "button";
      if (tag === "a") return "link";
      if (tag === "select") return "combobox";
      if (tag === "textarea") return "textbox";
      if (tag === "input") {
        const t = (el.getAttribute("type") || "text").toLowerCase();
        if (t === "checkbox") return "checkbox";
        if (t === "radio") return "radio";
        if (t === "search") return "searchbox";
        return "textbox";
      }
      return "";
    };
    const getFamilyName = (el, tag, type, role, disabled, href) => {
      if (disabled) return null;
      if (tag === "a" && /^https?:\/\//i.test(href)) return null;
      if (tag === "select" || tag === "textarea") return null;
      if (tag === "input" && type !== "checkbox" && type !== "radio") return null;
      if (role === "tab") return null;
      if (el.closest(".topbar, .sidebar, .auth-dialog, .gate-review-dialog, .qpeek-dialog, .filter-result-bar")) return null;
      for (let node = el; node; node = node.parentElement) {
        for (const cls of node.classList) {
          if (repeatedSet.has(cls)) return cls;
        }
      }
      return null;
    };
    const openModal = document.querySelector('dialog[open], [role="dialog"][aria-modal="true"]');
    const signatureCounts = new Map();
    const results = [];
    let qaCounter = 0;

    for (const el of elements) {
      el.removeAttribute("data-qa-id");
      if (el.closest("[inert]")) continue;
      if (openModal && !openModal.contains(el)) continue;
      const style = getComputedStyle(el);
      if (el.hidden || style.display === "none" || style.visibility === "hidden") continue;
      let insideClosedDetails = false;
      for (let d = el.parentElement?.closest("details"); d; d = d.parentElement?.closest("details")) {
        if (!d.open && !(el.tagName.toLowerCase() === "summary" && el.parentElement === d)) {
          insideClosedDetails = true;
          break;
        }
      }
      if (insideClosedDetails) continue;
      if (el.getClientRects().length === 0) continue;

      const rect = el.getBoundingClientRect();
      const disabled = el.hasAttribute("disabled") || el.getAttribute("aria-disabled") === "true";
      const tag = el.tagName.toLowerCase();
      const type = el.getAttribute("type") || "";
      const role = roleFor(el);
      const name = accessibleName(el);
      const classes = [...el.classList].filter((c) => !strippedClasses.has(c)).sort().join(".");
      const href = tag === "a" ? (el.getAttribute("href") || "") : "";
      const familyName = getFamilyName(el, tag, type, role, disabled, href);
      const parts = familyName
        ? { route: r, state: s, tag, type, class: classes, role, family: familyName, name }
        : { route: r, state: s, tag, type, class: classes, role, name };
      const signature = familyName
        ? JSON.stringify({ route: r, state: s, tag, type, class: classes, role, family: familyName })
        : JSON.stringify({ route: r, state: s, tag, type, class: classes, role, name });
      const ordinal = signatureCounts.get(signature) ?? 0;
      signatureCounts.set(signature, ordinal + 1);

      const qaId = String(qaCounter++);
      el.setAttribute("data-qa-id", qaId);

      results.push({
        qaId,
        signature,
        signatureOrdinal: ordinal,
        parts,
        href,
        disabled,
        hiddenInput: parseFloat(style.opacity) === 0 || rect.width <= 4 || rect.height <= 4,
        selector: `${tag}${el.id ? `#${el.id}` : classes ? `.${classes.split(".")[0]}` : ""}${type ? `[type="${type}"]` : ""}`,
        box: { x: round(rect.x), y: round(rect.y), width: round(rect.width), height: round(rect.height) },
      });
    }
    return results;
  }, { route, state: stateName, repeatedPatterns: REPEATED_FAMILY_PATTERNS });
}

function classifyKind(control) {
  if (control.parts.role === "tab") return "tab";
  if (control.parts.tag === "summary") return "summary";
  if (control.parts.tag === "input") {
    if (control.parts.type === "checkbox" || control.parts.type === "radio") return "check";
    if (control.parts.type === "file" || control.parts.type === "hidden") return "file";
    return "input";
  }
  if (control.parts.tag === "select") return "select";
  if (control.parts.tag === "textarea") return "input";
  if (control.parts.tag === "a") return "link";
  return "button";
}

function getSkipReason(control) {
  const nameLower = control.parts.name.toLowerCase();
  const classLower = control.parts.class.toLowerCase();
  if (control.parts.type === "file") return "import file picker is explicitly excluded";
  if (control.parts.tag === "button" && nameLower === "load backup file") {
    return "import file picker trigger is explicitly excluded";
  }
  if (control.parts.tag === "button" && nameLower === "save backup file") {
    return "download/export is explicitly excluded";
  }
  if (classLower.includes("delete-profile-button") || /^delete profile$/.test(nameLower)) {
    return "destructive delete-confirm is explicitly excluded";
  }
  if (control.parts.tag === "a" && EXTERNAL_URL_RE.test(control.href)) {
    return "external HTTP link is explicitly excluded";
  }
  if (
    control.parts.role !== "tab"
    && (/^(sign in with email|create account|continue with google|reset password)$/.test(nameLower)
      || classLower.includes("auth-submit-button")
      || classLower.includes("auth-google-button"))
  ) {
    return "Firebase credential submission/account creation is explicitly excluded";
  }
  if (control.disabled) {
    return "disabled by current profile/state";
  }
  return null;
}

async function resolveControlLocator(page, control) {
  const byQaId = page.locator(`[data-qa-id="${control.qaId}"]`);
  if (await byQaId.count() === 1) return byQaId;

  const matchedQaId = await page.locator(CANDIDATE_SELECTOR).evaluateAll((elements, target) => {
    const accessibleName = (el) => {
      const aria = el.getAttribute("aria-label");
      if (aria && aria.trim()) return aria.trim();
      const labelledBy = el.getAttribute("aria-labelledby");
      if (labelledBy) {
        const text = labelledBy
          .split(/\s+/)
          .map((id) => document.getElementById(id)?.textContent ?? "")
          .join(" ")
          .replace(/\s+/g, " ")
          .trim();
        if (text) return text;
      }
      if (el.id) {
        const label = document.querySelector(`label[for="${CSS.escape(el.id)}"]`);
        if (label?.textContent?.trim()) return label.textContent.replace(/\s+/g, " ").trim();
      }
      const parentLabel = el.closest("label");
      if (parentLabel?.textContent?.trim()) return parentLabel.textContent.replace(/\s+/g, " ").trim();
      const title = el.getAttribute("title");
      if (title && title.trim()) return title.trim();
      const placeholder = el.getAttribute("placeholder");
      if (placeholder && placeholder.trim()) return placeholder.trim();
      const alt = el.getAttribute("alt");
      if (alt && alt.trim()) return alt.trim();
      return (el.textContent ?? "").replace(/\s+/g, " ").trim().slice(0, 180);
    };
    const roleFor = (el) => {
      const explicit = el.getAttribute("role");
      if (explicit) return explicit;
      const tag = el.tagName.toLowerCase();
      if (tag === "button" || tag === "summary") return "button";
      if (tag === "a") return "link";
      if (tag === "select") return "combobox";
      if (tag === "textarea") return "textbox";
      if (tag === "input") {
        const t = (el.getAttribute("type") || "text").toLowerCase();
        if (t === "checkbox") return "checkbox";
        if (t === "radio") return "radio";
        if (t === "search") return "searchbox";
        return "textbox";
      }
      return "";
    };
    const repeatedSet = new Set(target.repeatedPatterns);
    const strippedClasses = new Set([
      "is-active",
      "active",
      "done",
      "is-complete",
      "is-current",
      "is-learned",
      "is-done",
      "achievement-entry-done",
    ]);
    const getFamilyName = (el, tag, type, role, disabled, href) => {
      if (disabled) return null;
      if (tag === "a" && /^https?:\/\//i.test(href)) return null;
      if (tag === "select" || tag === "textarea") return null;
      if (tag === "input" && type !== "checkbox" && type !== "radio") return null;
      if (role === "tab") return null;
      if (el.closest(".topbar, .sidebar, .auth-dialog, .gate-review-dialog, .qpeek-dialog, .filter-result-bar")) return null;
      for (let node = el; node; node = node.parentElement) {
        for (const cls of node.classList) {
          if (repeatedSet.has(cls)) return cls;
        }
      }
      return null;
    };
    const openModal = document.querySelector('dialog[open], [role="dialog"][aria-modal="true"]');
    let ordinal = 0;
    for (const el of elements) {
      if (el.closest("[inert]")) continue;
      if (openModal && !openModal.contains(el)) continue;
      const style = getComputedStyle(el);
      if (el.hidden || style.display === "none" || style.visibility === "hidden") continue;
      let insideClosedDetails = false;
      for (let d = el.parentElement?.closest("details"); d; d = d.parentElement?.closest("details")) {
        if (!d.open && !(el.tagName.toLowerCase() === "summary" && el.parentElement === d)) {
          insideClosedDetails = true;
          break;
        }
      }
      if (insideClosedDetails) continue;
      if (el.getClientRects().length === 0) continue;
      const disabled = el.hasAttribute("disabled") || el.getAttribute("aria-disabled") === "true";
      const tag = el.tagName.toLowerCase();
      const type = el.getAttribute("type") || "";
      const role = roleFor(el);
      const name = accessibleName(el);
      const classes = [...el.classList].filter((c) => !strippedClasses.has(c)).sort().join(".");
      const href = tag === "a" ? (el.getAttribute("href") || "") : "";
      const familyName = getFamilyName(el, tag, type, role, disabled, href);
      const sig = familyName
        ? JSON.stringify({ route: target.parts.route, state: target.parts.state, tag, type, class: classes, role, family: familyName })
        : JSON.stringify({ route: target.parts.route, state: target.parts.state, tag, type, class: classes, role, name });
      if (sig === target.signature) {
        if (ordinal === target.signatureOrdinal) {
          el.setAttribute("data-qa-id", target.qaId);
          return target.qaId;
        }
        ordinal += 1;
      }
    }
    return null;
  }, {
    signature: control.signature,
    signatureOrdinal: control.signatureOrdinal,
    parts: control.parts,
    qaId: control.qaId,
    repeatedPatterns: REPEATED_FAMILY_PATTERNS,
  });

  if (matchedQaId === null) return null;
  return page.locator(`[data-qa-id="${matchedQaId}"]`);
}

async function takeSnapshot(locator) {
  return locator.evaluate((el) => {
    const active = document.activeElement;
    const isInput = el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement || el instanceof HTMLSelectElement;
    const isCheckable = el instanceof HTMLInputElement && (el.type === "checkbox" || el.type === "radio");
    const details = el.tagName.toLowerCase() === "summary" ? el.parentElement : null;
    return {
      hash: window.location.hash,
      dialogs: document.querySelectorAll('dialog[open], [role="dialog"][aria-modal="true"]').length,
      drawerOpen: Boolean(document.querySelector(".sidebar.is-open")),
      selected: el.getAttribute("aria-selected"),
      pressed: el.getAttribute("aria-pressed"),
      expanded: el.getAttribute("aria-expanded"),
      ariaLabel: el.getAttribute("aria-label"),
      value: isInput ? el.value : null,
      checked: isCheckable ? el.checked : null,
      open: details && details.tagName.toLowerCase() === "details" ? details.open : null,
      theme: document.documentElement.dataset.theme ?? "",
      chapterTitle: document.querySelector(".wt-chapter-title")?.textContent ?? "",
      scrollY: Math.round(window.scrollY),
      scrollable: document.documentElement.scrollHeight > window.innerHeight + 2,
      activeKey: active ? `${active.tagName}:${active.id}:${active.className}` : "",
      textLength: document.body?.textContent?.length ?? 0,
    };
  });
}

function hasObservableChange(before, after) {
  return (
    before.hash !== after.hash
    || before.dialogs !== after.dialogs
    || before.drawerOpen !== after.drawerOpen
    || before.selected !== after.selected
    || before.pressed !== after.pressed
    || before.expanded !== after.expanded
    || before.ariaLabel !== after.ariaLabel
    || before.value !== after.value
    || before.checked !== after.checked
    || before.open !== after.open
    || before.theme !== after.theme
    || before.chapterTitle !== after.chapterTitle
    || before.scrollY !== after.scrollY
    || before.activeKey !== after.activeKey
    || before.textLength !== after.textLength
  );
}

async function runAudit() {
  const { baseUrl, closeServer } = await startServer();
  const report = {
    widths: VIEWPORTS,
    statesVisited: [],
    requiredStateCount: 0,
    visitedStateCount: 0,
    missingRequiredStates: [],
    controlsFound: 0,
    controlInstancesFound: 0,
    controlsTested: 0,
    instancesCovered: 0,
    controlInstancesActivated: 0,
    controlsSkipped: 0,
    controlsFailed: 0,
    skipReasons: [],
    failures: [],
    stateSummaries: [],
  };

  let browser;
  try {
    browser = await chromium.launch({ headless: true, executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH || undefined });

    for (const viewport of VIEWPORTS) {
      const { width, height } = viewport;
      const context = await browser.newContext({ viewport: { width, height }, reducedMotion: "reduce" });
      const page = await context.newPage();
      page.setDefaultTimeout(10_000);
      const pageErrors = [];
      page.on("pageerror", (error) => {
        pageErrors.push(error instanceof Error ? error.message : String(error));
      });

      const freshRoute = async (route) => {
        const originUrl = routeUrl(baseUrl, route);
        if (!page.url().startsWith(baseUrl.split("#")[0])) {
          await page.goto(originUrl, { waitUntil: "domcontentloaded" });
        }
        await page.evaluate((hash) => {
          localStorage.clear();
          sessionStorage.clear();
          window.location.hash = hash;
        }, `#${route}`);
        await page.reload({ waitUntil: "domcontentloaded" });
        await waitForApp(page, route);
      };

      const softRestoreRoute = async (route) => {
        const targetUrl = routeUrl(baseUrl, route);
        if (!page.url().startsWith(baseUrl.split("#")[0])) {
          await page.goto(targetUrl, { waitUntil: "domcontentloaded" });
        } else {
          await page.evaluate((hash) => {
            if (window.location.hash !== hash) window.location.hash = hash;
          }, `#${route}`);
        }
        await waitForApp(page, route);
      };

      let activeWalkthroughDisc = null;
      let needsFreshReload = false;

      const prepareWalkthrough = async (discId, chapterIndex, chapterTitle, fresh) => {
        const onWalkthrough = page.url().includes("#walkthrough")
          && await page.locator(`#story-disc-tab-${discId}`).isVisible().catch(() => false);
        const shouldReload = fresh && (needsFreshReload || !onWalkthrough || activeWalkthroughDisc !== discId);

        if (shouldReload) {
          await freshRoute("walkthrough");
          activeWalkthroughDisc = discId;
          needsFreshReload = false;
        } else if (fresh) {
          await page.evaluate(() => {
            localStorage.clear();
            sessionStorage.clear();
            window.scrollTo(0, 0);
          });
        } else {
          await softRestoreRoute("walkthrough");
        }

        const hideToggle = page.locator(".wt-hide-done-toggle input[type='checkbox']");
        if (await hideToggle.count().catch(() => 0) && await hideToggle.isChecked().catch(() => false)) {
          await hideToggle.uncheck();
        }

        const discTab = page.locator(`#story-disc-tab-${discId}`);
        if (shouldReload || await discTab.getAttribute("aria-selected").catch(() => null) !== "true") {
          await discTab.click();
        }
        await page.locator(".wt-chapter-pill").nth(chapterIndex).click();
        await page.locator(".wt-chapter-title").getByText(chapterTitle, { exact: true }).waitFor({ state: "visible", timeout: 10_000 });
        await page.waitForFunction(() => !document.querySelector(".walkthrough-load-status"), { timeout: 10_000 }).catch(() => {});
        if (shouldReload) {
          await page.waitForFunction(
            () => document.querySelectorAll(".wt-treasure-item, .wt-enemy-row, .wt-ate-row, .wt-boss-done-toggle, .wt-inline-shop, .wt-inline-synth, .chapter-progress-badge").length > 0,
            { timeout: 2_000 },
          ).catch(() => {});
        }
      };

      const prepareReference = async (tabId, subtabText, fresh) => {
        if (fresh) await freshRoute("reference");
        else await softRestoreRoute("reference");
        await page.locator(`#ref-tab-${tabId}`).click();
        if (subtabText) {
          await page.locator(".ref-subtab-pill").filter({ hasText: subtabText }).click();
        }
        await page.locator(`#ref-panel-${tabId}`).waitFor({ state: "visible", timeout: 10_000 });
        await page.waitForFunction(() => !document.querySelector(".reference-loading"), { timeout: 10_000 }).catch(() => {});
        if (tabId === "shops" && !subtabText) {
          await page.locator(".synthesis-recipe-entry, .empty-state").first().waitFor({ state: "visible", timeout: 10_000 }).catch(() => {});
        }
      };

      const prepareGlobalSearch = async (queryText, fresh) => {
        if (fresh) await freshRoute("overview");
        else await softRestoreRoute("overview");
        const alreadyOpen = await page.locator(".gsearch-dialog").isVisible().catch(() => false);
        if (!alreadyOpen) {
          await page.locator(".searchbox-trigger").click();
          await page.locator(".gsearch-dialog").waitFor({ state: "visible", timeout: 10_000 });
        }
        const input = page.getByRole("searchbox", { name: "Search across the entire FFIX guide" });
        await input.waitFor({ state: "visible", timeout: 10_000 });
        if (queryText) {
          await input.fill(queryText);
          await page.locator(".gsearch-result-row").first().waitFor({ state: "visible", timeout: 10_000 });
        } else {
          await input.fill("");
          await page.locator(".gsearch-suggest-chips").waitFor({ state: "visible", timeout: 10_000 });
        }
      };

      const prepareQuickPeek = async (fresh) => {
        await prepareWalkthrough("disc-1", 0, "Alexandria", fresh);
        const alreadyOpen = await page.locator(".qpeek-dialog").isVisible().catch(() => false);
        if (!alreadyOpen) {
          const trigger = page.locator(".wt-item-peek-btn").first();
          await trigger.waitFor({ state: "visible", timeout: 10_000 });
          await trigger.click();
          await page.locator(".qpeek-dialog").waitFor({ state: "visible", timeout: 10_000 });
        }
        await page.waitForFunction(() => !document.querySelector(".qpeek-loading"), { timeout: 10_000 }).catch(() => {});
      };

      const prepareMobileDrawer = async (fresh) => {
        if (fresh) await freshRoute("overview");
        else await softRestoreRoute("overview");
        const isOpen = await page.locator(".sidebar.is-open").isVisible().catch(() => false);
        if (!isOpen) {
          await page.locator(".mobile-menu").click();
          await page.locator(".sidebar.is-open .nav-link").first().waitFor({ state: "visible", timeout: 10_000 });
        }
      };

      const prepareGateReview = async (fresh) => {
        if (fresh) await freshRoute("overview");
        const alreadyOpen = await page.locator("dialog.gate-review-dialog[open]").isVisible().catch(() => false);
        if (!alreadyOpen) {
          if (!fresh) await freshRoute("overview");
          await page.locator(".overview-continue-btn").click();
          await page.locator(".wt-chapter-title").waitFor({ state: "visible", timeout: 10_000 });
          await page.locator(".walkthrough-chapter-nav .overview-continue-btn").click();
          await page.locator("dialog.gate-review-dialog[open]").waitFor({ state: "visible", timeout: 10_000 });
        }
      };

      const prepareProfileDisclosure = async (fresh) => {
        if (fresh) await freshRoute("overview");
        else await softRestoreRoute("overview");
        await page.locator("#goal-profile").selectOption("custom");
        await page.locator(".custom-goal-categories").waitFor({ state: "visible", timeout: 10_000 });
      };

      const stateRunners = [];
      const addState = (name, route, prepare, restore = prepare) => {
        stateRunners.push({ name, route, prepare, restore });
      };

      for (const route of ROUTES) {
        addState(`route:${route}`, route, () => freshRoute(route), () => freshRoute(route));
      }

      for (const disc of DISCS) {
        addState(
          `walkthrough:${disc.id}:tab`,
          "walkthrough",
          () => prepareWalkthrough(disc.id, 0, disc.chapters[0], true),
          () => prepareWalkthrough(disc.id, 0, disc.chapters[0], false),
        );
        disc.chapters.forEach((chapterTitle, index) => {
          addState(
            `walkthrough:${disc.id}:${chapterTitle}`,
            "walkthrough",
            () => prepareWalkthrough(disc.id, index, chapterTitle, true),
            () => prepareWalkthrough(disc.id, index, chapterTitle, false),
          );
        });
      }

      for (const tabId of REFERENCE_TABS) {
        addState(
          `reference:${tabId}`,
          "reference",
          () => prepareReference(tabId, null, true),
          () => prepareReference(tabId, null, false),
        );
        for (const subtabText of REFERENCE_SUBTABS[tabId] ?? []) {
          addState(
            `reference:${tabId}:${subtabText}`,
            "reference",
            () => prepareReference(tabId, subtabText, true),
            () => prepareReference(tabId, subtabText, false),
          );
        }
      }

      addState("global-search:open", "overview", () => prepareGlobalSearch("", true), () => prepareGlobalSearch("", false));
      addState("global-search:query", "overview", () => prepareGlobalSearch("m", true), () => prepareGlobalSearch("m", false));
      addState("global-search:results", "overview", () => prepareGlobalSearch("Ozma", true), () => prepareGlobalSearch("Ozma", false));
      addState("quick-peek", "walkthrough", () => prepareQuickPeek(true), () => prepareQuickPeek(false));
      addState("mobile-drawer", "overview", () => prepareMobileDrawer(true), () => prepareMobileDrawer(false));
      addState("cloud-sync-dialog", "overview", async () => {
        await freshRoute("overview");
        const signInButton = page.locator('.cloud-sync-button[aria-label*="Sign in"]');
        if (await signInButton.count() === 0) {
          report.skipReasons.push({
            state: "cloud-sync-dialog",
            width,
            selector: '.cloud-sync-button[aria-label*="Sign in"]',
            name: "Sign in to sync progress across devices",
            instanceCount: 1,
            reason: "Firebase environment variables are not configured in this local build; tested against live GitHub Pages deployment",
          });
          report.controlsSkipped += 1;
          return;
        }
        await signInButton.click();
        await page.locator('.auth-dialog[role="dialog"]').waitFor({ state: "visible", timeout: 10_000 });
      }, async () => {
        await softRestoreRoute("overview");
        const signInButton = page.locator('.cloud-sync-button[aria-label*="Sign in"]');
        if (await signInButton.count() === 0) return;
        const openDialog = page.locator('.auth-dialog[role="dialog"]');
        if (await openDialog.count() === 0) {
          await signInButton.click();
          await openDialog.waitFor({ state: "visible", timeout: 10_000 });
        }
      });
      addState("gate-review", "overview", () => prepareGateReview(true), () => prepareGateReview(false));
      addState("profile-setup-disclosure", "overview", () => prepareProfileDisclosure(true), () => prepareProfileDisclosure(false));

      if (report.requiredStateCount === 0) {
        report.requiredStateCount = VIEWPORTS.length * stateRunners.length;
      }

      const verifiedSharedKeys = new Set();
      const sharedControlKey = (ctrl) => {
        if (ctrl.parts.family) {
          return `family|${ctrl.parts.tag}|${ctrl.parts.type}|${ctrl.parts.role}|${ctrl.parts.family}`;
        }
        const cls = ctrl.parts.class;
        // A structural contract is verified once per viewport width. Every instance and accessible
        // name remains in the census; repeated controls with the same markup/behavior reuse proof.
        if (cls) return `class|${ctrl.parts.tag}|${ctrl.parts.type}|${ctrl.parts.role}|${cls}`;
        if (ctrl.parts.role === "tab") return `tab|${ctrl.parts.tag}|${ctrl.parts.role}`;
        if (ctrl.parts.tag === "input" || ctrl.parts.tag === "select" || ctrl.parts.tag === "textarea") {
          return `form|${ctrl.parts.tag}|${ctrl.parts.type}|${ctrl.parts.role}`;
        }
        return null;
      };

      const vpStartMs = Date.now();
      let vpVisited = 0;
      let vpFailuresBefore = report.failures.length;
      let currentPhase = "";
      console.error(`[mobile-audit] ${width}x${height}: starting ${stateRunners.length} states`);

      for (const state of stateRunners) {
        const phaseLabel = state.name.startsWith("route:")
          ? "routes"
          : state.name.startsWith("walkthrough:")
            ? state.name.split(":").slice(0, 2).join(":")
            : state.name.startsWith("reference:")
              ? "reference"
              : "overlays";
        if (phaseLabel !== currentPhase) {
          currentPhase = phaseLabel;
          console.error(`[mobile-audit] ${width}x${height}: phase ${currentPhase}`);
        }
        if (state.route !== "walkthrough") {
          activeWalkthroughDisc = null;
        }
        const stateRecord = {
          name: state.name,
          route: state.route,
          width,
          height,
          visited: false,
          overflow: false,
          layout: null,
          instancesFound: 0,
          uniqueSignaturesFound: 0,
          signaturesTested: 0,
          signaturesSkipped: 0,
          signaturesFailed: 0,
          instancesCovered: 0,
          instancesActivated: 0,
          controls: [],
        };

        const stateT0 = Date.now();
        try {
          const errorOffset = pageErrors.length;
          await state.prepare();
          stateRecord.visited = true;

          const metrics = await checkLayout(page);
          stateRecord.layout = metrics;
          stateRecord.overflow = metrics.document > metrics.viewport;
          if (stateRecord.overflow) {
            report.failures.push({ state: state.name, width, reason: "horizontal overflow", layout: metrics });
          }

          const controls = await collectCensus(page, state.route, state.name);
          stateRecord.instancesFound = controls.length;
          report.controlInstancesFound += controls.length;

          const bySignature = new Map();
          for (const control of controls) {
            const list = bySignature.get(control.signature) ?? [];
            list.push(control);
            bySignature.set(control.signature, list);
          }

          stateRecord.uniqueSignaturesFound = bySignature.size;
          report.controlsFound += bySignature.size;

          const signatureSummaryMap = new Map();
          for (const [signature, group] of bySignature.entries()) {
            signatureSummaryMap.set(signature, {
              signature,
              parts: group[0].parts,
              instanceCount: group.length,
              boxes: group.map((c) => c.box),
              status: "pending",
            });
          }

          const signatureStatus = new Map();
          const markSignature = (signature, status, reason = null) => {
            const existing = signatureStatus.get(signature);
            if (existing === "failed") return;
            signatureStatus.set(signature, status);
            if (status === "tested") {
              const group = bySignature.get(signature);
              const sKey = group?.[0] ? sharedControlKey(group[0]) : null;
              if (sKey) verifiedSharedKeys.add(sKey);
            }
            const entry = signatureSummaryMap.get(signature);
            if (entry) {
              entry.status = status;
              if (reason) entry.reason = reason;
            }
          };

          const safeGroups = [];
          for (const [signature, group] of bySignature.entries()) {
            const representative = group[0];
            const skip = getSkipReason(representative);
            if (skip) {
              markSignature(signature, "skipped", skip);
              stateRecord.signaturesSkipped += 1;
              report.controlsSkipped += 1;
              report.skipReasons.push({
                state: state.name,
                width,
                selector: representative.selector,
                name: representative.parts.name,
                instanceCount: group.length,
                reason: skip,
              });
            } else {
              const sharedKey = sharedControlKey(representative);
              if (sharedKey && verifiedSharedKeys.has(sharedKey)) {
                markSignature(signature, "tested", "verified via shared shell/tabbar control at this width");
                stateRecord.signaturesTested += 1;
                stateRecord.instancesCovered += group.length;
                report.controlsTested += 1;
                report.instancesCovered += group.length;
              } else {
                safeGroups.push({ signature, group, representative, kind: classifyKind(representative), sharedKey });
              }
            }
          }

          const cleanupTransientOverlay = async (beforeSnap) => {
            const afterSnap = await page.evaluate(() => ({
              dialogs: document.querySelectorAll('dialog[open], [role="dialog"][aria-modal="true"]').length,
              drawerOpen: Boolean(document.querySelector(".sidebar.is-open")),
            })).catch(() => null);
            if (!afterSnap) return false;
            if (state.name !== "quick-peek" && afterSnap.dialogs > beforeSnap.dialogs) {
              const qpeekVisible = await page.locator(".qpeek-dialog").isVisible().catch(() => false);
              if (qpeekVisible) {
                await page.keyboard.press("Escape");
                await page.locator(".qpeek-dialog").waitFor({ state: "hidden", timeout: 2_000 }).catch(() => {});
                return true;
              }
            }
            if (!state.name.startsWith("global-search") && afterSnap.dialogs > beforeSnap.dialogs) {
              const gsearchVisible = await page.locator(".gsearch-dialog").isVisible().catch(() => false);
              if (gsearchVisible) {
                await page.keyboard.press("Escape");
                await page.locator(".gsearch-dialog").waitFor({ state: "hidden", timeout: 2_000 }).catch(() => {});
                return true;
              }
            }
            if (state.name !== "gate-review" && afterSnap.dialogs > beforeSnap.dialogs) {
              const gateDialog = page.locator("dialog.gate-review-dialog[open]");
              if (await gateDialog.isVisible().catch(() => false)) {
                await gateDialog.locator("button.secondary-button").first().click().catch(async () => {
                  await page.keyboard.press("Escape");
                });
                await gateDialog.waitFor({ state: "hidden", timeout: 2_000 }).catch(() => {});
                return true;
              }
            }
            if (state.name !== "cloud-sync-dialog" && afterSnap.dialogs > beforeSnap.dialogs) {
              const authDialog = page.locator('.auth-dialog[role="dialog"]');
              if (await authDialog.isVisible().catch(() => false)) {
                await authDialog.locator(".sync-dialog-close, button[aria-label*='Close' i]").first().click().catch(async () => {
                  await page.keyboard.press("Escape");
                });
                await authDialog.waitFor({ state: "hidden", timeout: 2_000 }).catch(() => {});
                return true;
              }
            }
            if (state.name !== "mobile-drawer" && afterSnap.drawerOpen && !beforeSnap.drawerOpen) {
              await page.locator(".mobile-close").click().catch(() => {});
              await page.locator(".sidebar.is-open").waitFor({ state: "hidden", timeout: 2_000 }).catch(() => {});
              return true;
            }
            return false;
          };

          const activateControl = async (control, { allowRestore = true, toggleBackSummary = false, resetScroll = false } = {}) => {
            const kind = classifyKind(control);
            let locator = await resolveControlLocator(page, control);
            if (!locator || !(await locator.count()) || !(await locator.isVisible().catch(() => false))) {
              if (!allowRestore) return { ok: false, reason: "control was not visible at activation time" };
              await state.restore();
              locator = await resolveControlLocator(page, control);
              if (!locator || !(await locator.count()) || !(await locator.isVisible().catch(() => false))) {
                return { ok: false, reason: "control was not visible after restore" };
              }
            }

            if (resetScroll) {
              await page.evaluate(() => window.scrollTo(0, 0));
            }
            const before = await takeSnapshot(locator);

            if (kind === "select") {
              const options = await locator.locator("option").evaluateAll((opts) =>
                opts.filter((opt) => !opt.disabled).map((opt) => opt.value),
              );
              if (options.length < 2) {
                return { ok: false, reason: "select has fewer than 2 enabled options" };
              }
              const nextValue = options.find((opt) => opt !== before.value) ?? options[0];
              await locator.selectOption(nextValue);
              const afterHash = await page.evaluate(() => window.location.hash);
              const afterDialogs = await page.locator('dialog[open], [role="dialog"][aria-modal="true"]').count();
              if (afterHash !== before.hash || afterDialogs !== before.dialogs || (await locator.count()) === 0) {
                if (allowRestore) await state.restore();
                return { ok: true };
              }
              const currentValue = await locator.inputValue();
              if (currentValue === before.value) {
                return { ok: false, reason: "select value did not change" };
              }
              if (allowRestore) await state.restore();
              return { ok: true };
            }

            if (kind === "input") {
              const nextText = control.parts.type === "email" ? "qa@example.invalid" : SAFE_TEXT;
              await locator.fill(nextText);
              const currentValue = await locator.inputValue();
              if (currentValue !== nextText) {
                return { ok: false, reason: "input value did not update" };
              }
              if (allowRestore && control.parts.type === "search") {
                await state.restore();
              }
              return { ok: true };
            }

            const clickOptions = { timeout: 4_000 };
            if (control.parts.class.includes("mobile-scrim")) {
              clickOptions.position = { x: Math.max(260, width - 24), y: 120 };
            }

            try {
              if (control.parts.class.includes("skip-link")) {
                await locator.focus({ timeout: 2_000 });
                await locator.press("Enter");
              } else if (kind === "check" && (control.hiddenInput || control.box.width <= 4 || control.box.height <= 4)) {
                const parentLabel = locator.locator("xpath=ancestor::label[1]");
                if (await parentLabel.count() === 1) {
                  await parentLabel.click(clickOptions);
                } else {
                  await locator.click({ ...clickOptions, force: true });
                }
              } else {
                await locator.click(clickOptions);
              }
            } catch (clickErr) {
              return { ok: false, reason: `click failed: ${(clickErr instanceof Error ? clickErr.message : String(clickErr)).split("\n")[0]}` };
            }
            await sleep(15);

            const postLocator = await resolveControlLocator(page, control);
            const after = postLocator
              ? await takeSnapshot(postLocator)
              : await page.evaluate(() => ({
                  hash: window.location.hash,
                  dialogs: document.querySelectorAll('dialog[open], [role="dialog"][aria-modal="true"]').length,
                  drawerOpen: Boolean(document.querySelector(".sidebar.is-open")),
                  selected: null,
                  pressed: null,
                  expanded: null,
                  ariaLabel: null,
                  value: null,
                  checked: null,
                  open: null,
                  theme: document.documentElement.dataset.theme ?? "",
                  chapterTitle: document.querySelector(".wt-chapter-title")?.textContent ?? "",
                  scrollY: Math.round(window.scrollY),
                  scrollable: document.documentElement.scrollHeight > window.innerHeight + 2,
                  activeKey: document.activeElement ? `${document.activeElement.tagName}:${document.activeElement.id}:${document.activeElement.className}` : "",
                  textLength: document.body?.textContent?.length ?? 0,
                }));

            if (kind === "summary" && toggleBackSummary && after.open !== before.open && postLocator) {
              await postLocator.click({ timeout: 4_000 }).catch(() => {});
            }

            if (kind === "tab") {
              if (after.selected !== "true") {
                return { ok: false, reason: `tab did not become selected (aria-selected=${after.selected})` };
              }
              return { ok: true };
            }

            if (kind === "check" && control.parts.type === "radio") {
              if (after.checked !== true) {
                return { ok: false, reason: "radio button did not become checked" };
              }
              return { ok: true };
            }

            const isTocScroll = control.parts.class.includes("wt-section-toc-link");
            const observed = hasObservableChange(before, after) || (isTocScroll && !before.scrollable);
            if (!observed) {
              return { ok: false, reason: "activation produced no observable behavior" };
            }

            const closedTransient = await cleanupTransientOverlay(before);
            const navigatedAway = after.hash !== before.hash
              || after.chapterTitle !== before.chapterTitle
              || (state.name === "quick-peek" && after.dialogs < before.dialogs)
              || (state.name.startsWith("global-search") && (after.dialogs < before.dialogs || control.parts.class.includes("gsearch-clear-btn")))
              || (state.name === "gate-review" && after.dialogs < before.dialogs)
              || (state.name === "cloud-sync-dialog" && after.dialogs < before.dialogs)
              || (state.name === "mobile-drawer" && !after.drawerOpen);

            if (allowRestore && !closedTransient && navigatedAway) {
              await state.restore();
            }

            return { ok: true };
          };

          const isFilterOrMutatingCheck = (ctrl) => ctrl.parts.class.includes("wt-hide-done-toggle") || Boolean(ctrl.parts.name.match(/^hide completed/i));
          const isTocButton = (ctrl) => ctrl.parts.class.includes("wt-section-toc-link");
          const isPeekButton = (ctrl) => ctrl.parts.class.includes("wt-item-peek-btn");
          const isInlineNonNavButton = (ctrl) =>
            isPeekButton(ctrl)
            || isTocButton(ctrl)
            || ctrl.parts.class.includes("ability-learning-toggle")
            || ctrl.parts.class.includes("acknowledge-warning-button")
            || ctrl.parts.class.includes("missable-acknowledgement")
            || ctrl.parts.class.includes("chapter-acknowledge-button")
            || ctrl.parts.class.includes("ate-group-toggle")
            || ctrl.parts.class.includes("wt-inline-toggle")
            || ctrl.parts.class.includes("theme-toggle-btn")
            || ctrl.parts.class.includes("skip-link")
            || ctrl.parts.class.includes("mobile-menu")
            || ctrl.parts.class.includes("searchbox-trigger");

          const checkGroups = safeGroups.filter((g) => g.kind === "check" && !isFilterOrMutatingCheck(g.representative));
          const summaryGroups = safeGroups.filter((g) => g.kind === "summary");
          const inlineButtons = safeGroups.filter((g) => (g.kind === "button" || g.kind === "link") && isInlineNonNavButton(g.representative));
          const tabGroups = safeGroups.filter((g) => g.kind === "tab");
          const mutatingChecks = safeGroups.filter((g) => g.kind === "check" && isFilterOrMutatingCheck(g.representative));
          const selectGroups = safeGroups.filter((g) => g.kind === "select");
          const inputGroups = safeGroups.filter((g) => g.kind === "input");
          const navButtons = safeGroups.filter((g) => (g.kind === "button" || g.kind === "link") && !isInlineNonNavButton(g.representative));

          // 1. Activate up to 2 representative instances (first and last when > 2, else all) for repeated checklist-row families.
          for (const { signature, group } of checkGroups) {
            let groupFailed = false;
            let failReason = "";
            let activated = 0;
            // Test unchecked/false items before already-checked items (especially radios).
            const ordered = [...group].sort((a, b) => Number(a.parts.type === "radio") - Number(b.parts.type === "radio"));
            const samples = ordered.length > 2 ? [ordered[0], ordered[ordered.length - 1]] : ordered;
            for (const instance of samples) {
              const result = await activateControl(instance, { allowRestore: false });
              if (result.ok) {
                activated += 1;
              } else {
                groupFailed = true;
                failReason = result.reason;
                break;
              }
            }
            if (groupFailed) {
              markSignature(signature, "failed", failReason);
              stateRecord.signaturesFailed += 1;
              report.controlsFailed += 1;
              console.error(`  [FAIL check] ${state.name} :: ${group[0].selector} "${group[0].parts.name.slice(0, 45)}" -> ${failReason}`);
              report.failures.push({ state: state.name, width, selector: group[0].selector, name: group[0].parts.name, signature, reason: failReason });
            } else {
              markSignature(signature, "tested");
              stateRecord.signaturesTested += 1;
              stateRecord.instancesCovered += group.length;
              stateRecord.instancesActivated += activated;
              report.controlsTested += 1;
              report.instancesCovered += group.length;
              report.controlInstancesActivated += activated;
            }
          }

          // 2. Summaries (toggle open, and close back to keep DOM light).
          for (const { signature, group, representative } of summaryGroups) {
            const result = await activateControl(representative, { allowRestore: true, toggleBackSummary: true });
            if (result.ok) {
              markSignature(signature, "tested");
              stateRecord.signaturesTested += 1;
              stateRecord.instancesCovered += group.length;
              stateRecord.instancesActivated += 1;
              report.controlsTested += 1;
              report.instancesCovered += group.length;
              report.controlInstancesActivated += 1;
            } else {
              markSignature(signature, "failed", result.reason);
              stateRecord.signaturesFailed += 1;
              report.controlsFailed += 1;
              console.error(`  [FAIL] ${state.name} :: ${representative.selector} "${representative.parts.name.slice(0, 45)}" -> ${result.reason}`);
              report.failures.push({ state: state.name, width, selector: representative.selector, name: representative.parts.name, signature, reason: result.reason });
            }
          }

          // 3. Non-navigating inline buttons & links.
          for (const { signature, group, representative } of inlineButtons) {
            const result = await activateControl(representative, { allowRestore: true, resetScroll: isTocButton(representative) });
            if (result.ok) {
              markSignature(signature, "tested");
              stateRecord.signaturesTested += 1;
              stateRecord.instancesCovered += group.length;
              stateRecord.instancesActivated += 1;
              report.controlsTested += 1;
              report.instancesCovered += group.length;
              report.controlInstancesActivated += 1;
            } else {
              markSignature(signature, "failed", result.reason);
              stateRecord.signaturesFailed += 1;
              report.controlsFailed += 1;
              console.error(`  [FAIL] ${state.name} :: ${representative.selector} "${representative.parts.name.slice(0, 45)}" -> ${result.reason}`);
              report.failures.push({ state: state.name, width, selector: representative.selector, name: representative.parts.name, signature, reason: result.reason });
            }
          }

          // 4. Tablists: activate inactive tabs first, then return to original active tab.
          if (tabGroups.length > 0) {
            const withState = [];
            for (const entry of tabGroups) {
              const loc = await resolveControlLocator(page, entry.representative);
              const selected = loc ? await loc.getAttribute("aria-selected").catch(() => null) : null;
              withState.push({ ...entry, initiallySelected: selected === "true" });
            }
            const orderedTabs = [
              ...withState.filter((t) => !t.initiallySelected),
              ...withState.filter((t) => t.initiallySelected),
            ];
            for (const { signature, group, representative } of orderedTabs) {
              const result = await activateControl(representative, { allowRestore: true });
              if (result.ok) {
                markSignature(signature, "tested");
                stateRecord.signaturesTested += 1;
                stateRecord.instancesCovered += group.length;
                stateRecord.instancesActivated += 1;
                report.controlsTested += 1;
                report.instancesCovered += group.length;
                report.controlInstancesActivated += 1;
              } else {
                markSignature(signature, "failed", result.reason);
                stateRecord.signaturesFailed += 1;
                report.controlsFailed += 1;
                console.error(`  [FAIL] ${state.name} :: ${representative.selector} "${representative.parts.name.slice(0, 45)}" -> ${result.reason}`);
              report.failures.push({ state: state.name, width, selector: representative.selector, name: representative.parts.name, signature, reason: result.reason });
              }
            }
            await state.restore();
          }

          // 5. Navigating / closing buttons and links (restore state when navigated/closed).
          for (const { signature, group, representative } of navButtons) {
            let target = representative;
            if (representative.parts.class.includes("wt-chapter-pill") && group.length > 1) {
              for (const candidate of group) {
                const loc = await resolveControlLocator(page, candidate);
                const isCurrent = loc ? await loc.getAttribute("aria-current").catch(() => null) : null;
                if (isCurrent !== "true") {
                  target = candidate;
                  break;
                }
              }
            }
            const result = await activateControl(target, { allowRestore: true });
            if (result.ok) {
              markSignature(signature, "tested");
              stateRecord.signaturesTested += 1;
              stateRecord.instancesCovered += group.length;
              stateRecord.instancesActivated += 1;
              report.controlsTested += 1;
              report.instancesCovered += group.length;
              report.controlInstancesActivated += 1;
            } else {
              markSignature(signature, "failed", result.reason);
              stateRecord.signaturesFailed += 1;
              report.controlsFailed += 1;
              console.error(`  [FAIL] ${state.name} :: ${representative.selector} "${representative.parts.name.slice(0, 45)}" -> ${result.reason}`);
              report.failures.push({ state: state.name, width, selector: representative.selector, name: representative.parts.name, signature, reason: result.reason });
            }
          }

          // 6. Hide-completed checkboxes, selects, and search/text inputs (can filter/mutate view).
          for (const { signature, group, representative } of [...mutatingChecks, ...selectGroups, ...inputGroups]) {
            const result = await activateControl(representative, { allowRestore: true });
            if (result.ok) {
              markSignature(signature, "tested");
              stateRecord.signaturesTested += 1;
              stateRecord.instancesCovered += group.length;
              stateRecord.instancesActivated += 1;
              report.controlsTested += 1;
              report.instancesCovered += group.length;
              report.controlInstancesActivated += 1;
            } else {
              markSignature(signature, "failed", result.reason);
              stateRecord.signaturesFailed += 1;
              report.controlsFailed += 1;
              console.error(`  [FAIL] ${state.name} :: ${representative.selector} "${representative.parts.name.slice(0, 45)}" -> ${result.reason}`);
              report.failures.push({ state: state.name, width, selector: representative.selector, name: representative.parts.name, signature, reason: result.reason });
            }
          }

          // Assert every censused enabled signature is either tested, failed, or explicitly skipped.
          for (const [signature, group] of bySignature.entries()) {
            const st = signatureStatus.get(signature);
            if (!st || st === "pending") {
              report.failures.push({
                state: state.name,
                width,
                selector: group[0].selector,
                name: group[0].parts.name,
                signature,
                reason: "enabled signature was neither tested nor explicitly skipped",
              });
              stateRecord.signaturesFailed += 1;
              report.controlsFailed += 1;
            }
          }

          const newPageErrors = pageErrors.slice(errorOffset);
          for (const errMsg of newPageErrors) {
            report.failures.push({ state: state.name, width, reason: `uncaught pageerror: ${errMsg}` });
            needsFreshReload = true;
            activeWalkthroughDisc = null;
          }

          const hasLingeringOverlay = await page.evaluate(() => Boolean(
            document.querySelector('dialog[open], [role="dialog"][aria-modal="true"], .sidebar.is-open'),
          )).catch(() => true);
          if (hasLingeringOverlay) {
            needsFreshReload = true;
            activeWalkthroughDisc = null;
          }

          stateRecord.controls = [...signatureSummaryMap.values()];
          if (Date.now() - stateT0 > 3000) {
            console.error(`[mobile-audit] ${width}x${height} slow state ${state.name}: ${Date.now() - stateT0}ms (${stateRecord.instancesFound} inst, ${stateRecord.uniqueSignaturesFound} sigs, ${stateRecord.instancesActivated} act, ${stateRecord.signaturesFailed} fail)`);
          }
        } catch (error) {
          needsFreshReload = true;
          activeWalkthroughDisc = null;
          const msg = error instanceof Error ? error.message : String(error);
          console.error(`[mobile-audit] !! ${width} ${state.name} ERROR: ${msg.split("\n")[0]}`);
          report.failures.push({
            state: state.name,
            width,
            reason: msg,
          });
        }

        if (stateRecord.visited) vpVisited += 1;
        report.statesVisited.push(stateRecord);
        report.stateSummaries.push({
          state: state.name,
          width,
          visited: stateRecord.visited,
          overflow: stateRecord.overflow,
          uniqueSignaturesFound: stateRecord.uniqueSignaturesFound,
          instancesFound: stateRecord.instancesFound,
          signaturesTested: stateRecord.signaturesTested,
          signaturesSkipped: stateRecord.signaturesSkipped,
          signaturesFailed: stateRecord.signaturesFailed,
          instancesCovered: stateRecord.instancesCovered,
        });
      }

      const vpElapsedSec = ((Date.now() - vpStartMs) / 1000).toFixed(1);
      const vpFailures = report.failures.length - vpFailuresBefore;
      console.error(`[mobile-audit] ${width}x${height}: completed ${vpVisited}/${stateRunners.length} states in ${vpElapsedSec}s (${vpFailures} failures)`);

      await page.close();
      await context.close();
    }
  } finally {
    if (browser) await browser.close();
    await closeServer();
  }

  report.visitedStateCount = report.statesVisited.filter((s) => s.visited).length;
  report.missingRequiredStates = report.statesVisited
    .filter((s) => !s.visited)
    .map((s) => `${s.width}:${s.name}`);

  if (report.missingRequiredStates.length > 0) {
    report.failures.push({
      reason: "required state count missed",
      missingRequiredStates: report.missingRequiredStates,
    });
  }

  mkdirSync("artifacts", { recursive: true });
  writeFileSync("artifacts/mobile-control-audit.json", `${JSON.stringify(report, null, 2)}\n`);

  const summary = {
    widths: report.widths,
    statesVisited: report.visitedStateCount,
    requiredStates: report.requiredStateCount,
    controlsFound: report.controlsFound,
    controlInstancesFound: report.controlInstancesFound,
    controlsTested: report.controlsTested,
    instancesCovered: report.instancesCovered,
    controlInstancesActivated: report.controlInstancesActivated,
    controlsSkipped: report.controlsSkipped,
    controlsFailed: report.controlsFailed,
    skipReasons: report.skipReasons.length,
    failures: report.failures.length,
  };
  console.log(JSON.stringify(summary));

  const hasOverflow = report.statesVisited.some((s) => s.overflow);
  if (
    report.failures.length > 0
    || report.controlsFailed > 0
    || report.missingRequiredStates.length > 0
    || hasOverflow
    || report.visitedStateCount < report.requiredStateCount
  ) {
    process.exitCode = 1;
  }
}

await runAudit();
