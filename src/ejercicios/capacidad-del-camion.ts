import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'capacidad', plantilla: 'def capacidad(pesos, dias):\n    # Un viaje al día, con los paquetes en orden y sin partirlos. Devuelve la menor carga máxima que permite enviarlos a tiempo\n    return 0\n' },
    javascript: { funcion: 'capacidad', plantilla: 'function capacidad(pesos, dias) {\n  // Un viaje al día, con los paquetes en orden y sin partirlos. Devuelve la menor carga máxima que permite enviarlos a tiempo\n  return 0;\n}\n' },
    typescript: { funcion: 'capacidad', plantilla: 'function capacidad(pesos: number[], dias: number): number {\n  // Un viaje al día, con los paquetes en orden y sin partirlos. Devuelve la menor carga máxima que permite enviarlos a tiempo\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "Tres días", argumentos: [[3, 2, 2, 4, 1, 4], 3], espera: 6 },
    { nombre: "Un solo día", argumentos: [[1, 2, 3], 1], espera: 6 },
    { nombre: "Sobran días", argumentos: [[1, 2, 9], 5], espera: 9 },
    { nombre: "Diez paquetes", argumentos: [[1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 5], espera: 15 },
    { nombre: "Un paquete", argumentos: [[7], 1], espera: 7 },
  ],
  solucion: `function capacidad(ps, dias) { let i = Math.max(...ps), d = ps.reduce((a, b) => a + b); while (i <= d) { const m = (i + d) >> 1; let t = 1, c = 0; for (const p of ps) { if (c + p > m) { t++; c = 0; } c += p; } if (t <= dias) d = m - 1; else i = m + 1; } return i; }`,
} satisfies Ejercicio;
