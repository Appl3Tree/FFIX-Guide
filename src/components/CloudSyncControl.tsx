import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { AlertCircle, Check, Cloud, CloudOff, LoaderCircle, LogIn, LogOut, Mail, RefreshCw, X } from "lucide-react";
import { progressConflictKey, type ProgressConflictChoice, type ProgressSyncConflict } from "../domain/sync.ts";
import { firebaseConfigIncomplete, firebaseEnabled } from "../lib/firebaseConfig.ts";
import { useCloudSync } from "../hooks/useCloudSync.ts";

type SyncController = ReturnType<typeof useCloudSync>;
type Props = { sync: SyncController };

const statusLabels: Record<SyncController["status"], string> = {
  local: "Saved locally",
  "config-incomplete": "Firebase config incomplete",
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

export function CloudSyncControl({ sync }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const authDialogRef = useRef<HTMLDialogElement>(null);
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<"signin" | "create">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authBusy, setAuthBusy] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [authNotice, setAuthNotice] = useState<string | null>(null);
  const [choices, setChoices] = useState<Record<string, ProgressConflictChoice>>({});
  const conflictId = useMemo(() => sync.conflict?.reconciliation.conflicts.map((conflict) => progressConflictKey(conflict.path)).join("|") ?? "", [sync.conflict]);
  const dialogOpen = Boolean(sync.initialSync || sync.conflict);
  const busy = sync.status === "checking" || sync.status === "syncing";
  const canResolve = sync.conflict
    ? sync.conflict.reconciliation.conflicts.every((conflict) => choices[progressConflictKey(conflict.path)])
    : false;

  useEffect(() => {
    setChoices({});
  }, [conflictId]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (dialogOpen && !dialog.open) dialog.showModal();
    if (!dialogOpen && dialog.open) dialog.close();
  }, [dialogOpen]);

  useEffect(() => {
    const dialog = authDialogRef.current;
    if (!dialog) return;
    if (authOpen && !sync.user && !dialog.open) dialog.showModal();
    if ((!authOpen || sync.user) && dialog.open) dialog.close();
  }, [authOpen, sync.user]);

  useEffect(() => {
    if (sync.user) {
      setAuthOpen(false);
      setPassword("");
      setAuthError(null);
      setAuthNotice(null);
    }
  }, [sync.user]);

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
    setAuthError(null);
    setAuthNotice(null);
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
        <button className="cloud-sync-button" type="button" onClick={() => void sync.retry()} disabled={busy || dialogOpen} title="Sync progress now" aria-label="Sync progress now">
          <RefreshCw size={13} aria-hidden="true" /><span>Sync</span>
        </button>
        <button className="cloud-sync-button sync-icon-button" type="button" onClick={() => void sync.signOut()} title={`Sign out ${sync.user.email ?? "of this account"}`} aria-label={`Sign out ${sync.user.email ?? "of this account"}`}>
          <LogOut size={14} aria-hidden="true" /><span className="sr-only">Sign out</span>
        </button>
      </> : firebaseEnabled ? <button className="cloud-sync-button" type="button" onClick={() => { setAuthError(null); setAuthNotice(null); setAuthOpen(true); }} disabled={!sync.authReady} title="Sign in to sync progress across devices" aria-label="Sign in to sync progress across devices">
        <LogIn size={14} aria-hidden="true" /><span>Sign in</span>
      </button> : <span className="sr-only">{firebaseConfigIncomplete ? "Firebase configuration is incomplete. Progress is saved locally." : "Cloud sync is not configured. Progress is saved locally."}</span>}
      <span className="sr-only" aria-live="polite">{sync.message}</span>

      <dialog ref={authDialogRef} className="sync-dialog auth-dialog" aria-labelledby="auth-dialog-title" onCancel={(event) => { event.preventDefault(); setAuthOpen(false); }}>
        <div className="sync-dialog-head">
          <div>
            <div className="eyebrow"><span className="eyebrow-line" /> ACCOUNT SYNC</div>
            <h2 id="auth-dialog-title">Sync your progress</h2>
          </div>
          <button className="sync-dialog-close" type="button" onClick={() => setAuthOpen(false)} aria-label="Close sign in dialog"><X size={17} /></button>
        </div>
        <p className="sync-dialog-lead">Sign in with the same FF Guides account to sync your playthroughs, checklists, treasures, enemies, ATEs, and achievements across devices.</p>
        <form className="auth-form" onSubmit={(event) => void handleEmailSubmit(event)}>
          <div className="auth-mode-tabs" role="tablist" aria-label="Account mode">
            <button type="button" role="tab" aria-selected={authMode === "signin"} className={authMode === "signin" ? "active" : ""} onClick={() => { setAuthMode("signin"); setAuthError(null); setAuthNotice(null); }}>
              Use existing
            </button>
            <button type="button" role="tab" aria-selected={authMode === "create"} className={authMode === "create" ? "active" : ""} onClick={() => { setAuthMode("create"); setAuthError(null); setAuthNotice(null); }}>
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
      </dialog>

      <dialog ref={dialogRef} className="sync-dialog" aria-labelledby="sync-dialog-title" onCancel={(event) => { event.preventDefault(); sync.dismissChoice(); }}>
        <div className="sync-dialog-head">
          <div>
            <div className="eyebrow"><span className="eyebrow-line" /> PROGRESS SYNC</div>
            <h2 id="sync-dialog-title">{sync.conflict ? "Review progress conflicts" : "Choose which progress to use"}</h2>
          </div>
          <button className="sync-dialog-close" type="button" onClick={sync.dismissChoice} aria-label="Close sync choices"><X size={17} /></button>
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
            return <ConflictChoiceRow
              key={key}
              conflict={item}
              index={index}
              label={conflictLabel(item, sync.conflict!)}
              localValue={formatConflictValue(item.local, item.path)}
              cloudValue={formatConflictValue(item.cloud, item.path)}
              selected={choices[key]}
              onSelect={(choice) => setChoices((current) => ({ ...current, [key]: choice }))}
            />;
          })}
        </div>}
        <div className="sync-dialog-actions">
          {sync.initialSync?.remote ? <>
            <button type="button" className="secondary-button" onClick={() => void sync.chooseInitialSync("cloud")}>Use cloud</button>
            <button type="button" className="secondary-button" onClick={() => void sync.chooseInitialSync("device")}>Use this browser</button>
            <button type="button" className="primary-button" onClick={() => void sync.chooseInitialSync("merge")}>Review merge</button>
          </> : sync.initialSync ? <>
            <button type="button" className="secondary-button" onClick={sync.dismissChoice}>Keep local for now</button>
            <button type="button" className="primary-button" onClick={() => void sync.chooseInitialSync("device")}>Copy this browser to cloud</button>
          </> : sync.conflict ? <>
            <button type="button" className="secondary-button" onClick={sync.dismissChoice}>Keep local for now</button>
            <button type="button" className="primary-button" disabled={!canResolve} onClick={() => void sync.resolveConflicts(choices)}>Apply choices and sync</button>
          </> : null}
        </div>
      </dialog>
    </div>
  );
}

function ConflictChoiceRow({ conflict, index, label, localValue, cloudValue, selected, onSelect }: {
  conflict: ProgressSyncConflict;
  index: number;
  label: string;
  localValue: string;
  cloudValue: string;
  selected?: ProgressConflictChoice;
  onSelect: (choice: ProgressConflictChoice) => void;
}) {
  const groupName = `progress-conflict-${index}`;
  return <fieldset className="sync-conflict-row">
    <legend>{label}</legend>
    <label>
      <input type="radio" name={groupName} value="local" checked={selected === "local"} onChange={() => onSelect("local")} />
      <span><strong>This browser</strong><small>{localValue}</small></span>
    </label>
    <label>
      <input type="radio" name={groupName} value="cloud" checked={selected === "cloud"} onChange={() => onSelect("cloud")} />
      <span><strong>Cloud</strong><small>{cloudValue}</small></span>
    </label>
    <span className="sr-only">Conflict path: {conflict.path.join(" / ")}</span>
  </fieldset>;
}

function conflictLabel(conflict: ProgressSyncConflict, pending: NonNullable<SyncController["conflict"]>) {
  const [scope, profileId, collection, recordId, field] = conflict.path;
  if (scope === "profiles") {
    const profile = [...pending.local.profiles, ...pending.reconciliation.library.profiles].find((item) => item.id === profileId);
    const profileName = profile?.name ?? profileId;
    if (!collection) return `Profile · ${profileName}`;
    if (collection === "marks") return `${profileName} · objective ${recordId}`;
    if (collection === "acknowledgedWarnings") return `${profileName} · warning ${recordId}`;
    if (collection === "routeCheckpointTimes") return `${profileName} · checkpoint ${recordId}`;
    if (collection) return `${profileName} · ${field ? `${collection} / ${field}` : collection}`;
  }
  if (conflict.path[0] === "selectedProfileId") return "Active playthrough profile";
  return conflict.path.join(" · ");
}

function formatConflictValue(branch: ProgressSyncConflict["local"], path: string[]) {
  if (!branch.exists) return "Removed";
  const value = branch.value;
  if (isRecord(value) && typeof value.complete === "boolean") {
    if (path[2] === "acknowledgedWarnings") return value.complete ? "Warning acknowledged" : "Warning not acknowledged";
    return value.complete ? "Marked complete" : "Not complete";
  }
  if (isRecord(value) && typeof value.name === "string") {
    return `“${value.name}” · ${Object.keys(value.marks ?? {}).length} marked objectives`;
  }
  if (value === null || value === undefined || value === "") return "Not set";
  if (typeof value === "string") return value;
  if (typeof value === "number" || typeof value === "boolean") return String(value);
  return "Progress record";
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
