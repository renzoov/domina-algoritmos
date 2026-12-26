import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'trozos_distintos', plantilla: 'def trozos_distintos(texto):\n    # ¿Cuántos trozos seguidos distintos tiene el texto? El vacío no cuenta\n    return -1\n' },
    javascript: { funcion: 'trozosDistintos', plantilla: 'function trozosDistintos(texto) {\n  // ¿Cuántos trozos seguidos distintos tiene el texto? El vacío no cuenta\n  return -1;\n}\n' },
    typescript: { funcion: 'trozosDistintos', plantilla: 'function trozosDistintos(texto: string): number {\n  // ¿Cuántos trozos seguidos distintos tiene el texto? El vacío no cuenta\n  return -1;\n}\n' },
  },
  pruebas: [
    { nombre: "banana", argumentos: ["banana"], espera: 15 },
    { nombre: "Todas distintas", argumentos: ["sol"], espera: 6 },
    { nombre: "Todas iguales", argumentos: ["aaaa"], espera: 4 },
    { nombre: "Vacío", argumentos: [""], espera: 0 },
    { nombre: "Alternas", argumentos: ["abab"], espera: 7 },
  ],
  solucion: `function trozosDistintos(t) { const s = new Set(); for (let i = 0; i < t.length; i++) for (let j = i + 1; j <= t.length; j++) s.add(t.slice(i, j)); return s.size; }`,
} satisfies Ejercicio;
