import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'casillas', plantilla: 'def casillas(capacidad, operaciones):\n    # Un número positivo entra, si cabe; un 0 saca al primero. Devuelve el arreglo por dentro, con -1 en las casillas libres\n    return operaciones\n' },
    javascript: { funcion: 'casillas', plantilla: 'function casillas(capacidad, operaciones) {\n  // Un número positivo entra, si cabe; un 0 saca al primero. Devuelve el arreglo por dentro, con -1 en las casillas libres\n  return operaciones;\n}\n' },
    typescript: { funcion: 'casillas', plantilla: 'function casillas(capacidad: number, operaciones: number[]): number[] {\n  // Un número positivo entra, si cabe; un 0 saca al primero. Devuelve el arreglo por dentro, con -1 en las casillas libres\n  return operaciones;\n}\n' },
  },
  pruebas: [
    { nombre: "Da la vuelta", argumentos: [3, [7, 3, 9, 0, 5]], espera: [5, 3, 9] },
    { nombre: "Llena: no entra", argumentos: [2, [1, 2, 3]], espera: [1, 2] },
    { nombre: "Huecos al principio", argumentos: [4, [7, 3, 9, 0, 0]], espera: [-1, -1, 9, -1] },
    { nombre: "Se vacía y sigue donde iba", argumentos: [3, [1, 2, 0, 0, 8]], espera: [-1, -1, 8] },
    { nombre: "Sacar sin nadie", argumentos: [2, [0, 4]], espera: [4, -1] },
  ],
  solucion: `function casillas(c, o) { const d = Array(c).fill(-1); let f = 0, n = 0; for (const x of o) { if (x) { if (n < c) { d[(f + n) % c] = x; n++; } } else if (n) { d[f] = -1; f = (f + 1) % c; n--; } } return d; }`,
} satisfies Ejercicio;
