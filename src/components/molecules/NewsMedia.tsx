import Image from "next/image";
import { useState } from "react";
import { FALLBACK_PHOTO } from "@/config/imageHosts";
import type { News } from "@/types/news";
import { FavoriteButton } from "./FavoriteButton";

interface NewsMediaProps {
  news: Pick<News, "id" | "title" | "photo">;
  sizes: string;
  priority?: boolean;
  /** Classe de proporção, ex.: `aspect-video`. */
  aspect?: string;
  showFavorite?: boolean;
}

/** Imagem da notícia (decorativa: o título já descreve o conteúdo). */
export function NewsMedia({
  news,
  sizes,
  priority = false,
  aspect = "aspect-[3/2]",
  showFavorite = true,
}: NewsMediaProps) {
  // Guarda qual foto falhou; se a `photo` mudar, tenta a nova normalmente.
  const [failedPhoto, setFailedPhoto] = useState<string | null>(null);
  const src = failedPhoto === news.photo ? FALLBACK_PHOTO : news.photo;

  return (
    <div
      className={`relative w-full overflow-hidden rounded-lg bg-neutral-200 ${aspect}`}
    >
      <Image
        src={src}
        alt=""
        fill
        sizes={sizes}
        priority={priority}
        onError={() => {
          if (src !== FALLBACK_PHOTO) setFailedPhoto(news.photo);
        }}
        className="object-cover motion-safe:transition-transform motion-safe:duration-500 group-hover:scale-[1.03]"
      />
      {showFavorite && (
        <FavoriteButton newsId={news.id} newsTitle={news.title} />
      )}
    </div>
  );
}
