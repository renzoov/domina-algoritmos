// Temario de la web. Sale de src/data/temario.json, que genera herramientas/temario.mjs desde docs/temario.md.
import { getCollection, type CollectionEntry } from 'astro:content';
import datos from './temario.json';

export type Ruta = (typeof datos.rutas)[number];
export type Seccion = Ruta['secciones'][number];
export type Leccion = Seccion['lecciones'][number];

export const RUTAS: Ruta[] = datos.rutas;
/** Los proyectos van aparte de las rutas, en /proyectos, con la misma forma: una sección por proyecto y una lección por paso */
export const PROYECTOS: Ruta = datos.proyectos;
export const TOTALES = { rutas: RUTAS.length, secciones: datos.secciones, lecciones: datos.lecciones };
export const cuantas = (r: Ruta) => r.secciones.reduce((a, s) => a + s.lecciones.length, 0);
export const direccion = (r: Ruta, s: Seccion, l: Leccion) => `/${r.slug}/${s.slug}/${l.slug}`;

export const RETO: Leccion = { slug: 'reto', titulo: 'Reto' };
export interface Escrita { ruta: Ruta; seccion: Seccion; leccion: Leccion; n: number; /** El reto cierra la sección y no cuenta como lección */ reto: boolean; entrada: CollectionEntry<'lecciones'> }

/** Lecciones y retos escritos, en el orden del temario, y al final los pasos de los proyectos. La compilación falla si alguna lección no está en él. */
export async function escritas(): Promise<Escrita[]> {
  const orden = (e: Escrita) => (e.ruta === PROYECTOS ? 1e6 : 0) + e.seccion.n * 1000 + (e.reto ? 999 : e.n);
  return (await getCollection('lecciones')).map((entrada) => {
    const [r, s, l] = entrada.id.split('/');
    const ruta = [...RUTAS, PROYECTOS].find((x) => x.slug === r);
    const seccion = ruta?.secciones.find((x) => x.slug === s);
    const i = seccion?.lecciones.findIndex((x) => x.slug === l) ?? -1;
    if (ruta && seccion && l === 'reto') return { ruta, seccion, leccion: { slug: 'reto', titulo: entrada.data.titulo ?? 'Reto' }, n: 0, reto: true, entrada };
    if (!ruta || !seccion || i < 0) throw new Error(`La lección «${entrada.id}» no está en src/data/temario.json`);
    return { ruta, seccion, leccion: seccion.lecciones[i], n: i + 1, reto: false, entrada };
  }).sort((a, b) => orden(a) - orden(b));
}
export const direcciones = async () => new Set((await escritas()).map((e) => direccion(e.ruta, e.seccion, e.leccion)));
