import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'instala', plantilla: 'def instala(necesita, x):\n    # necesita[p] son los paquetes que hacen falta antes de instalar p. ¿Qué se instala, y en qué orden, para tener x? Mira las necesidades en el orden en que vienen, y no repitas. No hay círculos\n    return []\n' },
    javascript: { funcion: 'instala', plantilla: 'function instala(necesita, x) {\n  // necesita[p] son los paquetes que hacen falta antes de instalar p. ¿Qué se instala, y en qué orden, para tener x? Mira las necesidades en el orden en que vienen, y no repitas. No hay círculos\n  return [];\n}\n' },
    typescript: { funcion: 'instala', plantilla: 'function instala(necesita: number[][], x: number): number[] {\n  // necesita[p] son los paquetes que hacen falta antes de instalar p. ¿Qué se instala, y en qué orden, para tener x? Mira las necesidades en el orden en que vienen, y no repitas. No hay círculos\n  return [];\n}\n' },
  },
  pruebas: [
    { nombre: "Una cadena", argumentos: [[[1], [2], []], 0], espera: [2, 1, 0] },
    { nombre: "Uno compartido", argumentos: [[[1, 2], [3], [3], []], 0], espera: [3, 1, 2, 0] },
    { nombre: "Solo lo necesario", argumentos: [[[1], [], [0]], 0], espera: [1, 0] },
    { nombre: "Nada más", argumentos: [[[], [0]], 0], espera: [0] },
  ],
  solucion: `function instala(q, x) { const v = new Set(), r = [], b = (p) => { v.add(p); for (const y of q[p]) if (!v.has(y)) b(y); r.push(p); }; b(x); return r; }`,
} satisfies Ejercicio;
