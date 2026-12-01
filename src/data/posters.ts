import type { ImageMetadata } from 'astro';

import poster01 from '../assets/images/posters/poster-01.webp';
import poster02 from '../assets/images/posters/poster-02.webp';
import poster03 from '../assets/images/posters/poster-03.webp';
import poster04 from '../assets/images/posters/poster-04.webp';
import poster05 from '../assets/images/posters/poster-05.webp';
import poster06 from '../assets/images/posters/poster-06.webp';

/** Event posters, in the order they rotate. The first is the one from the mockup. */
export const posters: ImageMetadata[] = [
  poster03,
  poster01,
  poster02,
  poster04,
  poster05,
  poster06,
];
