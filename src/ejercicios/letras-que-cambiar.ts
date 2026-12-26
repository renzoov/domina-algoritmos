import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'letras_que_cambiar', plantilla: 'def letras_que_cambiar(a, b):\n    # Miden lo mismo. ¿Cuántas letras de b hay que cambiar por otras para que sea un anagrama de a?\n    return -1\n' },
    javascript: { funcion: 'letrasQueCambiar', plantilla: 'function letrasQueCambiar(a, b) {\n  // Miden lo mismo. ¿Cuántas letras de b hay que cambiar por otras para que sea un anagrama de a?\n  return -1;\n}\n' },
    typescript: { funcion: 'letrasQueCambiar', plantilla: 'function letrasQueCambiar(a: string, b: string): number {\n  // Miden lo mismo. ¿Cuántas letras de b hay que cambiar por otras para que sea un anagrama de a?\n  return -1;\n}\n' },
  },
  pruebas: [
    { nombre: "Una de sobra", argumentos: ["casa", "cosa"], espera: 1 },
    { nombre: "Ya lo son", argumentos: ["roma", "amor"], espera: 0 },
    { nombre: "Todas", argumentos: ["sol", "mar"], espera: 3 },
    { nombre: "Con repetidas", argumentos: ["aabb", "abbb"], espera: 1 },
    { nombre: "Vacías", argumentos: ["", ""], espera: 0 },
  ],
  solucion: `function letrasQueCambiar(a, b) { const v = {}; for (const c of a) v[c] = (v[c] ?? 0) + 1; let r = 0; for (const c of b) { if (v[c]) v[c]--; else r++; } return r; }`,
} satisfies Ejercicio;
