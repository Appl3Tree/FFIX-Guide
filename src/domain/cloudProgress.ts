import { doc, getDocFromServer, runTransaction, serverTimestamp, Timestamp } from "firebase/firestore";
import { type ProgressLibrary } from "./progress.ts";
import { firestore } from "../lib/firebase.ts";
import { firebaseEnabled, GUIDE_SLUG } from "../lib/firebaseConfig.ts";
import { CloudProgressError } from "./cloudErrors.ts";
import { validateProgressLibrary } from "./cloudLibrary.ts";

export { CloudProgressError } from "./cloudErrors.ts";
export { validateProgressLibrary } from "./cloudLibrary.ts";

export const CLOUD_SYNC_SCHEMA_VERSION = 1;
export const CLOUD_DOCUMENT_SOFT_LIMIT_BYTES = 400 * 1024;
export const CLOUD_GUIDE_ID = GUIDE_SLUG;

export type CloudProgressSnapshot = {
  revision: number;
  library: ProgressLibrary;
};

function requireFirestore() {
  if (!firebaseEnabled || !firestore) {
    throw new CloudProgressError("Firebase is not configured for this build.", "not-configured");
  }
  return firestore;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function hasOnlyKeys(value: Record<string, unknown>, allowed: readonly string[]) {
  return Object.keys(value).every((key) => allowed.includes(key));
}

export function parseCloudProgress(value: unknown): CloudProgressSnapshot {
  if (!isRecord(value) || !hasOnlyKeys(value, ["syncSchemaVersion", "guideSlug", "revision", "updatedAt", "writerDeviceId", "library"])) {
    throw new CloudProgressError("Cloud progress envelope is malformed.", "invalid-data");
  }
  if (value.syncSchemaVersion !== CLOUD_SYNC_SCHEMA_VERSION
    || (value.guideSlug !== undefined && value.guideSlug !== CLOUD_GUIDE_ID)
    || typeof value.revision !== "number" || !Number.isSafeInteger(value.revision) || value.revision < 1
    || !(value.updatedAt instanceof Timestamp)
    || typeof value.writerDeviceId !== "string" || value.writerDeviceId.length === 0 || value.writerDeviceId.length > 120) {
    throw new CloudProgressError("Cloud progress envelope uses an unsupported version or value.", "invalid-data");
  }
  const library = validateProgressLibrary(value.library);
  if (value.writerDeviceId !== library.deviceId) {
    throw new CloudProgressError("Cloud progress writer does not match its library device ID.", "invalid-data");
  }
  return { revision: value.revision, library };
}

export function measureCloudProgressBytes(library: ProgressLibrary) {
  return new TextEncoder().encode(JSON.stringify({
    syncSchemaVersion: CLOUD_SYNC_SCHEMA_VERSION,
    guideSlug: CLOUD_GUIDE_ID,
    revision: Number.MAX_SAFE_INTEGER,
    updatedAt: "server-timestamp",
    writerDeviceId: library.deviceId,
    library,
  })).byteLength;
}

function assertWithinCloudLimit(library: ProgressLibrary) {
  if (measureCloudProgressBytes(library) > CLOUD_DOCUMENT_SOFT_LIMIT_BYTES) {
    throw new CloudProgressError("This progress library exceeds the 400 KiB cloud sync limit. It is still saved on this device.", "too-large");
  }
}

function guideProgressRef(uid: string) {
  return doc(requireFirestore(), "users", uid, "guides", CLOUD_GUIDE_ID);
}

export async function readCloudProgress(uid: string): Promise<CloudProgressSnapshot | null> {
  try {
    const snapshot = await getDocFromServer(guideProgressRef(uid));
    if (!snapshot.exists()) return null;
    return parseCloudProgress(snapshot.data());
  } catch (error) {
    if (error instanceof CloudProgressError) throw error;
    throw firebaseCloudError(error, "Cloud progress could not be loaded.");
  }
}

export async function writeCloudProgress(
  uid: string,
  expectedRevision: number | null,
  sourceLibrary: ProgressLibrary,
): Promise<CloudProgressSnapshot> {
  const db = requireFirestore();
  const library = validateProgressLibrary(sourceLibrary);
  assertWithinCloudLimit(library);
  const ref = doc(db, "users", uid, "guides", CLOUD_GUIDE_ID);
  try {
    return await runTransaction(db, async (transaction) => {
      const snapshot = await transaction.get(ref);
      const current = snapshot.exists() ? parseCloudProgress(snapshot.data()) : null;
      const currentRevision = current?.revision ?? null;
      if (currentRevision !== expectedRevision) {
        throw new CloudProgressError("Cloud progress changed on another device. Review the latest copy before syncing.", "revision-conflict");
      }
      const next = { revision: (currentRevision ?? 0) + 1, library };
      transaction.set(ref, {
        syncSchemaVersion: CLOUD_SYNC_SCHEMA_VERSION,
        guideSlug: CLOUD_GUIDE_ID,
        revision: next.revision,
        updatedAt: serverTimestamp(),
        writerDeviceId: library.deviceId,
        library,
      });
      return next;
    });
  } catch (error) {
    if (error instanceof CloudProgressError) throw error;
    throw firebaseCloudError(error, "Cloud progress could not be saved.");
  }
}

function firebaseCloudError(error: unknown, fallback: string) {
  const message = error instanceof Error ? error.message : fallback;
  const code = isRecord(error) && typeof error.code === "string" ? error.code : "";
  if (code === "permission-denied") return new CloudProgressError(message, "permission-denied");
  return new CloudProgressError(message, "unavailable");
}
