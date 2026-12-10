// Cifras de trayectoria del despacho que se muestran en la portada (sección «Trayectoria»).
// SOLO cifras reales y comprobables, confirmadas por el despacho. Vacío = la fila de cifras no se muestra.
// Ejemplo: { value: 25, prefix: '+', label: 'años de ejercicio profesional' }
import { DEMO } from '../lib/pending';
import { demoFigures } from './demo';

export type Figure = { value: number; prefix?: string; suffix?: string; label: string };

const realFigures: Figure[] = [];

export const figures: Figure[] = DEMO ? demoFigures : realFigures;
