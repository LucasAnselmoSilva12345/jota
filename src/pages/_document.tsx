import { Head, Html, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="pt-BR">
      <Head>
        <meta name="theme-color" content="#ffffff" />
      </Head>
      <body className="bg-white text-neutral-900 antialiased">
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
