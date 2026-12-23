import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'equipos', plantilla: 'def equipos(personas, k):\n    # Todos los equipos de k personas. Dentro de cada equipo se respeta el orden de la lista, y los equipos salen en ese mismo orden\n    return []\n' },
    javascript: { funcion: 'equipos', plantilla: 'function equipos(personas, k) {\n  // Todos los equipos de k personas. Dentro de cada equipo se respeta el orden de la lista, y los equipos salen en ese mismo orden\n  return [];\n}\n' },
    typescript: { funcion: 'equipos', plantilla: 'function equipos(personas: string[], k: number): string[][] {\n  // Todos los equipos de k personas. Dentro de cada equipo se respeta el orden de la lista, y los equipos salen en ese mismo orden\n  return [];\n}\n' },
  },
  pruebas: [
    { nombre: "Parejas de tres", argumentos: [["Ana", "Luis", "Eva"], 2], espera: [["Ana", "Luis"], ["Ana", "Eva"], ["Luis", "Eva"]] },
    { nombre: "De uno", argumentos: [["Ana", "Luis"], 1], espera: [["Ana"], ["Luis"]] },
    { nombre: "Todos", argumentos: [["Ana", "Luis"], 2], espera: [["Ana", "Luis"]] },
    { nombre: "De nadie", argumentos: [["Ana"], 0], espera: [[]] },
  ],
  solucion: `function equipos(p, k) { const r = []; const va = (d, e) => { if (e.length === k) { r.push(e); return; } for (let i = d; i < p.length; i++) va(i + 1, [...e, p[i]]); }; va(0, []); return r; }`,
} satisfies Ejercicio;
