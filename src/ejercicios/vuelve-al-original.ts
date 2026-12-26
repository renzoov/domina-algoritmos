import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'vuelve', plantilla: 'def vuelve(rachas):\n    # Una lista se guardó como diferencias con el anterior (el primero, con 0) y después por rachas: [diferencia, veces]. Recupera la lista\n    return None\n' },
    javascript: { funcion: 'vuelve', plantilla: 'function vuelve(rachas) {\n  // Una lista se guardó como diferencias con el anterior (el primero, con 0) y después por rachas: [diferencia, veces]. Recupera la lista\n  return null;\n}\n' },
    typescript: { funcion: 'vuelve', plantilla: 'function vuelve(rachas: number[][]): number[] {\n  // Una lista se guardó como diferencias con el anterior (el primero, con 0) y después por rachas: [diferencia, veces]. Recupera la lista\n  return null;\n}\n' },
  },
  pruebas: [
    { nombre: "Sube y se para", argumentos: [[[10, 1], [2, 3], [0, 2]]], espera: [10, 12, 14, 16, 16, 16] },
    { nombre: "Baja", argumentos: [[[5, 1], [-1, 4]]], espera: [5, 4, 3, 2, 1] },
    { nombre: "Todo ceros", argumentos: [[[0, 3]]], espera: [0, 0, 0] },
    { nombre: "Nada", argumentos: [[]], espera: [] },
  ],
  solucion: `function vuelve(rs) { let v = 0; const s = []; for (const [d, n] of rs) for (let i = 0; i < n; i++) s.push((v += d)); return s; }`,
} satisfies Ejercicio;
