import Link from "next/link";
import { truncate } from "@/lib/text";
import type { News } from "@/types/news";
import { Kicker } from "../atoms/Kicker";
import { PublishedDate } from "../atoms/PublishedDate";
import { NewsMedia } from "../molecules/NewsMedia";

export type NewsCardVariant = "lead" | "compact" | "default";

interface NewsCardProps {
  news: News;
  variant?: NewsCardVariant;
  /** Nível do título conforme a hierarquia da página. */
  headingLevel?: "h2" | "h3";
  /** Marque o primeiro card visível para otimizar o LCP. */
  priority?: boolean;
  sizes?: string;
}

const config = {
  lead: {
    article: "flex flex-col gap-4",
    aspect: "aspect-video",
    sizes: "(min-width: 1024px) 66vw, 100vw",
    title:
      "font-serif text-3xl font-bold leading-tight md:text-4xl lg:text-[2.75rem]",
    excerpt: 240,
    excerptClass: "text-lg leading-relaxed text-neutral-700",
  },
  default: {
    article: "flex flex-col gap-3",
    aspect: "aspect-[3/2]",
    sizes: "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw",
    title: "font-serif text-xl font-bold leading-snug",
    excerpt: 110,
    excerptClass: "line-clamp-3 text-sm leading-relaxed text-neutral-600",
  },
  compact: {
    article: "flex flex-row-reverse items-start gap-4",
    aspect: "aspect-square",
    sizes: "112px",
    title: "font-serif text-lg font-bold leading-snug",
    excerpt: 0,
    excerptClass: "",
  },
} as const;

/**
 * Card de notícia. O card inteiro é clicável via "stretched link" no título,
 * mantendo um único link por notícia para leitores de tela. O botão de
 * favoritar fica acima (z-10) e continua clicável.
 */
export function NewsCard({
  news,
  variant = "default",
  headingLevel: Heading = "h3",
  priority = false,
  sizes,
}: NewsCardProps) {
  const c = config[variant];

  return (
    <article className={`group relative ${c.article}`} data-testid="news-card">
      <div className={variant === "compact" ? "w-28 shrink-0" : undefined}>
        <NewsMedia
          news={news}
          sizes={sizes ?? c.sizes}
          priority={priority}
          aspect={c.aspect}
          showFavorite={variant !== "compact"}
        />
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <Kicker category={news.category} />
        <Heading className={`text-ink ${c.title}`}>
          <Link
            href={`/noticia/${news.id}`}
            className="decoration-brand decoration-2 underline-offset-4 after:absolute after:inset-0 after:rounded-lg group-hover:underline focus-visible:outline-none focus-visible:after:outline-3 focus-visible:after:outline-offset-4 focus-visible:after:outline-brand-strong"
          >
            {news.title}
          </Link>
        </Heading>
        {c.excerpt > 0 && (
          <p className={c.excerptClass}>{truncate(news.content, c.excerpt)}</p>
        )}
        <PublishedDate iso={news.createdAt} />
      </div>
    </article>
  );
}
