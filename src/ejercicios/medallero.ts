import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'medallero', plantilla: 'def medallero(paises, medallas):\n    # medallas[i] es [oros, platas, bronces] de paises[i]. Más oros va antes; si empatan, más platas; después, más bronces; y si todo empata, por orden alfabético\n    return paises\n' },
    javascript: { funcion: 'medallero', plantilla: 'function medallero(paises, medallas) {\n  // medallas[i] es [oros, platas, bronces] de paises[i]. Más oros va antes; si empatan, más platas; después, más bronces; y si todo empata, por orden alfabético\n  return paises;\n}\n' },
    typescript: { funcion: 'medallero', plantilla: 'function medallero(paises: string[], medallas: number[][]): string[] {\n  // medallas[i] es [oros, platas, bronces] de paises[i]. Más oros va antes; si empatan, más platas; después, más bronces; y si todo empata, por orden alfabético\n  return paises;\n}\n' },
  },
  pruebas: [
    { nombre: "Decide la plata", argumentos: [["Peru", "Chile", "Cuba"], [[2, 1, 0], [2, 3, 0], [1, 9, 9]]], espera: ["Chile", "Peru", "Cuba"] },
    { nombre: "Decide el bronce", argumentos: [["A", "B"], [[1, 1, 1], [1, 1, 5]]], espera: ["B", "A"] },
    { nombre: "Decide el nombre", argumentos: [["Peru", "Cuba"], [[1, 0, 0], [1, 0, 0]]], espera: ["Cuba", "Peru"] },
    { nombre: "Diez oros", argumentos: [["A", "B"], [[9, 0, 0], [10, 0, 0]]], espera: ["B", "A"] },
    { nombre: "Ninguno", argumentos: [[], []], espera: [] },
  ],
  solucion: `function medallero(p, m) { return p.map((n, i) => [n, m[i]]).sort(([n, a], [k, b]) => b[0] - a[0] || b[1] - a[1] || b[2] - a[2] || (n < k ? -1 : 1)).map((x) => x[0]); }`,
} satisfies Ejercicio;
