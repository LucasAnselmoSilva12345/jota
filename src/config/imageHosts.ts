/** Hosts permitidos para imagens de notícias (usado pelo next.config e pelo serviço). */
export const ALLOWED_IMAGE_HOSTS = [
  "picsum.photos",
  "loremflickr.com",
] as const;

/** Imagem pública (Picsum) usada quando a foto da notícia é inválida ou não carrega. */
export const FALLBACK_PHOTO = "https://picsum.photos/id/1015/1200/800";
