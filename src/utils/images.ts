import type { ImageMetadata } from 'astro';

/**
 * Widths for `srcset` that never exceed the real size of the image:
 * candidates larger than the original are dropped and the original is added.
 */
export function responsiveWidths(image: ImageMetadata, candidates: number[]): number[] {
  return [...candidates.filter((width) => width < image.width), image.width];
}
