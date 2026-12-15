const MAX_LENGTH = 200;

export type ValidationResult =
  | { ok: true; value: string }
  | { ok: false; error: string };

export function validateText(input: unknown, label = "Value"): ValidationResult {
  const value = typeof input === "string" ? input.trim() : "";
  if (value === "") return { ok: false, error: `${label} is required` };
  if (value.length > MAX_LENGTH) {
    return { ok: false, error: `${label} must be ${MAX_LENGTH} characters or fewer` };
  }
  return { ok: true, value };
}
