import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'comprimir', plantilla: 'def comprimir(texto):\n    # Cambia cada racha por la letra y cuántas veces sale; si no queda más corto, devuelve el original\n    return texto\n' },
    javascript: { funcion: 'comprimir', plantilla: 'function comprimir(texto) {\n  // Cambia cada racha por la letra y cuántas veces sale; si no queda más corto, devuelve el original\n  return texto;\n}\n' },
    typescript: { funcion: 'comprimir', plantilla: 'function comprimir(texto: string): string {\n  // Cambia cada racha por la letra y cuántas veces sale; si no queda más corto, devuelve el original\n  return texto;\n}\n' },
  },
  pruebas: [
    { nombre: "Varias rachas", argumentos: ["aaabccdddd"], espera: "a3b1c2d4" },
    { nombre: "Sin rachas", argumentos: ["abc"], espera: "abc" },
    { nombre: "Igual de largo", argumentos: ["aabb"], espera: "aabb" },
    { nombre: "Una racha de más de nueve", argumentos: ["zzzzzzzzzzzz"], espera: "z12" },
    { nombre: "La misma letra en dos rachas", argumentos: ["aaaabbbaaaa"], espera: "a4b3a4" },
    { nombre: "Vacío", argumentos: [""], espera: "" },
  ],
  solucion: `function comprimir(t) { const p = []; let i = 0; while (i < t.length) { let j = i; while (j < t.length && t[j] === t[i]) j++; p.push(t[i], String(j - i)); i = j; } const r = p.join(''); return r.length < t.length ? r : t; }`,
} satisfies Ejercicio;
