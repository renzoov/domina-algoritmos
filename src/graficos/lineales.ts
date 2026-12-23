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
import { grafos } from './grafos.ts';
import { anchura } from './anchura.ts';
import { profundidad } from './profundidad.ts';
import { topologico } from './topologico.ts';
import { caminos } from './caminos.ts';
import { expansion } from './expansion.ts';
import { conectividad } from './conectividad.ts';
import { flujo } from './flujo.ts';
import { clasicos } from './clasicos.ts';
import { fuerza } from './fuerza.ts';
import { divide } from './divide.ts';
import { voraces } from './voraces.ts';
import { prueba } from './prueba.ts';
import { dinamica } from './dinamica.ts';
import { tablasPd } from './tablas-pd.ts';
import { avanzada } from './avanzada.ts';
import { bits } from './bits.ts';
import { numeros } from './numeros.ts';

export interface Dibujo { nombre: string; etiqueta?: string; opciones?: string[]; hace: (opcion: string) => Lamina[] }
export const DIBUJOS: Record<string, Dibujo> = { ...cadenas, ...enlazadas, ...pilas, ...colas, ...tablas, ...busqueda, ...ordenar, ...arboles, ...abb, ...balanceados, ...monticulos, ...tries, ...arbolesb, ...rangos, ...conjuntos, ...mas, ...grafos, ...anchura, ...profundidad, ...topologico, ...caminos, ...expansion, ...conectividad, ...flujo, ...clasicos, ...fuerza, ...divide, ...voraces, ...prueba, ...dinamica, ...tablasPd, ...avanzada, ...bits, ...numeros };
