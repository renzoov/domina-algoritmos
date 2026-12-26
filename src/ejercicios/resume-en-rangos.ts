import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'en_rangos', plantilla: 'def en_rangos(numeros):\n    # Números en orden y sin repetir. Junta los seguidos: 1, 2, 3, 5 se escribe "1-3,5". Dos seguidos también se juntan. Sin números, un texto vacío\n    return None\n' },
    javascript: { funcion: 'enRangos', plantilla: 'function enRangos(numeros) {\n  // Números en orden y sin repetir. Junta los seguidos: 1, 2, 3, 5 se escribe "1-3,5". Dos seguidos también se juntan. Sin números, un texto vacío\n  return null;\n}\n' },
    typescript: { funcion: 'enRangos', plantilla: 'function enRangos(numeros: number[]): string {\n  // Números en orden y sin repetir. Junta los seguidos: 1, 2, 3, 5 se escribe "1-3,5". Dos seguidos también se juntan. Sin números, un texto vacío\n  return null;\n}\n' },
  },
  pruebas: [
    { nombre: "Mezcla", argumentos: [[1, 2, 3, 5, 8, 9]], espera: "1-3,5,8-9" },
    { nombre: "Todos sueltos", argumentos: [[2, 4, 6]], espera: "2,4,6" },
    { nombre: "Uno solo", argumentos: [[7]], espera: "7" },
    { nombre: "Vacía", argumentos: [[]], espera: "" },
    { nombre: "Todo seguido", argumentos: [[4, 5, 6, 7]], espera: "4-7" },
  ],
  solucion: `function enRangos(xs) { const r = []; for (let i = 0; i < xs.length; i++) { const a = xs[i]; while (xs[i + 1] === xs[i] + 1) i++; r.push(a === xs[i] ? String(a) : a + '-' + xs[i]); } return r.join(','); }`,
} satisfies Ejercicio;
