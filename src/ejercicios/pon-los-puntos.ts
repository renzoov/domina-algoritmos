import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'pon_los_puntos', plantilla: 'def pon_los_puntos(expresion):\n    # Escribe un punto donde una parte va detrás de otra. Solo hay letras minúsculas, paréntesis, | y *\n    return "?"\n' },
    javascript: { funcion: 'ponLosPuntos', plantilla: 'function ponLosPuntos(expresion) {\n  // Escribe un punto donde una parte va detrás de otra. Solo hay letras minúsculas, paréntesis, | y *\n  return "?";\n}\n' },
    typescript: { funcion: 'ponLosPuntos', plantilla: 'function ponLosPuntos(expresion: string): string {\n  // Escribe un punto donde una parte va detrás de otra. Solo hay letras minúsculas, paréntesis, | y *\n  return "?";\n}\n' },
  },
  pruebas: [
    { nombre: "Con grupo", argumentos: ["a(b|c)*d"], espera: "a.(b|c)*.d" },
    { nombre: "Solo letras", argumentos: ["sol"], espera: "s.o.l" },
    { nombre: "Una u otra", argumentos: ["a|b"], espera: "a|b" },
    { nombre: "Grupos seguidos", argumentos: ["(a)(b)"], espera: "(a).(b)" },
    { nombre: "Una letra", argumentos: ["a"], espera: "a" },
  ],
  solucion: `function ponLosPuntos(e) { let r = ''; for (let i = 0; i < e.length; i++) { r += e[i]; const s = e[i + 1]; if (s && !'(|'.includes(e[i]) && !')|*'.includes(s)) r += '.'; } return r; }`,
} satisfies Ejercicio;
