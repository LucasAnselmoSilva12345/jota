import type { News } from "@/types/news";

/** Executa apenas no servidor (getStaticProps / getStaticPaths). */
const API_URL =
  process.env.NEWS_API_URL ??
  "https://69035749d0f10a340b23c2d5.mockapi.io/news";

const REQUEST_TIMEOUT_MS = 8000;

async function request(url: string): Promise<Response> {
  return fetch(url, {
    headers: { Accept: "application/json" },
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });
}

export async function getNews(): Promise<News[]> {
  const response = await request(API_URL);

  if (!response.ok) {
    throw new Error(`Erro ao buscar as notícias (${response.status})`);
  }

  return response.json();
}

/** Retorna `null` quando a notícia não existe (404). */
export async function getNewsById(id: string): Promise<News | null> {
  const response = await request(`${API_URL}/${encodeURIComponent(id)}`);

  if (response.status === 404) return null;

  if (!response.ok) {
    throw new Error(`Erro ao buscar a notícia (${response.status})`);
  }

  return response.json();
}
