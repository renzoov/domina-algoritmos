// Lección 72.7: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Notas de cuatro personas a cinco películas (0 es que no la ha visto). A quién se parece la primera, cuánto de cien, y qué película le toca",
  salida: "2 89 3",
  enPagina: {
    python: { llamada: "notas = [[5, 4, 1, 0, 0], [1, 0, 5, 0, 4], [5, 5, 0, 3, 1], [0, 1, 4, 2, 5]]\notro, pelicula = recomienda(notas, 0)\nprint(otro, int(parecido(notas[0], notas[otro]) * 100), pelicula)", funcion: '', plantilla: '' },
    javascript: { llamada: "const notas = [[5, 4, 1, 0, 0], [1, 0, 5, 0, 4], [5, 5, 0, 3, 1], [0, 1, 4, 2, 5]];\nconst [otro, pelicula] = recomienda(notas, 0);\nconsole.log(otro, Math.floor(parecido(notas[0], notas[otro]) * 100), pelicula);", funcion: '', plantilla: '' },
    typescript: { llamada: "const notas = [[5, 4, 1, 0, 0], [1, 0, 5, 0, 4], [5, 5, 0, 3, 1], [0, 1, 4, 2, 5]];\nconst [otro, pelicula] = recomienda(notas, 0);\nconsole.log(otro, Math.floor(parecido(notas[0], notas[otro]) * 100), pelicula);", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
