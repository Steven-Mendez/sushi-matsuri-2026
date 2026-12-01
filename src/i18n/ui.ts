export const defaultLocale = 'ja';
export const locales = ['ja', 'es'] as const;

export type Locale = (typeof locales)[number];

/** Name of each language, as shown in the switcher. */
export const localeNames: Record<Locale, string> = {
  ja: '日本語',
  es: 'Español',
};

// UI strings per language. `ja` defines the available keys.
export const ui = {
  ja: {
    'site.title': '寿司祭り 2026 | Sushi Matsuri',
    'site.description':
      '寿司祭り 2026。12月6日(日) 9:00〜、ブルーノ・マルティネス学校にて。寿司の試食、寿司作り体験教室、寿司コンテスト。入場無料。',
    'nav.language': '言語',
    'nav.sections': 'ページないメニュー',
    'nav.open': 'メニューをひらく',
    'nav.story': 'ストーリー',
    'nav.menu': 'すし',
    'nav.gallery': 'ギャラリー',
    'nav.reservation': 'よやく',
    'hero.title': '寿司祭り',
    'hero.cta': 'もっとくわしく',
    'story.title': '私たちのストーリー',
    'story.body':
      'すしまつりは、すしがだいすきな人たちからうまれました。すしは日本をだいひょうするりょうりです。わたしたちは、すしのおいしさと日本のぶんかをみんなにつたえたいです。みんなですしをたべたり、つくったりして、たのしいじかんをすごしましょう。',
    'story.cta': 'もっとくわしく',
    'menu.title': 'わたしたちのすし',
    'menu.currency': '円',
    'menu.pieces': 'こ',
    'menu.previous': 'まえへ',
    'menu.next': 'つぎへ',
    'gallery.title': 'わたしたちのギャラリー',
    'gallery.subtitle': 'まつりのおもいで',
    'reservation.posters': 'イベントポスター',
    'reservation.poster': 'ポスター',
    'reservation.zoom': 'ポスターを大きくみる',
    'reservation.close': 'とじる',
    'reservation.title': 'まつりのよやく',
    'reservation.subtitle': 'いっしょにすしをたのしみましょう！',
    'reservation.name': 'おなまえ',
    'reservation.phone': 'けいたいでんわばんごう',
    'reservation.email': 'メールアドレス',
    'reservation.submit': 'よやくする',
    'reservation.sending': 'そうしんちゅう…',
    'reservation.free': '入場無料',
    'reservation.success.title': 'ごよやくありがとうございます！',
    'reservation.success.body':
      '12月6日(日) 9:00に、ブルーノ・マルティネス学校でお会いしましょう。',
    'reservation.again': 'もういちどよやくする',
    'footer.contact': 'お問い合わせ',
    'footer.copyright': '© 2026 Sushi Matsuri NIC',
    'notFound.title': 'ページが見つかりません',
    'notFound.body': 'おさがしのページはありません。',
    'notFound.back': 'トップページへ',
  },
  es: {
    'site.title': 'Sushi Matsuri 2026',
    'site.description':
      'Vive el Sushi Matsuri 2026: domingo 6 de diciembre desde las 9:00 en la Escuela Bruno Martínez. Prueba sushi, aprende a prepararlo y participa en el concurso. Entrada gratis.',
    'nav.language': 'Idioma',
    'nav.sections': 'Secciones',
    'nav.open': 'Abrir menú',
    'nav.story': 'Historia',
    'nav.menu': 'Sushi',
    'nav.gallery': 'Galería',
    'nav.reservation': 'Reserva',
    'hero.title': 'Sushi Matsuri',
    'hero.cta': 'Conócenos',
    'story.title': 'Nuestra historia',
    'story.body':
      'Sushi Matsuri nació del amor por el sushi, el plato más emblemático de Japón. Queremos acercarte su sabor y la cultura japonesa que lo rodea. Ven a probarlo, anímate a prepararlo y pasa un día inolvidable con nosotros.',
    'story.cta': 'Ver el menú',
    'menu.title': 'Nuestro sushi',
    'menu.currency': '円',
    'menu.pieces': ' pzs',
    'menu.previous': 'Anterior',
    'menu.next': 'Siguiente',
    'gallery.title': 'Nuestra galería',
    'gallery.subtitle': 'Momentos del festival',
    'reservation.posters': 'Pósters del evento',
    'reservation.poster': 'Póster',
    'reservation.zoom': 'Ampliar el póster',
    'reservation.close': 'Cerrar',
    'reservation.title': 'Reserva tu lugar',
    'reservation.subtitle': '¡Ven a disfrutar sushi con nosotros!',
    'reservation.name': 'Tu nombre',
    'reservation.phone': 'Celular',
    'reservation.email': 'Correo electrónico',
    'reservation.submit': 'Reservar',
    'reservation.sending': 'Enviando…',
    'reservation.free': 'Entrada gratis',
    'reservation.success.title': '¡Listo, tu lugar está reservado!',
    'reservation.success.body':
      'Te esperamos el domingo 6 de diciembre a las 9:00 en la Escuela Bruno Martínez.',
    'reservation.again': 'Reservar otro lugar',
    'footer.contact': 'Escríbenos',
    'footer.copyright': '© 2026 Sushi Matsuri NIC',
    'notFound.title': 'No encontramos esta página',
    'notFound.body': 'La página que buscas no existe o cambió de lugar.',
    'notFound.back': 'Ir al inicio',
  },
} as const satisfies Record<Locale, Record<string, string>>;

export type UIKey = keyof (typeof ui)[typeof defaultLocale];
