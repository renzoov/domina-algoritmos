import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'hay', plantilla: 'def hay(palabras, patron):\n    # Un punto en el patrón vale por cualquier letra. ¿Hay alguna palabra que encaje entera?\n    return False\n' },
    javascript: { funcion: 'hay', plantilla: 'function hay(palabras, patron) {\n  // Un punto en el patrón vale por cualquier letra. ¿Hay alguna palabra que encaje entera?\n  return false;\n}\n' },
    typescript: { funcion: 'hay', plantilla: 'function hay(palabras: string[], patron: string): boolean {\n  // Un punto en el patrón vale por cualquier letra. ¿Hay alguna palabra que encaje entera?\n  return false;\n}\n' },
  },
  pruebas: [
    { nombre: "Una letra cualquiera", argumentos: [["casa", "cama", "sol"], "ca.a"], espera: true },
    { nombre: "No encaja el largo", argumentos: [["casa", "sol"], "ca."], espera: false },
    { nombre: "Todo puntos", argumentos: [["casa", "sol"], "..."], espera: true },
    { nombre: "Sin puntos", argumentos: [["casa"], "caso"], espera: false },
    { nombre: "Al principio", argumentos: [["mesa", "pesa"], ".esa"], espera: true },
  ],
  solucion: `function hay(ps, q) { const R = { h: {}, f: false }; for (const p of ps) { let n = R; for (const c of p) n = n.h[c] ??= { h: {}, f: false }; n.f = true; } const v = (n, i) => i === q.length ? n.f : q[i] === '.' ? Object.values(n.h).some((h) => v(h, i + 1)) : !!n.h[q[i]] && v(n.h[q[i]], i + 1); return v(R, 0); }`,
} satisfies Ejercicio;
