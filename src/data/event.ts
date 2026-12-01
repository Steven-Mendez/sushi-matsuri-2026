/** Contact details shown in the footer. */
export const contact = {
  instagram: '@SUSHIMATSURINIC',
  email: 'sushimatsurinic@gmail.com',
};

/** The festival itself, as published to search engines (structured data in the page head). */
export const event = {
  name: { ja: '寿司祭り 2026', es: 'Sushi Matsuri 2026' },
  /** Local time in Nicaragua (UTC−6). */
  startDate: '2026-12-06T09:00:00-06:00',
  venue: { ja: 'ブルーノ・マルティネス学校', es: 'Escuela Bruno Martínez' },
  country: 'NI',
} as const;
