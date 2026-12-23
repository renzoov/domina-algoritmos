import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'fallos', plantilla: 'def fallos(cabe, pedidos):\n    # Una caché LRU vacía. ¿Cuántos pedidos no estaban dentro?\n    return 0\n' },
    javascript: { funcion: 'fallos', plantilla: 'function fallos(cabe, pedidos) {\n  // Una caché LRU vacía. ¿Cuántos pedidos no estaban dentro?\n  return 0;\n}\n' },
    typescript: { funcion: 'fallos', plantilla: 'function fallos(cabe: number, pedidos: number[]): number {\n  // Una caché LRU vacía. ¿Cuántos pedidos no estaban dentro?\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "Uno vuelve", argumentos: [2, [1, 2, 1, 3, 1]], espera: 3 },
    { nombre: "Dando vueltas", argumentos: [2, [1, 2, 3, 1, 2, 3]], espera: 6 },
    { nombre: "Caben todos", argumentos: [3, [1, 2, 3, 1, 2, 3]], espera: 3 },
    { nombre: "Siempre el mismo", argumentos: [1, [7, 7, 7]], espera: 1 },
    { nombre: "Sin pedidos", argumentos: [2, []], espera: 0 },
  ],
  solucion: `function fallos(k, ps) { const m = new Map(); let c = 0; for (const p of ps) { if (m.has(p)) m.delete(p); else { c++; if (m.size === k) m.delete(m.keys().next().value); } m.set(p, 1); } return c; }`,
} satisfies Ejercicio;
