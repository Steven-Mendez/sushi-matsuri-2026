import type { ImageMetadata } from 'astro';
import type { Locale } from '../i18n/ui';

import coupleDining from '../assets/images/gallery/couple-dining.jpg';
import friendsSharingSushi from '../assets/images/gallery/friends-sharing-sushi.jpg';
import sushiBite from '../assets/images/gallery/sushi-bite.jpg';
import sushiOverEyes from '../assets/images/gallery/sushi-over-eyes.jpg';
import sushiAssortment from '../assets/images/gallery/sushi-assortment.jpg';
import tableFromAbove from '../assets/images/gallery/table-from-above.jpg';

export interface GalleryPhoto {
  image: ImageMetadata;
  alt: Record<Locale, string>;
}

/** Each key maps to one cell of the gallery mosaic. */
export const gallery = {
  friends: {
    image: friendsSharingSushi,
    alt: { ja: 'みんなですしをとりわけるようす', es: 'Amigos compartiendo sushi en la mesa' },
  },
  eyes: {
    image: sushiOverEyes,
    alt: {
      ja: 'すしを目にあててわらう女の人',
      es: 'Mujer sonriendo con dos piezas de sushi sobre los ojos',
    },
  },
  bite: {
    image: sushiBite,
    alt: { ja: 'はしですしをたべるようす', es: 'Persona comiendo un rollo de sushi con palillos' },
  },
  couple: {
    image: coupleDining,
    alt: { ja: 'すしをたのしむふたり', es: 'Dos personas disfrutando sushi' },
  },
  table: {
    image: tableFromAbove,
    alt: { ja: 'うえから見たすしのテーブル', es: 'Mesa con sushi vista desde arriba' },
  },
  tray: {
    image: sushiAssortment,
    alt: { ja: 'いろいろなすしのもりあわせ', es: 'Piezas de sushi variado de cerca' },
  },
} satisfies Record<string, GalleryPhoto>;
