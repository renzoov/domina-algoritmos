// Lección 7: tareas que se miden de verdad en el navegador del alumno. Las dos de cada pareja dan el mismo resultado.
export interface Tarea { nombre: string; prepara: () => () => number }
export interface Duelo { a: Tarea; b: Tarea; explica: string }

const N = 300_000;
const lista = () => Array.from({ length: N }, (_, i) => i % 10);
const LADO = 2048;
const matriz = () => { const m = new Int32Array(LADO * LADO); for (let i = 0; i < m.length; i++) m[i] = i % 7; return m; };
interface Nodo { v: number; sigue: Nodo | null }
/** Una lista enlazada con los nodos repartidos por la memoria, como queda tras muchos cambios */
function enlazada(n: number): Nodo {
  const nodos: Nodo[] = Array.from({ length: n }, (_, i) => ({ v: i % 10, sigue: null })), orden = nodos.map((_, i) => i);
  for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [orden[i], orden[j]] = [orden[j], orden[i]]; }
  // Los valores van en orden aunque los nodos estén salteados
  orden.forEach((k, i) => { nodos[k].v = i % 10; nodos[k].sigue = i + 1 < n ? nodos[orden[i + 1]] : null; });
  return nodos[orden[0]];
}
export const DUELOS = {
  constantes: {
    a: { nombre: 'Un ciclo que suma', prepara: () => { const l = lista(); return () => { let t = 0; for (let i = 0; i < l.length; i++) t += l[i]; return t; }; } },
    b: { nombre: 'Crea un objeto por número y luego suma', prepara: () => { const l = lista(); return () => l.map((v) => ({ v, texto: `n${v}` })).filter((o) => o.texto !== '').reduce((t, o) => t + o.v, 0); } },
    explica: 'Los dos recorren la lista un número fijo de veces: son O(n). Pero uno hace mucho más trabajo por elemento.',
  },
  cache: {
    a: { nombre: 'Fila por fila', prepara: () => { const m = matriz(); return () => { let t = 0; for (let f = 0; f < LADO; f++) for (let c = 0; c < LADO; c++) t += m[f * LADO + c]; return t; }; } },
    b: { nombre: 'Columna por columna', prepara: () => { const m = matriz(); return () => { let t = 0; for (let c = 0; c < LADO; c++) for (let f = 0; f < LADO; f++) t += m[f * LADO + c]; return t; }; } },
    explica: 'Suman los mismos 4 194 304 números. Solo cambia el orden en que los leen.',
  },
  lista: {
    a: { nombre: 'Arreglo', prepara: () => { const l = lista(); return () => { let t = 0; for (let i = 0; i < l.length; i++) t += l[i]; return t; }; } },
    b: { nombre: 'Lista enlazada', prepara: () => { const p = enlazada(N); return () => { let t = 0; for (let n: Nodo | null = p; n; n = n.sigue) t += n.v; return t; }; } },
    explica: 'Los dos recorren 300 000 números una vez: O(n) contra O(n).',
  },
} satisfies Record<string, Duelo>;
export type Cual = keyof typeof DUELOS;
/** El menor de varios tiempos: el que menos sufrió las interrupciones del sistema */
export function mejorTiempo(tarea: () => number, veces = 9): number {
  let mejor = Infinity;
  for (let i = 0; i < veces; i++) { const t = performance.now(); tarea(); mejor = Math.min(mejor, performance.now() - t); }
  return mejor;
}
