import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'es_monticulo', plantilla: 'def es_monticulo(datos):\n    # El arreglo guarda un árbol completo (hijos en 2i+1 y 2i+2). ¿Es un montículo de mínimos: ningún hijo menor que su padre?\n    return True\n' },
    javascript: { funcion: 'esMonticulo', plantilla: 'function esMonticulo(datos) {\n  // El arreglo guarda un árbol completo (hijos en 2i+1 y 2i+2). ¿Es un montículo de mínimos: ningún hijo menor que su padre?\n  return true;\n}\n' },
    typescript: { funcion: 'esMonticulo', plantilla: 'function esMonticulo(datos: number[]): boolean {\n  // El arreglo guarda un árbol completo (hijos en 2i+1 y 2i+2). ¿Es un montículo de mínimos: ningún hijo menor que su padre?\n  return true;\n}\n' },
  },
  pruebas: [
    { nombre: "Correcto", argumentos: [[1, 4, 2, 9, 5, 7, 3]], espera: true },
    { nombre: "Con iguales", argumentos: [[2, 2, 3, 2]], espera: true },
    { nombre: "Falla el último", argumentos: [[1, 4, 2, 9, 3]], espera: false },
    { nombre: "Falla la raíz", argumentos: [[5, 1]], espera: false },
    { nombre: "Vacío", argumentos: [[]], espera: true },
  ],
  solucion: `function esMonticulo(d) { return d.every((x, i) => i === 0 || d[(i - 1) >> 1] <= x); }`,
} satisfies Ejercicio;
