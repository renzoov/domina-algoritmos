import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'por_cifra', plantilla: 'def por_cifra(lista, lugar):\n    # Ordena solo por la cifra de ese lugar (1, 10, 100…). Los que tengan la misma cifra siguen en el orden que traían\n    return lista\n' },
    javascript: { funcion: 'porCifra', plantilla: 'function porCifra(lista, lugar) {\n  // Ordena solo por la cifra de ese lugar (1, 10, 100…). Los que tengan la misma cifra siguen en el orden que traían\n  return lista;\n}\n' },
    typescript: { funcion: 'porCifra', plantilla: 'function porCifra(lista: number[], lugar: number): number[] {\n  // Ordena solo por la cifra de ese lugar (1, 10, 100…). Los que tengan la misma cifra siguen en el orden que traían\n  return lista;\n}\n' },
  },
  pruebas: [
    { nombre: "Unidades", argumentos: [[170, 45, 75, 90, 2, 24, 66], 1], espera: [170, 90, 2, 24, 45, 75, 66] },
    { nombre: "Decenas", argumentos: [[170, 90, 2, 24, 45, 75, 66], 10], espera: [2, 24, 45, 66, 170, 75, 90] },
    { nombre: "Centenas", argumentos: [[2, 24, 45, 66, 170, 75, 90], 100], espera: [2, 24, 45, 66, 75, 90, 170] },
    { nombre: "Todos con la misma", argumentos: [[31, 11, 21], 1], espera: [31, 11, 21] },
    { nombre: "Vacía", argumentos: [[], 1], espera: [] },
  ],
  solucion: `function porCifra(l, g) { const c = Array.from({ length: 10 }, () => []); for (const x of l) c[Math.floor(x / g) % 10].push(x); return c.flat(); }`,
} satisfies Ejercicio;
