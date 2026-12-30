import {
  isGoal, isObjectiveCategory, isPlatform, isProgressMapKey, isRoute, LIBRARY_SCHEMA_VERSION,
  MAX_CURRENT_AREA_ID_LENGTH, MAX_PROFILES, MAX_PROGRESS_MARKS, MAX_ROUTE_CHECKPOINTS,
  normalizeLibrary, type ProgressLibrary,
} from "./progress.ts";
import { objectiveCategories } from "../data/guide.ts";
import { CloudProgressError } from "./cloudErrors.ts";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function hasOnlyKeys(value: Record<string, unknown>, allowed: readonly string[]) {
  return Object.keys(value).every((key) => allowed.includes(key));
}

function validateMarkMap(value: unknown, label: string) {
  if (!isRecord(value)) throw new CloudProgressError(`${label} must be an object.`, "invalid-data");
  const keys = Object.keys(value);
  if (keys.length > MAX_PROGRESS_MARKS) throw new CloudProgressError(`${label} exceeds the supported entry limit.`, "too-large");
  for (const id of keys) {
    const mark = value[id];
    if (!isProgressMapKey(id) || !isRecord(mark)) {
      throw new CloudProgressError(`${label} contains an invalid ID or record.`, "invalid-data");
    }
    if (!hasOnlyKeys(mark, ["complete", "updatedAt", "deviceId", "revision"])) {
      throw new CloudProgressError(`${label} contains an unknown field.`, "invalid-data");
    }
    if (typeof mark.complete !== "boolean" || typeof mark.updatedAt !== "number" || !Number.isFinite(mark.updatedAt)
      || typeof mark.deviceId !== "string" || mark.deviceId.length > 120
      || (mark.revision !== undefined && (typeof mark.revision !== "number" || !Number.isInteger(mark.revision) || mark.revision < 0))) {
      throw new CloudProgressError(`${label} contains an invalid mark.`, "invalid-data");
    }
  }
}

export function validateProgressLibrary(value: unknown): ProgressLibrary {
  if (!isRecord(value) || !hasOnlyKeys(value, ["schemaVersion", "deviceId", "profiles", "selectedProfileId"])) {
    throw new CloudProgressError("Cloud progress has an invalid library envelope.", "invalid-data");
  }
  if (typeof value.schemaVersion !== "number" || !Number.isInteger(value.schemaVersion)
    || value.schemaVersion < 1 || value.schemaVersion > LIBRARY_SCHEMA_VERSION
    || typeof value.deviceId !== "string" || !value.deviceId.trim() || value.deviceId.length > 120
    || typeof value.selectedProfileId !== "string" || !Array.isArray(value.profiles)
    || value.profiles.length === 0 || value.profiles.length > MAX_PROFILES) {
    throw new CloudProgressError("Cloud progress uses an unsupported library schema or limit.", "invalid-data");
  }

  const profileIds = new Set<string>();
  for (const [index, profile] of value.profiles.entries()) {
    if (!isRecord(profile) || !hasOnlyKeys(profile, [
      "id", "name", "goal", "customCategories", "route", "platform", "currentAreaId", "playtimeSeconds",
      "routeCheckpointTimes", "acknowledgedWarnings", "marks", "createdAt", "updatedAt",
    ])) {
      throw new CloudProgressError(`Profile ${index + 1} contains invalid fields.`, "invalid-data");
    }
    if (typeof profile.id !== "string" || !profile.id.trim() || !isProgressMapKey(profile.id)
      || typeof profile.name !== "string" || !profile.name.trim() || profile.name.length > 80
      || (profile.createdAt !== undefined && (typeof profile.createdAt !== "number" || !Number.isFinite(profile.createdAt)))
      || (profile.updatedAt !== undefined && (typeof profile.updatedAt !== "number" || !Number.isFinite(profile.updatedAt)))
      || (profile.goal !== undefined && !isGoal(profile.goal))
      || (profile.customCategories !== undefined && (
        !Array.isArray(profile.customCategories)
        || profile.customCategories.length > objectiveCategories.length
        || new Set(profile.customCategories).size !== profile.customCategories.length
        || profile.customCategories.some((category) => !isObjectiveCategory(category))
      ))
      || (profile.route !== undefined && !isRoute(profile.route))
      || (profile.platform !== undefined && !isPlatform(profile.platform))
      || (profile.currentAreaId !== null && profile.currentAreaId !== undefined
        && (typeof profile.currentAreaId !== "string" || profile.currentAreaId.length > MAX_CURRENT_AREA_ID_LENGTH))
      || (profile.playtimeSeconds !== null && profile.playtimeSeconds !== undefined
        && (typeof profile.playtimeSeconds !== "number" || !Number.isFinite(profile.playtimeSeconds) || profile.playtimeSeconds < 0))) {
      throw new CloudProgressError(`Profile ${index + 1} contains invalid values.`, "invalid-data");
    }
    if (profileIds.has(profile.id)) throw new CloudProgressError("Cloud progress has duplicate profile IDs.", "invalid-data");
    profileIds.add(profile.id);
    validateMarkMap(profile.marks ?? {}, `Profile ${profile.id} marks`);
    validateMarkMap(profile.acknowledgedWarnings ?? {}, `Profile ${profile.id} warning acknowledgements`);
    if (profile.routeCheckpointTimes !== undefined) {
      const times = profile.routeCheckpointTimes;
      if (!isRecord(times)) throw new CloudProgressError(`Profile ${profile.id} has invalid route checkpoint times.`, "invalid-data");
      const keys = Object.keys(times);
      if (keys.length > MAX_ROUTE_CHECKPOINTS) {
        throw new CloudProgressError(`Profile ${profile.id} has too many route checkpoint times.`, "too-large");
      }
      for (const id of keys) {
        const seconds = times[id];
        if (!isProgressMapKey(id) || typeof seconds !== "number" || !Number.isFinite(seconds) || seconds < 0) {
          throw new CloudProgressError(`Profile ${profile.id} has invalid route checkpoint times.`, "invalid-data");
        }
      }
    }
  }
  if (!profileIds.has(value.selectedProfileId)) {
    throw new CloudProgressError("Cloud progress selects a missing profile.", "invalid-data");
  }
  const normalized = normalizeLibrary(value);
  if (normalized.profiles.length !== value.profiles.length) {
    throw new CloudProgressError("Cloud progress could not be fully migrated.", "invalid-data");
  }
  return normalized;
}
