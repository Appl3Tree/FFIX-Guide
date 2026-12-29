import { useCallback, useSyncExternalStore } from "react";
import {
  companionStore,
  DEFAULT_COMPANION_STATE,
  type CompanionState,
  type PlaystyleMode,
} from "../lib/companionStore.ts";

export interface UseCompanionResult {
  state: Readonly<CompanionState>;
  setPlaystyle: (playstyle: PlaystyleMode) => void;
  setFocusMode: (focusMode: boolean) => void;
  toggleFocusMode: () => void;
  publishTelemetry: (telemetry: { currentLabel?: string | null; nextCutoff?: string | null }) => void;
}

export function useCompanion(): UseCompanionResult {
  const state = useSyncExternalStore(
    companionStore.subscribe,
    companionStore.getSnapshot,
    () => DEFAULT_COMPANION_STATE,
  );

  const setPlaystyle = useCallback((playstyle: PlaystyleMode) => {
    companionStore.update({ playstyle });
  }, []);

  const setFocusMode = useCallback((focusMode: boolean) => {
    companionStore.update({ focusMode });
  }, []);

  const toggleFocusMode = useCallback(() => {
    companionStore.update({ focusMode: !companionStore.getSnapshot().focusMode });
  }, []);

  const publishTelemetry = useCallback((telemetry: { currentLabel?: string | null; nextCutoff?: string | null }) => {
    companionStore.update(telemetry);
  }, []);

  return {
    state,
    setPlaystyle,
    setFocusMode,
    toggleFocusMode,
    publishTelemetry,
  };
}
