import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'patron', plantilla: 'def patron(lista):\n    # Devuelve "iguales", "en orden", "al revés" (si baja siempre, sin repetir) o "ninguno". Hay al menos dos números\n    return "ninguno"\n' },
    javascript: { funcion: 'patron', plantilla: 'function patron(lista) {\n  // Devuelve "iguales", "en orden", "al revés" (si baja siempre, sin repetir) o "ninguno". Hay al menos dos números\n  return "ninguno";\n}\n' },
    typescript: { funcion: 'patron', plantilla: 'function patron(lista: number[]): string {\n  // Devuelve "iguales", "en orden", "al revés" (si baja siempre, sin repetir) o "ninguno". Hay al menos dos números\n  return "ninguno";\n}\n' },
  },
  pruebas: [
    { nombre: "En orden", argumentos: [[1, 2, 2, 5]], espera: "en orden" },
    { nombre: "Al revés", argumentos: [[9, 4, 1]], espera: "al revés" },
    { nombre: "Iguales", argumentos: [[3, 3, 3]], espera: "iguales" },
    { nombre: "Ninguno", argumentos: [[1, 3, 2]], espera: "ninguno" },
    { nombre: "Baja con repetidos", argumentos: [[5, 5, 1]], espera: "ninguno" },
  ],
  solucion: `function patron(l) { let s = 0, b = 0; for (let i = 1; i < l.length; i++) { if (l[i] > l[i - 1]) s++; if (l[i] < l[i - 1]) b++; } if (!s && !b) return 'iguales'; if (!b) return 'en orden'; return b === l.length - 1 ? 'al revés' : 'ninguno'; }`,
} satisfies Ejercicio;
