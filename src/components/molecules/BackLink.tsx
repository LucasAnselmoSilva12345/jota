import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export function BackLink({ href = '/', label = 'Voltar para a página inicial' }) {
  return (
    <Link
      href={href}
      className="group inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-neutral-700 hover:text-brand-strong"
    >
      <ArrowLeft
        aria-hidden="true"
        className="size-4 motion-safe:transition-transform group-hover:-translate-x-0.5"
      />
      {label}
    </Link>
  );
}
