// Lee los proyectos de src/proyectos/<proyecto>: datos, pruebas y soluciones con sus partes «@parte nombre … @fin».
import { LENGUAJES, type Lenguaje } from '../data/lenguajes';
import { PROGRAMA, type Proyecto } from '../proyectos/base';
import { colorea, type Codigo } from './codigo';
import registro from '../proyectos/verificados.json';

const datos = import.meta.glob<Proyecto>('../proyectos/*/proyecto.json', { import: 'default', eager: true });
const textos = import.meta.glob<string>(['../proyectos/*/pruebas/*.txt', '../proyectos/*/solucion/*', '../proyectos/*/extra/*'], { query: '?raw', import: 'default', eager: true });
const lf = (t: string) => t.replace(/\r\n/g, '\n');

export const PROYECTOS = Object.fromEntries(Object.entries(datos).map(([f, p]) => [f.split('/').at(-2)!, p]));
/** Archivos de una carpeta del proyecto, por nombre */
export const carpeta = (id: string, cual: 'pruebas' | 'solucion' | 'extra'): [string, string][] => {
  const base = `../proyectos/${id}/${cual}/`;
  return Object.entries(textos).filter(([f]) => f.startsWith(base)).map(([f, t]): [string, string] => [f.slice(base.length), lf(t)]).sort(([a], [b]) => (a < b ? -1 : 1));
};
export async function parte(id: string, nombre: string): Promise<Codigo[]> {
  const sale: Codigo[] = [];
  for (const l of LENGUAJES) {
    const s = carpeta(id, 'solucion').find(([f]) => f === PROGRAMA[l.id as Lenguaje].archivo);
    if (!s) continue;
    const m = s[1].match(new RegExp(`(?:#|//) @parte ${nombre}\\n([\\s\\S]+?)\\n[ \\t]*(?:#|//) @fin`));
    if (!m) throw new Error(`${id}/${s[0]}: falta «@parte ${nombre}»`);
    const crudas = m[1].replace(/\t/g, '    ').split('\n'), sangria = Math.min(...crudas.filter((x) => x.trim()).map((x) => x.search(/\S/)));
    const texto = crudas.map((x) => x.slice(sangria)).join('\n').trim();
    sale.push({ lenguaje: l.id as Lenguaje, nombre: l.nombre, archivo: s[0], version: (registro.versiones as Record<string, string>)[l.id] ?? '', texto, lineas: await colorea(l.id, texto) });
  }
  return sale;
}
