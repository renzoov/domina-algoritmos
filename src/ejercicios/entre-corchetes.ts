import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'descomprime', plantilla: 'def descomprime(texto):\n    # 3[ab] quiere decir ab tres veces. Puede haber unos dentro de otros, y letras sueltas\n    return "?"\n' },
    javascript: { funcion: 'descomprime', plantilla: 'function descomprime(texto) {\n  // 3[ab] quiere decir ab tres veces. Puede haber unos dentro de otros, y letras sueltas\n  return "?";\n}\n' },
    typescript: { funcion: 'descomprime', plantilla: 'function descomprime(texto: string): string {\n  // 3[ab] quiere decir ab tres veces. Puede haber unos dentro de otros, y letras sueltas\n  return "?";\n}\n' },
  },
  pruebas: [
    { nombre: "Uno", argumentos: ["3[ab]c"], espera: "abababc" },
    { nombre: "Uno dentro de otro", argumentos: ["2[a3[b]]"], espera: "abbbabbb" },
    { nombre: "Sin corchetes", argumentos: ["sol"], espera: "sol" },
    { nombre: "Dos cifras", argumentos: ["10[z]"], espera: "zzzzzzzzzz" },
    { nombre: "Seguidos", argumentos: ["2[na]3[!]"], espera: "nana!!!" },
  ],
  solucion: `function descomprime(t) { const p = []; let r = '', n = 0; for (const c of t) { if (/\\d/.test(c)) n = n * 10 + Number(c); else if (c === '[') { p.push([r, n]); r = ''; n = 0; } else if (c === ']') { const [a, k] = p.pop(); r = a + r.repeat(k); } else r += c; } return r; }`,
} satisfies Ejercicio;
