import type { ImageMetadata } from 'astro';
import type { Locale } from '../i18n/ui';

import californiaRoll from '../assets/images/menu/california-roll.webp';
import maki from '../assets/images/menu/maki.webp';
import salmonNigiri from '../assets/images/menu/salmon-nigiri.webp';
import tunaNigiri from '../assets/images/menu/tuna-nigiri.webp';
import uramaki from '../assets/images/menu/uramaki.webp';

export interface MenuItem {
  id: string;
  image: ImageMetadata;
  /** Ancho de la imagen sobre la tarjeta, en px de la maqueta de escritorio. */
  imageWidth: number;
  /** Precio en yenes. */
  price: number;
  pieces: number;
  name: Record<Locale, string>;
  ingredients: Record<Locale, string[]>;
}

export const menu: MenuItem[] = [
  {
    id: 'maki',
    image: maki,
    imageWidth: 261,
    price: 500,
    pieces: 6,
    name: { ja: 'まきずし', es: 'Makizushi' },
    ingredients: {
      ja: ['サーモン', 'アボカド', 'ごはん', 'のり'],
      es: ['Salmón', 'aguacate', 'arroz', 'alga nori'],
    },
  },
  {
    id: 'salmon-nigiri',
    image: salmonNigiri,
    imageWidth: 365,
    price: 300,
    pieces: 2,
    name: { ja: 'サーモンにぎり', es: 'Nigiri de salmón' },
    ingredients: {
      ja: ['サーモン', 'すしめし'],
      es: ['Salmón', 'arroz de sushi'],
    },
  },
  {
    id: 'uramaki',
    image: uramaki,
    imageWidth: 290,
    price: 700,
    pieces: 8,
    name: { ja: 'うらまき', es: 'Uramaki' },
    ingredients: {
      ja: ['サーモン', 'きゅうり', 'アボカド', 'ごはん', 'のり', 'ごま'],
      es: ['Salmón', 'pepino', 'aguacate', 'arroz', 'alga nori', 'sésamo'],
    },
  },
  {
    id: 'tuna-nigiri',
    image: tunaNigiri,
    imageWidth: 350,
    price: 350,
    pieces: 2,
    name: { ja: 'まぐろにぎり', es: 'Nigiri de atún' },
    ingredients: {
      ja: ['まぐろ', 'すしめし'],
      es: ['Atún', 'arroz de sushi'],
    },
  },
  {
    id: 'california-roll',
    image: californiaRoll,
    imageWidth: 270,
    price: 800,
    pieces: 8,
    name: { ja: 'カリフォルニアロール', es: 'California roll' },
    ingredients: {
      ja: ['カニカマ', 'アボカド', 'きゅうり', 'すしめし', 'のり'],
      es: ['Kanikama', 'aguacate', 'pepino', 'arroz de sushi', 'alga nori'],
    },
  },
];
