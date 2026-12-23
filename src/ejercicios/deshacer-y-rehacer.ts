import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'editar', plantilla: 'def editar(acciones):\n    # «<» deshace, «>» rehace y cualquier otro texto se agrega. Devuelve el texto final\n    return acciones.join("")\n' },
    javascript: { funcion: 'editar', plantilla: 'function editar(acciones) {\n  // «<» deshace, «>» rehace y cualquier otro texto se agrega. Devuelve el texto final\n  return acciones.join("");\n}\n' },
    typescript: { funcion: 'editar', plantilla: 'function editar(acciones: string[]): string {\n  // «<» deshace, «>» rehace y cualquier otro texto se agrega. Devuelve el texto final\n  return acciones.join("");\n}\n' },
  },
  pruebas: [
    { nombre: "Deshacer una vez", argumentos: [["a", "b", "<"]], espera: "a" },
    { nombre: "Deshacer y rehacer", argumentos: [["a", "b", "<", ">"]], espera: "ab" },
    { nombre: "Escribir borra lo que se podía rehacer", argumentos: [["a", "b", "<", "c", ">"]], espera: "ac" },
    { nombre: "Deshacer de más", argumentos: [["a", "<", "<", "b"]], espera: "b" },
    { nombre: "Rehacer sin nada", argumentos: [["a", ">"]], espera: "a" },
    { nombre: "Varias veces", argumentos: [["a", "b", "c", "<", "<", ">"]], espera: "ab" },
  ],
  solucion: `function editar(xs) { let t = ''; const a = [], s = []; for (const x of xs) { if (x === '<') { if (a.length) { s.push(t); t = a.pop(); } } else if (x === '>') { if (s.length) { a.push(t); t = s.pop(); } } else { a.push(t); s.length = 0; t += x; } } return t; }`,
} satisfies Ejercicio;
