import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'repite', plantilla: 'def repite(datos, pasos):\n    # Aplica los pasos sobre una copia: «cambia i j» intercambia, «pon i x» escribe, «compara i j» no toca nada.\n    return datos\n' },
    javascript: { funcion: 'repite', plantilla: 'function repite(datos, pasos) {\n  // Aplica los pasos sobre una copia: «cambia i j» intercambia, «pon i x» escribe, «compara i j» no toca nada.\n  return datos;\n}\n' },
    typescript: { funcion: 'repite', plantilla: 'function repite(datos: number[], pasos: string[]): number[] {\n  // Aplica los pasos sobre una copia: «cambia i j» intercambia, «pon i x» escribe, «compara i j» no toca nada.\n  return datos;\n}\n' },
  },
  pruebas: [
    { nombre: "selección", argumentos: [[3,1,2],["compara 1 0","compara 2 1","cambia 0 1","compara 2 1","cambia 1 2"]], espera: [1,2,3] },
    { nombre: "solo comparar", argumentos: [[1,2],["compara 1 0"]], espera: [1,2] },
    { nombre: "escribir", argumentos: [[4,1],["compara 1 0","pon 0 1","pon 1 4"]], espera: [1,4] },
    { nombre: "sin pasos", argumentos: [[9],[]], espera: [9] },
  ],
  solucion: `function repite(datos, pasos) { const xs = [...datos]; for (const p of pasos) { const [q, a, b] = p.split(' '); const i = Number(a), j = Number(b); if (q === 'cambia') { const t = xs[i]; xs[i] = xs[j]; xs[j] = t; } else if (q === 'pon') xs[i] = j; } return xs; }`,
} satisfies Ejercicio;
