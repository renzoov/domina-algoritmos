// Las tarjetas de /proyectos, en orden: qué se practica y el dibujo de puntos de cada una.
// El título, los pasos y sus direcciones salen del temario (PROYECTOS en src/data/temario.ts).
export interface Tarjeta { resumen: string; temas: string[]; /** Sección que conviene haber leído */ antes: number; color: string; describe: string; dibuja: (t: Tablero) => void }

export const ANCHO = 31, ALTO = 15;
const L = '#b6ff00', V = '#a550ff', F = '#ff2fa0', C = '#00d5ff', A = '#ffd500', B = '#ffffff';

/** Un tablero de 31 × 15 puntos en el que se dibuja con coordenadas enteras */
export class Tablero {
  puntos = new Map<string, string>();
  p(x: number, y: number, c: string) { if (x >= 0 && y >= 0 && x < ANCHO && y < ALTO) this.puntos.set(`${x},${y}`, c); }
  caja(x: number, y: number, w: number, h: number, c: string) { for (let i = 0; i < w; i++) for (let j = 0; j < h; j++) this.p(x + i, y + j, c); }
  linea(x: number, y: number, u: number, v: number, c: string) { const n = Math.max(Math.abs(u - x), Math.abs(v - y)) || 1; for (let i = 0; i <= n; i++) this.p(Math.round(x + ((u - x) * i) / n), Math.round(y + ((v - y) * i) / n), c); }
  forma(x: number, y: number, filas: string[], c: string) { filas.forEach((f, j) => [...f].forEach((v, i) => { if (v === '1') this.p(x + i, y + j, c); })); }
  /** Un trazo de SVG por color: cada punto es una línea de largo cero con las puntas redondas */
  trazos() { const s = new Map<string, string>(); for (const [k, c] of this.puntos) { const [x, y] = k.split(','); s.set(c, `${s.get(c) ?? ''}M${x}.5 ${y}.5h0`); } return [...s].map(([color, d]) => ({ color, d })); }
}
/** Laberinto de 15 × 7 salas hecho con DFS y un azar que siempre es el mismo, con su salida */
export function laberinto(t: Tablero, semilla = 44) {
  let s = semilla; const azar = (n: number) => (s = (s * 48271) % 2147483647) % n, libre = new Set(['1,1']), pila = [[1, 1]], viene = new Map<string, number[]>();
  while (pila.length) {
    const [x, y] = pila.at(-1)!, van = [[2, 0], [-2, 0], [0, 2], [0, -2]].filter(([a, b]) => x + a > 0 && x + a < ANCHO && y + b > 0 && y + b < ALTO && !libre.has(`${x + a},${y + b}`));
    if (!van.length) { pila.pop(); continue; }
    const [a, b] = van[azar(van.length)]; libre.add(`${x + a / 2},${y + b / 2}`).add(`${x + a},${y + b}`); viene.set(`${x + a},${y + b}`, [x, y]); pila.push([x + a, y + b]);
  }
  for (let y = 0; y < ALTO; y++) for (let x = 0; x < ANCHO; x++) if (!libre.has(`${x},${y}`)) t.p(x, y, '#6b3fa3');
  for (let q = [ANCHO - 2, ALTO - 2]; viene.has(q.join()); q = viene.get(q.join())!) t.linea(q[0], q[1], ...(viene.get(q.join()) as [number, number]), L);
  t.p(1, 1, F); t.p(ANCHO - 2, ALTO - 2, F);
}

export const TARJETAS: Tarjeta[] = [
  { resumen: 'Un arreglo dinámico, una lista doble, una tabla hash, un montículo y un árbol, hechos por ti. Y después, contra los de tu lenguaje.', temas: ['Arreglos', 'Listas', 'Tablas hash', 'Montículos', 'Árboles'], antes: 27, color: L, describe: 'Un árbol de bloques de colores',
    dibuja: (t) => { const n: [number, number, string][] = [[14, 0, L], [6, 6, C], [22, 6, F], [2, 12, V], [10, 12, V], [18, 12, A], [26, 12, A]]; for (const [a, b] of [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]]) t.linea(n[a][0] + 1, n[a][1] + 1, n[b][0] + 1, n[b][1] + 1, '#6d6480'); for (const [x, y, c] of n) t.caja(x, y, 3, 3, c); } },
  { resumen: 'Siete ordenamientos que escriben cada paso, y una página que los anima.', temas: ['Ordenar', 'Contar pasos', 'Medir'], antes: 23, color: F, describe: 'Barras de puntos a medio ordenar',
    dibuja: (t) => [2, 3, 5, 6, 8, 13, 7, 11, 9, 14].forEach((h, i) => t.caja(i * 3 + 1, ALTO - h, 2, h, i === 5 || i === 6 ? B : i < 5 ? L : i % 2 ? F : V)) },
  { resumen: 'Encuentra lo que buscas, completa lo que escribes y perdona las faltas.', temas: ['Tries', 'Tablas hash', 'Distancia de edición'], antes: 47, color: C, describe: 'Una caja de búsqueda con la palabra gato y tres resultados',
    dibuja: (t) => { t.linea(0, 0, 30, 0, C); t.linea(0, 8, 30, 8, C); t.linea(0, 0, 0, 8, C); t.linea(30, 0, 30, 8, C); const l = [['011', '100', '101', '101', '011'], ['010', '101', '111', '101', '101'], ['111', '010', '010', '010', '010'], ['111', '101', '101', '101', '111']]; l.forEach((f, i) => t.forma(3 + i * 5, 2, f, i < 3 ? B : L)); t.linea(24, 2, 24, 6, F); [22, 27, 16].forEach((w, i) => t.linea(0, 10 + i * 2, w, 10 + i * 2, i ? '#6d6480' : A)); } },
  { resumen: 'Calles de verdad de OpenStreetMap y el camino más corto entre dos esquinas.', temas: ['Grafos', 'Dijkstra', 'A*'], antes: 37, color: A, describe: 'Un mapa de calles con una ruta marcada',
    dibuja: (t) => { for (const y of [1, 5, 9, 13]) t.linea(0, y, 30, y, '#6d6480'); for (const x of [3, 9, 15, 21, 27]) t.linea(x, 0, x, 14, '#6d6480'); t.linea(0, 11, 12, -1, V); for (const [a, b, c, d] of [[3, 13, 9, 13], [9, 13, 9, 9], [9, 9, 21, 9], [21, 9, 21, 1], [21, 1, 27, 1]]) t.linea(a, b, c, d, L); t.caja(2, 12, 3, 3, F); t.caja(26, 0, 3, 3, F); } },
  { resumen: 'Comprime cualquier archivo, recupéralo sin perder un solo bit y mídete contra gzip.', temas: ['Huffman', 'LZ77', 'Bits', 'Montículos'], antes: 55, color: V, describe: 'Un bloque grande de puntos que se convierte en uno pequeño',
    dibuja: (t) => { const c = [V, F, A, C, L]; for (let y = 0; y < 15; y++) for (let x = 0; x < 13; x++) t.p(x + 1, y, c[(x * 7 + y * 3 + ((x * y) % 4)) % 5]); t.forma(16, 5, ['00100', '00010', '11111', '00010', '00100'], B); for (let y = 0; y < 5; y++) for (let x = 0; x < 6; x++) t.p(24 + x, 5 + y, c[(x + y * 2) % 5]); } },
  { resumen: 'Qué cambió entre dos versiones, y parches que se aplican y se deshacen.', temas: ['Subsecuencias', 'Myers', 'Textos'], antes: 47, color: L, describe: 'Líneas de texto quitadas en rojo y añadidas en verde',
    dibuja: (t) => { ([[0, 24], [-1, 18], [1, 21], [0, 26], [1, 15]] as const).forEach(([s, w], i) => { const y = i * 3 + 1, c = s < 0 ? '#ff4a4a' : s ? '#00e676' : '#6d6480'; if (s) { t.linea(0, y, 2, y, c); if (s > 0) t.linea(1, y - 1, 1, y + 1, c); } t.linea(5, y, 4 + w, y, c); }); } },
  { resumen: 'Laberintos que se generan solos, su salida, y sudokus difíciles en un suspiro.', temas: ['DFS y BFS', 'Kruskal', 'Backtracking'], antes: 45, color: F, describe: 'Un laberinto con la salida marcada', dibuja: laberinto },
  { resumen: 'Guarda datos en memoria y en disco de tres formas, y mide cuándo gana cada una.', temas: ['Tablas hash', 'Skip list', 'Árboles B', 'Caché LRU'], antes: 32, color: C, describe: 'Llaves que llegan a una pila de discos',
    dibuja: (t) => { [0, 5, 10].forEach((y, i) => { const c = [L, C, V][i]; t.linea(16, y, 28, y, c); t.caja(15, y + 1, 15, 2, c); t.linea(16, y + 3, 28, y + 3, c); t.p(26, y + 1, B); t.linea(0, y + 1, 3, y + 1, A); t.p(2, y + 2, A); t.linea(6, y + 1, 12, y + 1, '#6d6480'); }); } },
  { resumen: 'Sugiere amistades, mide a cuántos pasos está cada persona y descubre grupos.', temas: ['BFS', 'Unión-búsqueda', 'PageRank'], antes: 41, color: A, describe: 'Dos grupos de personas unidos por un solo enlace',
    dibuja: (t) => { const n: [number, number, string][] = [[2, 2, C], [9, 1, C], [5, 7, C], [1, 12, C], [11, 11, C], [20, 4, F], [27, 1, F], [28, 9, F], [21, 12, F]]; for (const [a, b] of [[0, 1], [0, 2], [1, 2], [2, 3], [2, 4], [1, 4], [5, 6], [6, 7], [5, 8], [7, 8], [5, 7]]) t.linea(n[a][0] + 1, n[a][1], n[b][0] + 1, n[b][1], '#6d6480'); t.linea(n[4][0] + 1, n[4][1], n[5][0] + 1, n[5][1], A); for (const [x, y, c] of n) { t.caja(x, y, 3, 1, c); t.p(x + 1, y - 1, c); t.p(x + 1, y + 1, c); } } },
  { resumen: 'Ordena las tareas, avisa de los círculos, encuentra lo que no puede retrasarse y ponlo todo en el calendario.', temas: ['Orden topológico', 'Ruta crítica', 'Montículos', 'Intervalos'], antes: 44, color: V, describe: 'Un calendario de tareas con las urgentes destacadas',
    dibuja: (t) => { for (const x of [0, 6, 12, 18, 24, 30]) t.linea(x, 0, x, 14, '#443d54'); ([[0, 7, F], [3, 8, V], [7, 9, F], [12, 7, C], [16, 8, F], [20, 5, V], [24, 7, F]] as const).forEach(([x, w, c], i) => t.linea(x, i * 2 + 1, x + w - 1, i * 2 + 1, c)); } },
];
