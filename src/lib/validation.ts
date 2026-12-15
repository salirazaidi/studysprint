const MAX_LENGTH = 200;

export type ValidationResult =
  | { ok: true; value: string }
  | { ok: false; error: string };

// Form values can be null or a File; treat anything that is not text as empty.
export function textOrEmpty(value: unknown): string {
  return typeof value === "string" ? value : "";
}

export function validateText(input: unknown, label = "Value"): ValidationResult {
  const value = textOrEmpty(input).trim();
  if (value === "") return { ok: false, error: `${label} is required` };
  if (value.length > MAX_LENGTH) {
    return { ok: false, error: `${label} must be ${MAX_LENGTH} characters or fewer` };
  }
  return { ok: true, value };
}
