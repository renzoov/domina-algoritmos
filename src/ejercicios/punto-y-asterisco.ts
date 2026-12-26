import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'encaja', plantilla: 'def encaja(expresion, texto):\n    # Punto: una letra cualquiera. Asterisco: cero o más de lo que tiene justo delante. ¿Encaja el texto entero?\n    return None\n' },
    javascript: { funcion: 'encaja', plantilla: 'function encaja(expresion, texto) {\n  // Punto: una letra cualquiera. Asterisco: cero o más de lo que tiene justo delante. ¿Encaja el texto entero?\n  return null;\n}\n' },
    typescript: { funcion: 'encaja', plantilla: 'function encaja(expresion: string, texto: string): boolean {\n  // Punto: una letra cualquiera. Asterisco: cero o más de lo que tiene justo delante. ¿Encaja el texto entero?\n  return null;\n}\n' },
  },
  pruebas: [
    { nombre: "Repetidas", argumentos: ["a*b", "aaab"], espera: true },
    { nombre: "Cero veces", argumentos: ["c*sol", "sol"], espera: true },
    { nombre: "Todo vale", argumentos: [".*", "loquesea"], espera: true },
    { nombre: "Sobra texto", argumentos: ["ab*", "abbc"], espera: false },
    { nombre: "Retroceso", argumentos: ["a*a", "aaa"], espera: true },
    { nombre: "Que no se atasque", argumentos: ["a*a*a*a*a*a*a*a*a*a*b", "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"], espera: false },
  ],
  solucion: `function encaja(e, t) { const m = new Map(); const f = (i, j) => { const k = i * 1000 + j; if (m.has(k)) return m.get(k); let r; if (i === e.length) r = j === t.length; else { const una = j < t.length && (e[i] === '.' || e[i] === t[j]); r = e[i + 1] === '*' ? f(i + 2, j) || (una && f(i, j + 1)) : una && f(i + 1, j + 1); } m.set(k, r); return r; }; return f(0, 0); }`,
} satisfies Ejercicio;
