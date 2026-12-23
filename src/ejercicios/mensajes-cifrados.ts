import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'mensajes', plantilla: 'def mensajes(cifras):\n    # A es 1, B es 2… Z es 26, todo escrito seguido. ¿De cuántas maneras se puede leer? Ninguna letra empieza por 0\n    return -1\n' },
    javascript: { funcion: 'mensajes', plantilla: 'function mensajes(cifras) {\n  // A es 1, B es 2… Z es 26, todo escrito seguido. ¿De cuántas maneras se puede leer? Ninguna letra empieza por 0\n  return -1;\n}\n' },
    typescript: { funcion: 'mensajes', plantilla: 'function mensajes(cifras: string): number {\n  // A es 1, B es 2… Z es 26, todo escrito seguido. ¿De cuántas maneras se puede leer? Ninguna letra empieza por 0\n  return -1;\n}\n' },
  },
  pruebas: [
    { nombre: "Dos maneras", argumentos: ["12"], espera: 2 },
    { nombre: "Tres", argumentos: ["226"], espera: 3 },
    { nombre: "No se puede", argumentos: ["06"], espera: 0 },
    { nombre: "Con un diez", argumentos: ["2101"], espera: 1 },
    { nombre: "Larga", argumentos: ["1111111111"], espera: 89 },
    { nombre: "Treinta no existe", argumentos: ["130"], espera: 0 },
  ],
  solucion: `function mensajes(s) { let a = 0, b = 1; for (let i = 0; i < s.length; i++) { let c = s[i] === '0' ? 0 : b; const n = Number(s.slice(i - 1, i + 1)); if (i && n >= 10 && n <= 26) c += a; [a, b] = [b, c]; } return b; }`,
} satisfies Ejercicio;
