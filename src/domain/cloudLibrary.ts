import { isGoal, isObjectiveCategory, isPlatform, isRoute, LIBRARY_SCHEMA_VERSION, normalizeLibrary, type ProgressLibrary } from "./progress.ts";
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
  const entries = Object.entries(value);
  if (entries.length > 12_000) throw new CloudProgressError(`${label} exceeds the supported entry limit.`, "too-large");
  for (const [id, mark] of entries) {
    if (id.length === 0 || id.length > 180 || !isRecord(mark)) {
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
    || typeof value.deviceId !== "string" || value.deviceId.length === 0 || value.deviceId.length > 120
    || typeof value.selectedProfileId !== "string" || !Array.isArray(value.profiles)
    || value.profiles.length === 0 || value.profiles.length > 100) {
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
    if (typeof profile.id !== "string" || profile.id.length === 0 || profile.id.length > 180
      || typeof profile.name !== "string" || profile.name.length > 80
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
      || (profile.currentAreaId !== null && profile.currentAreaId !== undefined && typeof profile.currentAreaId !== "string")
      || (profile.playtimeSeconds !== null && profile.playtimeSeconds !== undefined
        && (typeof profile.playtimeSeconds !== "number" || !Number.isFinite(profile.playtimeSeconds) || profile.playtimeSeconds < 0))) {
      throw new CloudProgressError(`Profile ${index + 1} contains invalid values.`, "invalid-data");
    }
    if (profileIds.has(profile.id)) throw new CloudProgressError("Cloud progress has duplicate profile IDs.", "invalid-data");
    profileIds.add(profile.id);
    validateMarkMap(profile.marks ?? {}, `Profile ${profile.id} marks`);
    validateMarkMap(profile.acknowledgedWarnings ?? {}, `Profile ${profile.id} warning acknowledgements`);
    if (profile.routeCheckpointTimes !== undefined) {
      if (!isRecord(profile.routeCheckpointTimes) || Object.entries(profile.routeCheckpointTimes).some(([id, seconds]) =>
        id.length === 0 || id.length > 180 || typeof seconds !== "number" || !Number.isFinite(seconds) || seconds < 0,
      )) {
        throw new CloudProgressError(`Profile ${profile.id} has invalid route checkpoint times.`, "invalid-data");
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
