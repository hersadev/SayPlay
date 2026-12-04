import type { Cefr, Line } from '../types';
import { L } from './line';

/*
 * Examen de nivel de la bienvenida («Ya sé algo de inglés»): frases con un hueco, por niveles,
 * como en la parte de gramática de los exámenes de Cambridge. La primera opción del hueco es la
 * correcta y las otras dos, errores que se reconocen sin dudar (nunca otra forma posible).
 * No llevan traducción: lo que se mide es la gramática.
 */
export const PLACEMENT: Record<Exclude<Cefr, 'C1'>, Line[]> = {
  A1: [
    L('She {is|are|am} from Italy .', 'Es de Italia'),
    L('{Do|Does|Are} you like coffee ?', '¿Te gusta el café?'),
    L('He {works|work|working} in a bank .', 'Trabaja en un banco'),
    L('There {are|is|be} three bedrooms in the flat .', 'Hay tres dormitorios en el piso'),
    L('I’m {twenty|twenty_years|have_twenty} .', 'Tengo veinte años'),
  ],
  A2: [
    L('I {went|go|gone} to the cinema last night .', 'Anoche fui al cine'),
    L('Look ! It {is|does|has} raining .', '¡Mira! Está lloviendo'),
    L('Did you {see|saw|seen} the match yesterday ?', '¿Viste el partido ayer?'),
    L('This film is {more_interesting|interestinger|most_interesting} than the book .', 'Esta película es más interesante que el libro'),
    L('You {should|should_to|shoulds} see a doctor .', 'Deberías ir al médico'),
  ],
  B1: [
    L('I {have_lived|live|am_living} here since 2015 .', 'Vivo aquí desde 2015'),
    L('If it {rains|will_rain|rained} tomorrow , we’ll stay at home .', 'Si llueve mañana, nos quedaremos en casa'),
    L('He was cooking when the phone {rang|ringed|has_rung} .', 'Estaba cocinando cuando sonó el teléfono'),
    L('The book {was_written|wrote|has_writing} by a famous journalist .', 'El libro lo escribió un periodista famoso'),
    L('I haven’t finished it {yet|ever|already} .', 'Todavía no lo he terminado'),
  ],
  B2: [
    L('If I {had_known|knew|would_know} , I would have told you .', 'Si lo hubiera sabido, te lo habría dicho'),
    L('I’m not used to {getting|get|got} up so early .', 'No estoy acostumbrado a levantarme tan temprano'),
    L('She {must_have|must|should} forgotten about the meeting .', 'Se le debe de haber olvidado la reunión'),
    L('Despite {feeling|she_felt|feel} tired , she went to the party .', 'A pesar de estar cansada, fue a la fiesta'),
    L('I wish I {had|have|would_have} more free time .', 'Ojalá tuviera más tiempo libre'),
  ],
};
