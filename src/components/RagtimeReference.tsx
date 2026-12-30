import { RagtimeInlineTracker, type RagtimeInlineTrackerProps } from "./RagtimeInlineTracker";

export function RagtimeReference(props: Omit<RagtimeInlineTrackerProps, "mode" | "windowHint">) {
  return <RagtimeInlineTracker {...props} mode="reference" />;
}
