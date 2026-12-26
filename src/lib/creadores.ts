// Quién creó cada cosa: llena el recuadro «Quién lo creó» de las lecciones y ayuda al buscador.
// Sale de src/data/creadores.txt, con un aporte por línea:
// año para ordenar | año que se lee | nombres; separados | aporte | fuente (o «texto > url») | lecciones, separadas por comas
// Regla: siempre con fuente comprobada. Las lecciones con su propio `origen` no van aquí.
import texto from '../data/creadores.txt?raw';

const FUENTES: [string, string][] = [['https://doi.org/', 'Artículo original'], ['https://mathshistory.', 'MacTutor, en inglés'], ['https://en.wikipedia.', 'Wikipedia, en inglés'], ['https://es.wikipedia.', 'Wikipedia'], ['https://research.google/', 'Artículo original']];
const fuente = (x: string) => {
  const [t, u] = x.includes(' > ') ? x.split(' > ') : [FUENTES.find(([p]) => x.startsWith(p))?.[1], x];
  if (!t || !u.startsWith('https://')) throw new Error(`Creadores: falta el nombre de la fuente ${x}`);
  return { texto: t, url: u };
};
const aportes = texto.replace(/\r/g, '').trim().split('\n').map((l) => {
  const c = l.split(' | ');
  return { anio: Number(c[0]), cuando: c[1], quienes: c[2].split('; '), que: c[3], fuente: fuente(c[4]), urls: c[5].split(', ') };
}).sort((a, b) => a.anio - b.anio);

/** Los aportes de una lección, del más antiguo al más nuevo */
export const aportesDe = (url: string) => aportes.filter((a) => a.urls.includes(url));
