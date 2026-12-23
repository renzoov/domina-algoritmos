import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'rotaciones', plantilla: 'def rotaciones(resta, resta_izq, resta_der):\n    # Cada resta es altura izquierda menos altura derecha: del nodo, de su hijo izquierdo y del derecho. Devuelve las rotaciones que tocan, en orden. Usa solo "hijo izquierda", "hijo derecha", "nodo izquierda" o "nodo derecha"\n    return []\n' },
    javascript: { funcion: 'rotaciones', plantilla: 'function rotaciones(resta, restaIzq, restaDer) {\n  // Cada resta es altura izquierda menos altura derecha: del nodo, de su hijo izquierdo y del derecho. Devuelve las rotaciones que tocan, en orden. Usa solo "hijo izquierda", "hijo derecha", "nodo izquierda" o "nodo derecha"\n  return [];\n}\n' },
    typescript: { funcion: 'rotaciones', plantilla: 'function rotaciones(resta: number, restaIzq: number, restaDer: number): string[] {\n  // Cada resta es altura izquierda menos altura derecha: del nodo, de su hijo izquierdo y del derecho. Devuelve las rotaciones que tocan, en orden. Usa solo "hijo izquierda", "hijo derecha", "nodo izquierda" o "nodo derecha"\n  return [];\n}\n' },
  },
  pruebas: [
    { nombre: "Línea a la izquierda", argumentos: [2, 1, 0], espera: ["nodo derecha"] },
    { nombre: "Zigzag a la izquierda", argumentos: [2, -1, 0], espera: ["hijo izquierda", "nodo derecha"] },
    { nombre: "Línea a la derecha", argumentos: [-2, 0, -1], espera: ["nodo izquierda"] },
    { nombre: "Zigzag a la derecha", argumentos: [-2, 0, 1], espera: ["hijo derecha", "nodo izquierda"] },
    { nombre: "Está bien", argumentos: [1, -1, 0], espera: [] },
    { nombre: "Al borrar, hijo igualado", argumentos: [2, 0, 0], espera: ["nodo derecha"] },
  ],
  solucion: `function rotaciones(r, i, d) { if (r > 1) return i < 0 ? ['hijo izquierda', 'nodo derecha'] : ['nodo derecha']; if (r < -1) return d > 0 ? ['hijo derecha', 'nodo izquierda'] : ['nodo izquierda']; return []; }`,
} satisfies Ejercicio;
