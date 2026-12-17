import test from "node:test";
import assert from "node:assert/strict";
import { getSearchShortcutDisplay, isApplePlatform } from "../src/lib/platformShortcut.ts";

test("search shortcut shows Ctrl K on Windows, Linux, ChromeOS, and unknown platforms", () => {
  assert.deepEqual(
    getSearchShortcutDisplay({ userAgentData: { platform: "Windows" }, platform: "Win32" }),
    { badge: "Ctrl K", ariaHint: "Ctrl+K" },
  );
  assert.deepEqual(
    getSearchShortcutDisplay({ platform: "Win32", userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64)" }),
    { badge: "Ctrl K", ariaHint: "Ctrl+K" },
  );
  assert.deepEqual(
    getSearchShortcutDisplay({ userAgentData: { platform: "Linux" }, platform: "Linux x86_64" }),
    { badge: "Ctrl K", ariaHint: "Ctrl+K" },
  );
  assert.deepEqual(
    getSearchShortcutDisplay({ userAgentData: { platform: "Chrome OS" }, platform: "Linux x86_64" }),
    { badge: "Ctrl K", ariaHint: "Ctrl+K" },
  );
  assert.deepEqual(
    getSearchShortcutDisplay({}),
    { badge: "Ctrl K", ariaHint: "Ctrl+K" },
  );
});

test("search shortcut shows ⌘ K on macOS and iOS/iPadOS platforms", () => {
  assert.deepEqual(
    getSearchShortcutDisplay({ userAgentData: { platform: "macOS" }, platform: "MacIntel" }),
    { badge: "⌘ K", ariaHint: "⌘K" },
  );
  assert.deepEqual(
    getSearchShortcutDisplay({ platform: "MacIntel", userAgent: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)" }),
    { badge: "⌘ K", ariaHint: "⌘K" },
  );
  assert.equal(
    isApplePlatform({ userAgent: "Mozilla/5.0 (Macintosh; Intel Mac OS X 14_0)" }),
    true,
  );
  assert.equal(
    isApplePlatform({ platform: "iPad" }),
    true,
  );
});
