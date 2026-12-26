import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'quedan_iguales', plantilla: 'def quedan_iguales(a, b):\n    # Cada texto es lo que se ha tecleado, y # es la tecla de borrar. ¿Queda escrito lo mismo? Borrar sin nada escrito no hace nada\n    return None\n' },
    javascript: { funcion: 'quedanIguales', plantilla: 'function quedanIguales(a, b) {\n  // Cada texto es lo que se ha tecleado, y # es la tecla de borrar. ¿Queda escrito lo mismo? Borrar sin nada escrito no hace nada\n  return null;\n}\n' },
    typescript: { funcion: 'quedanIguales', plantilla: 'function quedanIguales(a: string, b: string): boolean {\n  // Cada texto es lo que se ha tecleado, y # es la tecla de borrar. ¿Queda escrito lo mismo? Borrar sin nada escrito no hace nada\n  return null;\n}\n' },
  },
  pruebas: [
    { nombre: "Iguales", argumentos: ["ab#c", "ad#c"], espera: true },
    { nombre: "Borrar de más", argumentos: ["a##b", "#b"], espera: true },
    { nombre: "Distintos", argumentos: ["a#c", "b"], espera: false },
    { nombre: "Todo borrado", argumentos: ["ab##", "c#d#"], espera: true },
    { nombre: "Uno de más", argumentos: ["bxo#j##tw", "bxj###tw"], espera: false },
    { nombre: "Largos distintos", argumentos: ["ab", "abc"], espera: false },
  ],
  solucion: `function quedanIguales(a, b) { const f = (t) => { const p = []; for (const c of t) if (c === '#') p.pop(); else p.push(c); return p.join(''); }; return f(a) === f(b); }`,
} satisfies Ejercicio;
