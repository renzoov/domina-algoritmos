import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'buena', plantilla: 'def buena(n, aristas, meta, pista):\n    # Aristas no dirigidas [a, b, peso]. pista[x] es lo que alguien calcula que falta desde x hasta la meta. ¿Es segura para A*, es decir, no se pasa nunca de la distancia real?\n    return False\n' },
    javascript: { funcion: 'buena', plantilla: 'function buena(n, aristas, meta, pista) {\n  // Aristas no dirigidas [a, b, peso]. pista[x] es lo que alguien calcula que falta desde x hasta la meta. ¿Es segura para A*, es decir, no se pasa nunca de la distancia real?\n  return false;\n}\n' },
    typescript: { funcion: 'buena', plantilla: 'function buena(n: number, aristas: number[][], meta: number, pista: number[]): boolean {\n  // Aristas no dirigidas [a, b, peso]. pista[x] es lo que alguien calcula que falta desde x hasta la meta. ¿Es segura para A*, es decir, no se pasa nunca de la distancia real?\n  return false;\n}\n' },
  },
  pruebas: [
    { nombre: "Se queda corta", argumentos: [3, [[0, 1, 4], [1, 2, 3]], 2, [6, 3, 0]], espera: true },
    { nombre: "Se pasa en uno", argumentos: [3, [[0, 1, 4], [1, 2, 3]], 2, [8, 3, 0]], espera: false },
    { nombre: "Todo ceros", argumentos: [3, [[0, 1, 4], [1, 2, 3]], 2, [0, 0, 0]], espera: true },
    { nombre: "Hay un atajo", argumentos: [3, [[0, 1, 4], [1, 2, 3], [0, 2, 5]], 2, [6, 3, 0]], espera: false },
  ],
  solucion: `function buena(n, as, m, h) { const d = Array(n).fill(Infinity); d[m] = 0; for (let i = 0; i < n; i++) for (const [a, b, p] of as) { d[a] = Math.min(d[a], d[b] + p); d[b] = Math.min(d[b], d[a] + p); } return h.every((x, i) => x <= d[i]); }`,
} satisfies Ejercicio;
