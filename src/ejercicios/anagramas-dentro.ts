import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'anagramas_dentro', plantilla: 'def anagramas_dentro(texto, palabra):\n    # ¿En qué posiciones del texto empieza un trozo con las mismas letras que la palabra, en cualquier orden?\n    return None\n' },
    javascript: { funcion: 'anagramasDentro', plantilla: 'function anagramasDentro(texto, palabra) {\n  // ¿En qué posiciones del texto empieza un trozo con las mismas letras que la palabra, en cualquier orden?\n  return null;\n}\n' },
    typescript: { funcion: 'anagramasDentro', plantilla: 'function anagramasDentro(texto: string, palabra: string): number[] {\n  // ¿En qué posiciones del texto empieza un trozo con las mismas letras que la palabra, en cualquier orden?\n  return null;\n}\n' },
  },
  pruebas: [
    { nombre: "Dos", argumentos: ["cbaxabc", "abc"], espera: [0, 4] },
    { nombre: "Seguidos", argumentos: ["abab", "ab"], espera: [0, 1, 2] },
    { nombre: "Repetidas", argumentos: ["aabaa", "aab"], espera: [0, 1, 2] },
    { nombre: "Más larga que el texto", argumentos: ["ab", "abc"], espera: [] },
    { nombre: "Ninguno", argumentos: ["xyz", "ab"], espera: [] },
  ],
  solucion: `function anagramasDentro(t, p) { const k = p.length, o = (s) => [...s].sort().join(''), r = []; for (let i = 0; i + k <= t.length; i++) if (o(t.slice(i, i + k)) === o(p)) r.push(i); return r; }`,
} satisfies Ejercicio;
