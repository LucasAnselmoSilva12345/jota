import { Heart } from "lucide-react";
import { useAuthStore } from "@/store/auth.store";

interface FavoriteButtonProps {
  newsId: string;
  newsTitle: string;
  /** `overlay`: ícone sobre a imagem. `inline`: botão com texto. */
  variant?: "overlay" | "inline";
}

const styles = {
  overlay:
    "absolute right-2 top-2 z-10 inline-flex size-11 items-center justify-center rounded-full bg-white/90 text-ink shadow-sm backdrop-blur transition hover:bg-white hover:scale-105",
  inline:
    "inline-flex min-h-11 items-center gap-2 rounded-full border border-neutral-300 px-4 text-sm font-semibold text-ink transition-colors hover:border-ink aria-pressed:border-brand-strong aria-pressed:text-brand-strong",
};

/** Só aparece para usuários autenticados. */
export function FavoriteButton({
  newsId,
  newsTitle,
  variant = "overlay",
}: FavoriteButtonProps) {
  const isLogged = useAuthStore((s) => s.token !== null);
  const isFavorited = useAuthStore((s) => s.favorites.includes(newsId));
  const toggleFavorite = useAuthStore((s) => s.toggleFavorite);

  if (!isLogged) return null;

  return (
    <button
      type="button"
      aria-pressed={isFavorited}
      aria-label={variant === "overlay" ? `Favoritar: ${newsTitle}` : undefined}
      onClick={() => toggleFavorite(newsId)}
      className={styles[variant]}
    >
      <Heart
        aria-hidden="true"
        className={`size-5 transition-colors ${
          isFavorited ? "fill-brand text-brand" : ""
        }`}
      />
      {/* Texto fixo: o estado é anunciado por aria-pressed (evita "Favoritado, pressionado"). */}
      {variant === "inline" && "Favoritar"}
    </button>
  );
}
