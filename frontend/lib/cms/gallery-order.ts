type GalleryOrderItem = {
  id?: string;
  featured?: boolean;
};

function isFeatured(slide: GalleryOrderItem) {
  return slide.featured === true;
}

export function orderGallerySlides<T extends GalleryOrderItem>(slides: T[]): T[] {
  const featuredIndex = slides.findIndex(isFeatured);
  if (featuredIndex <= 0) return slides;
  return [...slides.slice(featuredIndex), ...slides.slice(0, featuredIndex)];
}

export function markGalleryFeatured<T extends GalleryOrderItem & { id: string }>(
  cards: T[],
  id: string,
): T[] {
  return cards.map((card) => {
    const next = { ...card };
    if (next.id === id) {
      next.featured = true;
      return next;
    }
    delete next.featured;
    return next;
  });
}

export function galleryOpenerId<T extends GalleryOrderItem & { id: string }>(
  cards: T[],
): string | undefined {
  return cards.find(isFeatured)?.id ?? cards[0]?.id;
}
