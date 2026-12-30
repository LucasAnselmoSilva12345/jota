export type ButtonVariant = "primary" | "outline" | "ghost";

const base =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-4 text-sm font-semibold transition-colors disabled:opacity-50";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-brand-strong text-white hover:bg-brand-deep",
  outline:
    "border border-neutral-300 bg-white text-ink hover:border-ink hover:bg-neutral-50",
  ghost: "text-neutral-700 hover:bg-neutral-100 hover:text-ink",
};

export function buttonClasses(variant: ButtonVariant = "primary", extra = "") {
  return `${base} ${variants[variant]} ${extra}`.trim();
}
