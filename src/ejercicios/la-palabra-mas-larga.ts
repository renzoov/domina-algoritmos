import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'mas_larga', plantilla: 'def mas_larga(letras, palabras):\n    # ¿Cuál es la palabra más larga que se forma borrando letras, sin cambiar el orden? Si empatan, la primera. Si no hay, ""\n    return "?"\n' },
    javascript: { funcion: 'masLarga', plantilla: 'function masLarga(letras, palabras) {\n  // ¿Cuál es la palabra más larga que se forma borrando letras, sin cambiar el orden? Si empatan, la primera. Si no hay, ""\n  return "?";\n}\n' },
    typescript: { funcion: 'masLarga', plantilla: 'function masLarga(letras: string, palabras: string[]): string {\n  // ¿Cuál es la palabra más larga que se forma borrando letras, sin cambiar el orden? Si empatan, la primera. Si no hay, ""\n  return "?";\n}\n' },
  },
  pruebas: [
    { nombre: "Dos posibles", argumentos: ["murcielago", ["mulo", "cielo", "lago"]], espera: "cielo" },
    { nombre: "Empate", argumentos: ["abcde", ["ace", "bde"]], espera: "ace" },
    { nombre: "Ninguna", argumentos: ["sol", ["mar", "luz"]], espera: "" },
    { nombre: "La más larga no está en orden", argumentos: ["amor", ["roma", "mor"]], espera: "mor" },
  ],
  solucion: `function masLarga(letras, palabras) { let r = ''; for (const p of palabras) { let i = 0; for (const c of letras) if (p[i] === c) i++; if (i === p.length && p.length > r.length) r = p; } return r; }`,
} satisfies Ejercicio;
