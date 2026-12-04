import type { GuideSection } from '../../types';

const guide: GuideSection[] = [
  {
    title: 'Aller, un verbo irregular',
    body: 'Aller (ir) es de los verbos más usados y de los más irregulares. Se usa para los sitios (je vais à la gare), para preguntar qué tal (ça va ?) y, como verás en la línea 8, para el futuro.',
    examples: [
      { en: 'je vais · tu vas · il va', es: 'voy · vas · va' },
      { en: 'nous allons · vous allez · ils vont', es: 'vamos · vais · van' },
      { en: 'On va au musée ?', es: '¿Vamos al museo?' },
    ],
  },
  {
    title: 'À + le = au, à + les = aux',
    body: 'Como «a + el = al» en español, pero en francés también se funde con el plural. À la y à l’ no cambian. Con de pasa lo mismo: de + le = du, de + les = des.',
    examples: [
      { en: 'à la gare · au musée · aux toilettes', es: 'a la estación · al museo · al baño' },
      { en: 'à l’hôtel', es: 'al hotel' },
      { en: 'à côté du musée · à côté de la banque', es: 'al lado del museo · al lado del banco' },
    ],
  },
  {
    title: 'Il y a: hay',
    body: 'Il y a sirve para el singular y para el plural, igual que «hay». En negativo, il n’y a pas de: «il n’y a pas de pharmacie».',
    examples: [
      { en: 'Il y a une pharmacie près d’ici ?', es: '¿Hay una farmacia cerca de aquí?' },
      { en: 'Il n’y a pas de métro.', es: 'No hay metro.' },
    ],
  },
  {
    title: 'Dar indicaciones: el imperativo',
    body: 'Para indicar el camino se usa el imperativo: es el presente sin el pronombre. Con vous: allez, prenez, tournez. Con tu: va, prends, tourne (los verbos en -er pierden la s).',
    examples: [
      { en: 'Allez tout droit, puis tournez à droite.', es: 'Siga todo recto y luego gire a la derecha.' },
      { en: 'Prends la ligne 4.', es: 'Coge la línea 4.' },
    ],
  },
];

export default guide;
