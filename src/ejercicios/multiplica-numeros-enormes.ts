import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'multiplica', plantilla: 'def multiplica(a, b):\n    # Dos números escritos como texto, quizá demasiado grandes para un número normal. Devuelve su producto como texto\n    return ""\n' },
    javascript: { funcion: 'multiplica', plantilla: 'function multiplica(a, b) {\n  // Dos números escritos como texto, quizá demasiado grandes para un número normal. Devuelve su producto como texto\n  return "";\n}\n' },
    typescript: { funcion: 'multiplica', plantilla: 'function multiplica(a: string, b: string): string {\n  // Dos números escritos como texto, quizá demasiado grandes para un número normal. Devuelve su producto como texto\n  return "";\n}\n' },
  },
  pruebas: [
    { nombre: "Pequeños", argumentos: ["12", "34"], espera: "408" },
    { nombre: "Con cero", argumentos: ["0", "98765"], espera: "0" },
    { nombre: "Enormes", argumentos: ["123456789012345678901234567890", "987654321"], espera: "121932631124828532112482853211126352690" },
    { nombre: "Muchos nueves", argumentos: ["99999999999", "99999999999"], espera: "9999999999800000000001" },
  ],
  solucion: `function multiplica(a, b) { const r = Array(a.length + b.length).fill(0); for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--) { const t = a[i] * b[j] + r[i + j + 1]; r[i + j + 1] = t % 10; r[i + j] += Math.floor(t / 10); } return r.join('').replace(/^0+(?=\\d)/, ''); }`,
} satisfies Ejercicio;
