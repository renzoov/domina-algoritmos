import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'suma_del_podio', plantilla: 'def suma_del_podio(puntos, k):\n    # Devuelve la suma de los k mayores, sin ordenar toda la lista. k no pasa del tamaño de la lista\n    return 0\n' },
    javascript: { funcion: 'sumaDelPodio', plantilla: 'function sumaDelPodio(puntos, k) {\n  // Devuelve la suma de los k mayores, sin ordenar toda la lista. k no pasa del tamaño de la lista\n  return 0;\n}\n' },
    typescript: { funcion: 'sumaDelPodio', plantilla: 'function sumaDelPodio(puntos: number[], k: number): number {\n  // Devuelve la suma de los k mayores, sin ordenar toda la lista. k no pasa del tamaño de la lista\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "Los tres mejores", argumentos: [[40, 10, 90, 60, 30], 3], espera: 190 },
    { nombre: "Con empates", argumentos: [[5, 5, 5, 1], 2], espera: 10 },
    { nombre: "Todos", argumentos: [[1, 2, 3], 3], espera: 6 },
    { nombre: "Ninguno", argumentos: [[1, 2, 3], 0], espera: 0 },
    { nombre: "Negativos", argumentos: [[-5, -1, -3], 2], espera: -4 },
  ],
  solucion: `function sumaDelPodio(l, k) { if (k === 0) return 0; const p = l[l.length >> 1], a = l.filter((x) => x > p), i = l.filter((x) => x === p), s = (x) => x.reduce((u, v) => u + v, 0); if (k <= a.length) return sumaDelPodio(a, k); if (k <= a.length + i.length) return s(a) + p * (k - a.length); return s(a) + s(i) + sumaDelPodio(l.filter((x) => x < p), k - a.length - i.length); }`,
} satisfies Ejercicio;
