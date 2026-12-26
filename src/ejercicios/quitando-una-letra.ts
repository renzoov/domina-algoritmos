import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'casi_palindromo', plantilla: 'def casi_palindromo(texto):\n    # ¿Es palíndromo, o lo sería quitando una sola letra? Solo hay letras minúsculas\n    return None\n' },
    javascript: { funcion: 'casiPalindromo', plantilla: 'function casiPalindromo(texto) {\n  // ¿Es palíndromo, o lo sería quitando una sola letra? Solo hay letras minúsculas\n  return null;\n}\n' },
    typescript: { funcion: 'casiPalindromo', plantilla: 'function casiPalindromo(texto: string): boolean {\n  // ¿Es palíndromo, o lo sería quitando una sola letra? Solo hay letras minúsculas\n  return null;\n}\n' },
  },
  pruebas: [
    { nombre: "Sobra una por la derecha", argumentos: ["anitaa"], espera: false },
    { nombre: "Ya lo es", argumentos: ["reconocer"], espera: true },
    { nombre: "Sobra una en medio", argumentos: ["reconoicer"], espera: true },
    { nombre: "Hay que quitar la de la izquierda", argumentos: ["cabba"], espera: true },
    { nombre: "Harían falta dos", argumentos: ["abcda"], espera: false },
    { nombre: "Una letra", argumentos: ["a"], espera: true },
  ],
  solucion: `function casiPalindromo(t) { const ok = (i, j) => { while (i < j) if (t[i++] !== t[j--]) return false; return true; }; for (let i = 0, j = t.length - 1; i < j; i++, j--) if (t[i] !== t[j]) return ok(i + 1, j) || ok(i, j - 1); return true; }`,
} satisfies Ejercicio;
