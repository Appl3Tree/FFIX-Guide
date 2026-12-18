import { objectiveCategories, type GameObjective, type GoalProfile, type ObjectiveCategory, type PlatformChoice, type RouteChoice } from "../data/guide.ts";

export const LIBRARY_SCHEMA_VERSION = 4;
export const STORAGE_KEY = "FFIX-Guide.progress";

export type ProgressMark = {
  complete: boolean;
  updatedAt: number;
  deviceId: string;
  revision: number;
};

export type PlaythroughProfile = {
  id: string;
  name: string;
  goal: GoalProfile;
  customCategories: ObjectiveCategory[];
  route: RouteChoice;
  platform: PlatformChoice;
  currentAreaId: string | null;
  playtimeSeconds: number | null;
  routeCheckpointTimes: Record<string, number>;
  acknowledgedWarnings: Record<string, ProgressMark>;
  marks: Record<string, ProgressMark>;
  createdAt: number;
  updatedAt: number;
};

export type ProgressLibrary = {
  schemaVersion: number;
  deviceId: string;
  profiles: PlaythroughProfile[];
  selectedProfileId: string;
};

export function newId(prefix: string) {
  const random = globalThis.crypto?.randomUUID?.() ?? `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
  return `${prefix}-${random}`;
}

export function createDefaultLibrary(now = Date.now()): ProgressLibrary {
  const deviceId = newId("device");
  const profile: PlaythroughProfile = {
    id: "profile.default",
    name: "First playthrough",
    goal: "comprehensive",
    customCategories: [...objectiveCategories],
    route: "standard",
    platform: "unselected",
    currentAreaId: null,
    playtimeSeconds: null,
    routeCheckpointTimes: {},
    acknowledgedWarnings: {},
    marks: {},
    createdAt: now,
    updatedAt: now,
  };
  return { schemaVersion: LIBRARY_SCHEMA_VERSION, deviceId, profiles: [profile], selectedProfileId: profile.id };
}

function normalizeProfileName(name: string) {
  return name.trim().slice(0, 40);
}

export function isProfileNameAvailable(library: Pick<ProgressLibrary, "profiles">, name: string, exceptProfileId?: string) {
  const normalizedName = normalizeProfileName(name);
  if (!normalizedName) return false;
  const normalizedKey = normalizedName.toLowerCase();
  return library.profiles.every((profile) => profile.id === exceptProfileId
    || normalizeProfileName(profile.name).toLowerCase() !== normalizedKey);
}

export function renameProfile(library: ProgressLibrary, profileId: string, name: string, now = Date.now()): ProgressLibrary {
  const normalizedName = normalizeProfileName(name);
  if (!normalizedName
    || !library.profiles.some((profile) => profile.id === profileId)
    || !isProfileNameAvailable(library, normalizedName, profileId)) return library;
  return {
    ...library,
    profiles: library.profiles.map((profile) => profile.id === profileId
      ? { ...profile, name: normalizedName, updatedAt: now }
      : profile),
  };
}

export function deleteProfile(library: ProgressLibrary, profileId: string): ProgressLibrary {
  if (library.profiles.length <= 1 || !library.profiles.some((profile) => profile.id === profileId)) return library;
  const deletedIndex = library.profiles.findIndex((profile) => profile.id === profileId);
  const profiles = library.profiles.filter((profile) => profile.id !== profileId);
  const selectedProfileId = profiles.some((profile) => profile.id === library.selectedProfileId)
    ? library.selectedProfileId
    : profiles[Math.min(deletedIndex, profiles.length - 1)].id;
  return { ...library, profiles, selectedProfileId };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function normalizeMark(value: unknown): ProgressMark | null {
  if (!isRecord(value) || typeof value.complete !== "boolean") return null;
  if (typeof value.updatedAt !== "number" || !Number.isFinite(value.updatedAt)) return null;
  if (typeof value.deviceId !== "string" || value.deviceId.length > 120) return null;
  const revision = typeof value.revision === "number" && Number.isInteger(value.revision) && value.revision >= 0
    ? value.revision
    : 0;
  return {
    complete: value.complete,
    updatedAt: value.updatedAt,
    deviceId: value.deviceId,
    revision,
  };
}

function normalizeCustomCategories(value: unknown): ObjectiveCategory[] {
  if (!Array.isArray(value)) return [...objectiveCategories];
  const selected = new Set(value.filter(isObjectiveCategory));
  return objectiveCategories.filter((category) => selected.has(category));
}

export function normalizeLibrary(value: unknown): ProgressLibrary {
  const fallback = createDefaultLibrary();
  if (!isRecord(value) || !Array.isArray(value.profiles)) return fallback;
  const deviceId = typeof value.deviceId === "string" && value.deviceId.trim().length > 0 && value.deviceId.length <= 120
    ? value.deviceId
    : fallback.deviceId;
  const seenProfileIds = new Set<string>();
  const profiles = value.profiles.filter(isRecord).flatMap((raw): PlaythroughProfile[] => {
    if (seenProfileIds.size >= 100) return [];
    if (typeof raw.id !== "string" || raw.id.trim().length === 0 || raw.id.length > 180 || seenProfileIds.has(raw.id)) return [];
    if (typeof raw.name !== "string" || raw.name.trim().length === 0 || raw.name.length > 80) return [];
    seenProfileIds.add(raw.id);
    const marks = isRecord(raw.marks)
      ? Object.fromEntries(Object.entries(raw.marks).flatMap(([id, mark]) => {
          const normalized = normalizeMark(mark);
          return normalized ? [[id, normalized]] : [];
        }))
      : {};
    const acknowledgedWarnings = isRecord(raw.acknowledgedWarnings)
      ? Object.fromEntries(Object.entries(raw.acknowledgedWarnings).flatMap(([id, mark]) => {
          const normalized = normalizeMark(mark);
          return normalized ? [[id, normalized]] : [];
        }))
      : {};
    const goal = isGoal(raw.goal) ? raw.goal : "comprehensive";
    const customCategories = normalizeCustomCategories(raw.customCategories);
    const route = isRoute(raw.route) ? raw.route : "standard";
    const platform = isPlatform(raw.platform) ? raw.platform : "unselected";
    const routeCheckpointTimes = isRecord(raw.routeCheckpointTimes)
      ? Object.fromEntries(Object.entries(raw.routeCheckpointTimes).flatMap(([id, seconds]) =>
          typeof seconds === "number" && Number.isFinite(seconds) && seconds >= 0
            ? [[id, Math.floor(seconds)]]
            : [],
        ))
      : {};
    const createdAt = typeof raw.createdAt === "number" && Number.isFinite(raw.createdAt) ? raw.createdAt : Date.now();
    const updatedAt = typeof raw.updatedAt === "number" && Number.isFinite(raw.updatedAt) ? raw.updatedAt : createdAt;
    return [{
      id: raw.id,
      name: raw.name,
      goal,
      customCategories,
      route,
      platform,
      currentAreaId: typeof raw.currentAreaId === "string" ? raw.currentAreaId : null,
      playtimeSeconds: typeof raw.playtimeSeconds === "number" && Number.isFinite(raw.playtimeSeconds) && raw.playtimeSeconds >= 0 ? raw.playtimeSeconds : null,
      routeCheckpointTimes,
      acknowledgedWarnings,
      marks,
      createdAt,
      updatedAt,
    }];
  });
  if (profiles.length === 0) return fallback;
  const selectedProfileId = profiles.some((profile) => profile.id === value.selectedProfileId)
    ? String(value.selectedProfileId)
    : profiles[0].id;
  return { schemaVersion: LIBRARY_SCHEMA_VERSION, deviceId, profiles, selectedProfileId };
}

export function parseProgressBackup(value: unknown): ProgressLibrary | null {
  if (!isRecord(value)
    || typeof value.schemaVersion !== "number"
    || !Number.isInteger(value.schemaVersion)
    || value.schemaVersion < 1
    || value.schemaVersion > LIBRARY_SCHEMA_VERSION
    || typeof value.deviceId !== "string"
    || !value.deviceId.trim()
    || value.deviceId.length > 120
    || typeof value.selectedProfileId !== "string"
    || !Array.isArray(value.profiles)
    || value.profiles.length === 0
    || value.profiles.length > 100) return null;

  const profileIds = new Set<string>();
  for (const raw of value.profiles) {
    if (!isRecord(raw)
      || typeof raw.id !== "string"
      || !raw.id.trim()
      || raw.id.length > 180
      || typeof raw.name !== "string"
      || !raw.name.trim()
      || raw.name.trim().length > 40
      || !isRecord(raw.marks)
      || profileIds.has(raw.id)) return null;
    profileIds.add(raw.id);
  }
  if (!profileIds.has(value.selectedProfileId)) return null;

  const library = normalizeLibrary(value);
  return library.profiles.length === value.profiles.length ? library : null;
}

export function setMark(profile: PlaythroughProfile, objectiveId: string, complete: boolean, deviceId: string, now = Date.now()): PlaythroughProfile {
  const previous = profile.marks[objectiveId];
  return {
    ...profile,
    updatedAt: now,
    marks: {
      ...profile.marks,
      [objectiveId]: {
        complete,
        updatedAt: now,
        deviceId,
        revision: (previous?.revision ?? 0) + 1,
      },
    },
  };
}

export function setWarningAcknowledgement(profile: PlaythroughProfile, warningId: string, acknowledged: boolean, deviceId: string, now = Date.now()): PlaythroughProfile {
  const previous = profile.acknowledgedWarnings[warningId];
  return {
    ...profile,
    updatedAt: now,
    acknowledgedWarnings: {
      ...profile.acknowledgedWarnings,
      [warningId]: {
        complete: acknowledged,
        updatedAt: now,
        deviceId,
        revision: (previous?.revision ?? 0) + 1,
      },
    },
  };
}

export function mergeMarks(local: Record<string, ProgressMark>, cloud: Record<string, ProgressMark>) {
  const merged: Record<string, ProgressMark> = {};
  for (const id of new Set([...Object.keys(local), ...Object.keys(cloud)])) {
    const localMark = local[id];
    const cloudMark = cloud[id];
    if (!localMark) merged[id] = cloudMark;
    else if (!cloudMark) merged[id] = localMark;
    else merged[id] = compareMarkVersions(localMark, cloudMark) >= 0 ? localMark : cloudMark;
  }
  return merged;
}

function compareMarkVersions(a: ProgressMark, b: ProgressMark) {
  if (a.updatedAt !== b.updatedAt) return a.updatedAt - b.updatedAt;
  if (a.deviceId !== b.deviceId) return a.deviceId.localeCompare(b.deviceId);
  return a.revision - b.revision;
}

export function toggleMark(profile: PlaythroughProfile, objectiveId: string, deviceId: string, now = Date.now()) {
  return setMark(profile, objectiveId, !profile.marks[objectiveId]?.complete, deviceId, now);
}

export function readLibrary(): ProgressLibrary {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? normalizeLibrary(JSON.parse(raw)) : createDefaultLibrary();
  } catch {
    return createDefaultLibrary();
  }
}

export function isGoal(value: unknown): value is GoalProfile {
  return value === "comprehensive" || value === "achievements" || value === "excalibur-ii" || value === "perfect" || value === "custom";
}

export function isObjectiveCategory(value: unknown): value is ObjectiveCategory {
  return typeof value === "string" && objectiveCategories.some((category) => category === value);
}

export function objectiveAppliesToProfile(
  objective: Pick<GameObjective, "category" | "additionalCategories" | "additionalCategoryPlatforms" | "mandatoryStory" | "proseOnly" | "profileIds" | "achievementPlatforms">,
  profile: Pick<PlaythroughProfile, "goal" | "platform" | "customCategories">,
) {
  if (objective.mandatoryStory || objective.proseOnly) return false;
  const goalApplies = !objective.profileIds || objective.profileIds.includes(profile.goal);
  const objectiveCategoryIds = [objective.category, ...(objective.additionalCategories ?? [])];
  const categoryApplies = profile.goal !== "custom" || objectiveCategoryIds.some((category) => {
    if (!profile.customCategories.includes(category)) return false;
    const platformScope = category === objective.category
      ? objective.achievementPlatforms ?? objective.additionalCategoryPlatforms?.[category]
      : objective.additionalCategoryPlatforms?.[category];
    return !platformScope || platformScope.includes(profile.platform);
  });
  // Achievement platform tags constrain the achievement goal and the matching
  // Custom Completion category. They do not remove otherwise valid objectives
  // from comprehensive profiles.
  const platformApplies = profile.goal !== "achievements"
    || !objective.achievementPlatforms
    || objective.achievementPlatforms.includes(profile.platform);
  return goalApplies && categoryApplies && platformApplies;
}

export function isRoute(value: unknown): value is RouteChoice {
  return value === "standard" || value === "excalibur-ii" || value === "advanced-perfect";
}

export function isPlatform(value: unknown): value is PlatformChoice {
  return value === "unselected" || value === "ps1" || value === "steam" || value === "ps4" || value === "xbox" || value === "switch" || value === "ios" || value === "android" || value === "playstation" || value === "mobile";
}
