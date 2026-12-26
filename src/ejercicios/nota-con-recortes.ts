import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'se_puede_escribir', plantilla: 'def se_puede_escribir(nota, revista):\n    # ¿Se puede escribir la nota recortando letras de la revista? Cada letra recortada sirve una sola vez\n    return None\n' },
    javascript: { funcion: 'sePuedeEscribir', plantilla: 'function sePuedeEscribir(nota, revista) {\n  // ¿Se puede escribir la nota recortando letras de la revista? Cada letra recortada sirve una sola vez\n  return null;\n}\n' },
    typescript: { funcion: 'sePuedeEscribir', plantilla: 'function sePuedeEscribir(nota: string, revista: string): boolean {\n  // ¿Se puede escribir la nota recortando letras de la revista? Cada letra recortada sirve una sola vez\n  return null;\n}\n' },
  },
  pruebas: [
    { nombre: "Hay letras de sobra", argumentos: ["sol", "olas"], espera: true },
    { nombre: "Falta una a", argumentos: ["casa", "saco"], espera: false },
    { nombre: "Nota vacía", argumentos: ["", "mar"], espera: true },
    { nombre: "Letra que no está", argumentos: ["luz", "azul marino"], espera: true },
    { nombre: "Revista vacía", argumentos: ["a", ""], espera: false },
  ],
  solucion: `function sePuedeEscribir(nota, revista) { const v = {}; for (const c of revista) v[c] = (v[c] ?? 0) + 1; for (const c of nota) { if (!v[c]) return false; v[c]--; } return true; }`,
} satisfies Ejercicio;
