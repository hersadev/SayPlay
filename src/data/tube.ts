/**
 * Las líneas del plano: las del metro de Londres con su nombre y su color reales (el estándar de
 * colores de TfL) y, en la zona 4, trenes que salen de Londres, con un color propio.
 *
 * Solo el nombre y el color: nada del círculo rojo con la barra azul, de la tipografía Johnston
 * ni del diseño del plano oficial, que son marcas de TfL.
 */
export interface TubeLine {
  name: string;
  /** Abreviatura de tres letras para la insignia y el código de estación (VIC·01). */
  code: string;
  color: string;
  kind: 'underground' | 'elizabeth' | 'dlr' | 'overground' | 'rail';
}

export const TUBE_LINES: TubeLine[] = [
  // Metro (Underground)
  { name: 'Victoria', code: 'VIC', color: '#0098D4', kind: 'underground' },
  { name: 'Central', code: 'CEN', color: '#E32017', kind: 'underground' },
  { name: 'Circle', code: 'CIR', color: '#FFD300', kind: 'underground' },
  { name: 'Piccadilly', code: 'PIC', color: '#003688', kind: 'underground' },
  { name: 'Northern', code: 'NOR', color: '#000000', kind: 'underground' },
  { name: 'District', code: 'DIS', color: '#00782A', kind: 'underground' },
  { name: 'Jubilee', code: 'JUB', color: '#A0A5A9', kind: 'underground' },
  { name: 'Bakerloo', code: 'BAK', color: '#B36305', kind: 'underground' },
  { name: 'Metropolitan', code: 'MET', color: '#9B0056', kind: 'underground' },
  { name: 'Hammersmith & City', code: 'H&C', color: '#F3A9BB', kind: 'underground' },
  { name: 'Waterloo & City', code: 'W&C', color: '#95CDBA', kind: 'underground' },
  // Elizabeth line, DLR y Overground
  { name: 'Elizabeth', code: 'ELZ', color: '#6950A1', kind: 'elizabeth' },
  { name: 'DLR', code: 'DLR', color: '#00A4A7', kind: 'dlr' },
  { name: 'Lioness', code: 'LIO', color: '#FFA600', kind: 'overground' },
  { name: 'Mildmay', code: 'MIL', color: '#006FE6', kind: 'overground' },
  { name: 'Windrush', code: 'WIN', color: '#DC241F', kind: 'overground' },
  { name: 'Weaver', code: 'WEA', color: '#9B0058', kind: 'overground' },
  { name: 'Suffragette', code: 'SUF', color: '#18A95D', kind: 'overground' },
  { name: 'Liberty', code: 'LIB', color: '#61686B', kind: 'overground' },
  // Trenes que salen de Londres: el color es nuestro.
  { name: 'Oxford', code: 'OXF', color: '#002147', kind: 'rail' },
  { name: 'Brighton', code: 'BRI', color: '#0077B6', kind: 'rail' },
  { name: 'Bath', code: 'BAT', color: '#A67C3D', kind: 'rail' },
  { name: 'Manchester', code: 'MAN', color: '#C2185B', kind: 'rail' },
  { name: 'Edinburgh', code: 'EDI', color: '#3F4E8C', kind: 'rail' },
  { name: 'York', code: 'YRK', color: '#6D4C41', kind: 'rail' },
  { name: 'Cardiff', code: 'CDF', color: '#7A8B1F', kind: 'rail' },
  { name: 'Cambridge', code: 'CAM', color: '#5E9C8A', kind: 'rail' },
];

export const TUBE_LINE: Record<string, TubeLine> = Object.fromEntries(TUBE_LINES.map((l) => [l.name, l]));
