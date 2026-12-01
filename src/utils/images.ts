import type { ImageMetadata } from 'astro';

/**
 * Anchos para `srcset` sin pasar nunca del tamaño real de la imagen:
 * se descartan los candidatos más grandes que el original y se agrega el original.
 */
export function responsiveWidths(image: ImageMetadata, candidates: number[]): number[] {
  return [...candidates.filter((width) => width < image.width), image.width];
}
