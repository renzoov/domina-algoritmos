import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'es_palindromo', plantilla: 'def es_palindromo(texto):\n    # Devuelve si el texto se lee igual al revés, sin crear otro texto\n    return False\n' },
    javascript: { funcion: 'esPalindromo', plantilla: 'function esPalindromo(texto) {\n  // Devuelve si el texto se lee igual al revés, sin crear otro texto\n  return false;\n}\n' },
    typescript: { funcion: 'esPalindromo', plantilla: 'function esPalindromo(texto: string): boolean {\n  // Devuelve si el texto se lee igual al revés, sin crear otro texto\n  return false;\n}\n' },
  },
  pruebas: [
    { nombre: "Largo impar", argumentos: ["reconocer"], espera: true },
    { nombre: "Largo par", argumentos: ["noon"], espera: true },
    { nombre: "Falla en el centro", argumentos: ["casaca"], espera: false },
    { nombre: "Falla en los extremos", argumentos: ["casas"], espera: false },
    { nombre: "Una letra", argumentos: ["a"], espera: true },
    { nombre: "Texto vacío", argumentos: [""], espera: true },
  ],
  solucion: `function esPalindromo(t) { let i = 0, j = t.length - 1; while (i < j) { if (t[i] !== t[j]) return false; i++; j--; } return true; }`,
} satisfies Ejercicio;
