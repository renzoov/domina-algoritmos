import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'aplica', plantilla: 'def aplica(viejo, guion):\n    # El guion lleva pasos: "=" copia la siguiente línea vieja, "-" la salta y "+" añade la suya. Si un "=" o un "-" no coincide con la línea vieja que toca, o sobran líneas viejas al final, devuelve ["no encaja"].\n    return []\n' },
    javascript: { funcion: 'aplica', plantilla: 'function aplica(viejo, guion) {\n  // El guion lleva pasos: "=" copia la siguiente línea vieja, "-" la salta y "+" añade la suya. Si un "=" o un "-" no coincide con la línea vieja que toca, o sobran líneas viejas al final, devuelve ["no encaja"].\n  return [];\n}\n' },
    typescript: { funcion: 'aplica', plantilla: 'function aplica(viejo: string[], guion: [string, string][]): string[] {\n  // El guion lleva pasos: "=" copia la siguiente línea vieja, "-" la salta y "+" añade la suya. Si un "=" o un "-" no coincide con la línea vieja que toca, o sobran líneas viejas al final, devuelve ["no encaja"].\n  return [];\n}\n' },
  },
  pruebas: [
    { nombre: "quita y pone", argumentos: [["leche","pan","sal"],[["=","leche"],["-","pan"],["+","queso"],["=","sal"]]], espera: ["leche","queso","sal"] },
    { nombre: "no coincide", argumentos: [["leche","pan"],[["=","leche"],["-","sal"]]], espera: ["no encaja"] },
    { nombre: "sobran líneas", argumentos: [["leche","pan"],[["=","leche"]]], espera: ["no encaja"] },
    { nombre: "desde vacío", argumentos: [[],[["+","hola"],["+","adios"]]], espera: ["hola","adios"] },
    { nombre: "no quedan líneas", argumentos: [["a"],[["=","a"],["=","a"]]], espera: ["no encaja"] },
  ],
  solucion: `function aplica(viejo, guion) { const sale = []; let i = 0; for (const [que, l] of guion) { if (que === '+') { sale.push(l); continue; } if (viejo[i] !== l) return ['no encaja']; i++; if (que === '=') sale.push(l); } return i === viejo.length ? sale : ['no encaja']; }`,
} satisfies Ejercicio;
