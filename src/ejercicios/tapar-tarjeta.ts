import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'tapar', plantilla: 'def tapar(numero):\n    # Cambia por * todos los caracteres menos los cuatro últimos\n    return numero\n' },
    javascript: { funcion: 'tapar', plantilla: 'function tapar(numero) {\n  // Cambia por * todos los caracteres menos los cuatro últimos\n  return numero;\n}\n' },
    typescript: { funcion: 'tapar', plantilla: 'function tapar(numero: string): string {\n  // Cambia por * todos los caracteres menos los cuatro últimos\n  return numero;\n}\n' },
  },
  pruebas: [
    { nombre: "Una tarjeta", argumentos: ["4539148803436467"], espera: "************6467" },
    { nombre: "Cinco cifras", argumentos: ["12345"], espera: "*2345" },
    { nombre: "Justo cuatro", argumentos: ["1234"], espera: "1234" },
    { nombre: "Menos de cuatro", argumentos: ["12"], espera: "12" },
    { nombre: "Vacío", argumentos: [""], espera: "" },
  ],
  solucion: `function tapar(n) { return [...n].map((c, i) => (i < n.length - 4 ? '*' : c)).join(''); }`,
} satisfies Ejercicio;
