import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'palindromo_por_delante', plantilla: 'def palindromo_por_delante(texto):\n    # Añade letras solo por delante, las menos posibles, para que el texto sea un palíndromo\n    return "?"\n' },
    javascript: { funcion: 'palindromoPorDelante', plantilla: 'function palindromoPorDelante(texto) {\n  // Añade letras solo por delante, las menos posibles, para que el texto sea un palíndromo\n  return "?";\n}\n' },
    typescript: { funcion: 'palindromoPorDelante', plantilla: 'function palindromoPorDelante(texto: string): string {\n  // Añade letras solo por delante, las menos posibles, para que el texto sea un palíndromo\n  return "?";\n}\n' },
  },
  pruebas: [
    { nombre: "Sobran dos", argumentos: ["anasol"], espera: "losanasol" },
    { nombre: "Ya lo es", argumentos: ["reconocer"], espera: "reconocer" },
    { nombre: "Todas distintas", argumentos: ["abc"], espera: "cbabc" },
    { nombre: "Vacío", argumentos: [""], espera: "" },
    { nombre: "Letras iguales", argumentos: ["aab"], espera: "baab" },
  ],
  solucion: `function palindromoPorDelante(t) { const r = [...t].reverse().join(''), s = t + '#' + r, b = [0]; for (let i = 1, k = 0; i < s.length; i++) { while (k && s[i] !== s[k]) k = b[k - 1]; if (s[i] === s[k]) k++; b[i] = k; } return r.slice(0, t.length - b.at(-1)) + t; }`,
} satisfies Ejercicio;
