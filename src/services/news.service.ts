import { ALLOWED_IMAGE_HOSTS } from "@/config/imageHosts";
import type { News } from "@/types/news";

/** Executa apenas no servidor (getStaticProps / getStaticPaths). */
const DEFAULT_API_URL = "https://69035749d0f10a340b23c2d5.mockapi.io/news";
const REQUEST_TIMEOUT_MS = 8000;
const MAX_RESPONSE_BYTES = 5 * 1024 * 1024;
/** IDs aceitos na rota /noticia/[id]. */
const ID_PATTERN = /^[A-Za-z0-9_-]{1,64}$/;
/** Imagem usada quando a API devolve uma URL inválida ou de host não permitido. */
const FALLBACK_PHOTO = "https://picsum.photos/seed/jota-fallback/1200/800";

function resolveApiUrl(): string {
  const url = process.env.NEWS_API_URL ?? DEFAULT_API_URL;
  const isLocalhost = /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?\//.test(url);
  if (!url.startsWith("https://") && !isLocalhost) {
    throw new Error("NEWS_API_URL deve usar https");
  }
  return url.replace(/\/+$/, "");
}

async function request(url: string): Promise<Response> {
  return fetch(url, {
    headers: { Accept: "application/json" },
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    redirect: "error",
  });
}

async function readJson(response: Response): Promise<unknown> {
  const length = Number(response.headers.get("content-length") ?? 0);
  if (length > MAX_RESPONSE_BYTES) {
    throw new Error("Resposta da API grande demais");
  }
  return response.json();
}

function isAllowedPhoto(value: string): boolean {
  try {
    const url = new URL(value);
    return (
      url.protocol === "https:" &&
      (ALLOWED_IMAGE_HOSTS as readonly string[]).includes(url.hostname)
    );
  } catch {
    return false;
  }
}

/** Valida um item da API (dado não confiável). Retorna `null` se inválido. */
function toNews(raw: unknown): News | null {
  if (typeof raw !== "object" || raw === null) return null;
  const item = raw as Record<string, unknown>;
  const id = typeof item.id === "number" ? String(item.id) : item.id;
  if (typeof id !== "string" || !ID_PATTERN.test(id)) return null;
  if (typeof item.title !== "string" || item.title.trim() === "") return null;
  if (typeof item.content !== "string") return null;

  return {
    id,
    title: item.title,
    content: item.content,
    category: typeof item.category === "string" ? item.category : "",
    photo:
      typeof item.photo === "string" && isAllowedPhoto(item.photo)
        ? item.photo
        : FALLBACK_PHOTO,
    createdAt: typeof item.createdAt === "string" ? item.createdAt : "",
  };
}

export async function getNews(): Promise<News[]> {
  const response = await request(resolveApiUrl());
  if (!response.ok) {
    throw new Error(`Erro ao buscar as notícias (${response.status})`);
  }
  const data = await readJson(response);
  if (!Array.isArray(data)) throw new Error("Formato de resposta inválido");
  return data.map(toNews).filter((item): item is News => item !== null);
}

/** Retorna `null` quando a notícia não existe (404) ou o id é inválido. */
export async function getNewsById(id: string): Promise<News | null> {
  if (!ID_PATTERN.test(id)) return null;
  const response = await request(
    `${resolveApiUrl()}/${encodeURIComponent(id)}`
  );
  if (response.status === 404) return null;
  if (!response.ok) {
    throw new Error(`Erro ao buscar a notícia (${response.status})`);
  }
  return toNews(await readJson(response));
}
