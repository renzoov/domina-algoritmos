import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'faltan', plantilla: 'def faltan(texto):\n    # Solo hay ( y ). Devuelve cuántos hay que agregar, como mínimo, para que todo quede en pareja\n    return -1\n' },
    javascript: { funcion: 'faltan', plantilla: 'function faltan(texto) {\n  // Solo hay ( y ). Devuelve cuántos hay que agregar, como mínimo, para que todo quede en pareja\n  return -1;\n}\n' },
    typescript: { funcion: 'faltan', plantilla: 'function faltan(texto: string): number {\n  // Solo hay ( y ). Devuelve cuántos hay que agregar, como mínimo, para que todo quede en pareja\n  return -1;\n}\n' },
  },
  pruebas: [
    { nombre: "Falta cerrar uno", argumentos: ["(()"], espera: 1 },
    { nombre: "Falta abrir uno", argumentos: ["())"], espera: 1 },
    { nombre: "Al revés", argumentos: [")("], espera: 2 },
    { nombre: "Ya está bien", argumentos: ["(())()"], espera: 0 },
    { nombre: "Tres sin cerrar", argumentos: ["((("], espera: 3 },
    { nombre: "Vacío", argumentos: [""], espera: 0 },
  ],
  solucion: `function faltan(t) { let a = 0, f = 0; for (const c of t) { if (c === '(') a++; else if (a) a--; else f++; } return a + f; }`,
} satisfies Ejercicio;
