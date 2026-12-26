import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'encaja', plantilla: 'def encaja(patron, texto):\n    # En el patrón, ? es una letra cualquiera y * son cero o más. ¿Encaja el texto entero?\n    return None\n' },
    javascript: { funcion: 'encaja', plantilla: 'function encaja(patron, texto) {\n  // En el patrón, ? es una letra cualquiera y * son cero o más. ¿Encaja el texto entero?\n  return null;\n}\n' },
    typescript: { funcion: 'encaja', plantilla: 'function encaja(patron: string, texto: string): boolean {\n  // En el patrón, ? es una letra cualquiera y * son cero o más. ¿Encaja el texto entero?\n  return null;\n}\n' },
  },
  pruebas: [
    { nombre: "Un archivo", argumentos: ["foto*.png", "foto12.png"], espera: true },
    { nombre: "Otra terminación", argumentos: ["foto*.png", "foto12.jpg"], espera: false },
    { nombre: "Una letra", argumentos: ["c?sa", "cosa"], espera: true },
    { nombre: "Asterisco vacío", argumentos: ["*sol*", "sol"], espera: true },
    { nombre: "Muchos asteriscos", argumentos: ["*a*a*a*a*a*a*a*a*a*a*b", "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"], espera: false },
  ],
  solucion: `function encaja(p, t) { let s = 0, i = 0, a = -1, v = 0; while (i < t.length) { if (p[s] === '*') { a = s++; v = i; } else if (s < p.length && (p[s] === '?' || p[s] === t[i])) { s++; i++; } else if (a >= 0) { s = a + 1; i = ++v; } else return false; } while (p[s] === '*') s++; return s === p.length; }`,
} satisfies Ejercicio;
