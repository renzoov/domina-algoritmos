import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'cambios', plantilla: 'def cambios(a, b):\n    # Cada cambio es añadir una letra, borrarla o cambiarla por otra. ¿Cuántos hacen falta para convertir a en b?\n    return -1\n' },
    javascript: { funcion: 'cambios', plantilla: 'function cambios(a, b) {\n  // Cada cambio es añadir una letra, borrarla o cambiarla por otra. ¿Cuántos hacen falta para convertir a en b?\n  return -1;\n}\n' },
    typescript: { funcion: 'cambios', plantilla: 'function cambios(a: string, b: string): number {\n  // Cada cambio es añadir una letra, borrarla o cambiarla por otra. ¿Cuántos hacen falta para convertir a en b?\n  return -1;\n}\n' },
  },
  pruebas: [
    { nombre: "Tres", argumentos: ["CASA", "CALLE"], espera: 3 },
    { nombre: "Dos", argumentos: ["PATO", "GATOS"], espera: 2 },
    { nombre: "Iguales", argumentos: ["SOL", "SOL"], espera: 0 },
    { nombre: "Desde vacía", argumentos: ["", "MAR"], espera: 3 },
    { nombre: "Más largas", argumentos: ["MURCIELAGO", "CIRUELA"], espera: 6 },
  ],
  solucion: `function cambios(a, b) { let p = Array.from({ length: b.length + 1 }, (_, i) => i); for (let f = 1; f <= a.length; f++) { const n = [f]; for (let c = 1; c <= b.length; c++) n[c] = a[f - 1] === b[c - 1] ? p[c - 1] : 1 + Math.min(p[c - 1], p[c], n[c - 1]); p = n; } return p[b.length]; }`,
} satisfies Ejercicio;
