import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'historial', plantilla: 'def historial(limite, acciones):\n    # Un número positivo se guarda y un 0 deshace el último. Si hay más de limite, se olvida el más viejo\n    return acciones\n' },
    javascript: { funcion: 'historial', plantilla: 'function historial(limite, acciones) {\n  // Un número positivo se guarda y un 0 deshace el último. Si hay más de limite, se olvida el más viejo\n  return acciones;\n}\n' },
    typescript: { funcion: 'historial', plantilla: 'function historial(limite: number, acciones: number[]): number[] {\n  // Un número positivo se guarda y un 0 deshace el último. Si hay más de limite, se olvida el más viejo\n  return acciones;\n}\n' },
  },
  pruebas: [
    { nombre: "Olvida el más viejo", argumentos: [3, [1, 2, 3, 4]], espera: [2, 3, 4] },
    { nombre: "Deshacer", argumentos: [3, [1, 2, 3, 4, 0]], espera: [2, 3] },
    { nombre: "Deshacer hace sitio", argumentos: [2, [1, 2, 0, 5]], espera: [1, 5] },
    { nombre: "Lo olvidado no vuelve", argumentos: [2, [1, 2, 3, 0, 0, 0]], espera: [] },
    { nombre: "Sin acciones", argumentos: [2, []], espera: [] },
  ],
  solucion: `function historial(k, a) { const d = []; for (const x of a) { if (x) { d.push(x); if (d.length > k) d.shift(); } else d.pop(); } return d; }`,
} satisfies Ejercicio;
