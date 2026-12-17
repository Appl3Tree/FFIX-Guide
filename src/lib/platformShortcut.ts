export interface NavigatorPlatformLike {
  platform?: string;
  userAgent?: string;
  userAgentData?: {
    platform?: string;
  };
}

export interface SearchShortcutDisplay {
  badge: "⌘ K" | "Ctrl K";
  ariaHint: "⌘K" | "Ctrl+K";
}

const APPLE_PLATFORM_RE = /mac|iphone|ipad|ipod/i;

export function isApplePlatform(nav: NavigatorPlatformLike | undefined = typeof navigator !== "undefined" ? navigator : undefined): boolean {
  if (!nav) return false;
  const rawPlatform = nav.userAgentData?.platform || nav.platform || "";
  if (rawPlatform) {
    return APPLE_PLATFORM_RE.test(rawPlatform);
  }
  return APPLE_PLATFORM_RE.test(nav.userAgent ?? "");
}

export function getSearchShortcutDisplay(nav?: NavigatorPlatformLike): SearchShortcutDisplay {
  return isApplePlatform(nav)
    ? { badge: "⌘ K", ariaHint: "⌘K" }
    : { badge: "Ctrl K", ariaHint: "Ctrl+K" };
}
