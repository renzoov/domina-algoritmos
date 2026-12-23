import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'cumple', plantilla: 'def cumple(colores):\n    # Los colores por niveles (hijos en 2i+1 y 2i+2): "N" negro, "R" rojo y "" hueco. ¿Raíz negra, sin dos rojos seguidos y los mismos negros en todos los caminos hasta un hueco?\n    return True\n' },
    javascript: { funcion: 'cumple', plantilla: 'function cumple(colores) {\n  // Los colores por niveles (hijos en 2i+1 y 2i+2): "N" negro, "R" rojo y "" hueco. ¿Raíz negra, sin dos rojos seguidos y los mismos negros en todos los caminos hasta un hueco?\n  return true;\n}\n' },
    typescript: { funcion: 'cumple', plantilla: 'function cumple(colores: string[]): boolean {\n  // Los colores por niveles (hijos en 2i+1 y 2i+2): "N" negro, "R" rojo y "" hueco. ¿Raíz negra, sin dos rojos seguidos y los mismos negros en todos los caminos hasta un hueco?\n  return true;\n}\n' },
  },
  pruebas: [
    { nombre: "Correcto", argumentos: [["N", "R", "N", "N", "N"]], espera: true },
    { nombre: "Raíz roja", argumentos: [["R", "N", "N"]], espera: false },
    { nombre: "Dos rojos seguidos", argumentos: [["N", "R", "N", "R", ""]], espera: false },
    { nombre: "Distintos negros", argumentos: [["N", "N", ""]], espera: false },
    { nombre: "Un hijo rojo", argumentos: [["N", "R", ""]], espera: true },
    { nombre: "Vacío", argumentos: [[]], espera: true },
  ],
  solucion: `function cumple(c) { if (c[0] === 'R') return false; const v = (i, rojo) => { const x = c[i]; if (!x) return 1; if (rojo && x === 'R') return 0; const a = v(2 * i + 1, x === 'R'), b = v(2 * i + 2, x === 'R'); return a && a === b ? a + (x === 'N' ? 1 : 0) : 0; }; return v(0, false) > 0; }`,
} satisfies Ejercicio;
