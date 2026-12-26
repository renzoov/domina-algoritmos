import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'largo_del_ciclo', plantilla: 'def largo_del_ciclo(siguiente, inicio):\n    # siguiente[i] es la posición a la que señala el nodo i, o -1. ¿Cuántos nodos forman el ciclo? Si no hay, 0\n    return -1\n' },
    javascript: { funcion: 'largoDelCiclo', plantilla: 'function largoDelCiclo(siguiente, inicio) {\n  // siguiente[i] es la posición a la que señala el nodo i, o -1. ¿Cuántos nodos forman el ciclo? Si no hay, 0\n  return -1;\n}\n' },
    typescript: { funcion: 'largoDelCiclo', plantilla: 'function largoDelCiclo(siguiente: number[], inicio: number): number {\n  // siguiente[i] es la posición a la que señala el nodo i, o -1. ¿Cuántos nodos forman el ciclo? Si no hay, 0\n  return -1;\n}\n' },
  },
  pruebas: [
    { nombre: "Vuelve al tercero", argumentos: [[1, 2, 3, 4, 2], 0], espera: 3 },
    { nombre: "Sin ciclo", argumentos: [[1, 2, -1], 0], espera: 0 },
    { nombre: "Se señala a sí mismo", argumentos: [[1, 1], 0], espera: 1 },
    { nombre: "Todos", argumentos: [[1, 2, 3, 0], 2], espera: 4 },
    { nombre: "Un ciclo al que no se llega", argumentos: [[-1, 2, 1], 0], espera: 0 },
  ],
  solucion: `function largoDelCiclo(s, a) { const v = new Map(); let k = 0; while (a !== -1) { if (v.has(a)) return k - v.get(a); v.set(a, k++); a = s[a]; } return 0; }`,
} satisfies Ejercicio;
