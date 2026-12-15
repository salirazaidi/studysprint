type ButtonVariant = "primary" | "secondary" | "danger" | "quiet";

const base =
  "inline-flex items-center justify-center font-medium transition-colors disabled:opacity-50";

const variants: Record<ButtonVariant, string> = {
  primary: "min-h-12 rounded-xl bg-accent px-5 text-white hover:bg-accent-dark",
  secondary: "min-h-12 rounded-xl border-2 border-ink px-5 text-ink hover:bg-ink/5",
  danger: "min-h-12 rounded-xl border border-danger px-5 text-danger hover:bg-danger/5",
  quiet: "min-h-11 px-1 text-sm text-muted underline-offset-4 hover:text-ink hover:underline",
};

export function buttonStyles(variant: ButtonVariant = "primary"): string {
  return `${base} ${variants[variant]}`;
}

export const fieldStyles =
  "min-h-12 w-full rounded-xl border border-line bg-card px-4 text-base";

export const labelStyles = "text-sm font-medium text-ink";

export const errorStyles = "min-h-5 text-sm text-danger";

export const pageStyles = "mx-auto flex w-full max-w-xl flex-1 flex-col gap-8 px-5 py-8";
