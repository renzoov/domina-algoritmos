import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'sugiere', plantilla: 'def sugiere(vecinos, a):\n    # La lista de amigos de cada persona. Sugiere a la persona «a» alguien que no sea ella ni su amigo, con el mayor número de amigos en común. Si empatan, el número menor. Si nadie tiene amigos en común con ella, -1\n    return -1\n' },
    javascript: { funcion: 'sugiere', plantilla: 'function sugiere(vecinos, a) {\n  // La lista de amigos de cada persona. Sugiere a la persona «a» alguien que no sea ella ni su amigo, con el mayor número de amigos en común. Si empatan, el número menor. Si nadie tiene amigos en común con ella, -1\n  return -1;\n}\n' },
    typescript: { funcion: 'sugiere', plantilla: 'function sugiere(vecinos: number[][], a: number): number {\n  // La lista de amigos de cada persona. Sugiere a la persona «a» alguien que no sea ella ni su amigo, con el mayor número de amigos en común. Si empatan, el número menor. Si nadie tiene amigos en común con ella, -1\n  return -1;\n}\n' },
  },
  pruebas: [
    { nombre: "Dos en común", argumentos: [[[1, 2], [0, 3], [0, 3, 4], [1, 2], [2]], 0], espera: 3 },
    { nombre: "Empate", argumentos: [[[1], [0, 2, 3], [1], [1]], 0], espera: 2 },
    { nombre: "Ya son todos amigos", argumentos: [[[1, 2], [0, 2], [0, 1]], 0], espera: -1 },
    { nombre: "Sin amigos", argumentos: [[[], [2], [1]], 0], espera: -1 },
  ],
  solucion: `function sugiere(v, a) { const c = Array(v.length).fill(0); for (const x of v[a]) for (const y of v[x]) if (y !== a && !v[a].includes(y)) c[y]++; const m = Math.max(0, ...c); return m ? c.indexOf(m) : -1; }`,
} satisfies Ejercicio;
