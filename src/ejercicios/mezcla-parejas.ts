import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'mezcla_parejas', plantilla: 'def mezcla_parejas(lista, tam):\n    # Los trozos de tamaño tam ya están en orden. Mezcla el primero con el segundo, el tercero con el cuarto… y devuelve la lista\n    return lista\n' },
    javascript: { funcion: 'mezclaParejas', plantilla: 'function mezclaParejas(lista, tam) {\n  // Los trozos de tamaño tam ya están en orden. Mezcla el primero con el segundo, el tercero con el cuarto… y devuelve la lista\n  return lista;\n}\n' },
    typescript: { funcion: 'mezclaParejas', plantilla: 'function mezclaParejas(lista: number[], tam: number): number[] {\n  // Los trozos de tamaño tam ya están en orden. Mezcla el primero con el segundo, el tercero con el cuarto… y devuelve la lista\n  return lista;\n}\n' },
  },
  pruebas: [
    { nombre: "De uno en uno", argumentos: [[6, 3, 8, 1], 1], espera: [3, 6, 1, 8] },
    { nombre: "De dos en dos", argumentos: [[3, 6, 1, 8], 2], espera: [1, 3, 6, 8] },
    { nombre: "Sobra un trozo", argumentos: [[3, 6, 1, 8, 7], 2], espera: [1, 3, 6, 8, 7] },
    { nombre: "Último trozo corto", argumentos: [[1, 3, 6, 8, 2, 7], 4], espera: [1, 2, 3, 6, 7, 8] },
    { nombre: "Vacía", argumentos: [[], 1], espera: [] },
  ],
  solucion: `function mezclaParejas(l, t) { const r = []; for (let d = 0; d < l.length; d += 2 * t) { const m = Math.min(d + t, l.length), f = Math.min(d + 2 * t, l.length); let i = d, j = m; while (i < m || j < f) r.push(j === f || (i < m && l[i] <= l[j]) ? l[i++] : l[j++]); } return r; }`,
} satisfies Ejercicio;
