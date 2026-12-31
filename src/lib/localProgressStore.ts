import { objectiveCategories } from "../data/guide.ts";
import { createDefaultLibrary, normalizeLibrary, STORAGE_KEY, type ProgressLibrary } from "../domain/progress.ts";
import { validateProgressLibrary } from "../domain/cloudLibrary.ts";
import { reconcileLibraries } from "../domain/sync.ts";
import { COMPANION_STORAGE_KEY } from "./companionStore.ts";

export const LOCAL_OWNER_KEY = "FFIX-Guide.localOwnerUid";
export const GUEST_STORAGE_KEY = `${STORAGE_KEY}:guest`;
export const SYNC_STORAGE_PREFIX = "FFIX-Guide.sync.v1.";
export const PENDING_STORAGE_PREFIX = "FFIX-Guide.pending.v1.";

export type ProgressStorage = Pick<Storage, "getItem" | "setItem" | "removeItem">;
export type LocalProgress = { uid: string | null; library: ProgressLibrary };
export type SyncBase = { revision: number; base: ProgressLibrary };
export type Handoff = "unchanged" | "reset" | "parked" | "protected";
export type WriteOptions = { claimGuest?: boolean };
export type InitialSyncAction = "adopt-remote" | "create-remote" | "choice-required";

const MEMORY_ONLY_NOTICE = "Your latest changes couldn't be saved on this device. Save a backup file before closing this tab.";
const PROTECTED_NOTICE = "This device keeps progress for another account separate from yours.";

function readStoredBase(storage: ProgressStorage, uid: string): SyncBase | null {
  try {
    const raw = storage.getItem(SYNC_STORAGE_PREFIX + uid);
    if (!raw) return null;
    const value: unknown = JSON.parse(raw);
    if (
      typeof value !== "object"
      || value === null
      || Array.isArray(value)
      || !("uid" in value)
      || value.uid !== uid
      || !("revision" in value)
      || typeof value.revision !== "number"
      || !Number.isSafeInteger(value.revision)
      || !("base" in value)
    ) {
      return null;
    }
    return { revision: value.revision, base: validateProgressLibrary(value.base) };
  } catch {
    return null;
  }
}

function parseLocalLibrary(raw: string | null): ProgressLibrary | undefined {
  try {
    return raw ? normalizeLibrary(JSON.parse(raw)) : undefined;
  } catch {
    return undefined;
  }
}

function tryRemoveCompanion(storage: ProgressStorage) {
  try {
    storage.removeItem(COMPANION_STORAGE_KEY);
  } catch {
    // Ignore storage removal errors for reconstructible telemetry.
  }
}

export function createLocalProgressStore(getStorage: () => ProgressStorage) {
  const memorySaves = new Map<string | null, ProgressLibrary>();
  const memoryBases = new Map<string, SyncBase | null>();

  function effectiveBase(storage: ProgressStorage, uid: string): SyncBase | null {
    if (memoryBases.has(uid)) return memoryBases.get(uid) ?? null;
    return readStoredBase(storage, uid);
  }

  /** Park another account's save privately without overwriting any newer or distinct copy. */
  function parkForeignSave(storage: ProgressStorage, owner: string): Handoff {
    const pendingKey = PENDING_STORAGE_PREFIX + owner;
    const acknowledged = effectiveBase(storage, owner);
    const memSave = memorySaves.get(owner);
    const memUnsynced = Boolean(memSave && (!acknowledged || !sameProgress(memSave, acknowledged.base)));

    // Drop in-memory copies that were already confirmed in cloud.
    if (memSave && !memUnsynced) memorySaves.delete(owner);

    try {
      const raw = storage.getItem(STORAGE_KEY);
      const pending = storage.getItem(pendingKey);
      const local = parseLocalLibrary(raw);
      const diskUnsynced = raw !== null && (!local || !acknowledged || !sameProgress(local, acknowledged.base));
      const pendingLib = parseLocalLibrary(pending);
      const pendingAlreadySynced = Boolean(pendingLib && acknowledged && sameProgress(pendingLib, acknowledged.base));

      if (memUnsynced && memSave) {
        const memRaw = JSON.stringify(memSave);
        const pendingSameAsMem = Boolean(pendingLib && sameProgress(pendingLib, memSave));
        if (!pendingSameAsMem) {
          // If a distinct unsynced pending copy already exists on disk, keep both intact.
          if (pending !== null && !pendingAlreadySynced) {
            tryRemoveCompanion(storage);
            return "protected";
          }
          storage.setItem(pendingKey, memRaw);
        }
        memorySaves.delete(owner);
        storage.removeItem(STORAGE_KEY);
        storage.removeItem(COMPANION_STORAGE_KEY);
        storage.removeItem(LOCAL_OWNER_KEY);
        return "parked";
      }

      if (diskUnsynced && raw !== null) {
        const pendingSameAsDisk = pending === raw || Boolean(pendingLib && local && sameProgress(pendingLib, local));
        if (!pendingSameAsDisk) {
          // Two different unsynced durable copies exist. Leave both intact rather than guessing.
          if (pending !== null && !pendingAlreadySynced) {
            tryRemoveCompanion(storage);
            return "protected";
          }
          storage.setItem(pendingKey, raw);
        }
      } else if (pending !== null && pendingAlreadySynced) {
        storage.removeItem(pendingKey);
      }

      const remainingPending = storage.getItem(pendingKey);
      storage.removeItem(STORAGE_KEY);
      storage.removeItem(COMPANION_STORAGE_KEY);
      // Never make an uncleared account save or its telemetry look like guest data.
      storage.removeItem(LOCAL_OWNER_KEY);
      if (!diskUnsynced && remainingPending === null) {
        storage.removeItem(SYNC_STORAGE_PREFIX + owner);
        memoryBases.delete(owner);
      }
      return diskUnsynced || remainingPending !== null ? "parked" : "reset";
    } catch {
      tryRemoveCompanion(storage);
      return "protected";
    }
  }

  function settleOffSlotAccount(storage: ProgressStorage, accountUid: string): Handoff {
    const pendingKey = PENDING_STORAGE_PREFIX + accountUid;
    const ack = effectiveBase(storage, accountUid);
    const memLib = memorySaves.get(accountUid);
    const memUnsynced = Boolean(memLib && (!ack || !sameProgress(memLib, ack.base)));
    if (memLib && !memUnsynced) memorySaves.delete(accountUid);

    let pending: string | null = null;
    try {
      pending = storage.getItem(pendingKey);
    } catch {
      return memUnsynced ? "parked" : "unchanged";
    }
    const pendingLib = parseLocalLibrary(pending);
    const pendingAlreadySynced = Boolean(pendingLib && ack && sameProgress(pendingLib, ack.base));

    if (memUnsynced && memLib) {
      try {
        const canOverwrite = pending === null
          || pendingAlreadySynced
          || Boolean(pendingLib && sameProgress(pendingLib, memLib));
        if (canOverwrite) {
          storage.setItem(pendingKey, JSON.stringify(memLib));
          memorySaves.delete(accountUid);
        }
      } catch {
        // Keep in-memory private copy until storage space frees up.
      }
      return "parked";
    }

    if (pending !== null && pendingAlreadySynced) {
      try {
        storage.removeItem(pendingKey);
        pending = null;
      } catch {
        // Ignore removal errors.
      }
    }
    if (pending === null) {
      const hadState = memLib !== undefined || pendingAlreadySynced || ack !== null;
      try {
        storage.removeItem(SYNC_STORAGE_PREFIX + accountUid);
      } catch {
        // Ignore removal errors.
      }
      memoryBases.delete(accountUid);
      return hadState ? "reset" : "unchanged";
    }
    return "parked";
  }

  function open(
    uid: string | null,
    parkForeign = true,
    previousUid: string | null = null,
  ): { save: LocalProgress; handoff: Handoff } {
    let handoff: Handoff = "unchanged";
    const saveFor = (owner: string | null, library: ProgressLibrary): LocalProgress => ({ uid: owner, library });
    try {
      const storage = getStorage();
      let owner = storage.getItem(LOCAL_OWNER_KEY);
      if (owner && owner !== uid) {
        handoff = parkForeign ? parkForeignSave(storage, owner) : "protected";
        owner = storage.getItem(LOCAL_OWNER_KEY);
      }
      if (parkForeign) {
        const offSlotUids = new Set<string>();
        if (previousUid && previousUid !== uid && previousUid !== owner) offSlotUids.add(previousUid);
        for (const memUid of memorySaves.keys()) {
          if (memUid !== null && memUid !== uid && memUid !== owner) offSlotUids.add(memUid);
        }
        for (const offUid of offSlotUids) {
          const settled = settleOffSlotAccount(storage, offUid);
          if (handoff === "unchanged") handoff = settled;
        }
      }
      if (uid) {
        const own = memorySaves.get(uid)
          ?? (owner === uid ? parseLocalLibrary(storage.getItem(STORAGE_KEY)) : undefined)
          ?? parseLocalLibrary(storage.getItem(PENDING_STORAGE_PREFIX + uid));
        if (own) return { save: saveFor(uid, own), handoff };
      }
      return {
        save: saveFor(null, memorySaves.get(null)
          ?? (owner === null ? parseLocalLibrary(storage.getItem(STORAGE_KEY)) : undefined)
          ?? parseLocalLibrary(storage.getItem(GUEST_STORAGE_KEY))
          ?? createDefaultLibrary()),
        handoff,
      };
    } catch {
      const own = uid ? memorySaves.get(uid) : undefined;
      return { save: own ? saveFor(uid, own) : saveFor(null, memorySaves.get(null) ?? createDefaultLibrary()), handoff };
    }
  }

  function write({ uid, library }: LocalProgress, options: WriteOptions = {}): boolean {
    const raw = JSON.stringify(library);
    const scopedKey = uid ? PENDING_STORAGE_PREFIX + uid : GUEST_STORAGE_KEY;
    const claimGuest = options.claimGuest === true;
    try {
      const storage = getStorage();
      const owner = storage.getItem(LOCAL_OWNER_KEY);
      if (owner !== null && owner !== uid) {
        // A protected foreign save remains in the shared slot with its marker intact.
        storage.setItem(scopedKey, raw);
        if (uid !== null && claimGuest) {
          try {
            storage.removeItem(GUEST_STORAGE_KEY);
          } catch {
            // Ignore cleanup errors.
          }
        }
      } else if (uid !== null && owner === null) {
        const guestRaw = storage.getItem(STORAGE_KEY);
        const guestLib = parseLocalLibrary(guestRaw);
        const shouldStashGuest = !claimGuest && guestRaw !== null && (!guestLib || hasProgress(guestLib));
        if (shouldStashGuest && guestRaw !== null) {
          const existingGuest = storage.getItem(GUEST_STORAGE_KEY);
          if (existingGuest !== null && existingGuest !== guestRaw) {
            // Preserve both distinct guest copies by storing this account privately.
            storage.setItem(scopedKey, raw);
            memorySaves.delete(uid);
            return true;
          }
          storage.setItem(GUEST_STORAGE_KEY, guestRaw);
        }
        storage.setItem(LOCAL_OWNER_KEY, uid);
        try {
          storage.setItem(STORAGE_KEY, raw);
        } catch (writeError) {
          // Roll back the fresh owner marker so prior guest data is never mislabeled as owned.
          try {
            if (storage.getItem(LOCAL_OWNER_KEY) === uid) storage.removeItem(LOCAL_OWNER_KEY);
          } catch {
            // Ignore rollback errors on completely broken storage.
          }
          throw writeError;
        }
        tryRemoveCompanion(storage);
        if (claimGuest) {
          try {
            storage.removeItem(GUEST_STORAGE_KEY);
          } catch {
            // Ignore cleanup errors.
          }
        }
        try {
          storage.removeItem(scopedKey);
        } catch {
          // Ignore cleanup errors; shared slot is now authoritative for this UID.
        }
      } else {
        storage.setItem(STORAGE_KEY, raw);
        // An older scoped copy must never shadow a more recent durable active save.
        try {
          storage.removeItem(scopedKey);
        } catch {
          // Ignore cleanup errors.
        }
      }
      memorySaves.delete(uid);
      return true;
    } catch {
      if (uid !== null) {
        try {
          const storage = getStorage();
          if (storage.getItem(LOCAL_OWNER_KEY) !== uid || storage.getItem(STORAGE_KEY) === null) {
            storage.setItem(scopedKey, raw);
            memorySaves.delete(uid);
            return true;
          }
        } catch {
          // Neither durable slot could be updated. Keep the prior save and this tab's edits.
        }
      }
      memorySaves.set(uid, library);
      return false;
    }
  }

  return {
    open,
    write,
    hasUnsavedMemory(uid: string | null) {
      return memorySaves.has(uid);
    },
    isActiveDurable(uid: string) {
      if (memorySaves.has(uid)) return false;
      try {
        const storage = getStorage();
        return storage.getItem(LOCAL_OWNER_KEY) === uid
          && storage.getItem(STORAGE_KEY) !== null
          && storage.getItem(PENDING_STORAGE_PREFIX + uid) === null;
      } catch {
        return false;
      }
    },
    notice({ uid }: LocalProgress) {
      if (memorySaves.has(uid)) return MEMORY_ONLY_NOTICE;
      try {
        const owner = getStorage().getItem(LOCAL_OWNER_KEY);
        return owner && owner !== uid ? PROTECTED_NOTICE : "";
      } catch {
        return "This device can't save your changes right now. Save a backup file before closing this tab.";
      }
    },
    canPublishTelemetry({ uid }: LocalProgress) {
      try {
        return getStorage().getItem(LOCAL_OWNER_KEY) === uid;
      } catch {
        return false;
      }
    },
    readBase(uid: string) {
      if (memoryBases.has(uid)) return memoryBases.get(uid) ?? null;
      try {
        return readStoredBase(getStorage(), uid);
      } catch {
        return null;
      }
    },
    saveBase(uid: string, snapshot: SyncBase | null, localPersisted: boolean) {
      memoryBases.set(uid, snapshot);
      // A durable base must not be advanced past a working save that's only in memory.
      if (!localPersisted) return;
      try {
        const storage = getStorage();
        const key = SYNC_STORAGE_PREFIX + uid;
        if (snapshot) storage.setItem(key, JSON.stringify({ uid, ...snapshot }));
        else storage.removeItem(key);
        memoryBases.delete(uid);
      } catch {
        // Reconcile with the in-memory base for the rest of the session.
      }
    },
  };
}

/**
 * Decide how to handle a sync without a usable same-UID baseline.
 * An owned local save with no base (including a valid default/empty restored backup)
 * always requires explicit user review instead of auto-adopting cloud progress.
 */
export function decideInitialSyncAction(options: {
  local: ProgressLibrary;
  remote: ProgressLibrary | null;
  ownedByTarget: boolean;
  backupChoicePending: boolean;
}): InitialSyncAction {
  if (options.backupChoicePending || options.ownedByTarget) return "choice-required";
  if (options.remote && (!hasProgress(options.local) || sameProgress(options.local, options.remote))) {
    return "adopt-remote";
  }
  if (!options.remote && !hasProgress(options.local)) return "create-remote";
  return "choice-required";
}

/** Keep edits made while the transaction was in flight, including on overlapping fields. */
export function rebaseAcknowledgedProgress(started: ProgressLibrary, latest: ProgressLibrary, acknowledged: ProgressLibrary): ProgressLibrary {
  if (sameProgress(started, latest)) return acknowledged;
  if (sameProgress(started, acknowledged)) return latest;
  // The preview favors the current local value on an overlap. These edits are
  // later than the choice we just uploaded, not simultaneous remote edits.
  return reconcileLibraries(started, latest, acknowledged).library;
}

export function hasProgress(library: ProgressLibrary): boolean {
  if (library.profiles.length !== 1 || library.selectedProfileId !== library.profiles[0]?.id) return true;
  return library.profiles.some((profile) => profile.id !== "profile.default"
    || profile.name !== "First playthrough"
    || profile.goal !== "comprehensive"
    || profile.customCategories.length !== objectiveCategories.length
    || profile.route !== "standard"
    || profile.platform !== "unselected"
    || profile.currentAreaId !== null
    || profile.playtimeSeconds !== null
    || Object.keys(profile.routeCheckpointTimes).length > 0
    || Object.keys(profile.acknowledgedWarnings).length > 0
    || Object.keys(profile.marks).length > 0);
}

export function sameProgress(a: ProgressLibrary, b: ProgressLibrary): boolean {
  if (a === b) return true;
  if (a.schemaVersion !== b.schemaVersion || a.selectedProfileId !== b.selectedProfileId) return false;
  if (a.profiles.length !== b.profiles.length) return false;
  const byId = new Map(b.profiles.map((profile) => [profile.id, profile] as const));
  return a.profiles.every((profile) => {
    const other = byId.get(profile.id);
    return other !== undefined && equal(profile, other);
  });
}

function equal(a: unknown, b: unknown): boolean {
  if (a === b) return true;
  if (Array.isArray(a)) return Array.isArray(b) && a.length === b.length && a.every((value, index) => equal(value, b[index]));
  if (typeof a !== "object" || a === null || typeof b !== "object" || b === null || Array.isArray(b)) return false;
  const left = a as Record<string, unknown>;
  const right = b as Record<string, unknown>;
  const keys = Object.keys(left);
  return keys.length === Object.keys(right).length && keys.every((key) => Object.hasOwn(right, key) && equal(left[key], right[key]));
}
