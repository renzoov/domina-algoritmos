// Sección 88: un mapa de lo que sigue, según lo que quieras hacer.
import { AMARILLO, CELESTE, LIMA, VIOLETA, svg, type Lamina } from './base.ts';
import type { Dibujo } from './lineales.ts';

const FUCSIA = '#ff7cc4';
const CAMINOS: Record<string, { color: string; pasos: [string, string][] }> = {
  'Pasar entrevistas': { color: LIMA, pasos: [['Repasos', 'Diez minutos al día con el banco y las tarjetas.'], ['Simulacros', 'Uno por semana, en voz alta y con reloj.'], ['Otra persona', 'Entrevistaos por turnos. Preguntar enseña tanto como contestar.'], ['Entrevistas reales', 'Las primeras, en empresas que no sean tu favorita. También se practica así.']] },
  'Competir': { color: FUCSIA, pasos: [['Un juez', 'Elige una plataforma y resuelve los primeros veinte problemas.'], ['Un concurso', 'Participa aunque quedes al final. Lo importante viene después.'], ['Terminar los que faltaron', 'Al día siguiente, el primero que no te salió. Es lo que más hace subir.'], ['Un equipo', 'En la universidad o en internet: se aprende el doble.']] },
  'Ir más hondo': { color: CELESTE, pasos: [['Un curso', 'Uno solo, entero y con sus ejercicios.'], ['Un libro grande', 'De consulta, por capítulos. No hace falta leerlo de principio a fin.'], ['Demostraciones', 'Escribe tú la prueba antes de mirar la del libro.'], ['Un artículo original', 'El de una estructura que ya conozcas: verás de dónde salió.']] },
  'Construir cosas': { color: AMARILLO, pasos: [['Un proyecto terminado', 'De los diez, el que más te gustó. Con su léeme y una imagen.'], ['Con datos de verdad', 'Los tuyos o de alguien que lo vaya a usar. Aparecen los casos raros.'], ['Medir', 'Busca la parte lenta y mejórala. Guarda el antes y el después.'], ['Código de otros', 'Lee cómo lo hace una biblioteca que uses. Quizá puedas ayudar.']] },
};
export function mapa(meta: string): Lamina[] {
  const nombres = Object.keys(CAMINOS), { color, pasos } = CAMINOS[meta];
  const X = (i: number) => 78 + i * 108, Y = (f: number) => 46 + f * 58;
  const dibuja = (k: number) => svg('0 0 550 270', nombres.map((n, f) => {
    const mio = n === meta, c = mio ? color : '#4a3d66';
    return CAMINOS[n].pasos.map((_, i) => `<path d="M${i ? X(i) : 78} ${i ? Y(f) : 132}L${X(i + 1)} ${Y(f)}" stroke="${mio && i < k ? color : c}" stroke-opacity="${mio ? (i < k ? 1 : .4) : .55}" stroke-width="${mio && i < k ? 5 : 2.5}" ${mio && i < k ? '' : 'stroke-dasharray="2 9" stroke-linecap="round"'}/>`).join('') + CAMINOS[n].pasos.map((_, i) => `<circle cx="${X(i + 1)}" cy="${Y(f)}" r="${mio ? 16 : 8}" fill="${mio && i < k ? color : '#1f1433'}" stroke="${c}" stroke-width="2.5"/>${mio ? `<text x="${X(i + 1)}" y="${Y(f)}" font-size="15" fill="${i < k ? '#0b0712' : '#fff'}">${i + 1}</text>` : ''}`).join('');
  }).join('') + `<circle cx="78" cy="132" r="26" fill="${VIOLETA}"/><text x="78" y="132" font-size="14" fill="#fff">Tú</text>`, 'mapa');
  return [{ html: dibuja(0), frase: `Estás aquí, con las doce rutas detrás. Camino elegido: «${meta}».` }, ...pasos.map(([t, q], i) => ({ html: dibuja(i + 1), frase: `${i + 1}. ${t}. ${q}` }))];
}
export const siguiente: Record<string, Dibujo> = { 'mapa-siguiente': { nombre: 'Lo que sigue', etiqueta: 'Quiero', opciones: Object.keys(CAMINOS), hace: (o) => mapa(o) } };
