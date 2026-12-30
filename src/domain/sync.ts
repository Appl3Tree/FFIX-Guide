import { isSafeRecordKey, LIBRARY_SCHEMA_VERSION, normalizeLibrary, type PlaythroughProfile, type ProgressLibrary } from "./progress.ts";

type BranchValue = {
  exists: boolean;
  value?: unknown;
};

export type ProgressSyncConflict = {
  path: string[];
  base: BranchValue;
  local: BranchValue;
  cloud: BranchValue;
};

export type ProgressReconciliation = {
  /** Preview only when conflicts exist; callers must not upload it until resolved. */
  library: ProgressLibrary;
  conflicts: ProgressSyncConflict[];
};

export type ProgressConflictChoice = "local" | "cloud";

export function progressConflictKey(path: string[]) {
  return JSON.stringify(path);
}

const MISSING = Symbol("missing");
type MergeValue = unknown | typeof MISSING;

function keyProfiles(profiles: ProgressLibrary["profiles"]): Record<string, PlaythroughProfile> {
  const result: Record<string, PlaythroughProfile> = Object.create(null);
  for (const profile of profiles) {
    if (isSafeRecordKey(profile.id)) result[profile.id] = profile;
  }
  return result;
}

/**
 * Reconcile a local library against the last common snapshot and latest cloud
 * copy. Conflicts use the local value only as a non-uploadable preview; callers
 * must require explicit resolution before writing when `conflicts` is non-empty.
 */
export function reconcileLibraries(
  base: ProgressLibrary,
  local: ProgressLibrary,
  cloud: ProgressLibrary,
): ProgressReconciliation {
  const conflicts: ProgressSyncConflict[] = [];
  const keyedProfiles = (library: ProgressLibrary) => ({
    ...library,
    deviceId: local.deviceId,
    profiles: keyProfiles(library.profiles),
  });
  const merged = mergeValue(keyedProfiles(base), keyedProfiles(local), keyedProfiles(cloud), [], conflicts);
  const mergedProfiles = isRecord(merged) && isRecord(merged.profiles)
    ? Object.values(merged.profiles) as ProgressLibrary["profiles"]
    : [];
  const library = normalizeLibrary({ ...(isRecord(merged) ? merged : {}), profiles: mergedProfiles });
  library.deviceId = local.deviceId;
  library.schemaVersion = LIBRARY_SCHEMA_VERSION;
  return { library, conflicts };
}

/** Apply an explicit local/cloud choice for every detected conflict. */
export function resolveProgressConflicts(
  preview: ProgressLibrary,
  conflicts: ProgressSyncConflict[],
  choices: Record<string, ProgressConflictChoice>,
): ProgressLibrary {
  const profilesById = keyProfiles(preview.profiles);
  const root: Record<string, unknown> = { ...preview, profiles: profilesById };
  const writable = new WeakSet<object>([root, profilesById]);

  for (const conflict of conflicts) {
    const choice = choices[progressConflictKey(conflict.path)];
    if (choice !== "local" && choice !== "cloud") throw new Error("Resolve every progress conflict before continuing.");
    const selected = choice === "local" ? conflict.local : conflict.cloud;
    setPathValue(root, conflict.path, selected, writable);
  }

  const profiles = isRecord(root.profiles) ? Object.values(root.profiles) as ProgressLibrary["profiles"] : [];
  return normalizeLibrary({ ...root, profiles });
}

function setPathValue(root: Record<string, unknown>, path: string[], branch: BranchValue, writable: WeakSet<object>) {
  if (path.length === 0 || path.some((segment) => !isSafeRecordKey(segment))) {
    throw new Error("A progress conflict must include a safe field path.");
  }
  let parent = root;
  for (let index = 0; index < path.length - 1; index += 1) {
    const segment = path[index];
    const current = Object.hasOwn(parent, segment) ? parent[segment] : undefined;
    if (isRecord(current) && writable.has(current)) {
      parent = current;
    } else {
      const next: Record<string, unknown> = isRecord(current) ? { ...current } : Object.create(null);
      Object.defineProperty(parent, segment, { value: next, enumerable: true, configurable: true, writable: true });
      writable.add(next);
      parent = next;
    }
  }
  const key = path[path.length - 1];
  if (!branch.exists) {
    if (Object.hasOwn(parent, key)) delete parent[key];
  } else {
    Object.defineProperty(parent, key, { value: cloneValue(branch.value), enumerable: true, configurable: true, writable: true });
  }
}

function mergeValue(
  base: MergeValue,
  local: MergeValue,
  cloud: MergeValue,
  path: string[],
  conflicts: ProgressSyncConflict[],
): MergeValue {
  if (equalValue(local, base)) return cloneValue(cloud);
  if (equalValue(cloud, base) || equalValue(local, cloud)) return cloneValue(local);

  // Completion is the user decision. Equal concurrent values are equivalent
  // even if device timestamps differ; conflicting true/false values stay atomic.
  if (isProgressMark(local) && isProgressMark(cloud) && local.complete === cloud.complete) {
    return cloneValue(cloud);
  }
  if (isProgressMark(base) || isProgressMark(local) || isProgressMark(cloud)) {
    conflicts.push({ path, base: branch(base), local: branch(local), cloud: branch(cloud) });
    return cloneValue(local);
  }

  // This timestamp summarizes the profile; it is not a separate progress choice.
  if (path.at(-1) === "updatedAt" && typeof local === "number" && typeof cloud === "number") {
    return Math.max(local, cloud);
  }
  if (path.at(-1) === "createdAt" && typeof local === "number" && typeof cloud === "number") {
    return Math.min(local, cloud);
  }

  const baseRecord = isRecord(base) ? base : null;
  const localRecord = isRecord(local) ? local : null;
  const cloudRecord = isRecord(cloud) ? cloud : null;
  const bothAddedRecords = base === MISSING && localRecord !== null && cloudRecord !== null;
  const allRecords = baseRecord !== null && localRecord !== null && cloudRecord !== null;

  if (bothAddedRecords || allRecords) {
    const result: Record<string, unknown> = Object.create(null);
    const keys = new Set([
      ...Object.keys(baseRecord ?? {}),
      ...Object.keys(localRecord ?? {}),
      ...Object.keys(cloudRecord ?? {}),
    ]);
    for (const key of keys) {
      if (!isSafeRecordKey(key)) continue;
      const value = mergeValue(
        getValue(baseRecord, key),
        getValue(localRecord, key),
        getValue(cloudRecord, key),
        [...path, key],
        conflicts,
      );
      if (value !== MISSING) Object.defineProperty(result, key, { value, enumerable: true, configurable: true, writable: true });
    }
    return result;
  }

  conflicts.push({ path, base: branch(base), local: branch(local), cloud: branch(cloud) });
  return cloneValue(local);
}

function getValue(record: Record<string, unknown> | null, key: string): MergeValue {
  return record && Object.hasOwn(record, key) ? record[key] : MISSING;
}

function branch(value: MergeValue): BranchValue {
  return value === MISSING ? { exists: false } : { exists: true, value: cloneValue(value) };
}

function cloneValue(value: MergeValue): MergeValue {
  if (value === MISSING || value === null || typeof value !== "object") return value;
  if (Array.isArray(value)) return value.map((item) => cloneValue(item));
  return Object.fromEntries(Object.entries(value).flatMap(([key, item]) => isSafeRecordKey(key) ? [[key, cloneValue(item)]] : []));
}

function equalValue(a: MergeValue, b: MergeValue): boolean {
  if (a === b) return true;
  if (a === MISSING || b === MISSING || a === null || b === null || typeof a !== "object" || typeof b !== "object") return false;
  if (Array.isArray(a) || Array.isArray(b)) {
    return Array.isArray(a) && Array.isArray(b)
      && a.length === b.length
      && a.every((value, index) => equalValue(value, b[index]));
  }
  const aRecord = a as Record<string, unknown>;
  const bRecord = b as Record<string, unknown>;
  const keysA = Object.keys(aRecord).sort();
  const keysB = Object.keys(bRecord).sort();
  return keysA.length === keysB.length
    && keysA.every((key, index) => key === keysB[index] && equalValue(aRecord[key], bRecord[key]));
}

function isRecord(value: MergeValue): value is Record<string, unknown> {
  if (value === MISSING) return false;
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isProgressMark(value: MergeValue): value is Record<string, unknown> {
  return isRecord(value)
    && typeof value.complete === "boolean"
    && typeof value.updatedAt === "number"
    && typeof value.deviceId === "string"
    && typeof value.revision === "number";
}
