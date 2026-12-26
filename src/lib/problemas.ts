// El banco de problemas listo para las páginas: datos, ejercicio, lección que lo enseña y soluciones coloreadas.
import type { Ejercicio } from '../ejercicios/tipos';
import { leeProblemas, type Dificultad } from '../data/problemas';
import { direccion, escritas } from '../data/temario';
import { LENGUAJES } from '../data/lenguajes';
import { colorea, type Codigo } from './codigo';
import registro from '../algoritmos/verificados.json';

const textos = import.meta.glob<string>('../problemas/*.txt', { query: '?raw', import: 'default', eager: true });
const soluciones = import.meta.glob<string>('../problemas/soluciones/*.txt', { query: '?raw', import: 'default', eager: true });
const ejercicios = import.meta.glob<Ejercicio>(['../ejercicios/*.ts', '!../ejercicios/tipos.ts'], { import: 'default', eager: true });

const de = (archivo: string, d: Dificultad) => leeProblemas(textos[`../problemas/${archivo}.txt`], d);
export const PROBLEMAS = [...de('faciles', 'facil'), ...de('medios', 'medio'), ...de('dificiles', 'dificil')].map((p, i) => {
  const ejercicio = ejercicios[`../ejercicios/${p.id}.ts`];
  if (!ejercicio) throw new Error(`Banco de problemas: no existe el ejercicio «${p.id}»`);
  return { ...p, n: i + 1, ejercicio };
});
export type ProblemaListo = (typeof PROBLEMAS)[number];

/** El enunciado es el comentario de la plantilla */
export const enunciado = (p: ProblemaListo) => p.ejercicio.enPagina.typescript.plantilla.split('\n').filter((l) => l.trim().startsWith('//')).map((l) => l.trim().slice(2).trim()).join(' ');
/** Los nombres de los datos, para escribir los ejemplos */
export const parametros = (p: ProblemaListo) => p.ejercicio.enPagina.javascript.plantilla.match(/\(([^)]*)\)/)![1].split(',').map((x) => x.trim());

/** Dónde se enseña cada ejercicio */
export async function lecciones(): Promise<Record<string, { url: string; titulo: string }>> {
  const sale: Record<string, { url: string; titulo: string }> = {};
  for (const e of await escritas()) for (const m of e.entrada.body?.matchAll(/ejercicio="([\w-]+)"/g) ?? []) sale[m[1]] ??= { url: direccion(e.ruta, e.seccion, e.leccion), titulo: e.reto ? e.leccion.titulo : `${e.seccion.titulo}: ${e.leccion.titulo}` };
  return sale;
}

export async function solucion(id: string): Promise<Codigo[]> {
  const texto = soluciones[`../problemas/soluciones/${id}.txt`];
  if (!texto) return [];
  const partes = Object.fromEntries(texto.replace(/\r/g, '').split(/^%% /m).slice(1).map((b) => [b.slice(0, b.indexOf('\n')).trim(), b.slice(b.indexOf('\n') + 1).trimEnd()]));
  return Promise.all(LENGUAJES.filter((l) => partes[l.id]).map(async (l) => ({ lenguaje: l.id, nombre: l.nombre, archivo: '', version: (registro.versiones as Record<string, string>)[l.id] ?? '', texto: partes[l.id], lineas: await colorea(l.id, partes[l.id].replace(/\t/g, '    ')) })));
}
