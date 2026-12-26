import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'por_frecuencia', plantilla: 'def por_frecuencia(texto):\n    # Junta las letras iguales y ponlas de la más repetida a la menos. En un empate, por orden alfabético\n    return "?"\n' },
    javascript: { funcion: 'porFrecuencia', plantilla: 'function porFrecuencia(texto) {\n  // Junta las letras iguales y ponlas de la más repetida a la menos. En un empate, por orden alfabético\n  return "?";\n}\n' },
    typescript: { funcion: 'porFrecuencia', plantilla: 'function porFrecuencia(texto: string): string {\n  // Junta las letras iguales y ponlas de la más repetida a la menos. En un empate, por orden alfabético\n  return "?";\n}\n' },
  },
  pruebas: [
    { nombre: "Banana", argumentos: ["banana"], espera: "aaannb" },
    { nombre: "Empate", argumentos: ["cbbcaa"], espera: "aabbcc" },
    { nombre: "Todas distintas", argumentos: ["zeta"], espera: "aetz" },
    { nombre: "Vacío", argumentos: [""], espera: "" },
  ],
  solucion: `function porFrecuencia(t) { const v = {}; for (const c of t) v[c] = (v[c] || 0) + 1; return Object.keys(v).sort((a, b) => v[b] - v[a] || (a < b ? -1 : 1)).map((c) => c.repeat(v[c])).join(''); }`,
} satisfies Ejercicio;
