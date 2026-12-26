import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'comprime', plantilla: 'def comprime(texto, letras):\n    # Comprime con LZW. Las primeras entradas del diccionario son «letras», en orden desde el 0\n    return []\n' },
    javascript: { funcion: 'comprime', plantilla: 'function comprime(texto, letras) {\n  // Comprime con LZW. Las primeras entradas del diccionario son «letras», en orden desde el 0\n  return [];\n}\n' },
    typescript: { funcion: 'comprime', plantilla: 'function comprime(texto: string, letras: string): number[] {\n  // Comprime con LZW. Las primeras entradas del diccionario son «letras», en orden desde el 0\n  return [];\n}\n' },
  },
  pruebas: [
    { nombre: "Alternas", argumentos: ["ABABABA", "AB"], espera: [0, 1, 2, 4] },
    { nombre: "Iguales", argumentos: ["AAAAAA", "A"], espera: [0, 1, 2] },
    { nombre: "Nada que aprovechar", argumentos: ["ABC", "ABC"], espera: [0, 1, 2] },
    { nombre: "Vacío", argumentos: ["", "AB"], espera: [] },
    { nombre: "Más larga", argumentos: ["CASACASA", "ACS"], espera: [1, 0, 2, 0, 3, 5] },
  ],
  solucion: `function comprime(t, ls) { const d = new Map([...ls].map((c, i) => [c, i])), r = []; let w = ''; for (const c of t) { if (d.has(w + c)) w += c; else { r.push(d.get(w)); d.set(w + c, d.size); w = c; } } if (w) r.push(d.get(w)); return r; }`,
} satisfies Ejercicio;
