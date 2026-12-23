import type { Lenguaje } from '../data/lenguajes';

export interface EnPagina { llamada: string; funcion: string; plantilla: string }
export interface Prueba { nombre: string; argumentos: unknown[]; espera: unknown }
export interface Pagina {
  /** Con qué datos se ejecuta el ejemplo: «Con la lista del ejemplo y buscando el 47» */
  ejemplo: string;
  /** Salida del ejemplo, la misma en los 8 lenguajes */
  salida: string;
  enPagina: Record<'python' | 'javascript' | 'typescript', EnPagina>;
  pruebas: Prueba[];
  /** Nota de «En tu lenguaje»; el código está en la carpeta libreria/ si el lenguaje la trae */
  libreria?: Record<Lenguaje, string>;
}
const paginas = import.meta.glob<Pagina>('./*/pagina.ts', { import: 'default', eager: true });
export function leerPagina(algoritmo: string): Pagina {
  const p = paginas[`./${algoritmo}/pagina.ts`];
  if (!p) throw new Error(`Falta src/algoritmos/${algoritmo}/pagina.ts`);
  return p;
}
