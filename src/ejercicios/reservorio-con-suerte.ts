import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'quienes_quedan', plantilla: 'def quienes_quedan(flujo, k, suertes):\n    # Los k primeros se quedan. Desde el siguiente, cada uno usa la próxima suerte j: si j es menor que k, ocupa el puesto j; si no, pasa de largo. ¿Quiénes quedan, en orden de puesto?\n    return None\n' },
    javascript: { funcion: 'quienesQuedan', plantilla: 'function quienesQuedan(flujo, k, suertes) {\n  // Los k primeros se quedan. Desde el siguiente, cada uno usa la próxima suerte j: si j es menor que k, ocupa el puesto j; si no, pasa de largo. ¿Quiénes quedan, en orden de puesto?\n  return null;\n}\n' },
    typescript: { funcion: 'quienesQuedan', plantilla: 'function quienesQuedan(flujo: string[], k: number, suertes: number[]): string[] {\n  // Los k primeros se quedan. Desde el siguiente, cada uno usa la próxima suerte j: si j es menor que k, ocupa el puesto j; si no, pasa de largo. ¿Quiénes quedan, en orden de puesto?\n  return null;\n}\n' },
  },
  pruebas: [
    { nombre: "Entra uno", argumentos: [["ana", "eva", "luis", "sara"], 2, [1, 3]], espera: ["ana", "luis"] },
    { nombre: "Dos en el mismo puesto", argumentos: [["a", "b", "c", "d"], 1, [0, 0, 2]], espera: ["c"] },
    { nombre: "Menos que k", argumentos: [["a", "b"], 3, []], espera: ["a", "b"] },
    { nombre: "Nadie entra", argumentos: [["a", "b", "c"], 2, [2]], espera: ["a", "b"] },
  ],
  solucion: `function quienesQuedan(f, k, s) { const r = f.slice(0, k); f.slice(k).forEach((x, i) => { if (s[i] < k) r[s[i]] = x; }); return r; }`,
} satisfies Ejercicio;
