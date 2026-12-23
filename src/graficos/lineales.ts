// Todos los gráficos por láminas de las rutas 3, 4 y 5. Se prueban en pruebas/lineales.test.ts.
import type { Lamina } from './base.ts';
import { cadenas } from './cadenas.ts';
import { enlazadas } from './enlazadas.ts';
import { pilas } from './pilas.ts';
import { colas } from './colas.ts';
import { tablas } from './tablas.ts';
import { busqueda } from './busqueda.ts';
import { ordenar } from './ordenar.ts';
import { arboles } from './arboles.ts';
import { abb } from './abb.ts';
import { balanceados } from './balanceados.ts';
import { monticulos } from './monticulos.ts';
import { tries } from './tries.ts';
import { arbolesb } from './arbolesb.ts';
import { rangos } from './rangos.ts';
import { conjuntos } from './conjuntos.ts';
import { mas } from './mas.ts';

export interface Dibujo { nombre: string; etiqueta?: string; opciones?: string[]; hace: (opcion: string) => Lamina[] }
export const DIBUJOS: Record<string, Dibujo> = { ...cadenas, ...enlazadas, ...pilas, ...colas, ...tablas, ...busqueda, ...ordenar, ...arboles, ...abb, ...balanceados, ...monticulos, ...tries, ...arbolesb, ...rangos, ...conjuntos, ...mas };
