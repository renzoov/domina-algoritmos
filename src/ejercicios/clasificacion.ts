import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'clasificacion', plantilla: 'def clasificacion(puntos):\n    # puntos[i] son los puntos del jugador i. Devuelve los jugadores, de más a menos puntos; en un empate, primero el de número menor\n    return []\n' },
    javascript: { funcion: 'clasificacion', plantilla: 'function clasificacion(puntos) {\n  // puntos[i] son los puntos del jugador i. Devuelve los jugadores, de más a menos puntos; en un empate, primero el de número menor\n  return [];\n}\n' },
    typescript: { funcion: 'clasificacion', plantilla: 'function clasificacion(puntos: number[]): number[] {\n  // puntos[i] son los puntos del jugador i. Devuelve los jugadores, de más a menos puntos; en un empate, primero el de número menor\n  return [];\n}\n' },
  },
  pruebas: [
    { nombre: "Cuatro jugadores", argumentos: [[30, 50, 20, 40]], espera: [1, 3, 0, 2] },
    { nombre: "Empate", argumentos: [[10, 30, 10, 30]], espera: [1, 3, 0, 2] },
    { nombre: "Todos iguales", argumentos: [[5, 5, 5]], espera: [0, 1, 2] },
    { nombre: "Uno", argumentos: [[8]], espera: [0] },
    { nombre: "Nadie", argumentos: [[]], espera: [] },
  ],
  solucion: `function clasificacion(p) { const r = p.map((_, i) => i); for (let i = 1; i < r.length; i++) { const v = r[i]; let j = i; while (j > 0 && p[r[j - 1]] < p[v]) { r[j] = r[j - 1]; j--; } r[j] = v; } return r; }`,
} satisfies Ejercicio;
