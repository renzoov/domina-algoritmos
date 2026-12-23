import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'limpiar', plantilla: 'def limpiar(texto):\n    # Deja un solo espacio entre palabras y ninguno al principio ni al final\n    return texto\n' },
    javascript: { funcion: 'limpiar', plantilla: 'function limpiar(texto) {\n  // Deja un solo espacio entre palabras y ninguno al principio ni al final\n  return texto;\n}\n' },
    typescript: { funcion: 'limpiar', plantilla: 'function limpiar(texto: string): string {\n  // Deja un solo espacio entre palabras y ninguno al principio ni al final\n  return texto;\n}\n' },
  },
  pruebas: [
    { nombre: "Espacios de más", argumentos: ["hola   a  todos"], espera: "hola a todos" },
    { nombre: "En los extremos", argumentos: ["  buen día "], espera: "buen día" },
    { nombre: "Solo espacios", argumentos: ["    "], espera: "" },
    { nombre: "Sin nada que quitar", argumentos: ["sol y mar"], espera: "sol y mar" },
    { nombre: "Vacío", argumentos: [""], espera: "" },
  ],
  solucion: `function limpiar(t) { const p = []; let a = ''; for (const c of t) { if (c !== ' ') a += c; else if (a) { p.push(a); a = ''; } } if (a) p.push(a); return p.join(' '); }`,
} satisfies Ejercicio;
