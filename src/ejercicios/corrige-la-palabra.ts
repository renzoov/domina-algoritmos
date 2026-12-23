import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'corrige', plantilla: 'def corrige(escrita, diccionario):\n    # ¿Qué palabra del diccionario necesita menos cambios (añadir, borrar o cambiar una letra)? Si empatan, la primera de la lista\n    return ""\n' },
    javascript: { funcion: 'corrige', plantilla: 'function corrige(escrita, diccionario) {\n  // ¿Qué palabra del diccionario necesita menos cambios (añadir, borrar o cambiar una letra)? Si empatan, la primera de la lista\n  return "";\n}\n' },
    typescript: { funcion: 'corrige', plantilla: 'function corrige(escrita: string, diccionario: string[]): string {\n  // ¿Qué palabra del diccionario necesita menos cambios (añadir, borrar o cambiar una letra)? Si empatan, la primera de la lista\n  return "";\n}\n' },
  },
  pruebas: [
    { nombre: "Falta una letra", argumentos: ["algoritmo", ["logaritmo", "algoritmos", "ritmo"]], espera: "algoritmos" },
    { nombre: "Una por otra", argumentos: ["kasa", ["masa", "casa", "cosa"]], espera: "masa" },
    { nombre: "Ya está bien", argumentos: ["pila", ["cola", "pila"]], espera: "pila" },
    { nombre: "Con parecidas", argumentos: ["recurcion", ["reunion", "recursion", "excursion"]], espera: "recursion" },
  ],
  solucion: `function corrige(e, dic) { const f = (a, b) => { let p = Array.from({ length: b.length + 1 }, (_, i) => i); for (let i = 1; i <= a.length; i++) { const n = [i]; for (let c = 1; c <= b.length; c++) n[c] = a[i - 1] === b[c - 1] ? p[c - 1] : 1 + Math.min(p[c - 1], p[c], n[c - 1]); p = n; } return p[b.length]; }; let m = Infinity, r = ''; for (const w of dic) { const x = f(e, w); if (x < m) { m = x; r = w; } } return r; }`,
} satisfies Ejercicio;
