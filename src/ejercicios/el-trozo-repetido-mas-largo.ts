import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'repetido_mas_largo', plantilla: 'def repetido_mas_largo(texto):\n    # ¿Cuál es el trozo más largo que sale al menos dos veces? Pueden pisarse. Si empatan, el primero en orden alfabético\n    return "?"\n' },
    javascript: { funcion: 'repetidoMasLargo', plantilla: 'function repetidoMasLargo(texto) {\n  // ¿Cuál es el trozo más largo que sale al menos dos veces? Pueden pisarse. Si empatan, el primero en orden alfabético\n  return "?";\n}\n' },
    typescript: { funcion: 'repetidoMasLargo', plantilla: 'function repetidoMasLargo(texto: string): string {\n  // ¿Cuál es el trozo más largo que sale al menos dos veces? Pueden pisarse. Si empatan, el primero en orden alfabético\n  return "?";\n}\n' },
  },
  pruebas: [
    { nombre: "Se pisan", argumentos: ["banana"], espera: "ana" },
    { nombre: "Ninguno", argumentos: ["sol"], espera: "" },
    { nombre: "Una frase", argumentos: ["la rana y la rata"], espera: "la ra" },
    { nombre: "Todas iguales", argumentos: ["aaaa"], espera: "aaa" },
    { nombre: "Empate", argumentos: ["xyabxyab ab"], espera: "xyab" },
  ],
  solucion: `function repetidoMasLargo(t) { const s = [...t].map((_, i) => t.slice(i)).sort(); let r = ''; for (let k = 1; k < s.length; k++) { let h = 0; while (h < s[k].length && s[k][h] === s[k - 1][h]) h++; if (h > r.length) r = s[k].slice(0, h); } return r; }`,
} satisfies Ejercicio;
