import { formatDate, type DateStyle } from "@/lib/date";

interface PublishedDateProps {
  iso: string;
  style?: DateStyle;
  className?: string;
}

export function PublishedDate({
  iso,
  style = "short",
  className = "text-xs text-neutral-600",
}: PublishedDateProps) {
  const label = formatDate(iso, style);
  if (!label) return null;

  return (
    <time dateTime={iso} className={className}>
      {label}
    </time>
  );
}
