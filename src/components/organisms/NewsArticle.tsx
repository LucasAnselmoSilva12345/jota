import { Clock } from "lucide-react";
import { readingTime, toParagraphs } from "@/lib/text";
import type { News } from "@/types/news";
import { Kicker } from "../atoms/Kicker";
import { PublishedDate } from "../atoms/PublishedDate";
import { BackLink } from "../molecules/BackLink";
import { FavoriteButton } from "../molecules/FavoriteButton";
import { NewsMedia } from "../molecules/NewsMedia";

const DROP_CAP =
  "first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-serif first-letter:text-6xl first-letter:font-bold first-letter:leading-[0.8] first-letter:text-brand-strong";

export function NewsArticle({ news }: { news: News }) {
  const paragraphs = toParagraphs(news.content);
  const minutes = readingTime(news.content);

  return (
    <article className="mx-auto max-w-3xl" data-testid="news-article">
      <BackLink />

      <header className="mt-4 space-y-4">
        <Kicker category={news.category} />
        <h1 className="text-balance font-serif text-3xl font-bold leading-tight text-ink md:text-5xl">
          {news.title}
        </h1>

        <div className="flex flex-wrap items-center justify-between gap-3 border-y border-neutral-200 py-3">
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-neutral-600">
            <span>
              Publicado em{" "}
              <PublishedDate iso={news.createdAt} style="long" className="" />
            </span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1">
              <Clock aria-hidden="true" className="size-4" />
              {minutes} min de leitura
            </span>
          </p>
          <FavoriteButton
            newsId={news.id}
            newsTitle={news.title}
            variant="inline"
          />
        </div>
      </header>

      <figure className="mt-6">
        <NewsMedia
          news={news}
          sizes="(min-width: 768px) 768px, 100vw"
          aspect="aspect-video"
          showFavorite={false}
          priority
        />
      </figure>

      <div className="mt-8 space-y-6 font-serif text-lg leading-8 text-neutral-800 md:text-xl md:leading-9">
        {paragraphs.map((paragraph, index) => (
          <p key={index} className={index === 0 ? DROP_CAP : undefined}>
            {paragraph}
          </p>
        ))}
      </div>
    </article>
  );
}
