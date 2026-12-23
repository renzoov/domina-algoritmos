import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'colocar', plantilla: 'def colocar(llaves, casillas):\n    # Sondeo lineal: si está ocupada, prueba la siguiente. Devuelve la tabla, con -1 en las libres. Ignora las repetidas y las que no caben\n    return llaves\n' },
    javascript: { funcion: 'colocar', plantilla: 'function colocar(llaves, casillas) {\n  // Sondeo lineal: si está ocupada, prueba la siguiente. Devuelve la tabla, con -1 en las libres. Ignora las repetidas y las que no caben\n  return llaves;\n}\n' },
    typescript: { funcion: 'colocar', plantilla: 'function colocar(llaves: number[], casillas: number): number[] {\n  // Sondeo lineal: si está ocupada, prueba la siguiente. Devuelve la tabla, con -1 en las libres. Ignora las repetidas y las que no caben\n  return llaves;\n}\n' },
  },
  pruebas: [
    { nombre: "Se corren", argumentos: [[10, 17, 4], 7], espera: [-1, -1, -1, 10, 17, 4, -1] },
    { nombre: "Da la vuelta", argumentos: [[4, 9], 5], espera: [9, -1, -1, -1, 4] },
    { nombre: "Repetida", argumentos: [[3, 3], 4], espera: [-1, -1, -1, 3] },
    { nombre: "Llena", argumentos: [[1, 2, 3], 2], espera: [2, 1] },
    { nombre: "Sin llaves", argumentos: [[], 3], espera: [-1, -1, -1] },
  ],
  solucion: `function colocar(ls, m) { const d = Array(m).fill(-1); for (const x of ls) for (let i = 0; i < m; i++) { const p = (x + i) % m; if (d[p] === x) break; if (d[p] < 0) { d[p] = x; break; } } return d; }`,
} satisfies Ejercicio;
