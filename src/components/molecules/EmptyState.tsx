import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  children?: ReactNode;
  action?: ReactNode;
}

export function EmptyState({
  icon: Icon,
  title,
  children,
  action,
}: EmptyStateProps) {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center gap-4 rounded-xl border border-dashed border-neutral-300 px-6 py-12 text-center">
      <span className="inline-flex size-14 items-center justify-center rounded-full bg-neutral-100 text-brand-strong">
        <Icon aria-hidden="true" className="size-7" />
      </span>
      <p className="font-serif text-xl font-bold text-ink">{title}</p>
      {children && <p className="text-neutral-600">{children}</p>}
      {action}
    </div>
  );
}
