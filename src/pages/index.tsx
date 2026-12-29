import { Alert } from "@/components/atoms/Alert";
import { EmptyState } from "@/components/molecules/EmptyState";
import { SectionHeading } from "@/components/molecules/SectionHeading";
import { Seo } from "@/components/molecules/Seo";
import { FeaturedNews } from "@/components/organisms/FeaturedNews";
import { NewsGrid } from "@/components/organisms/NewsGrid";
import { PageLayout } from "@/components/templates/PageLayout";
import { getNews } from "@/services/news.service";
import type { News } from "@/types/news";
import { Newspaper } from "lucide-react";
import type { GetStaticProps } from "next";

const REVALIDATE_SECONDS = 60;
/** Manchete + 3 destaques laterais. */
const FEATURED_COUNT = 4;

interface HomeProps {
  news: News[];
  hasError: boolean;
}

export default function Home({ news, hasError }: HomeProps) {
  const featured = news.slice(0, FEATURED_COUNT);
  const latest = news.slice(FEATURED_COUNT);

  return (
    <PageLayout>
      <Seo
        title="JOTA News"
        description="Portal de notícias do teste técnico"
      />
      <h1 className="sr-only">JOTA News: principais notícias</h1>

      {hasError ? (
        <Alert>Erro ao carregar as notícias. Tente novamente mais tarde.</Alert>
      ) : news.length === 0 ? (
        <EmptyState icon={Newspaper} title="Nenhuma notícia disponível">
          Volte em alguns minutos para ver as novidades.
        </EmptyState>
      ) : (
        <>
          <FeaturedNews news={featured} />
          {latest.length > 0 && (
            <section aria-labelledby="ultimas">
              <SectionHeading id="ultimas">Últimas notícias</SectionHeading>
              <NewsGrid news={latest} />
            </section>
          )}
        </>
      )}
    </PageLayout>
  );
}

export const getStaticProps: GetStaticProps<HomeProps> = async () => {
  try {
    const news = await getNews();
    return { props: { news, hasError: false }, revalidate: REVALIDATE_SECONDS };
  } catch (error) {
    console.error("[home] falha ao buscar notícias", error);
    // Revalida rápido para se recuperar assim que a API voltar.
    return { props: { news: [], hasError: true }, revalidate: 10 };
  }
};
