import { useEffect, useRef, useState, type FormEvent, type MouseEvent } from "react";
import { createPortal } from "react-dom";
import { AlertCircle, Check, Cloud, CloudOff, LoaderCircle, LogIn, LogOut, Mail, RefreshCw, X } from "lucide-react";

const AUTH_FOCUSABLE_SELECTOR = [
  "a[href]:not([tabindex='-1'])",
  "button:not([disabled]):not([tabindex='-1'])",
  "input:not([disabled]):not([type='hidden']):not([tabindex='-1'])",
  "select:not([disabled]):not([tabindex='-1'])",
  "textarea:not([disabled]):not([tabindex='-1'])",
  "[tabindex]:not([tabindex='-1'])",
].join(", ");
import { guideAreas, missables, objectives } from "../data/guide.ts";
import { progressConflictKey, type ProgressConflictChoice, type ProgressSyncConflict } from "../domain/sync.ts";
import { firebaseEnabled } from "../lib/firebaseConfig.ts";
import { formatPlayerText } from "../lib/playerCopy.ts";
import { useCloudSync } from "../hooks/useCloudSync.ts";

type SyncController = ReturnType<typeof useCloudSync>;
type Props = { sync: SyncController };

const objectiveTitleById = new Map(objectives.map((objective) => [objective.id, formatPlayerText(objective.title) || objective.title] as const));
const missableTitleById = new Map(missables.map((record) => [record.id, formatPlayerText(record.title) || record.title] as const));
const missableByObjectiveId = new Map(missables.map((record) => [record.objectiveId, formatPlayerText(record.title) || record.title] as const));
const areaTitleById = new Map(guideAreas.map((area) => [area.id, area.title] as const));

const PROFILE_FIELD_LABELS: Record<string, string> = {
  name: "Profile name",
  goal: "Completion goal",
  customCategories: "Custom categories",
  route: "Playthrough route",
  platform: "Platform",
  currentAreaId: "Current chapter",
  playtimeSeconds: "Playtime",
};

const statusLabels: Record<SyncController["status"], string> = {
  local: "Saved locally",
  "config-incomplete": "Local-only mode",
  "signed-out": "Local · signed out",
  checking: "Checking cloud",
  synced: "Cloud synced",
  syncing: "Syncing progress",
  offline: "Offline · pending",
  "choice-required": "Sync choice needed",
  conflict: "Review conflicts",
  "too-large": "Cloud limit reached",
  error: "Cloud sync issue",
};

function isBackdropClick(event: MouseEvent<HTMLDialogElement>) {
  if (event.target !== event.currentTarget) return false;
  const rect = event.currentTarget.getBoundingClientRect();
  return event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom;
}

function restoreFocus(ref: { current: HTMLElement | null }) {
  const target = ref.current;
  ref.current = null;
  if (target?.isConnected) target.focus();
}

export function CloudSyncControl({ sync }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const authDialogRef = useRef<HTMLDivElement>(null);
  const authPreviousFocusRef = useRef<HTMLElement | null>(null);
  const authPointerDownOnBackdropRef = useRef(false);
  const syncPreviousFocusRef = useRef<HTMLElement | null>(null);
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<"signin" | "create">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authBusy, setAuthBusy] = useState(false);
  const [syncActionBusy, setSyncActionBusy] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [authNotice, setAuthNotice] = useState<string | null>(null);
  const [choices, setChoices] = useState<Record<string, ProgressConflictChoice>>({});
  const authModalVisible = authOpen && !sync.user;
  const authBusyRef = useRef(authBusy);
  authBusyRef.current = authBusy;
  const dialogOpen = Boolean(sync.initialSync || sync.conflict);
  const busy = sync.status === "checking" || sync.status === "syncing";
  const actionBusy = busy || syncActionBusy;
  const canResolve = sync.conflict
    ? sync.conflict.reconciliation.conflicts.every((conflict) => choices[progressConflictKey(conflict.path)])
    : false;

  const clearAuthSecrets = () => {
    setPassword("");
    setAuthError(null);
    setAuthNotice(null);
  };

  useEffect(() => {
    setChoices({});
  }, [sync.conflict]);

  useEffect(() => {
    if (!authOpen) {
      setPassword("");
      setAuthError(null);
      setAuthNotice(null);
    }
  }, [authOpen]);

  // Body-portaled role="dialog" overlay instead of <dialog>.showModal() so browser password-manager
  // popups (e.g. iCloud Passwords) injected onto <body>/<html> stay interactive above the modal.
  useEffect(() => {
    if (!authModalVisible) return;
    authPreviousFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    authPointerDownOnBackdropRef.current = false;

    const appRoot = document.getElementById("root") as (HTMLElement & { inert?: boolean }) | null;
    const prevRootInert = appRoot?.inert ?? false;
    const prevRootAriaHidden = appRoot?.getAttribute("aria-hidden") ?? null;
    if (appRoot) {
      appRoot.inert = true;
      appRoot.setAttribute("aria-hidden", "true");
    }

    const dialog = authDialogRef.current;
    if (dialog) {
      const firstFocusable = dialog.querySelector<HTMLElement>(AUTH_FOCUSABLE_SELECTOR);
      (firstFocusable ?? dialog).focus({ preventScroll: true });
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (!authBusyRef.current) {
          event.preventDefault();
          setAuthOpen(false);
        }
        return;
      }
      if (event.key !== "Tab" || !dialog) return;
      const focusables = [...dialog.querySelectorAll<HTMLElement>(AUTH_FOCUSABLE_SELECTOR)]
        .filter((el) => el.getClientRects().length > 0 && getComputedStyle(el).visibility !== "hidden");
      if (focusables.length === 0) {
        event.preventDefault();
        dialog.focus();
        return;
      }
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement;
      if (!dialog.contains(active) || active === dialog) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      } else if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      if (appRoot) {
        appRoot.inert = prevRootInert;
        if (prevRootAriaHidden === null) appRoot.removeAttribute("aria-hidden");
        else appRoot.setAttribute("aria-hidden", prevRootAriaHidden);
      }
      restoreFocus(authPreviousFocusRef);
    };
  }, [authModalVisible]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (dialogOpen && !dialog.open) {
      syncPreviousFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      dialog.showModal();
    }
    if (!dialogOpen && dialog.open) dialog.close();
  }, [dialogOpen]);

  useEffect(() => {
    if (sync.user) {
      setAuthOpen(false);
      setPassword("");
      setAuthError(null);
      setAuthNotice(null);
    }
  }, [sync.user]);

  async function runSyncAction(task: () => Promise<void>) {
    if (actionBusy) return;
    setSyncActionBusy(true);
    try {
      await task();
    } finally {
      setSyncActionBusy(false);
    }
  }

  async function handleSignOut() {
    setEmail("");
    clearAuthSecrets();
    await runSyncAction(() => sync.signOut());
  }

  async function handleEmailSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setAuthError(null);
    setAuthNotice(null);
    if (!email.trim() || !password) {
      setAuthError("Enter both your email and password.");
      return;
    }
    setAuthBusy(true);
    try {
      if (authMode === "signin") {
        await sync.signInWithEmail(email, password);
      } else {
        await sync.createAccountWithEmail(email, password);
      }
      setAuthOpen(false);
      setPassword("");
    } catch (error) {
      setAuthError(error instanceof Error ? error.message : "Could not sign in.");
    } finally {
      setAuthBusy(false);
    }
  }

  async function handleResetPassword() {
    setAuthError(null);
    setAuthNotice(null);
    if (!email.trim()) {
      setAuthError("Enter your email address first.");
      return;
    }
    setAuthBusy(true);
    try {
      await sync.resetPassword(email);
      setAuthNotice("Password reset email sent. Check your inbox.");
    } catch (error) {
      setAuthError(error instanceof Error ? error.message : "Could not send reset email.");
    } finally {
      setAuthBusy(false);
    }
  }

  async function handleGoogleSignIn() {
    clearAuthSecrets();
    setAuthBusy(true);
    try {
      await sync.signInWithGoogle();
      setAuthOpen(false);
    } catch (error) {
      setAuthError(error instanceof Error ? error.message : "Google sign-in could not complete.");
    } finally {
      setAuthBusy(false);
    }
  }

  const icon = sync.status === "synced"
    ? <Check size={14} aria-hidden="true" />
    : sync.status === "offline" || sync.status === "local" || sync.status === "signed-out"
      ? <CloudOff size={14} aria-hidden="true" />
      : sync.status === "error" || sync.status === "too-large" || sync.status === "config-incomplete"
        ? <AlertCircle size={14} aria-hidden="true" />
        : <Cloud size={14} aria-hidden="true" />;

  const statusText = sync.user && sync.status === "synced" && sync.user.email
    ? sync.user.email
    : statusLabels[sync.status];

  return (
    <div className="cloud-sync-tools">
      <span className={`cloud-sync-status sync-${sync.status}`} title={sync.user?.email ? `${sync.user.email} · ${sync.message || statusLabels[sync.status]}` : (sync.message || statusLabels[sync.status])} aria-label={`${statusLabels[sync.status]}. ${sync.message}`} aria-live="polite">
        {busy ? <LoaderCircle className="sync-spinner" size={14} aria-hidden="true" /> : icon}
        <span className="cloud-sync-label">{statusText}</span>
      </span>
      {sync.user ? <>
        <button className="cloud-sync-button" type="button" onClick={() => void runSyncAction(async () => { await sync.retry(); })} disabled={actionBusy || dialogOpen} title="Sync progress now" aria-label="Sync progress now">
          <RefreshCw size={13} aria-hidden="true" /><span>Sync</span>
        </button>
        <button className="cloud-sync-button sync-icon-button" type="button" onClick={() => void handleSignOut()} disabled={actionBusy} title={`Sign out ${sync.user.email ?? "of this account"}`} aria-label={`Sign out ${sync.user.email ?? "of this account"}`}>
          <LogOut size={14} aria-hidden="true" /><span className="sr-only">Sign out</span>
        </button>
      </> : firebaseEnabled ? <button className="cloud-sync-button" type="button" onClick={() => { clearAuthSecrets(); setAuthOpen(true); }} disabled={!sync.authReady || authBusy} title="Sign in to sync progress across devices" aria-label="Sign in to sync progress across devices">
        <LogIn size={14} aria-hidden="true" /><span>Sign in</span>
      </button> : <span className="sr-only">Local-only mode. Progress is saved on this device.</span>}
      <span className="sr-only" aria-live="polite">{sync.message}</span>

      {authModalVisible && createPortal(
        <div
          className="sync-dialog-backdrop"
          onPointerDown={(event) => {
            authPointerDownOnBackdropRef.current = event.target === event.currentTarget;
          }}
          onPointerCancel={() => {
            authPointerDownOnBackdropRef.current = false;
          }}
          onClick={(event) => {
            const shouldClose = !authBusy && authPointerDownOnBackdropRef.current && event.target === event.currentTarget;
            authPointerDownOnBackdropRef.current = false;
            if (shouldClose) setAuthOpen(false);
          }}
        >
          <div
            ref={authDialogRef}
            role="dialog"
            aria-modal="true"
            tabIndex={-1}
            className="sync-dialog auth-dialog"
            aria-labelledby="auth-dialog-title"
          >
        <div className="sync-dialog-head">
          <div>
            <div className="eyebrow"><span className="eyebrow-line" /> ACCOUNT SYNC</div>
            <h2 id="auth-dialog-title">Sync your progress</h2>
          </div>
          <button className="sync-dialog-close" type="button" disabled={authBusy} onClick={() => setAuthOpen(false)} aria-label="Close sign in dialog"><X size={17} /></button>
        </div>
        <p className="sync-dialog-lead">Sign in with the same FF Guides account to sync your playthroughs, checklists, treasures, enemies, ATEs, and achievements across devices.</p>
        <form className="auth-form" onSubmit={(event) => void handleEmailSubmit(event)}>
          <div className="auth-mode-tabs" role="group" aria-label="Account mode">
            <button type="button" aria-pressed={authMode === "signin"} disabled={authBusy} className={authMode === "signin" ? "active" : ""} onClick={() => { setAuthMode("signin"); clearAuthSecrets(); }}>
              Use existing
            </button>
            <button type="button" aria-pressed={authMode === "create"} disabled={authBusy} className={authMode === "create" ? "active" : ""} onClick={() => { setAuthMode("create"); clearAuthSecrets(); }}>
              Create account
            </button>
          </div>
          <label className="auth-field">
            <span>Email</span>
            <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required autoComplete="email" placeholder="you@example.com" />
          </label>
          <label className="auth-field">
            <span>Password</span>
            <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} required minLength={6} autoComplete={authMode === "signin" ? "current-password" : "new-password"} placeholder="At least 6 characters" />
          </label>
          {authError && <div className="auth-alert auth-alert-error" role="alert"><AlertCircle size={14} aria-hidden="true" /><span>{authError}</span></div>}
          {authNotice && <div className="auth-alert auth-alert-notice" role="status"><Check size={14} aria-hidden="true" /><span>{authNotice}</span></div>}
          <div className="auth-actions">
            <button type="submit" className="primary-button auth-submit-button" disabled={authBusy}>
              {authBusy ? <LoaderCircle className="sync-spinner" size={14} aria-hidden="true" /> : <Mail size={14} aria-hidden="true" />}
              <span>{authMode === "signin" ? "Sign in with email" : "Create account"}</span>
            </button>
            <button type="button" className="secondary-button auth-google-button" disabled={authBusy} onClick={() => void handleGoogleSignIn()}>
              <LogIn size={14} aria-hidden="true" />
              <span>Continue with Google</span>
            </button>
          </div>
          <div className="auth-footer-links">
            <button type="button" className="auth-text-link" disabled={authBusy} onClick={() => void handleResetPassword()}>
              Reset password
            </button>
            <span className="auth-privacy-note">Stored privately under your account</span>
          </div>
        </form>
          </div>
        </div>,
        document.body,
      )}

      <dialog
        ref={dialogRef}
        className="sync-dialog"
        aria-labelledby="sync-dialog-title"
        onCancel={(event) => {
          event.preventDefault();
          if (!actionBusy) sync.dismissChoice();
        }}
        onClick={(event) => {
          if (!actionBusy && isBackdropClick(event)) sync.dismissChoice();
        }}
        onClose={() => {
          restoreFocus(syncPreviousFocusRef);
        }}
      >
        <div className="sync-dialog-head">
          <div>
            <div className="eyebrow"><span className="eyebrow-line" /> PROGRESS SYNC</div>
            <h2 id="sync-dialog-title">{sync.conflict ? "Review progress conflicts" : "Choose which progress to use"}</h2>
          </div>
          <button className="sync-dialog-close" type="button" disabled={actionBusy} onClick={sync.dismissChoice} aria-label="Close sync choices"><X size={17} /></button>
        </div>
        <p className="sync-dialog-lead">{sync.conflict
          ? "These changes overlap. Choose a value for every row; no choice is preselected."
          : sync.initialSync?.remote
        ? "Use cloud replaces this browser's active progress; use this browser replaces cloud progress. Review merge keeps independent edits and asks about overlaps."
            : "There is no cloud copy for this account yet. Your current progress remains local until you choose to copy it."}</p>
        {sync.initialSync && <div className="sync-source-summary">
          <div><span>This browser</span><strong>{sync.initialSync.local.profiles.length} profile{sync.initialSync.local.profiles.length === 1 ? "" : "s"}</strong></div>
          <div><span>Cloud account</span><strong>{sync.initialSync.remote ? `${sync.initialSync.remote.library.profiles.length} profile${sync.initialSync.remote.library.profiles.length === 1 ? "" : "s"}` : "No saved copy"}</strong></div>
        </div>}
        {sync.conflict && <div className="sync-conflict-list" aria-label="Conflicting progress fields">
          {sync.conflict.reconciliation.conflicts.map((item, index) => {
            const key = progressConflictKey(item.path);
            const profiles = [...sync.conflict!.local.profiles, ...sync.conflict!.reconciliation.library.profiles];
            return <ConflictChoiceRow
              key={key}
              index={index}
              label={conflictLabel(item, sync.conflict!)}
              localValue={formatConflictValue(item.local, item.path, profiles)}
              cloudValue={formatConflictValue(item.cloud, item.path, profiles)}
              selected={choices[key]}
              disabled={actionBusy}
              onSelect={(choice) => setChoices((current) => ({ ...current, [key]: choice }))}
            />;
          })}
        </div>}
        <div className="sync-dialog-actions">
          {sync.initialSync?.remote ? <>
            <button type="button" className="secondary-button" disabled={actionBusy} onClick={() => void runSyncAction(() => sync.chooseInitialSync("cloud"))}>Use cloud</button>
            <button type="button" className="secondary-button" disabled={actionBusy} onClick={() => void runSyncAction(() => sync.chooseInitialSync("device"))}>Use this browser</button>
            <button type="button" className="primary-button" disabled={actionBusy} onClick={() => void runSyncAction(() => sync.chooseInitialSync("merge"))}>Review merge</button>
          </> : sync.initialSync ? <>
            <button type="button" className="secondary-button" disabled={actionBusy} onClick={sync.dismissChoice}>Keep local for now</button>
            <button type="button" className="primary-button" disabled={actionBusy} onClick={() => void runSyncAction(() => sync.chooseInitialSync("device"))}>Copy this browser to cloud</button>
          </> : sync.conflict ? <>
            <button type="button" className="secondary-button" disabled={actionBusy} onClick={sync.dismissChoice}>Keep local for now</button>
            <button type="button" className="primary-button" disabled={!canResolve || actionBusy} onClick={() => void runSyncAction(() => sync.resolveConflicts(choices))}>Apply choices and sync</button>
          </> : null}
        </div>
      </dialog>
    </div>
  );
}

function ConflictChoiceRow({ index, label, localValue, cloudValue, selected, disabled, onSelect }: {
  index: number;
  label: string;
  localValue: string;
  cloudValue: string;
  selected?: ProgressConflictChoice;
  disabled: boolean;
  onSelect: (choice: ProgressConflictChoice) => void;
}) {
  const groupName = `progress-conflict-${index}`;
  return <fieldset className="sync-conflict-row" disabled={disabled}>
    <legend>{label}</legend>
    <label>
      <input type="radio" name={groupName} value="local" checked={selected === "local"} onChange={() => onSelect("local")} />
      <span><strong>This browser</strong><small>{localValue}</small></span>
    </label>
    <label>
      <input type="radio" name={groupName} value="cloud" checked={selected === "cloud"} onChange={() => onSelect("cloud")} />
      <span><strong>Cloud</strong><small>{cloudValue}</small></span>
    </label>
  </fieldset>;
}

function humanizeRecordId(recordId: string) {
  const cleaned = recordId
    .replace(/^kit\.(enemy|treasure|synth|shop|steal):/, "")
    .replace(/^(enemy|item-path|synthesis-recipe|blue-magic-mastery|achievement|missable)\./, "")
    .split(/[.:]/)
    .pop() ?? recordId;
  const words = cleaned.replace(/[-_]+/g, " ").trim();
  return words ? words[0].toUpperCase() + words.slice(1) : "Checklist item";
}

function conflictLabel(conflict: ProgressSyncConflict, pending: NonNullable<SyncController["conflict"]>) {
  const [scope, profileId, collection, recordId, field] = conflict.path;
  if (scope === "profiles") {
    const profile = [...pending.local.profiles, ...pending.reconciliation.library.profiles].find((item) => item.id === profileId);
    const profileName = profile?.name ?? "Playthrough profile";
    if (!collection) return `Profile · ${profileName}`;
    if (collection === "marks") {
      const title = recordId
        ? (objectiveTitleById.get(recordId) ?? missableTitleById.get(recordId) ?? humanizeRecordId(recordId))
        : "Checklist item";
      return `${profileName} · ${title}`;
    }
    if (collection === "acknowledgedWarnings") {
      const title = recordId
        ? (missableTitleById.get(recordId) ?? missableByObjectiveId.get(recordId) ?? objectiveTitleById.get(recordId) ?? humanizeRecordId(recordId))
        : "Missable warning";
      return `${profileName} · Warning: ${title}`;
    }
    if (collection === "routeCheckpointTimes") {
      const title = recordId ? (areaTitleById.get(recordId) ?? humanizeRecordId(recordId)) : "Route checkpoint";
      return `${profileName} · Checkpoint time: ${title}`;
    }
    const fieldLabel = PROFILE_FIELD_LABELS[collection] ?? (field ? `${collection} / ${field}` : collection);
    return `${profileName} · ${fieldLabel}`;
  }
  if (conflict.path[0] === "selectedProfileId") return "Active playthrough profile";
  return "Playthrough setting";
}

function formatConflictValue(
  branch: ProgressSyncConflict["local"],
  path: string[],
  profiles: readonly { id: string; name: string }[],
) {
  if (!branch.exists) return "Removed";
  const value = branch.value;
  if (isRecord(value) && typeof value.complete === "boolean") {
    if (path[2] === "acknowledgedWarnings") return value.complete ? "Warning acknowledged" : "Warning not acknowledged";
    return value.complete ? "Marked complete" : "Not complete";
  }
  if (isRecord(value) && typeof value.name === "string") {
    return `“${value.name}” · ${Object.keys(value.marks ?? {}).length} marked objectives`;
  }
  if (Array.isArray(value)) {
    return value.length === 0 ? "None" : value.map((item) => String(item)).join(", ");
  }
  if (value === null || value === undefined || value === "") return "Not set";
  if (typeof value === "string") {
    if (path[2] === "currentAreaId") return areaTitleById.get(value) ?? value;
    if (path[0] === "selectedProfileId") return profiles.find((profile) => profile.id === value)?.name ?? "Playthrough profile";
    return value;
  }
  if (typeof value === "number" || typeof value === "boolean") return String(value);
  return "Progress record";
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
