import type { GuideSection } from '../../types';

const guide: GuideSection[] = [
  {
    title: 'Mon, ma, mes',
    body: 'El posesivo concuerda con lo que se posee, no con quien lo posee: mon père, ma mère, mes parents. Delante de un femenino que empieza por vocal se usa mon, para que suene mejor: mon amie.',
    examples: [
      { en: 'mon frère · ma sœur · mes parents', es: 'mi hermano · mi hermana · mis padres' },
      { en: 'ton père · ta mère · tes enfants', es: 'tu padre · tu madre · tus hijos' },
      { en: 'son mari · sa femme · ses enfants', es: 'su marido · su mujer · sus hijos' },
    ],
  },
  {
    title: 'La edad, con avoir',
    body: 'Como en español, la edad se tiene: «j’ai vingt ans». Error típico de hispanohablantes con influencia del inglés: «je suis vingt ans». Y la palabra ans no se puede quitar.',
    examples: [
      { en: 'Tu as quel âge ?', es: '¿Cuántos años tienes?' },
      { en: 'Elle a trente-deux ans.', es: 'Tiene treinta y dos años.' },
    ],
  },
  {
    title: 'Los números del 20 al 100',
    body: 'Hasta 69 son regulares: vingt, trente, quarante, cinquante, soixante. A partir de ahí, en Francia se cuenta en veintenas: 70 es soixante-dix (60 + 10), 80 es quatre-vingts (4 × 20) y 90, quatre-vingt-dix (4 × 20 + 10). En Bélgica y Suiza dicen septante y nonante.',
    examples: [
      { en: 'vingt-cinq · trente et un', es: '25 · 31' },
      { en: 'soixante-quinze · quatre-vingt-dix-neuf', es: '75 · 99' },
    ],
  },
  {
    title: 'Adjetivos: dónde van y cómo cambian',
    body: 'Casi todos los adjetivos van detrás del nombre y concuerdan en género y número: les yeux bleus, une fille brune. Unos pocos muy comunes van delante (grand, petit, beau, jeune, vieux): un grand appartement.',
    examples: [
      { en: 'Il est grand. / Elle est grande.', es: 'Él es alto. / Ella es alta.' },
      { en: 'Elle a les yeux bleus.', es: 'Tiene los ojos azules.' },
    ],
  },
  {
    title: 'Moi, toi, lui: los pronombres tónicos',
    body: 'Je, tu, il… solo van pegados a un verbo. Cuando el pronombre va solo, detrás de c’est o de una preposición (chez, avec, pour), o cuando se quiere resaltar, se usa la forma tónica: moi, toi, lui, elle, nous, vous, eux, elles. Es el «yo» de «¿quién? — yo» y el «mí» de «para mí».',
    examples: [
      { en: 'moi · toi · lui · elle', es: 'yo, mí · tú, ti · él · ella' },
      { en: 'nous · vous · eux · elles', es: 'nosotros · vosotros, usted · ellos · ellas' },
      { en: 'C’est moi. · Et toi ? · Moi aussi.', es: 'Soy yo. · ¿Y tú? · Yo también.' },
      { en: 'chez eux · avec elle · pour lui', es: 'en su casa (de ellos) · con ella · para él' },
    ],
  },
];

export default guide;
