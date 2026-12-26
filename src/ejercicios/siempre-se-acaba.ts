import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'siempre_se_acaba', plantilla: 'def siempre_se_acaba(salidas):\n    # salidas[i] son los sitios a los que se puede ir desde i. Un sitio es seguro si, vayas por donde vayas, siempre acabas llegando a uno sin salida. Devuelve los seguros, de menor a mayor\n    return None\n' },
    javascript: { funcion: 'siempreSeAcaba', plantilla: 'function siempreSeAcaba(salidas) {\n  // salidas[i] son los sitios a los que se puede ir desde i. Un sitio es seguro si, vayas por donde vayas, siempre acabas llegando a uno sin salida. Devuelve los seguros, de menor a mayor\n  return null;\n}\n' },
    typescript: { funcion: 'siempreSeAcaba', plantilla: 'function siempreSeAcaba(salidas: number[][]): number[] {\n  // salidas[i] son los sitios a los que se puede ir desde i. Un sitio es seguro si, vayas por donde vayas, siempre acabas llegando a uno sin salida. Devuelve los seguros, de menor a mayor\n  return null;\n}\n' },
  },
  pruebas: [
    { nombre: "Un círculo", argumentos: [[[1, 2], [2, 3], [5], [0], [5], [], []]], espera: [2, 4, 5, 6] },
    { nombre: "Todos seguros", argumentos: [[[1], [2], []]], espera: [0, 1, 2] },
    { nombre: "Ninguno", argumentos: [[[1], [0]]], espera: [] },
    { nombre: "A sí mismo", argumentos: [[[0], []]], espera: [1] },
  ],
  solucion: `function siempreSeAcaba(s) { const e = s.map(() => 0); const f = (u) => { if (e[u]) return e[u] === 2; e[u] = 1; for (const v of s[u]) if (!f(v)) return false; e[u] = 2; return true; }; return s.map((_, i) => i).filter((i) => f(i)); }`,
} satisfies Ejercicio;
