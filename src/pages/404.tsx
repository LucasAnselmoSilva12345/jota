import { ButtonLink } from "@/components/atoms/ButtonLink";
import { Seo } from "@/components/molecules/Seo";
import { PageLayout } from "@/components/templates/PageLayout";

export default function NotFound() {
  return (
    <PageLayout>
      <Seo
        title="Página não encontrada | JOTA News"
        description="A página que você procura não existe."
        noIndex
      />
      <section className="mx-auto flex max-w-xl flex-col items-center gap-5 py-16 text-center">
        <p
          aria-hidden="true"
          className="font-serif text-8xl font-bold text-brand"
        >
          404
        </p>
        <h1 className="font-serif text-3xl font-bold text-ink">
          Notícia não encontrada
        </h1>
        <p className="text-lg text-neutral-600">
          O conteúdo que você procura não existe ou foi removido.
        </p>
        <ButtonLink href="/">Voltar para a página inicial</ButtonLink>
      </section>
    </PageLayout>
  );
}
