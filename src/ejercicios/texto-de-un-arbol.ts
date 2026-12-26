import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'es_un_arbol', plantilla: 'def es_un_arbol(texto):\n    # ¿Es el texto un árbol completo en preorden, con «-» en cada hueco? Las piezas van separadas por un espacio\n    return None\n' },
    javascript: { funcion: 'esUnArbol', plantilla: 'function esUnArbol(texto) {\n  // ¿Es el texto un árbol completo en preorden, con «-» en cada hueco? Las piezas van separadas por un espacio\n  return null;\n}\n' },
    typescript: { funcion: 'esUnArbol', plantilla: 'function esUnArbol(texto: string): boolean {\n  // ¿Es el texto un árbol completo en preorden, con «-» en cada hueco? Las piezas van separadas por un espacio\n  return null;\n}\n' },
  },
  pruebas: [
    { nombre: "Bien", argumentos: ["9 3 4 - - 1 - - 2 - 6 - -"], espera: true },
    { nombre: "Falta algo", argumentos: ["1 -"], espera: false },
    { nombre: "Sobra algo", argumentos: ["9 - - 1"], espera: false },
    { nombre: "Vacío", argumentos: ["-"], espera: true },
    { nombre: "Sobra un hueco", argumentos: ["1 - - -"], espera: false },
  ],
  solucion: `function esUnArbol(t) { let h = 1; for (const x of t.split(' ')) { if (h === 0) return false; h += x === '-' ? -1 : 1; } return h === 0; }`,
} satisfies Ejercicio;
