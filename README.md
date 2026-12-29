# JOTA News

Portal de notícias em Next.js (Pages Router), React 19, Tailwind CSS 4 e Zustand.

## Scripts

| Comando             | O que faz                          |
| ------------------- | ---------------------------------- |
| `npm run dev`       | Servidor de desenvolvimento        |
| `npm run build`     | Build de produção                  |
| `npm run lint`      | ESLint                             |
| `npm run typecheck` | Checagem de tipos (`tsc --noEmit`) |
| `npm test`          | Testes unitários (Jest + RTL)      |
| `npm run test:e2e`  | Testes end-to-end (Playwright)     |

Variável de ambiente opcional: `NEWS_API_URL` (padrão: endpoint do mockapi.io).

## Estrutura (Atomic Design)

```
src/
├── components/
│   ├── atoms/       Button, ButtonLink, Logo, SkipLink, Alert, Kicker, PublishedDate
│   ├── molecules/   FavoriteButton, NewsMedia, AuthActions, Seo, EmptyState, SectionHeading, BackLink
│   ├── organisms/   Header, Footer, NewsCard, FeaturedNews, NewsGrid, NewsArticle
│   └── templates/   PageLayout (skip link + header + <main> + footer)
├── lib/             Utilitários puros (truncate, toKicker, toParagraphs, readingTime, formatDate)
├── pages/           Rotas: /, /admin, /noticia/[id], 404
├── services/        Acesso à API (executa só no servidor)
├── store/           Zustand (sessão simulada + favoritos)
├── styles/
└── types/
```

Regra de dependência: cada nível só importa níveis abaixo dele. Páginas compõem templates e organisms e cuidam da busca de dados.

## Design system

Tokens em `src/styles/globals.css` (`@theme` do Tailwind 4):

| Token          | Valor          | Uso                                                       |
| -------------- | -------------- | --------------------------------------------------------- |
| `brand`        | `#F05841`      | Coral do logo. Só acentos (fios, ícones); 3,2:1 no branco |
| `brand-strong` | `#B4321E`      | Texto, chapéus e botões (6,1:1, AA)                       |
| `brand-deep`   | `#8F2615`      | Hover do botão primário                                   |
| `ink`          | `#141414`      | Títulos e rodapé                                          |
| `font-serif`   | Source Serif 4 | Títulos e corpo do artigo                                 |
| `font-sans`    | Inter          | Interface, chapéus, metadados                             |

Fontes via `next/font` (self-hosted, sem layout shift).

Padrões editoriais:

- **Home:** manchete (2/3) + 3 destaques em lista lateral, seguidos de "Últimas notícias" em grade 1 → 2 → 3 → 4 colunas.
- **Card:** chapéu, título serifado, linha fina e data. O card inteiro é clicável (stretched link no título), com um único link por notícia.
- **Artigo:** coluna de leitura de ~70 caracteres, capitular no primeiro parágrafo, data completa e tempo de leitura, botão "Favoritar" junto aos metadados.
- **Chapéu:** a API devolve `category` como frase longa; exibimos as 2 primeiras palavras (`toKicker`).

## Estratégia de renderização

| Rota            | Estratégia                                      | Motivo                                   |
| --------------- | ----------------------------------------------- | ---------------------------------------- |
| `/`             | `getStaticProps` + ISR (60s)                    | Lista pública, cacheável                 |
| `/noticia/[id]` | `getStaticPaths` (`fallback: 'blocking'`) + ISR | Gerada no 1º acesso e cacheada; 404 real |
| `/admin`        | `getStaticProps` + guarda no cliente            | Área simulada, `noindex`                 |

- Em caso de erro na API, a home e o admin revalidam em 10s para se recuperar rápido.
- `/noticia/[id]` retorna `notFound` (HTTP 404) quando a notícia não existe e mantém a última versão em cache se a API falhar.

## Estado (Zustand)

`store/auth.store.ts` usa o middleware `persist` com `skipHydration`. O hook `useAuthSync` (em `_app.tsx`) lê o `localStorage` depois da montagem, o que:

- evita divergência de hidratação entre o HTML estático e o cliente;
- só redireciona de `/admin` depois de saber se há sessão (antes, recarregar `/admin` logado mandava para a home);
- sincroniza sessão e favoritos entre abas.

Favoritos são guardados como `string[]` (mesmo tipo do `id` da API).

## Acessibilidade e mobile first

- `lang="pt-BR"`, link "Pular para o conteúdo", `<main>` único por página, hierarquia de headings.
- Alvos de toque com no mínimo 44×44 px; foco visível; respeita `prefers-reduced-motion`.
- Botão de favoritar com `aria-pressed` e nome que inclui o título da notícia.
- Links "Ver notícia" com texto oculto que identifica a notícia.
- Imagens das notícias são decorativas (`alt=""`), já que o título vem logo abaixo.
- Contraste AA: o coral da marca só aparece como acento; texto e botões usam `brand-strong`.
- Datas em fuso fixo (`America/Sao_Paulo`) para o servidor e o navegador gerarem o mesmo texto.
- Grid parte de 1 coluna e cresce com `sm:`/`lg:`.

## Desempenho

- Logo servida localmente (`/public/img/jotalogo.svg`) com `priority`.
- Apenas a primeira imagem da grade e a imagem do artigo usam `priority` (LCP).
- `sizes` ajustado ao layout real; formatos AVIF/WebP habilitados.
- Seletores granulares do Zustand para evitar re-renderizações.
- Timeout de 8s nas requisições à API.
