import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'anagramas', plantilla: 'def anagramas(palabra):\n    # Todos los órdenes distintos de sus letras, sin repetir ninguno y en orden alfabético\n    return []\n' },
    javascript: { funcion: 'anagramas', plantilla: 'function anagramas(palabra) {\n  // Todos los órdenes distintos de sus letras, sin repetir ninguno y en orden alfabético\n  return [];\n}\n' },
    typescript: { funcion: 'anagramas', plantilla: 'function anagramas(palabra: string): string[] {\n  // Todos los órdenes distintos de sus letras, sin repetir ninguno y en orden alfabético\n  return [];\n}\n' },
  },
  pruebas: [
    { nombre: "Distintas", argumentos: ["abc"], espera: ["abc", "acb", "bac", "bca", "cab", "cba"] },
    { nombre: "Con repetidas", argumentos: ["ala"], espera: ["aal", "ala", "laa"] },
    { nombre: "Todas iguales", argumentos: ["zzz"], espera: ["zzz"] },
    { nombre: "Dos y dos", argumentos: ["oso"], espera: ["oos", "oso", "soo"] },
  ],
  solucion: `function anagramas(p) { const l = [...p].sort(), u = l.map(() => false), r = [], o = []; const va = () => { if (o.length === l.length) { r.push(o.join('')); return; } l.forEach((x, i) => { if (u[i] || (i && l[i - 1] === x && !u[i - 1])) return; u[i] = true; o.push(x); va(); o.pop(); u[i] = false; }); }; va(); return r; }`,
} satisfies Ejercicio;
