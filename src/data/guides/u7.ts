import type { GuideSection } from '../../types';

const guide: GuideSection[] = [
  {
    title: 'Ce, cet, cette, ces',
    body: 'Los demostrativos valen a la vez por «este» y por «ese». Ce con masculino, cet con masculino que empieza por vocal o h muda (para que suene mejor), cette con femenino y ces en plural. Para distinguir «este» de «ese» se añade -ci o -là: ce pull-ci, ce pull-là.',
    examples: [
      { en: 'ce pull · cet hôtel · cette robe · ces chaussures', es: 'este jersey · este hotel · este vestido · estos zapatos' },
      { en: 'Je préfère cette robe-là.', es: 'Prefiero ese vestido.' },
    ],
  },
  {
    title: 'Cantidades: un kilo de…',
    body: 'Detrás de una cantidad va de, sin artículo, aunque lo que siga sea femenino o plural. Delante de vocal, d’.',
    examples: [
      { en: 'un kilo de tomates · une bouteille d’eau', es: 'un kilo de tomates · una botella de agua' },
      { en: 'beaucoup de gens · un peu de sucre', es: 'mucha gente · un poco de azúcar' },
    ],
  },
  {
    title: 'Los colores',
    body: 'Van detrás del nombre y concuerdan como cualquier adjetivo: noir, noire, noirs, noires. Los que ya acaban en e no cambian en femenino (rouge, jaune), y los que vienen de una cosa no cambian nunca (orange, marron).',
    examples: [
      { en: 'un pull bleu · une robe bleue', es: 'un jersey azul · un vestido azul' },
      { en: 'des chaussures rouges · des sacs orange', es: 'zapatos rojos · bolsos naranjas' },
    ],
  },
  {
    title: 'Trop, très y assez',
    body: 'Très es «muy», trop es «demasiado» (es una queja) y assez es «bastante». Delante de un nombre, trop de y assez de: «trop de monde», demasiada gente.',
    examples: [
      { en: 'C’est très cher. · C’est trop cher.', es: 'Es muy caro. · Es demasiado caro.' },
      { en: 'Je n’ai pas assez d’argent.', es: 'No tengo bastante dinero.' },
    ],
  },
];

export default guide;
