// Temario de la web. Sale de src/data/temario.json, que genera herramientas/temario.mjs desde docs/temario.md.
import { getCollection, type CollectionEntry } from 'astro:content';
import datos from './temario.json';

export type Ruta = (typeof datos.rutas)[number];
export type Seccion = Ruta['secciones'][number];
export type Leccion = Seccion['lecciones'][number];

export const RUTAS: Ruta[] = datos.rutas;
export const TOTALES = { rutas: RUTAS.length, secciones: datos.secciones, lecciones: datos.lecciones };
export const cuantas = (r: Ruta) => r.secciones.reduce((a, s) => a + s.lecciones.length, 0);
export const direccion = (r: Ruta, s: Seccion, l: Leccion) => `/${r.slug}/${s.slug}/${l.slug}`;

export interface Escrita { ruta: Ruta; seccion: Seccion; leccion: Leccion; n: number; entrada: CollectionEntry<'lecciones'> }

/** Lecciones escritas, con su lugar en el temario. La compilación falla si alguna no está en él. */
export async function escritas(): Promise<Escrita[]> {
  return (await getCollection('lecciones')).map((entrada) => {
    const [r, s, l] = entrada.id.split('/');
    const ruta = RUTAS.find((x) => x.slug === r);
    const seccion = ruta?.secciones.find((x) => x.slug === s);
    const i = seccion?.lecciones.findIndex((x) => x.slug === l) ?? -1;
    if (!ruta || !seccion || i < 0) throw new Error(`La lección «${entrada.id}» no está en src/data/temario.json`);
    return { ruta, seccion, leccion: seccion.lecciones[i], n: i + 1, entrada };
  });
}
export const direcciones = async () => new Set((await escritas()).map((e) => direccion(e.ruta, e.seccion, e.leccion)));
