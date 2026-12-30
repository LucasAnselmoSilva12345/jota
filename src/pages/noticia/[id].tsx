import { Seo } from "@/components/molecules/Seo";
import { NewsArticle } from "@/components/organisms/NewsArticle";
import { PageLayout } from "@/components/templates/PageLayout";
import { truncate } from "@/lib/text";
import { getNewsById } from "@/services/news.service";
import type { News } from "@/types/news";
import type { GetStaticPaths, GetStaticProps } from "next";

interface NewsPageProps {
  news: News;
}

export default function NewsPage({ news }: NewsPageProps) {
  return (
    <PageLayout>
      <Seo
        title={`${news.title} | JOTA News`}
        description={truncate(news.content, 155)}
        image={news.photo}
      />
      <NewsArticle news={news} />
    </PageLayout>
  );
}

// Páginas geradas sob demanda no primeiro acesso e cacheadas (ISR).
export const getStaticPaths: GetStaticPaths = async () => ({
  paths: [],
  fallback: "blocking",
});

export const getStaticProps: GetStaticProps<NewsPageProps> = async ({
  params,
}) => {
  const id = params?.id;
  if (typeof id !== "string") return { notFound: true };

  try {
    const news = await getNewsById(id);
    if (!news) return { notFound: true, revalidate: 60 };

    return { props: { news }, revalidate: 60 };
  } catch (error) {
    console.error(`[noticia/${id}] falha ao buscar notícia`, error);
    // Lança para o Next manter a última versão válida em cache (se existir).
    throw error;
  }
};
