import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'atiende', plantilla: 'def atiende(eventos):\n    # [1, paciente, gravedad] llega alguien; [0] se atiende al de más gravedad y, si empatan, al que llegó antes. Devuelve los pacientes atendidos en orden, o -1 si no había nadie\n    return []\n' },
    javascript: { funcion: 'atiende', plantilla: 'function atiende(eventos) {\n  // [1, paciente, gravedad] llega alguien; [0] se atiende al de más gravedad y, si empatan, al que llegó antes. Devuelve los pacientes atendidos en orden, o -1 si no había nadie\n  return [];\n}\n' },
    typescript: { funcion: 'atiende', plantilla: 'function atiende(eventos: number[][]): number[] {\n  // [1, paciente, gravedad] llega alguien; [0] se atiende al de más gravedad y, si empatan, al que llegó antes. Devuelve los pacientes atendidos en orden, o -1 si no había nadie\n  return [];\n}\n' },
  },
  pruebas: [
    { nombre: "Tres pacientes", argumentos: [[[1, 10, 2], [1, 20, 5], [0], [1, 30, 3], [0], [0]]], espera: [20, 30, 10] },
    { nombre: "Empate", argumentos: [[[1, 7, 4], [1, 8, 4], [0], [0]]], espera: [7, 8] },
    { nombre: "Nadie espera", argumentos: [[[0], [1, 5, 1], [0]]], espera: [-1, 5] },
    { nombre: "Nadie se atiende", argumentos: [[[1, 5, 1]]], espera: [] },
  ],
  solucion: `function atiende(es) { const q = [], r = []; for (const [t, p, g] of es) { if (t) { q.push([p, g]); continue; } let k = 0; q.forEach((x, i) => { if (x[1] > q[k][1]) k = i; }); r.push(q.length ? q.splice(k, 1)[0][0] : -1); } return r; }`,
} satisfies Ejercicio;
