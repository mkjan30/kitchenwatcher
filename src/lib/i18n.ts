// UI strings for the two site languages. Spanish pages live under /es/ (collection `es`); everything else is English.
// Spanish strings need the same fluent-reviewer check as Spanish pages before any /es/ page goes live.
import { DISCLOSURE } from './site';

export type Lang = 'en' | 'es';

export const T = {
  en: {
    locale: 'en-US', home: 'Home', skip: 'Skip to content', shortAnswer: 'Short answer', onThisPage: 'On this page',
    faq: 'Frequently asked questions', sources: 'Sources', by: 'By', published: 'Published', updated: 'Updated',
    aboutAuthor: 'About the author', disclosure: DISCLOSURE, money: 'How we make money',
    switchTo: 'Leer en español', recalls: 'For every kitchen recall in one place, newest first, see the',
    recallsLink: 'kitchen product recall list',
  },
  es: {
    locale: 'es-US', home: 'Inicio', skip: 'Saltar al contenido', shortAnswer: 'Respuesta corta', onThisPage: 'En esta página',
    faq: 'Preguntas frecuentes', sources: 'Fuentes', by: 'Por', published: 'Publicado', updated: 'Actualizado',
    aboutAuthor: 'Sobre el autor',
    disclosure: 'Como Asociado de Amazon, gano con las compras que califican. Las comisiones nunca cambian lo que recomendamos ni cómo lo clasificamos.',
    money: 'Cómo ganamos dinero (en inglés)',
    switchTo: 'Read in English', recalls: 'Para ver todos los retiros del mercado de productos de cocina, del más reciente al más antiguo, consulta la',
    recallsLink: 'lista de retiros (en inglés)',
  },
} as const;
