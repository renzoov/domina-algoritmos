import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'tabla', plantilla: 'def tabla(equipos, puntos):\n    # puntos[i] son los de equipos[i]. Devuelve los equipos, de más a menos puntos; en un empate, por orden alfabético\n    return equipos\n' },
    javascript: { funcion: 'tabla', plantilla: 'function tabla(equipos, puntos) {\n  // puntos[i] son los de equipos[i]. Devuelve los equipos, de más a menos puntos; en un empate, por orden alfabético\n  return equipos;\n}\n' },
    typescript: { funcion: 'tabla', plantilla: 'function tabla(equipos: string[], puntos: number[]): string[] {\n  // puntos[i] son los de equipos[i]. Devuelve los equipos, de más a menos puntos; en un empate, por orden alfabético\n  return equipos;\n}\n' },
  },
  pruebas: [
    { nombre: "Con empate", argumentos: [["Rojo", "Azul", "Verde"], [10, 10, 12]], espera: ["Verde", "Azul", "Rojo"] },
    { nombre: "Sin empates", argumentos: [["A", "B", "C"], [1, 3, 2]], espera: ["B", "C", "A"] },
    { nombre: "Todos iguales", argumentos: [["C", "A", "B"], [0, 0, 0]], espera: ["A", "B", "C"] },
    { nombre: "Uno", argumentos: [["Solo"], [5]], espera: ["Solo"] },
    { nombre: "Ninguno", argumentos: [[], []], espera: [] },
  ],
  solucion: `function tabla(e, p) { return e.map((n, i) => [n, p[i]]).sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1)).map((x) => x[0]); }`,
} satisfies Ejercicio;
