import type { PlatformChoice } from "../data/guide";

export const platformLabels: Record<PlatformChoice, string> = {
  unselected: "Choose platform",
  ps1: "Original PlayStation",
  steam: "Steam / PC",
  ps4: "PlayStation 4 (also playable on PS5)",
  xbox: "Xbox One / Series X|S / Windows app",
  switch: "Nintendo Switch",
  ios: "iOS / iPadOS",
  android: "Android",
  playstation: "Legacy PlayStation (version unspecified)",
  mobile: "Legacy mobile (store unspecified)",
};

export function platformOptions(current: PlatformChoice) {
  return Object.entries(platformLabels).filter(([value]) =>
    (value !== "playstation" && value !== "mobile") || value === current,
  );
}
