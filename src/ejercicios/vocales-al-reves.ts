import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'vocales_al_reves', plantilla: 'def vocales_al_reves(texto):\n    # Da la vuelta solo a las vocales; las demás letras no se mueven. Todo en minúsculas y sin tildes\n    return "?"\n' },
    javascript: { funcion: 'vocalesAlReves', plantilla: 'function vocalesAlReves(texto) {\n  // Da la vuelta solo a las vocales; las demás letras no se mueven. Todo en minúsculas y sin tildes\n  return "?";\n}\n' },
    typescript: { funcion: 'vocalesAlReves', plantilla: 'function vocalesAlReves(texto: string): string {\n  // Da la vuelta solo a las vocales; las demás letras no se mueven. Todo en minúsculas y sin tildes\n  return "?";\n}\n' },
  },
  pruebas: [
    { nombre: "Dos cambios", argumentos: ["murcielago"], espera: "morcaeligu" },
    { nombre: "Dos vocales", argumentos: ["hola"], espera: "halo" },
    { nombre: "Sin vocales", argumentos: ["mrt"], espera: "mrt" },
    { nombre: "Vacío", argumentos: [""], espera: "" },
    { nombre: "Una", argumentos: ["sol"], espera: "sol" },
  ],
  solucion: `function vocalesAlReves(t) { const x = [...t], v = 'aeiou'; let i = 0, j = x.length - 1; while (i < j) { if (!v.includes(x[i])) i++; else if (!v.includes(x[j])) j--; else { [x[i], x[j]] = [x[j], x[i]]; i++; j--; } } return x.join(''); }`,
} satisfies Ejercicio;
