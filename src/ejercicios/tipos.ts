// Ejercicios «Constrúyelo tú» que no tienen un algoritmo propio en src/algoritmos.
import type { EnPagina, Prueba } from '../algoritmos/pagina';
export interface Ejercicio {
  enPagina: Record<'python' | 'javascript' | 'typescript', Omit<EnPagina, 'llamada'>>;
  pruebas: Prueba[];
  /** Una solución en JavaScript. No llega a la página: la usa pruebas/ejercicios.test.ts para comprobar las pruebas */
  solucion: string;
}
