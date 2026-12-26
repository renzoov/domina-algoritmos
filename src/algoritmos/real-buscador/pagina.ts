// Lección 72.6: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Cuatro páginas. Las que hablan de «gato negro», de la mejor a la peor",
  salida: "2 0 1",
  enPagina: {
    python: { llamada: "paginas = [\"el gato duerme y el gato come\", \"el gato y el perro\", \"un gato negro\", \"el perro come\"]\nprint(*busca(construye(paginas), len(paginas), \"gato negro\"))", funcion: '', plantilla: '' },
    javascript: { llamada: "const paginas = ['el gato duerme y el gato come', 'el gato y el perro', 'un gato negro', 'el perro come'];\nconsole.log(busca(construye(paginas), paginas.length, 'gato negro').join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "const paginas = ['el gato duerme y el gato come', 'el gato y el perro', 'un gato negro', 'el perro come'];\nconsole.log(busca(construye(paginas), paginas.length, 'gato negro').join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
