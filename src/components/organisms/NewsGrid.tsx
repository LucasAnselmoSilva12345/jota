import type { News } from "@/types/news";
import { NewsCard } from "./NewsCard";

interface NewsGridProps {
  news: News[];
  headingLevel?: "h2" | "h3";
}

/** Grade mobile first: 1 coluna → 2 (sm) → 3 (lg) → 4 (xl). */
export function NewsGrid({ news, headingLevel = "h3" }: NewsGridProps) {
  return (
    <ul className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {news.map((item) => (
        <li key={item.id}>
          <NewsCard news={item} headingLevel={headingLevel} />
        </li>
      ))}
    </ul>
  );
}
