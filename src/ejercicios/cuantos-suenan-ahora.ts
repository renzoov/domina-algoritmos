import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'suenan', plantilla: 'def suenan(conciertos, preguntas):\n    # Cada concierto suena desde el inicio hasta el fin, los dos incluidos. Por cada minuto preguntado, cuántos suenan a la vez.\n    return []\n' },
    javascript: { funcion: 'suenan', plantilla: 'function suenan(conciertos, preguntas) {\n  // Cada concierto suena desde el inicio hasta el fin, los dos incluidos. Por cada minuto preguntado, cuántos suenan a la vez.\n  return [];\n}\n' },
    typescript: { funcion: 'suenan', plantilla: 'function suenan(conciertos: [number, number][], preguntas: number[]): number[] {\n  // Cada concierto suena desde el inicio hasta el fin, los dos incluidos. Por cada minuto preguntado, cuántos suenan a la vez.\n  return [];\n}\n' },
  },
  pruebas: [
    { nombre: "tres conciertos", argumentos: [[[10,20],[15,30],[25,40]],[5,15,20,22,25,41]], espera: [0,2,2,1,2,0] },
    { nombre: "sin conciertos", argumentos: [[],[1,2]], espera: [0,0] },
    { nombre: "iguales", argumentos: [[[5,5],[5,5]],[4,5,6]], espera: [0,2,0] },
    { nombre: "uno dentro de otro, preguntas sin orden", argumentos: [[[1,100],[40,50]],[45,1,100,51]], espera: [2,1,1,1] },
  ],
  solucion: `function suenan(conciertos, preguntas) { const o = (i) => conciertos.map((c) => c[i]).sort((a, b) => a - b), ini = o(0), fin = o(1), menores = (a, x) => { let i = 0, d = a.length; while (i < d) { const m = (i + d) >> 1; if (a[m] < x) i = m + 1; else d = m; } return i; }; return preguntas.map((t) => menores(ini, t + 1) - menores(fin, t)); }`,
} satisfies Ejercicio;
