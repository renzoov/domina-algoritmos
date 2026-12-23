import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'mezcla_en_su_sitio', plantilla: 'def mezcla_en_su_sitio(a, n, b):\n    # Los n primeros de a están en orden y detrás hay ceros de sobra, justo para que quepa b. Mezcla b dentro de a y devuelve a\n    return a\n' },
    javascript: { funcion: 'mezclaEnSuSitio', plantilla: 'function mezclaEnSuSitio(a, n, b) {\n  // Los n primeros de a están en orden y detrás hay ceros de sobra, justo para que quepa b. Mezcla b dentro de a y devuelve a\n  return a;\n}\n' },
    typescript: { funcion: 'mezclaEnSuSitio', plantilla: 'function mezclaEnSuSitio(a: number[], n: number, b: number[]): number[] {\n  // Los n primeros de a están en orden y detrás hay ceros de sobra, justo para que quepa b. Mezcla b dentro de a y devuelve a\n  return a;\n}\n' },
  },
  pruebas: [
    { nombre: "Tres y tres", argumentos: [[1, 5, 8, 0, 0, 0], 3, [2, 6, 9]], espera: [1, 2, 5, 6, 8, 9] },
    { nombre: "Todos los de b antes", argumentos: [[7, 8, 0, 0], 2, [1, 2]], espera: [1, 2, 7, 8] },
    { nombre: "a no tiene datos", argumentos: [[0, 0], 0, [3, 4]], espera: [3, 4] },
    { nombre: "b está vacía", argumentos: [[1, 2], 2, []], espera: [1, 2] },
    { nombre: "Iguales", argumentos: [[2, 2, 0], 2, [2]], espera: [2, 2, 2] },
  ],
  solucion: `function mezclaEnSuSitio(a, n, b) { let i = n - 1, j = b.length - 1; for (let k = n + b.length - 1; j >= 0; k--) a[k] = i >= 0 && a[i] > b[j] ? a[i--] : b[j--]; return a; }`,
} satisfies Ejercicio;
