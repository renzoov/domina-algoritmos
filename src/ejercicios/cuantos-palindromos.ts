import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'cuantos_palindromos', plantilla: 'def cuantos_palindromos(texto):\n    # ¿Cuántos trozos seguidos se leen igual al revés? Una letra sola cuenta. Dos trozos en sitios distintos cuentan por separado\n    return 0\n' },
    javascript: { funcion: 'cuantosPalindromos', plantilla: 'function cuantosPalindromos(texto) {\n  // ¿Cuántos trozos seguidos se leen igual al revés? Una letra sola cuenta. Dos trozos en sitios distintos cuentan por separado\n  return 0;\n}\n' },
    typescript: { funcion: 'cuantosPalindromos', plantilla: 'function cuantosPalindromos(texto: string): number {\n  // ¿Cuántos trozos seguidos se leen igual al revés? Una letra sola cuenta. Dos trozos en sitios distintos cuentan por separado\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "Tres letras", argumentos: ["ana"], espera: 4 },
    { nombre: "Todas iguales", argumentos: ["aaa"], espera: 6 },
    { nombre: "Ninguno largo", argumentos: ["sol"], espera: 3 },
    { nombre: "Centro doble", argumentos: ["noon"], espera: 6 },
    { nombre: "Una palabra", argumentos: ["anilina"], espera: 10 },
  ],
  solucion: `function cuantosPalindromos(t) { let r = 0; for (let c = 0; c < t.length; c++) for (const d of [0, 1]) for (let i = c, j = c + d; i >= 0 && j < t.length && t[i] === t[j]; i--, j++) r++; return r; }`,
} satisfies Ejercicio;
