import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'caben', plantilla: 'def caben(viajes, plazas):\n    # Cada viaje es [personas, sube, baja], con paradas del 0 al 1000. Quien baja en una parada deja sitio antes de que suban otros. ¿Caben siempre?\n    return None\n' },
    javascript: { funcion: 'caben', plantilla: 'function caben(viajes, plazas) {\n  // Cada viaje es [personas, sube, baja], con paradas del 0 al 1000. Quien baja en una parada deja sitio antes de que suban otros. ¿Caben siempre?\n  return null;\n}\n' },
    typescript: { funcion: 'caben', plantilla: 'function caben(viajes: [number, number, number][], plazas: number): boolean {\n  // Cada viaje es [personas, sube, baja], con paradas del 0 al 1000. Quien baja en una parada deja sitio antes de que suban otros. ¿Caben siempre?\n  return null;\n}\n' },
  },
  pruebas: [
    { nombre: "Se cruzan", argumentos: [[[2, 1, 5], [3, 3, 7]], 4], espera: false },
    { nombre: "Caben", argumentos: [[[2, 1, 5], [3, 3, 7]], 5], espera: true },
    { nombre: "Bajan antes", argumentos: [[[3, 1, 4], [3, 4, 8]], 3], espera: true },
    { nombre: "Sin viajes", argumentos: [[], 1], espera: true },
    { nombre: "Uno grande", argumentos: [[[9, 0, 1000]], 8], espera: false },
  ],
  solucion: `function caben(v, p) { const d = Array(1002).fill(0); for (const [n, a, b] of v) { d[a] += n; d[b] -= n; } let s = 0; for (const x of d) { s += x; if (s > p) return false; } return true; }`,
} satisfies Ejercicio;
