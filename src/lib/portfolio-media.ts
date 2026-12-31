// Contextual, AI-generated covers. Keep the original project artwork available on case-study pages
// and respect any user-supplied custom cover image rather than replacing it.
const PHOTO_COVERS: Record<string, string> = {
  "/images/proj-attendify.svg": "/images/proj-attendify.webp",
  "/images/proj-space-ladder.svg": "/images/proj-space-ladder.webp",
  "/images/proj-aashima-erp.svg": "/images/proj-aashima-erp.webp",
  "/images/proj-beemer.svg": "/images/proj-beemer.webp",
  "/images/proj-legal-nlp.svg": "/images/proj-legal-nlp.webp",
  "/images/proj-accident-ml.svg": "/images/proj-accident-ml.webp",
  "/images/proj-house-ml.svg": "/images/proj-house-ml.webp",
};

export const portfolioCover = (image: string) => PHOTO_COVERS[image] ?? image;
export const hasIllustrativeCover = (image: string) => Boolean(PHOTO_COVERS[image]);
