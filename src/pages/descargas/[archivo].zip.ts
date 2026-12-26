// Los .zip de los proyectos: /descargas/<proyecto>-<lenguaje>.zip, con el punto de partida, las pruebas y cómo pasarlas.
import type { APIRoute } from 'astro';
import { LENGUAJES, type Lenguaje } from '../../data/lenguajes';
import { PROYECTOS, carpeta } from '../../lib/proyectos';
import { zip } from '../../lib/zip';
import { PROGRAMA, base, entrada, leeme, probarPs1, probarSh, salida } from '../../proyectos/base';

export const getStaticPaths = () => Object.keys(PROYECTOS).flatMap((id) => LENGUAJES.map((l) => ({ params: { archivo: `${id}-${l.id}` }, props: { id, l: l.id } })));
export const GET: APIRoute<{ id: string; l: Lenguaje }> = ({ props: { id, l } }) => {
  const p = PROYECTOS[id], raiz = `${id}-${l}`;
  const solucion = carpeta(id, 'solucion').filter(([f]) => f === PROGRAMA[l].archivo).map(([f, t]): [string, string] => [`solucion/${f}`, t.replace(/^[ \t]*(?:#|\/\/) @(?:parte \S+|fin)\n/gm, '')]);
  const archivos: [string, string][] = [['LEEME.md', leeme(l, p)], [PROGRAMA[l].archivo, base(l, p)], ['probar.sh', probarSh(l)], ['probar.ps1', probarPs1(l)], ...carpeta(id, 'pruebas').flatMap(([f, t]): [string, string][] => [[`pruebas/${f.replace('.txt', '.entrada.txt')}`, entrada(t)], [`pruebas/${f.replace('.txt', '.salida.txt')}`, salida(t)]]), ...carpeta(id, 'extra').map(([f, t]): [string, string] => [`extra/${f}`, t]), ...solucion];
  return new Response(zip(archivos.map(([f, t]) => [`${raiz}/${f}`, t])), { headers: { 'Content-Type': 'application/zip' } });
};
