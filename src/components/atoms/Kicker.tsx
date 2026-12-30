import { toKicker } from '@/lib/text';

/** "Chapéu" editorial exibido acima do título. */
export function Kicker({ category }: { category: string }) {
  return (
    <span className="block text-xs font-bold uppercase tracking-wider text-brand-strong">
      {toKicker(category)}
    </span>
  );
}
