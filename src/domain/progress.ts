import { objectiveCategories, type GameObjective, type GoalProfile, type ObjectiveCategory, type PlatformChoice, type RouteChoice } from "../data/guide.ts";

export const LIBRARY_SCHEMA_VERSION = 4;
export const STORAGE_KEY = "FFIX-Guide.progress";
export const MAX_BACKUP_BYTES = 2 * 1024 * 1024;
export const MAX_PROFILES = 100;
export const MAX_CURRENT_AREA_ID_LENGTH = 120;
export const MAX_PROGRESS_KEY_LENGTH = 180;
export const MAX_PROGRESS_MARKS = 12_000;
export const MAX_ROUTE_CHECKPOINTS = 200;

const ALEXANDRIA_START_POTION_MARK = "kit.treasure:item-path.disc-1.alexandria.main-street-start-potion";
const ALEXANDRIA_AWNING_ALIAS_MARK = "kit.treasure:item-path.disc-1.alexandria.north-street-awning-potion";

export function isSafeRecordKey(key: string): boolean {
  return key !== "__proto__" && key !== "constructor" && key !== "prototype" && !/^__.*__$/.test(key);
}

export function isProgressMapKey(key: string): boolean {
  return key.length > 0 && key.length <= MAX_PROGRESS_KEY_LENGTH && isSafeRecordKey(key);
}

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

function normalizeMap<T>(value: unknown, limit: number, normalize: (entry: unknown) => T | null): Record<string, T> {
  const result: Record<string, T> = {};
  if (!isRecord(value)) return result;
  let count = 0;
  for (const key in value) {
    if (!Object.hasOwn(value, key) || !isProgressMapKey(key)) continue;
    const entry = normalize(value[key]);
    if (entry === null) continue;
    result[key] = entry;
    if (++count === limit) break;
  }
  return result;
}

function hasBoundedMapKeys(value: unknown, limit: number): boolean {
  if (!isRecord(value)) return false;
  let count = 0;
  for (const key in value) {
    if (!Object.hasOwn(value, key)) continue;
    if (++count > limit || !isProgressMapKey(key)) return false;
  }
  return true;
}

export function normalizeLibrary(value: unknown): ProgressLibrary {
  if (!isRecord(value) || !Array.isArray(value.profiles)) return createDefaultLibrary();
  const seenProfileIds = new Set<string>();
  const profiles: PlaythroughProfile[] = [];
  for (const raw of value.profiles) {
    if (!isRecord(raw) || typeof raw.id !== "string" || !raw.id.trim()
      || !isProgressMapKey(raw.id) || seenProfileIds.has(raw.id)) continue;
    if (typeof raw.name !== "string" || !raw.name.trim() || raw.name.length > 80) continue;
    seenProfileIds.add(raw.id);
    const createdAt = typeof raw.createdAt === "number" && Number.isFinite(raw.createdAt) ? raw.createdAt : Date.now();
    const updatedAt = typeof raw.updatedAt === "number" && Number.isFinite(raw.updatedAt) ? raw.updatedAt : createdAt;
    const marks = normalizeMap(raw.marks, MAX_PROGRESS_MARKS, normalizeMark);
    // Old guides showed the starting-street Potion twice. Keep its old mark without overriding the current one.
    const awningMark = marks[ALEXANDRIA_AWNING_ALIAS_MARK];
    if (awningMark?.complete && !marks[ALEXANDRIA_START_POTION_MARK] && Object.keys(marks).length < MAX_PROGRESS_MARKS) {
      marks[ALEXANDRIA_START_POTION_MARK] = awningMark;
    }
    profiles.push({
      id: raw.id,
      name: raw.name,
      goal: isGoal(raw.goal) ? raw.goal : "comprehensive",
      customCategories: normalizeCustomCategories(raw.customCategories),
      route: isRoute(raw.route) ? raw.route : "standard",
      platform: isPlatform(raw.platform) ? raw.platform : "unselected",
      currentAreaId: typeof raw.currentAreaId === "string" && raw.currentAreaId.length <= MAX_CURRENT_AREA_ID_LENGTH ? raw.currentAreaId : null,
      playtimeSeconds: typeof raw.playtimeSeconds === "number" && Number.isFinite(raw.playtimeSeconds) && raw.playtimeSeconds >= 0 ? raw.playtimeSeconds : null,
      routeCheckpointTimes: normalizeMap(raw.routeCheckpointTimes, MAX_ROUTE_CHECKPOINTS, (seconds) =>
        typeof seconds === "number" && Number.isFinite(seconds) && seconds >= 0 ? Math.floor(seconds) : null),
      acknowledgedWarnings: normalizeMap(raw.acknowledgedWarnings, MAX_PROGRESS_MARKS, normalizeMark),
      marks,
      createdAt,
      updatedAt,
    });
    if (profiles.length === MAX_PROFILES) break;
  }
  if (profiles.length === 0) return createDefaultLibrary();
  const deviceId = typeof value.deviceId === "string" && value.deviceId.trim() && value.deviceId.length <= 120
    ? value.deviceId
    : newId("device");
  const selectedProfileId = typeof value.selectedProfileId === "string" && seenProfileIds.has(value.selectedProfileId)
    ? value.selectedProfileId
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
    || value.profiles.length > MAX_PROFILES) return null;

  const profileIds = new Set<string>();
  for (const raw of value.profiles) {
    if (!isRecord(raw)
      || typeof raw.id !== "string"
      || !raw.id.trim()
      || !isProgressMapKey(raw.id)
      || typeof raw.name !== "string"
      || !raw.name.trim()
      || raw.name.trim().length > 40
      || (typeof raw.currentAreaId === "string" && raw.currentAreaId.length > MAX_CURRENT_AREA_ID_LENGTH)
      || !hasBoundedMapKeys(raw.marks, MAX_PROGRESS_MARKS)
      || (raw.acknowledgedWarnings !== undefined && !hasBoundedMapKeys(raw.acknowledgedWarnings, MAX_PROGRESS_MARKS))
      || (raw.routeCheckpointTimes !== undefined && !hasBoundedMapKeys(raw.routeCheckpointTimes, MAX_ROUTE_CHECKPOINTS))
      || profileIds.has(raw.id)) return null;
    profileIds.add(raw.id);
  }
  if (!profileIds.has(value.selectedProfileId)) return null;

  const library = normalizeLibrary(value);
  return library.profiles.length === value.profiles.length ? library : null;
}

export function setMark(profile: PlaythroughProfile, objectiveId: string, complete: boolean, deviceId: string, now = Date.now()): PlaythroughProfile {
  if (!isProgressMapKey(objectiveId)) return profile;
  const previous = Object.hasOwn(profile.marks, objectiveId) ? profile.marks[objectiveId] : undefined;
  if (!previous && Object.keys(profile.marks).length >= MAX_PROGRESS_MARKS) return profile;
  return {
    ...profile,
    updatedAt: now,
    marks: {
      ...profile.marks,
      [objectiveId]: nextMark(previous, complete, deviceId, now),
    },
  };
}

/** Apply linked checklist updates in one copy, without revising unchanged marks. */
export function setMarks(profile: PlaythroughProfile, changes: ReadonlyMap<string, boolean>, deviceId: string, now: number): PlaythroughProfile {
  let marks = profile.marks;
  let count: number | undefined;
  for (const [id, complete] of changes) {
    if (!isProgressMapKey(id)) continue;
    const previous = Object.hasOwn(marks, id) ? marks[id] : undefined;
    if (previous?.complete === complete) continue;
    if (!previous) {
      count ??= Object.keys(marks).length;
      if (count >= MAX_PROGRESS_MARKS) break;
      count += 1;
    }
    if (marks === profile.marks) marks = { ...marks };
    marks[id] = nextMark(previous, complete, deviceId, now);
  }
  return marks === profile.marks ? profile : { ...profile, marks, updatedAt: now };
}

function nextMark(previous: ProgressMark | undefined, complete: boolean, deviceId: string, now: number): ProgressMark {
  return { complete, updatedAt: now, deviceId, revision: (previous?.revision ?? 0) + 1 };
}

export function setWarningAcknowledgement(profile: PlaythroughProfile, warningId: string, acknowledged: boolean, deviceId: string, now = Date.now()): PlaythroughProfile {
  if (!isProgressMapKey(warningId)) return profile;
  const previous = Object.hasOwn(profile.acknowledgedWarnings, warningId) ? profile.acknowledgedWarnings[warningId] : undefined;
  if (!previous && Object.keys(profile.acknowledgedWarnings).length >= MAX_PROGRESS_MARKS) return profile;
  return {
    ...profile,
    updatedAt: now,
    acknowledgedWarnings: {
      ...profile.acknowledgedWarnings,
      [warningId]: nextMark(previous, acknowledged, deviceId, now),
    },
  };
}

export function mergeMarks(local: Record<string, ProgressMark>, cloud: Record<string, ProgressMark>) {
  const merged: Record<string, ProgressMark> = {};
  for (const id of new Set([...Object.keys(local), ...Object.keys(cloud)])) {
    if (!isProgressMapKey(id)) continue;
    const localMark = Object.hasOwn(local, id) ? local[id] : undefined;
    const cloudMark = Object.hasOwn(cloud, id) ? cloud[id] : undefined;
    if (localMark && cloudMark) merged[id] = compareMarkVersions(localMark, cloudMark) >= 0 ? localMark : cloudMark;
    else if (localMark) merged[id] = localMark;
    else if (cloudMark) merged[id] = cloudMark;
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
