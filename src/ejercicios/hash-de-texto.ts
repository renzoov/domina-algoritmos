import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'hash_de_texto', plantilla: 'def hash_de_texto(texto, casillas):\n    # Con cada letra (a = 1): h pasa a ser (h × 31 + letra) mod casillas. Devuelve h\n    return 0\n' },
    javascript: { funcion: 'hashDeTexto', plantilla: 'function hashDeTexto(texto, casillas) {\n  // Con cada letra (a = 1): h pasa a ser (h × 31 + letra) mod casillas. Devuelve h\n  return 0;\n}\n' },
    typescript: { funcion: 'hashDeTexto', plantilla: 'function hashDeTexto(texto: string, casillas: number): number {\n  // Con cada letra (a = 1): h pasa a ser (h × 31 + letra) mod casillas. Devuelve h\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "amor", argumentos: ["amor", 7], espera: 4 },
    { nombre: "roma cae en otra", argumentos: ["roma", 7], espera: 3 },
    { nombre: "Una letra", argumentos: ["b", 7], espera: 2 },
    { nombre: "Vacío", argumentos: ["", 7], espera: 0 },
    { nombre: "Texto largo, sin números enormes", argumentos: ["algoritmosyestructurasdedatos", 1000], espera: 227 },
  ],
  solucion: `function hashDeTexto(t, m) { let h = 0; for (const c of t) h = (h * 31 + c.charCodeAt(0) - 96) % m; return h; }`,
} satisfies Ejercicio;
