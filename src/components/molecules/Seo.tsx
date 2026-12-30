import Head from "next/head";

interface SeoProps {
  title: string;
  description: string;
  image?: string;
  noIndex?: boolean;
}

export function Seo({ title, description, image, noIndex = false }: SeoProps) {
  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta property="og:type" content="website" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      {image?.startsWith("https://") && (
        <meta property="og:image" content={image} />
      )}
      {noIndex && <meta name="robots" content="noindex, nofollow" />}
    </Head>
  );
}
