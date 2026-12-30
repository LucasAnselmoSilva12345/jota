/** Corta o texto em `max` caracteres sem partir palavras. */
export function truncate(text: string, max: number): string {
  if (text.length <= max) return text;

  const cut = text.slice(0, max);
  const lastSpace = cut.lastIndexOf(" ");
  const safe = lastSpace > max * 0.6 ? cut.slice(0, lastSpace) : cut;

  return `${safe.trimEnd()}…`;
}

/** Quebra o conteúdo em parágrafos (a API separa por `\n`). */
export function toParagraphs(text: string): string[] {
  return text
    .split(/\n+/)
    .map((p) => p.trim())
    .filter(Boolean);
}

/**
 * A API devolve `category` como uma frase longa. Para o "chapéu" da notícia
 * usamos apenas as primeiras palavras.
 */
export function toKicker(category: string, words = 2): string {
  return category
    .split(/\s+/)
    .slice(0, words)
    .join(" ")
    .replace(/[.,;:!?]+$/, "");
}

const WORDS_PER_MINUTE = 200;

export function readingTime(text: string): number {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}
