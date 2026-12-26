import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'horas_logicas', plantilla: 'def horas_logicas(sucesos):\n    # Cada suceso es [máquina, «»] si pasa algo por dentro, o [máquina, otra] si le envía un mensaje que la otra recibe al momento. Todo suma 1 al reloj. Al recibir, el reloj pasa a ser 1 más que el mayor entre el suyo y la hora de envío. Devuelve el reloj final de las máquinas, por orden alfabético\n    return None\n' },
    javascript: { funcion: 'horasLogicas', plantilla: 'function horasLogicas(sucesos) {\n  // Cada suceso es [máquina, «»] si pasa algo por dentro, o [máquina, otra] si le envía un mensaje que la otra recibe al momento. Todo suma 1 al reloj. Al recibir, el reloj pasa a ser 1 más que el mayor entre el suyo y la hora de envío. Devuelve el reloj final de las máquinas, por orden alfabético\n  return null;\n}\n' },
    typescript: { funcion: 'horasLogicas', plantilla: 'function horasLogicas(sucesos: [string, string][]): number[] {\n  // Cada suceso es [máquina, «»] si pasa algo por dentro, o [máquina, otra] si le envía un mensaje que la otra recibe al momento. Todo suma 1 al reloj. Al recibir, el reloj pasa a ser 1 más que el mayor entre el suyo y la hora de envío. Devuelve el reloj final de las máquinas, por orden alfabético\n  return null;\n}\n' },
  },
  pruebas: [
    { nombre: "Un envío", argumentos: [[["A", ""], ["A", "B"]]], espera: [2, 3] },
    { nombre: "El que recibe iba por delante", argumentos: [[["B", ""], ["B", ""], ["B", ""], ["A", "B"]]], espera: [1, 4] },
    { nombre: "En cadena", argumentos: [[["A", "B"], ["B", "C"], ["C", "A"]]], espera: [6, 3, 5] },
    { nombre: "Cada uno a lo suyo", argumentos: [[["A", ""], ["B", ""]]], espera: [1, 1] },
  ],
  solucion: `function horasLogicas(s) { const r = {}; for (const [a, b] of s) { r[a] = (r[a] ?? 0) + 1; if (b) r[b] = Math.max(r[b] ?? 0, r[a]) + 1; } return Object.keys(r).sort().map((k) => r[k]); }`,
} satisfies Ejercicio;
