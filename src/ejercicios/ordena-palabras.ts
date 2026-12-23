import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'ordena_palabras', plantilla: 'def ordena_palabras(palabras):\n    # Ordena las palabras partiendo la lista en dos y mezclando. No uses el ordenamiento de tu lenguaje\n    return palabras\n' },
    javascript: { funcion: 'ordenaPalabras', plantilla: 'function ordenaPalabras(palabras) {\n  // Ordena las palabras partiendo la lista en dos y mezclando. No uses el ordenamiento de tu lenguaje\n  return palabras;\n}\n' },
    typescript: { funcion: 'ordenaPalabras', plantilla: 'function ordenaPalabras(palabras: string[]): string[] {\n  // Ordena las palabras partiendo la lista en dos y mezclando. No uses el ordenamiento de tu lenguaje\n  return palabras;\n}\n' },
  },
  pruebas: [
    { nombre: "Cuatro", argumentos: [["pera", "uva", "kiwi", "higo"]], espera: ["higo", "kiwi", "pera", "uva"] },
    { nombre: "Cantidad impar", argumentos: [["sol", "mar", "luz"]], espera: ["luz", "mar", "sol"] },
    { nombre: "Repetidas", argumentos: [["b", "a", "b"]], espera: ["a", "b", "b"] },
    { nombre: "Una", argumentos: [["hola"]], espera: ["hola"] },
    { nombre: "Ninguna", argumentos: [[]], espera: [] },
  ],
  solucion: `function ordenaPalabras(p) { if (p.length < 2) return p; const m = p.length >> 1, a = ordenaPalabras(p.slice(0, m)), b = ordenaPalabras(p.slice(m)), r = []; let i = 0, j = 0; while (i < a.length || j < b.length) r.push(j === b.length || (i < a.length && a[i] <= b[j]) ? a[i++] : b[j++]); return r; }`,
} satisfies Ejercicio;
