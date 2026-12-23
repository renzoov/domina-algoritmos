import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'mejor_pareja', plantilla: 'def mejor_pareja(palabras):\n    # Elige dos palabras (letras de la a a la z) que no compartan ninguna letra. ¿Cuánto es lo máximo al multiplicar sus largos? Si no hay ninguna pareja, 0\n    return -1\n' },
    javascript: { funcion: 'mejorPareja', plantilla: 'function mejorPareja(palabras) {\n  // Elige dos palabras (letras de la a a la z) que no compartan ninguna letra. ¿Cuánto es lo máximo al multiplicar sus largos? Si no hay ninguna pareja, 0\n  return -1;\n}\n' },
    typescript: { funcion: 'mejorPareja', plantilla: 'function mejorPareja(palabras: string[]): number {\n  // Elige dos palabras (letras de la a a la z) que no compartan ninguna letra. ¿Cuánto es lo máximo al multiplicar sus largos? Si no hay ninguna pareja, 0\n  return -1;\n}\n' },
  },
  pruebas: [
    { nombre: "Varias", argumentos: [["pelota", "sur", "bicicleta", "mundo", "sol"]], espera: 45 },
    { nombre: "Todas comparten", argumentos: [["casa", "saco", "cosa"]], espera: 0 },
    { nombre: "Dos", argumentos: [["luz", "mar"]], espera: 9 },
    { nombre: "Una", argumentos: [["hola"]], espera: 0 },
  ],
  solucion: `function mejorPareja(p) { const m = p.map((w) => [...w].reduce((a, c) => a | 1 << (c.charCodeAt(0) - 97), 0)); let b = 0; for (let i = 0; i < p.length; i++) for (let j = 0; j < i; j++) if (!(m[i] & m[j])) b = Math.max(b, p[i].length * p[j].length); return b; }`,
} satisfies Ejercicio;
