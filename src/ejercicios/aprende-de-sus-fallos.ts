import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'aprende', plantilla: 'def aprende(ejemplos, vueltas):\n    # Una neurona con w1, w2 y b, que empiezan en 0. Dice 1 si w1 × x + w2 × y + b > 0, y 0 si no. Cada ejemplo es [x, y, respuesta]. Si acierta, no cambia nada. Si falla, error = respuesta − lo que dijo; suma error × x a w1, error × y a w2 y error a b. Repasa los ejemplos en orden las vueltas que te digan. Devuelve [w1, w2, b]\n    return None\n' },
    javascript: { funcion: 'aprende', plantilla: 'function aprende(ejemplos, vueltas) {\n  // Una neurona con w1, w2 y b, que empiezan en 0. Dice 1 si w1 × x + w2 × y + b > 0, y 0 si no. Cada ejemplo es [x, y, respuesta]. Si acierta, no cambia nada. Si falla, error = respuesta − lo que dijo; suma error × x a w1, error × y a w2 y error a b. Repasa los ejemplos en orden las vueltas que te digan. Devuelve [w1, w2, b]\n  return null;\n}\n' },
    typescript: { funcion: 'aprende', plantilla: 'function aprende(ejemplos: number[][], vueltas: number): number[] {\n  // Una neurona con w1, w2 y b, que empiezan en 0. Dice 1 si w1 × x + w2 × y + b > 0, y 0 si no. Cada ejemplo es [x, y, respuesta]. Si acierta, no cambia nada. Si falla, error = respuesta − lo que dijo; suma error × x a w1, error × y a w2 y error a b. Repasa los ejemplos en orden las vueltas que te digan. Devuelve [w1, w2, b]\n  return null;\n}\n' },
  },
  pruebas: [
    { nombre: "Aprende «o»", argumentos: [[[0, 0, 0], [0, 1, 1], [1, 0, 1], [1, 1, 1]], 10], espera: [1, 1, 0] },
    { nombre: "Un solo fallo", argumentos: [[[2, 3, 1]], 1], espera: [2, 3, 1] },
    { nombre: "Aprende «y»", argumentos: [[[0, 0, 0], [0, 1, 0], [1, 0, 0], [1, 1, 1]], 10], espera: [2, 1, -2] },
    { nombre: "Sin practicar", argumentos: [[[1, 1, 1]], 0], espera: [0, 0, 0] },
  ],
  solucion: `function aprende(es, n) { let a = 0, b = 0, c = 0; while (n--) for (const [x, y, r] of es) { const e = r - (a * x + b * y + c > 0 ? 1 : 0); a += e * x; b += e * y; c += e; } return [a, b, c]; }`,
} satisfies Ejercicio;
