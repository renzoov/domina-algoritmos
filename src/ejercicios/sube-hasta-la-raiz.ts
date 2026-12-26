import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'es_autentico', plantilla: 'def es_autentico(bloque, prueba, raiz):\n    # Un árbol de Merkle de juguete: el hash de dos hijos a y b es (a × 31 + b × 17) % 1009. Tienes el hash de un bloque y, de abajo arriba, su hermano en cada nivel con el lado en que está: «izq» o «der». ¿Se llega a la raíz?\n    return None\n' },
    javascript: { funcion: 'esAutentico', plantilla: 'function esAutentico(bloque, prueba, raiz) {\n  // Un árbol de Merkle de juguete: el hash de dos hijos a y b es (a × 31 + b × 17) % 1009. Tienes el hash de un bloque y, de abajo arriba, su hermano en cada nivel con el lado en que está: «izq» o «der». ¿Se llega a la raíz?\n  return null;\n}\n' },
    typescript: { funcion: 'esAutentico', plantilla: 'function esAutentico(bloque: number, prueba: [string, number][], raiz: number): boolean {\n  // Un árbol de Merkle de juguete: el hash de dos hijos a y b es (a × 31 + b × 17) % 1009. Tienes el hash de un bloque y, de abajo arriba, su hermano en cada nivel con el lado en que está: «izq» o «der». ¿Se llega a la raíz?\n  return null;\n}\n' },
  },
  pruebas: [
    { nombre: "Auténtico", argumentos: [5, [["der", 8], ["izq", 100]], 984], espera: true },
    { nombre: "Bloque cambiado", argumentos: [6, [["der", 8], ["izq", 100]], 984], espera: false },
    { nombre: "El lado importa", argumentos: [5, [["izq", 8]], 291], espera: false },
    { nombre: "Un solo bloque", argumentos: [42, [], 42], espera: true },
  ],
  solucion: `function esAutentico(b, p, r) { for (const [l, h] of p) b = l === 'izq' ? (h * 31 + b * 17) % 1009 : (b * 31 + h * 17) % 1009; return b === r; }`,
} satisfies Ejercicio;
