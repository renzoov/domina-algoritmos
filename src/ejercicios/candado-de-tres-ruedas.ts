import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'abrir', plantilla: 'def abrir(prohibidas, clave):\n    # Un candado con tres ruedas del 0 al 9 empieza en «000». Cada movimiento gira una rueda un número, arriba o abajo; del 9 se pasa al 0. Si aparece una combinación prohibida, se bloquea. ¿Movimientos mínimos? Si no se puede, -1\n    return -1\n' },
    javascript: { funcion: 'abrir', plantilla: 'function abrir(prohibidas, clave) {\n  // Un candado con tres ruedas del 0 al 9 empieza en «000». Cada movimiento gira una rueda un número, arriba o abajo; del 9 se pasa al 0. Si aparece una combinación prohibida, se bloquea. ¿Movimientos mínimos? Si no se puede, -1\n  return -1;\n}\n' },
    typescript: { funcion: 'abrir', plantilla: 'function abrir(prohibidas: string[], clave: string): number {\n  // Un candado con tres ruedas del 0 al 9 empieza en «000». Cada movimiento gira una rueda un número, arriba o abajo; del 9 se pasa al 0. Si aparece una combinación prohibida, se bloquea. ¿Movimientos mínimos? Si no se puede, -1\n  return -1;\n}\n' },
  },
  pruebas: [
    { nombre: "Sin prohibidas", argumentos: [[], "012"], espera: 3 },
    { nombre: "Hacia atrás", argumentos: [[], "090"], espera: 1 },
    { nombre: "Con un rodeo", argumentos: [["001"], "002"], espera: 4 },
    { nombre: "Bloqueado", argumentos: [["001", "010", "100", "009", "090", "900"], "555"], espera: -1 },
  ],
  solucion: `function abrir(p, k) { const v = new Set([...p, '000']), c = [['000', 0]]; if (p.includes('000')) return -1; for (const [s, d] of c) { if (s === k) return d; for (let i = 0; i < 3; i++) for (const g of [1, 9]) { const n = s.slice(0, i) + ((Number(s[i]) + g) % 10) + s.slice(i + 1); if (!v.has(n)) { v.add(n); c.push([n, d + 1]); } } } return -1; }`,
} satisfies Ejercicio;
