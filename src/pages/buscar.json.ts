// El índice del buscador: lecciones, retos, problemas, diccionario y páginas.
import type { APIRoute } from 'astro';
import glosario from '../data/glosario.txt?raw';
import { DIFICULTADES, PATRONES } from '../data/problemas';
import { PAGINAS } from '../data/sitio';
import { PROYECTOS, direccion, escritas } from '../data/temario';
import { aportesDe } from '../lib/creadores';
import { PROBLEMAS, enunciado } from '../lib/problemas';
import { palabrasDe, type Ficha } from '../scripts/busca';

export const GET: APIRoute = async () => {
  const todas = await escritas(), dentro = todas.map((e) => palabrasDe([e.entrada.body, e.entrada.data.origen?.quien, ...aportesDe(direccion(e.ruta, e.seccion, e.leccion)).flatMap((a) => [...a.quienes, a.cuando, a.que])].join('\n\n'))), veces = new Map<string, number>();
  for (const ps of dentro) for (const p of ps) veces.set(p, (veces.get(p) ?? 0) + 1);
  dentro.forEach((ps) => ps.delete('recurcion')); // mal escrita a propósito en una lección: fuera, para que el buscador la corrija
  // Lo que sale en más de un tercio de las lecciones no ayuda a encontrar ninguna
  const cuerpo = (i: number) => [...dentro[i]].filter((p) => veces.get(p)! <= todas.length / 3).join(' ');
  const fichas: Ficha[] = [
    ...PAGINAS.map((p): Ficha => ({ t: p.titulo, u: p.url, s: p.que, k: 'Página' })),
    ...todas.map((e, i): Ficha => ({ t: e.leccion.titulo, u: direccion(e.ruta, e.seccion, e.leccion), s: `${e.ruta === PROYECTOS ? '' : `${e.seccion.n}. `}${e.seccion.titulo} · ${e.entrada.data.resumen}`, k: e.ruta === PROYECTOS ? 'Proyecto' : e.reto ? 'Reto' : 'Lección', c: cuerpo(i) })),
    ...glosario.replace(/\r/g, '').trim().split('\n').map((l): Ficha => { const [t, s, u] = l.split(' | '); return { t, u, s, k: 'Diccionario' }; }),
    ...PROBLEMAS.map((p): Ficha => ({ t: p.titulo, u: `/problemas/${p.id}`, s: `${DIFICULTADES[p.dificultad]} · ${PATRONES[p.patron]} · ${enunciado(p)}`, k: 'Problema', ...(p.ingles ? { o: p.ingles } : {}) })),
  ];
  return new Response(JSON.stringify(fichas), { headers: { 'Content-Type': 'application/json' } });
};
