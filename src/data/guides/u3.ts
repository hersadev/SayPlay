import type { GuideSection } from '../../types';

const guide: GuideSection[] = [
  {
    title: 'Los artículos: un, une, des',
    body: 'Todo nombre francés es masculino o femenino, y el artículo lo dice. Un con masculino, une con femenino y des en plural. Des no se puede quitar: en español decimos «quiero cruasanes», en francés «je veux des croissants».',
    examples: [
      { en: 'un café · une table · des croissants', es: 'un café · una mesa · cruasanes' },
    ],
  },
  {
    title: 'Du, de la: lo que no se cuenta',
    body: 'Con las cosas que no se cuentan (café, agua, pan, música) el francés usa el partitivo: du con masculino, de la con femenino y de l’ delante de vocal. En español no ponemos nada: «bebo café» es «je bois du café».',
    examples: [
      { en: 'du café · de la limonade · de l’eau', es: 'café · limonada · agua' },
      { en: 'Vous avez du pain ?', es: '¿Tiene pan?' },
    ],
  },
  {
    title: 'La negación: ne… pas',
    body: 'La negación rodea al verbo: ne delante y pas detrás. Ne se convierte en n’ delante de vocal. Y tras pas, los artículos un, une, du, de la y des pasan a ser simplemente de.',
    examples: [
      { en: 'Je ne bois pas de lait.', es: 'No bebo leche.' },
      { en: 'Je n’ai pas de voiture.', es: 'No tengo coche.' },
    ],
  },
  {
    title: 'Pedir con educación',
    body: 'Je voudrais (quisiera) es la forma estándar de pedir. Je veux (quiero) suena exigente, como un niño. Para que te traigan algo: «Je voudrais…» o «Pour moi…», y siempre con «s’il vous plaît».',
    examples: [
      { en: 'Je voudrais un thé, s’il vous plaît.', es: 'Quisiera un té, por favor.' },
      { en: 'Pour moi, un café.', es: 'Para mí, un café.' },
    ],
  },
  {
    title: 'Avoir faim, avoir soif',
    body: 'Igual que en español: el hambre, la sed, el frío y el calor se «tienen», con avoir (j’ai, tu as, il a). Avoir es irregular, como être, y es el otro verbo que hay que dominar cuanto antes.',
    examples: [
      { en: 'j’ai · tu as · il / elle a', es: 'tengo · tienes · tiene' },
      { en: 'nous avons · vous avez · ils ont', es: 'tenemos · tenéis · tienen' },
    ],
  },
];

export default guide;
