// La tabla de costos (/costos). Cada fila: nombre, dirección de su lección y los costos, sin la «O( )».
export interface Tabla { titulo: string; nota: string; columnas: string[]; filas: [nombre: string, url: string, ...costos: string[]][] }
export const TABLAS: Tabla[] = [
  { titulo: 'Estructuras de datos', nota: 'Con * es un costo en promedio o amortizado: una operación suelta puede costar más.', columnas: ['Llegar a la posición i', 'Buscar', 'Insertar', 'Borrar'], filas: [
    ['Arreglo dinámico', '/estructuras-lineales/arreglos/arreglos-dinamicos', '1', 'n', '1* al final, n en medio', '1 al final, n en medio'],
    ['Lista enlazada', '/estructuras-lineales/listas-enlazadas/lista-simple', 'n', 'n', '1 si tienes el nodo', '1 si tienes el nodo'],
    ['Pila', '/estructuras-lineales/pilas/que-es-una-pila', '–', '–', '1*', '1'],
    ['Cola', '/estructuras-lineales/colas/que-es-una-cola', '–', '–', '1*', '1'],
    ['Tabla hash', '/estructuras-lineales/tablas-hash/que-es-una-tabla-hash', '–', '1*', '1*', '1*'],
    ['Árbol de búsqueda sin equilibrar', '/arboles/arboles-binarios-de-busqueda/buscar', '–', 'altura (hasta n)', 'altura (hasta n)', 'altura (hasta n)'],
    ['Árbol AVL o rojinegro', '/arboles/arboles-balanceados/arboles-avl', '–', 'log n', 'log n', 'log n'],
    ['Skip list', '/arboles/mas-estructuras/skip-list', '–', 'log n*', 'log n*', 'log n*'],
    ['Trie (m letras)', '/arboles/tries/que-es-un-trie', '–', 'm', 'm', 'm'],
  ] },
  { titulo: 'Montículos y rangos', nota: 'α(n) es una función que crece tan despacio que en la práctica no pasa de 4.', columnas: ['Preparar', 'Preguntar', 'Cambiar', 'Memoria'], filas: [
    ['Montículo', '/arboles/monticulos-y-colas-de-prioridad/que-es-un-monticulo', 'n', '1 (ver el primero)', 'log n', 'n'],
    ['Sumas de prefijos', '/arboles/arboles-para-rangos/sumas-de-prefijos', 'n', '1', 'n', 'n'],
    ['Árbol de Fenwick', '/arboles/arboles-para-rangos/arbol-de-fenwick', 'n', 'log n', 'log n', 'n'],
    ['Árbol de segmentos', '/arboles/arboles-para-rangos/arbol-de-segmentos', 'n', 'log n', 'log n', 'n'],
    ['Tabla dispersa (mínimos)', '/arboles/arboles-para-rangos/tabla-dispersa', 'n log n', '1', 'no se puede', 'n log n'],
    ['Unión-búsqueda', '/arboles/union-busqueda/compresion-de-caminos', 'n', 'α(n)*', 'α(n)*', 'n'],
  ] },
  { titulo: 'Ordenar', nota: 'k es cuántos valores distintos puede haber y d, cuántas cifras tienen.', columnas: ['Mejor caso', 'Promedio', 'Peor caso', 'Memoria extra', 'Estable'], filas: [
    ['Burbuja', '/buscar-y-ordenar/ordenamientos-basicos/burbuja', 'n', 'n²', 'n²', '1', 'sí'],
    ['Selección', '/buscar-y-ordenar/ordenamientos-basicos/seleccion', 'n²', 'n²', 'n²', '1', 'no'],
    ['Inserción', '/buscar-y-ordenar/ordenamientos-basicos/insercion', 'n', 'n²', 'n²', '1', 'sí'],
    ['Mezcla', '/buscar-y-ordenar/ordenamiento-por-mezcla/dividir-y-mezclar', 'n log n', 'n log n', 'n log n', 'n', 'sí'],
    ['Quicksort', '/buscar-y-ordenar/quicksort/la-idea', 'n log n', 'n log n', 'n²', 'log n', 'no'],
    ['Heapsort', '/arboles/monticulos-y-colas-de-prioridad/heapsort', 'n log n', 'n log n', 'n log n', '1', 'no'],
    ['Timsort', '/buscar-y-ordenar/ordenar-en-el-mundo-real/timsort', 'n', 'n log n', 'n log n', 'n', 'sí'],
    ['Conteo', '/buscar-y-ordenar/ordenar-sin-comparar/ordenamiento-por-conteo', 'n + k', 'n + k', 'n + k', 'n + k', 'sí'],
    ['Radix', '/buscar-y-ordenar/ordenar-sin-comparar/radix', 'd·(n + k)', 'd·(n + k)', 'd·(n + k)', 'n + k', 'sí'],
  ] },
  { titulo: 'Grafos', nota: 'n son los nodos y m, las aristas.', columnas: ['Tiempo', 'Memoria', 'Sirve para'], filas: [
    ['Anchura (BFS)', '/grafos/busqueda-en-anchura/la-idea', 'n + m', 'n', 'menos pasos'],
    ['Profundidad (DFS)', '/grafos/busqueda-en-profundidad/la-idea', 'n + m', 'n', 'ciclos, grupos, orden'],
    ['Orden topológico', '/grafos/orden-topologico/algoritmo-de-kahn', 'n + m', 'n', 'tareas con requisitos'],
    ['Dijkstra con montículo', '/grafos/caminos-mas-cortos/dijkstra-con-monticulo', '(n + m) log n', 'n + m', 'camino más barato, sin negativos'],
    ['Bellman-Ford', '/grafos/caminos-mas-cortos/bellman-ford-y-ciclos-negativos', 'n·m', 'n', 'pesos negativos'],
    ['Floyd-Warshall', '/grafos/caminos-mas-cortos/floyd-warshall', 'n³', 'n²', 'todas las parejas'],
    ['Kruskal', '/grafos/arboles-de-expansion-minima/kruskal', 'm log m', 'n', 'unir todo barato'],
    ['Prim con montículo', '/grafos/arboles-de-expansion-minima/prim', '(n + m) log n', 'n + m', 'unir todo barato'],
    ['Edmonds-Karp', '/grafos/flujo-en-redes/edmonds-karp', 'n·m²', 'n + m', 'flujo máximo'],
  ] },
  { titulo: 'Técnicas', nota: 'Son los costos más habituales. Cada problema tiene los suyos.', columnas: ['Tiempo', 'Memoria', 'Cuándo'], filas: [
    ['Búsqueda binaria', '/buscar-y-ordenar/busqueda/busqueda-binaria', 'log n', '1', 'la respuesta cambia una sola vez'],
    ['Dos punteros', '/patrones-de-entrevista/dos-punteros/la-idea', 'n', '1', 'datos ordenados y parejas'],
    ['Ventana deslizante', '/patrones-de-entrevista/ventana-deslizante/ventana-variable', 'n', 'lo que guarde la ventana', 'tramos seguidos'],
    ['Pila monótona', '/patrones-de-entrevista/pila-y-cola-monotonas/pila-monotona', 'n', 'n', 'el siguiente mayor o menor'],
    ['Subconjuntos', '/tecnicas-de-diseno/backtracking/subconjuntos', 'n·2ⁿ', 'n', 'n hasta unos 20'],
    ['Permutaciones', '/tecnicas-de-diseno/backtracking/permutaciones', 'n·n!', 'n', 'n hasta unos 10'],
    ['Mochila (capacidad C)', '/tecnicas-de-diseno/programacion-dinamica-clasica/mochila-0-1', 'n·C', 'C', 'C pequeña'],
    ['Comparar dos textos', '/tecnicas-de-diseno/programacion-dinamica-clasica/subsecuencia-comun-mas-larga', 'n·m', 'n·m, o m sin reconstruir', 'parecidos y cambios'],
  ] },
];
/** Cuántos pasos da cada costo con n datos, para la tabla de tamaños */
export const CRECE: [string, (n: number) => number][] = [['1', () => 1], ['log n', (n) => Math.log2(n)], ['n', (n) => n], ['n log n', (n) => n * Math.log2(n)], ['n²', (n) => n * n], ['2ⁿ', (n) => 2 ** n]];
