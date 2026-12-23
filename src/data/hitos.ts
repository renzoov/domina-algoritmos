// Los momentos de la sección 0. Los usan la línea de tiempo y el reto de ordenar la historia.
const BASE = '/empezar-bien/historia-de-los-algoritmos/';
export const HITOS = [
  { anio: '300 a. C.', titulo: 'Euclides', que: 'El método para hallar el máximo común divisor', slug: 'euclides-y-el-maximo-comun-divisor' },
  { anio: 'Siglo IX', titulo: 'Al-Juarismi', que: 'Reglas para calcular y para resolver ecuaciones', slug: 'al-juarismi' },
  { anio: '1843', titulo: 'Ada Lovelace', que: 'Un programa para una máquina que no existía', slug: 'ada-lovelace-y-el-primer-programa' },
  { anio: '1936', titulo: 'Alan Turing', que: 'Qué puede calcular una máquina y qué no', slug: 'turing-y-que-se-puede-calcular' },
  { anio: '1945', titulo: 'John von Neumann', que: 'El ordenamiento por mezcla', slug: 'von-neumann-y-el-ordenamiento' },
  { anio: '1956', titulo: 'Edsger Dijkstra', que: 'El camino más corto en un mapa', slug: 'dijkstra-y-el-camino-mas-corto' },
  { anio: '1968', titulo: 'Donald Knuth', que: 'El arte de programar, volumen 1', slug: 'knuth-y-el-arte-de-programar' },
  { anio: '1971', titulo: 'Stephen Cook', que: 'La pregunta de P contra NP', slug: 'p-contra-np' },
  { anio: 'Hoy', titulo: 'En todas partes', que: 'Buscadores, mapas y redes', slug: 'algoritmos-en-todo' },
  { anio: 'Tu turno', titulo: 'La entrevista', que: 'Resolver un problema en voz alta', slug: 'las-entrevistas-tecnicas' },
].map((h) => ({ ...h, url: BASE + h.slug }));
