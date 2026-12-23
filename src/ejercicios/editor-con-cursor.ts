import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'escribe', plantilla: 'def escribe(teclas):\n    # «izq» y «der» mueven el cursor, «borra» quita la letra de su izquierda, y cualquier otra tecla se escribe. Si no se puede mover o borrar, no pasa nada\n    return \'\'\n' },
    javascript: { funcion: 'escribe', plantilla: 'function escribe(teclas) {\n  // «izq» y «der» mueven el cursor, «borra» quita la letra de su izquierda, y cualquier otra tecla se escribe. Si no se puede mover o borrar, no pasa nada\n  return \'\';\n}\n' },
    typescript: { funcion: 'escribe', plantilla: 'function escribe(teclas: string[]): string {\n  // «izq» y «der» mueven el cursor, «borra» quita la letra de su izquierda, y cualquier otra tecla se escribe. Si no se puede mover o borrar, no pasa nada\n  return \'\';\n}\n' },
  },
  pruebas: [
    { nombre: "En medio", argumentos: [["c", "s", "a", "izq", "izq", "a"]], espera: "casa" },
    { nombre: "Borra y vuelve", argumentos: [["s", "o", "k", "borra", "l"]], espera: "sol" },
    { nombre: "Se sale por los lados", argumentos: [["izq", "a", "der", "der", "b"]], espera: "ab" },
    { nombre: "Borra al principio", argumentos: [["a", "izq", "borra"]], espera: "a" },
    { nombre: "Nada", argumentos: [[]], espera: "" },
  ],
  solucion: `function escribe(ts) { const a = [], b = []; for (const t of ts) { if (t === 'izq') { if (a.length) b.push(a.pop()); } else if (t === 'der') { if (b.length) a.push(b.pop()); } else if (t === 'borra') a.pop(); else a.push(t); } return a.join('') + b.reverse().join(''); }`,
} satisfies Ejercicio;
