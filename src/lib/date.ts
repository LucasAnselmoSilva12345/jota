// Fuso explícito: servidor e navegador geram o mesmo texto (sem erro de hidratação).
const TIME_ZONE = "America/Sao_Paulo";

const formatters = {
  short: new Intl.DateTimeFormat("pt-BR", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: TIME_ZONE,
  }),
  long: new Intl.DateTimeFormat("pt-BR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: TIME_ZONE,
  }),
};

export type DateStyle = keyof typeof formatters;

/** Formata uma data ISO; retorna `null` se for inválida. */
export function formatDate(
  iso: string,
  style: DateStyle = "short"
): string | null {
  const date = new Date(iso);
  return Number.isNaN(date.getTime()) ? null : formatters[style].format(date);
}
