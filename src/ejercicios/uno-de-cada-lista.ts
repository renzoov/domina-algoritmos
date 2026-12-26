import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'por_turnos', plantilla: 'def por_turnos(listas):\n    # Toma uno de cada lista, por turnos. Las que se acaban se saltan. Devuelve el orden en que salen\n    return None\n' },
    javascript: { funcion: 'porTurnos', plantilla: 'function porTurnos(listas) {\n  // Toma uno de cada lista, por turnos. Las que se acaban se saltan. Devuelve el orden en que salen\n  return null;\n}\n' },
    typescript: { funcion: 'porTurnos', plantilla: 'function porTurnos(listas: number[][]): number[] {\n  // Toma uno de cada lista, por turnos. Las que se acaban se saltan. Devuelve el orden en que salen\n  return null;\n}\n' },
  },
  pruebas: [
    { nombre: "Tres listas", argumentos: [[[1, 2, 3], [4], [5, 6]]], espera: [1, 4, 5, 2, 6, 3] },
    { nombre: "Con una vacía", argumentos: [[[], [7, 8]]], espera: [7, 8] },
    { nombre: "Una sola", argumentos: [[[3, 1]]], espera: [3, 1] },
    { nombre: "Ninguna", argumentos: [[]], espera: [] },
  ],
  solucion: `function porTurnos(ls) { const r = []; for (let i = 0; ls.some((x) => i < x.length); i++) for (const x of ls) if (i < x.length) r.push(x[i]); return r; }`,
} satisfies Ejercicio;
