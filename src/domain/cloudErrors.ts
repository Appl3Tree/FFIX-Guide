export type CloudProgressErrorCode =
  | "unavailable"
  | "permission-denied"
  | "invalid-data"
  | "too-large"
  | "revision-conflict"
  | "not-configured";

export class CloudProgressError extends Error {
  readonly code: CloudProgressErrorCode;

  constructor(message: string, code: CloudProgressErrorCode) {
    super(message);
    this.name = "CloudProgressError";
    this.code = code;
  }
}
