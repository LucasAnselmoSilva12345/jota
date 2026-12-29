import { Alert } from "@/components/atoms/Alert";
import { ButtonLink } from "@/components/atoms/ButtonLink";
import { EmptyState } from "@/components/molecules/EmptyState";
import { Seo } from "@/components/molecules/Seo";
import { NewsGrid } from "@/components/organisms/NewsGrid";
import { PageLayout } from "@/components/templates/PageLayout";
import { getNews } from "@/services/news.service";
import { useAuthStore } from "@/store/auth.store";
import type { News } from "@/types/news";
import { Heart } from "lucide-react";
import type { GetStaticProps } from "next";
import { useRouter } from "next/router";
import { useEffect, useMemo } from "react";

interface AdminProps {
  news: News[];
  hasError: boolean;
}

export default function Admin({ news, hasError }: AdminProps) {
  const router = useRouter();
  const hydrated = useAuthStore((s) => s.hydrated);
  const isLogged = useAuthStore((s) => s.token !== null);
  const favorites = useAuthStore((s) => s.favorites);

  // Só decide o redirecionamento depois de ler o localStorage.
  useEffect(() => {
    if (hydrated && !isLogged) router.replace("/");
  }, [hydrated, isLogged, router]);

  const favoriteNews = useMemo(
    () => news.filter((item) => favorites.includes(item.id)),
    [news, favorites]
  );

  const ready = hydrated && isLogged;
  const count = favoriteNews.length;

  return (
    <PageLayout>
      <Seo
        title="Favoritos | JOTA News"
        description="Suas notícias favoritas no JOTA News"
        noIndex
      />
      {/* Header e footer aparecem já; o conteúdo só depois de confirmar a sessão. */}
      {!ready && (
        <p role="status" className="py-16 text-center text-neutral-600">
          {hydrated ? "Redirecionando…" : "Verificando sessão…"}
        </p>
      )}
      {ready && (
        <section aria-labelledby="favoritos-titulo">
          <div className="mb-8 border-b border-neutral-200 pb-6">
            <h1
              id="favoritos-titulo"
              className="font-serif text-3xl font-bold text-ink md:text-4xl"
            >
              Suas notícias favoritas
            </h1>
            {!hasError && count > 0 && (
              <p className="mt-2 text-neutral-600">
                {count === 1 ? "1 notícia salva" : `${count} notícias salvas`}
              </p>
            )}
          </div>

          {hasError ? (
            <Alert>
              Erro ao carregar as notícias. Tente novamente mais tarde.
            </Alert>
          ) : count === 0 ? (
            <EmptyState
              icon={Heart}
              title="Nenhuma notícia favoritada ainda"
              action={<ButtonLink href="/">Explorar notícias</ButtonLink>}
            >
              Toque no coração de uma notícia para salvá-la e ler depois.
            </EmptyState>
          ) : (
            <NewsGrid news={favoriteNews} headingLevel="h2" />
          )}
        </section>
      )}
    </PageLayout>
  );
}

export const getStaticProps: GetStaticProps<AdminProps> = async () => {
  try {
    return {
      props: { news: await getNews(), hasError: false },
      revalidate: 60,
    };
  } catch (error) {
    console.error("[admin] falha ao buscar notícias", error);
    return { props: { news: [], hasError: true }, revalidate: 10 };
  }
};
