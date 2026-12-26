import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'tendencias', plantilla: 'def tendencias(ayer, hoy, k):\n    # Las búsquedas de ayer y las de hoy. Una palabra sube tantos puntos como veces de más se buscó hoy. Devuelve las k que más han subido, de más a menos; si empatan, por orden alfabético. Las que no suben no cuentan\n    return None\n' },
    javascript: { funcion: 'tendencias', plantilla: 'function tendencias(ayer, hoy, k) {\n  // Las búsquedas de ayer y las de hoy. Una palabra sube tantos puntos como veces de más se buscó hoy. Devuelve las k que más han subido, de más a menos; si empatan, por orden alfabético. Las que no suben no cuentan\n  return null;\n}\n' },
    typescript: { funcion: 'tendencias', plantilla: 'function tendencias(ayer: string[], hoy: string[], k: number): string[] {\n  // Las búsquedas de ayer y las de hoy. Una palabra sube tantos puntos como veces de más se buscó hoy. Devuelve las k que más han subido, de más a menos; si empatan, por orden alfabético. Las que no suben no cuentan\n  return null;\n}\n' },
  },
  pruebas: [
    { nombre: "Una sube", argumentos: [["sol", "mar"], ["sol", "sol", "sol", "mar"], 1], espera: ["sol"] },
    { nombre: "Nueva y popular", argumentos: [["sol", "sol", "sol"], ["sol", "sol", "sol", "gol", "gol"], 2], espera: ["gol"] },
    { nombre: "Empate", argumentos: [[], ["mar", "luz"], 2], espera: ["luz", "mar"] },
    { nombre: "Todo baja", argumentos: [["sol"], [], 3], espera: [] },
  ],
  solucion: `function tendencias(a, h, k) { const m = {}; for (const w of h) m[w] = (m[w] ?? 0) + 1; for (const w of a) m[w] = (m[w] ?? 0) - 1; return Object.keys(m).filter((w) => m[w] > 0).sort((x, y) => m[y] - m[x] || (x < y ? -1 : 1)).slice(0, k); }`,
} satisfies Ejercicio;
