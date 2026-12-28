const IMAGE_WIDTHS: Record<string, number[]> = {
  '/images/closing-dusk.webp': [640, 960, 1376],
  '/images/corridor-karjat.webp': [640, 960, 1376],
  '/images/corridor-pali.webp': [640, 960, 1376],
  '/images/engineering-planning.webp': [640, 960, 1200],
  '/images/hero-estate.webp': [640, 960, 1376],
  '/images/lifestyle-garden.webp': [640, 896],
  '/images/modern-retreat.webp': [640, 960, 1200],
  '/images/property-farm-plot.webp': [640, 960, 1376],
  '/images/property-pool-villa.webp': [640, 960, 1376],
  '/images/service-construction.webp': [640, 960, 1200],
  '/images/services-hero.webp': [640, 960, 1376],
};

export function responsiveImgProps(
  src: string,
  sizes: string,
): { srcSet?: string; sizes?: string } {
  const widths = IMAGE_WIDTHS[src];
  if (!widths) return {};
  const maxWidth = widths[widths.length - 1];
  const base = src.slice(0, -5);
  const srcSet = widths
    .map((w) => `${w === maxWidth ? src : `${base}-${w}w.webp`} ${w}w`)
    .join(', ');
  return { srcSet, sizes };
}
