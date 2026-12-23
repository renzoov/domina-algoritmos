import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'escribe', plantilla: 'def escribe(palabras, teclas):\n    # Un teléfono antiguo: 2 abc, 3 def, 4 ghi, 5 jkl, 6 mno, 7 pqrs, 8 tuv, 9 wxyz. ¿Qué palabras empiezan por esas teclas? En orden alfabético\n    return []\n' },
    javascript: { funcion: 'escribe', plantilla: 'function escribe(palabras, teclas) {\n  // Un teléfono antiguo: 2 abc, 3 def, 4 ghi, 5 jkl, 6 mno, 7 pqrs, 8 tuv, 9 wxyz. ¿Qué palabras empiezan por esas teclas? En orden alfabético\n  return [];\n}\n' },
    typescript: { funcion: 'escribe', plantilla: 'function escribe(palabras: string[], teclas: string): string[] {\n  // Un teléfono antiguo: 2 abc, 3 def, 4 ghi, 5 jkl, 6 mno, 7 pqrs, 8 tuv, 9 wxyz. ¿Qué palabras empiezan por esas teclas? En orden alfabético\n  return [];\n}\n' },
  },
  pruebas: [
    { nombre: "Con dos teclas", argumentos: [["casa", "capa", "sol", "bar"], "22"], espera: ["bar", "capa", "casa"] },
    { nombre: "Empiezan igual", argumentos: [["casa", "capa", "sol", "cara"], "227"], espera: ["capa", "cara", "casa"] },
    { nombre: "Palabra más larga", argumentos: [["sol", "sola", "pol"], "765"], espera: ["pol", "sol", "sola"] },
    { nombre: "Ninguna", argumentos: [["pan"], "9"], espera: [] },
    { nombre: "Una tecla", argumentos: [["dos", "el", "uno"], "3"], espera: ["dos", "el"] },
  ],
  solucion: `function escribe(ps, t) { const m = {}; ['abc', 'def', 'ghi', 'jkl', 'mno', 'pqrs', 'tuv', 'wxyz'].forEach((g, i) => { for (const c of g) m[c] = String(i + 2); }); return ps.filter((p) => [...p].map((c) => m[c]).join('').startsWith(t)).sort(); }`,
} satisfies Ejercicio;
