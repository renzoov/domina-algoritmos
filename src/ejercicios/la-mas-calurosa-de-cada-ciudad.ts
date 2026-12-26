import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'maximas', plantilla: 'def maximas(trozos):\n    # Las medidas llegan en trozos, uno por máquina. Primero saca la máxima de cada ciudad DENTRO de cada trozo; después junta los resultados y saca la máxima de cada ciudad. Devuelve [ciudad, máxima], por orden alfabético\n    return None\n' },
    javascript: { funcion: 'maximas', plantilla: 'function maximas(trozos) {\n  // Las medidas llegan en trozos, uno por máquina. Primero saca la máxima de cada ciudad DENTRO de cada trozo; después junta los resultados y saca la máxima de cada ciudad. Devuelve [ciudad, máxima], por orden alfabético\n  return null;\n}\n' },
    typescript: { funcion: 'maximas', plantilla: 'function maximas(trozos: [string, number][][]): [string, number][] {\n  // Las medidas llegan en trozos, uno por máquina. Primero saca la máxima de cada ciudad DENTRO de cada trozo; después junta los resultados y saca la máxima de cada ciudad. Devuelve [ciudad, máxima], por orden alfabético\n  return null;\n}\n' },
  },
  pruebas: [
    { nombre: "Dos trozos", argumentos: [[[["Lima", 24], ["Quito", 19], ["Lima", 27]], [["Quito", 21], ["Lima", 25]]]], espera: [["Lima", 27], ["Quito", 21]] },
    { nombre: "Bajo cero", argumentos: [[[["Oslo", -8]], [["Oslo", -3]]]], espera: [["Oslo", -3]] },
    { nombre: "Un trozo vacío", argumentos: [[[], [["Bogota", 18]]]], espera: [["Bogota", 18]] },
    { nombre: "Nada", argumentos: [[]], espera: [] },
  ],
  solucion: `function maximas(ts) { const r = {}; for (const t of ts) for (const [c, x] of t) r[c] = Math.max(r[c] ?? -Infinity, x); return Object.keys(r).sort().map((c) => [c, r[c]]); }`,
} satisfies Ejercicio;
