import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'simplificar', plantilla: 'def simplificar(ruta):\n    # Devuelve la ruta más corta: «.» se queda, «..» sube una carpeta y las / repetidas cuentan como una\n    return ruta\n' },
    javascript: { funcion: 'simplificar', plantilla: 'function simplificar(ruta) {\n  // Devuelve la ruta más corta: «.» se queda, «..» sube una carpeta y las / repetidas cuentan como una\n  return ruta;\n}\n' },
    typescript: { funcion: 'simplificar', plantilla: 'function simplificar(ruta: string): string {\n  // Devuelve la ruta más corta: «.» se queda, «..» sube una carpeta y las / repetidas cuentan como una\n  return ruta;\n}\n' },
  },
  pruebas: [
    { nombre: "Subir una", argumentos: ["/fotos/viaje/../casa"], espera: "/fotos/casa" },
    { nombre: "Quedarse", argumentos: ["/a/./b/"], espera: "/a/b" },
    { nombre: "Subir desde la raíz", argumentos: ["/../../a"], espera: "/a" },
    { nombre: "Barras repetidas", argumentos: ["/a//b///c"], espera: "/a/b/c" },
    { nombre: "Todo se anula", argumentos: ["/a/b/../.."], espera: "/" },
    { nombre: "Tres puntos es un nombre", argumentos: ["/a/.../b"], espera: "/a/.../b" },
  ],
  solucion: `function simplificar(r) { const p = []; for (const x of r.split('/')) { if (x === '..') p.pop(); else if (x && x !== '.') p.push(x); } return '/' + p.join('/'); }`,
} satisfies Ejercicio;
