import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'techo', plantilla: 'def techo(cajas, k, valor, quedan):\n    # cajas[i] es [valor, kilos], ordenadas de más a menos valor por kilo. Ya decidiste las k primeras, llevas ese valor y te quedan esos kilos. ¿Cuál es el valor máximo, si las demás se pudieran partir?\n    return 0\n' },
    javascript: { funcion: 'techo', plantilla: 'function techo(cajas, k, valor, quedan) {\n  // cajas[i] es [valor, kilos], ordenadas de más a menos valor por kilo. Ya decidiste las k primeras, llevas ese valor y te quedan esos kilos. ¿Cuál es el valor máximo, si las demás se pudieran partir?\n  return 0;\n}\n' },
    typescript: { funcion: 'techo', plantilla: 'function techo(cajas: number[][], k: number, valor: number, quedan: number): number {\n  // cajas[i] es [valor, kilos], ordenadas de más a menos valor por kilo. Ya decidiste las k primeras, llevas ese valor y te quedan esos kilos. ¿Cuál es el valor máximo, si las demás se pudieran partir?\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "Al empezar", argumentos: [[[40, 2], [60, 4], [50, 5], [18, 6]], 0, 0, 10], espera: 140 },
    { nombre: "Con dos dentro", argumentos: [[[40, 2], [60, 4], [50, 5], [18, 6]], 2, 100, 4], espera: 140 },
    { nombre: "Sin la primera", argumentos: [[[40, 2], [60, 4], [50, 5], [18, 6]], 1, 0, 10], espera: 113 },
    { nombre: "Todo decidido", argumentos: [[[40, 2]], 1, 40, 5], espera: 40 },
    { nombre: "Cabe lo que falta", argumentos: [[[40, 2], [10, 1]], 1, 40, 5], espera: 50 },
  ],
  solucion: `function techo(c, k, v, q) { for (const [a, p] of c.slice(k)) { if (p > q) return v + (a * q) / p; v += a; q -= p; } return v; }`,
} satisfies Ejercicio;
