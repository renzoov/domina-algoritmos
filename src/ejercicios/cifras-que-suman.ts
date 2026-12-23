import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'cuantos', plantilla: 'def cuantos(n, suma):\n    # ¿Cuántos números de 0 a n tienen cifras que suman exactamente eso? n puede ser enorme\n    return -1\n' },
    javascript: { funcion: 'cuantos', plantilla: 'function cuantos(n, suma) {\n  // ¿Cuántos números de 0 a n tienen cifras que suman exactamente eso? n puede ser enorme\n  return -1;\n}\n' },
    typescript: { funcion: 'cuantos', plantilla: 'function cuantos(n: number, suma: number): number {\n  // ¿Cuántos números de 0 a n tienen cifras que suman exactamente eso? n puede ser enorme\n  return -1;\n}\n' },
  },
  pruebas: [
    { nombre: "Hasta 100, suma 5", argumentos: [100, 5], espera: 6 },
    { nombre: "Hasta 325, suma 3", argumentos: [325, 3], espera: 10 },
    { nombre: "Suma cero", argumentos: [1000, 0], espera: 1 },
    { nombre: "Imposible", argumentos: [50, 20], espera: 0 },
    { nombre: "Un billón", argumentos: [1000000000000, 1], espera: 13 },
    { nombre: "Un millón, suma 27", argumentos: [1000000, 27], espera: 55252 },
  ],
  solucion: `function cuantos(n, s) { let l = Array(s + 1).fill(0), p = 0; for (const ch of String(n)) { const x = Number(ch), m = Array(s + 1).fill(0); for (let a = 0; a <= s; a++) for (let c = 0; c < 10 && a + c <= s; c++) m[a + c] += l[a]; for (let c = 0; c < x; c++) if (p + c <= s) m[p + c]++; p += x; l = m; } return l[s] + (p === s ? 1 : 0); }`,
} satisfies Ejercicio;
