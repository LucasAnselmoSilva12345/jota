import type { News } from '@/types/news';
import { NewsCard } from './NewsCard';

interface FeaturedNewsProps {
  /** A primeira notícia vira manchete; as demais vão para a coluna lateral. */
  news: News[];
}

export function FeaturedNews({ news }: FeaturedNewsProps) {
  const [lead, ...secondary] = news;
  if (!lead) return null;

  return (
    <section aria-labelledby="destaques" className="mb-12 md:mb-16">
      <h2 id="destaques" className="sr-only">
        Destaques
      </h2>
      <div className="grid gap-8 lg:grid-cols-3 lg:gap-10">
        <div className="lg:col-span-2">
          <NewsCard news={lead} variant="lead" priority />
        </div>

        {secondary.length > 0 && (
          <ul className="divide-y divide-neutral-200 border-t border-neutral-200 lg:border-l lg:border-t-0 lg:pl-10">
            {secondary.map((item) => (
              <li key={item.id} className="py-5 first:pt-5 lg:first:pt-0">
                <NewsCard news={item} variant="compact" />
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
