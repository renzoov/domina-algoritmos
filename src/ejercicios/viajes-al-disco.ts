import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'viajes', plantilla: 'def viajes(usos, caben):\n    # Cada uso es [página, 1 si la cambia o 0 si solo la lee]. Leer una que no está en memoria es un viaje al disco. Al pasarse de caben, sale la más olvidada, y si estaba cambiada, otro viaje. Al final se escriben las cambiadas que queden.\n    return 0\n' },
    javascript: { funcion: 'viajes', plantilla: 'function viajes(usos, caben) {\n  // Cada uso es [página, 1 si la cambia o 0 si solo la lee]. Leer una que no está en memoria es un viaje al disco. Al pasarse de caben, sale la más olvidada, y si estaba cambiada, otro viaje. Al final se escriben las cambiadas que queden.\n  return 0;\n}\n' },
    typescript: { funcion: 'viajes', plantilla: 'function viajes(usos: [number, number][], caben: number): number {\n  // Cada uso es [página, 1 si la cambia o 0 si solo la lee]. Leer una que no está en memoria es un viaje al disco. Al pasarse de caben, sale la más olvidada, y si estaba cambiada, otro viaje. Al final se escriben las cambiadas que queden.\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "solo leer", argumentos: [[[1,0],[2,0],[1,0]],2], espera: 2 },
    { nombre: "veinte cambios, una escritura", argumentos: [[[7,1],[7,1],[7,1],[7,1]],1], espera: 2 },
    { nombre: "sale una cambiada", argumentos: [[[1,1],[2,0],[1,0]],1], espera: 4 },
    { nombre: "en círculo", argumentos: [[[1,0],[2,0],[3,0],[1,0],[2,0],[3,0]],2], espera: 6 },
    { nombre: "nada", argumentos: [[],3], espera: 0 },
  ],
  solucion: `function viajes(usos, caben) { const m = new Map(); let n = 0; for (const [p, c] of usos) { let sucia = c === 1; if (m.has(p)) { sucia = sucia || m.get(p); m.delete(p); } else n++; m.set(p, sucia); if (m.size > caben) { const [v, s] = m.entries().next().value; m.delete(v); if (s) n++; } } for (const s of m.values()) if (s) n++; return n; }`,
} satisfies Ejercicio;
