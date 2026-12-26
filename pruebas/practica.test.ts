import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { leeProblemas } from '../src/data/problemas.ts';
import { PLANES, semanaActual } from '../src/data/plan.ts';
import { GOOGLE, SIN_GOOGLE, SITIO } from '../src/data/sitio.ts';
import { busca, encuentra, errores, palabrasDe, prepara } from '../src/scripts/busca.ts';
import { copia, recupera, vacia } from '../src/scripts/copia.ts';
import { mapa, siguiente } from '../src/graficos/siguiente.ts';
import { DOMINADO, siguiente as proximo, type Repaso } from '../src/scripts/repaso.ts';

const leer = (f: string) => readFileSync(f, 'utf8').replace(/\r\n/g, '\n');
test('banco: 50 fáciles, 70 medios y 30 difíciles, sin repetir y con su ejercicio', () => {
  const [f, m, d] = (['faciles', 'medios', 'dificiles'] as const).map((x) => leeProblemas(leer(`src/problemas/${x}.txt`), x === 'faciles' ? 'facil' : x === 'medios' ? 'medio' : 'dificil'));
  assert.deepEqual([f.length, m.length, d.length], [50, 70, 30]);
  const todos = [...f, ...m, ...d]; assert.equal(new Set(todos.map((p) => p.id)).size, 150); assert.equal(new Set(todos.map((p) => p.titulo)).size, 150);
  for (const p of todos) { assert.ok(existsSync(`src/ejercicios/${p.id}.ts`), p.id); assert.ok(p.pistas.length >= 2 && p.idea.length > 60, p.id); }
  for (const s of readdirSync('src/problemas/soluciones')) assert.ok(todos.some((p) => `${p.id}.txt` === s), s);
});
test('tarjetas: 15, 25, 10, 15 y 15, con pregunta, respuesta y lección', () => {
  const n = Object.fromEntries(readdirSync('src/tarjetas').map((f) => { const l = leer(`src/tarjetas/${f}`).trim().split('\n'); for (const x of l) { assert.equal(x.split(' | ').length, 3, x); assert.ok(existsSync(`src/content/lecciones${x.split(' | ')[2]}.mdx`), x); } return [f.replace('.txt', ''), l.length]; }));
  assert.deepEqual(n, { complejidad: 15, estructuras: 25, grafos: 15, ordenar: 10, tecnicas: 15 });
});
test('repaso espaciado: 1, 3, 7, 14 y 30 días; al fallar, mañana', () => {
  const hoy = new Date(2026, 0, 30), sale: string[] = []; let r: Repaso | undefined;
  for (let i = 0; i < 6; i++) { r = proximo(r, true, hoy); sale.push(r.toca); }
  assert.deepEqual(sale, ['2026-01-31', '2026-02-02', '2026-02-06', '2026-02-13', '2026-03-01', '2026-03-01']); assert.equal(r!.n, DOMINADO);
  assert.deepEqual(proximo(r, false, hoy), { n: 0, toca: '2026-01-31' });
});
test('planes: semanas, secciones sin repetir y semana en curso', () => {
  assert.deepEqual([PLANES[12].length, PLANES[4].length], [12, 4]); assert.equal(new Set(PLANES[12].flatMap((w) => w.secciones)).size, 38); assert.equal(new Set(PLANES[4].flatMap((w) => w.secciones)).size, 16);
  assert.deepEqual(['2026-03-01', '2026-03-02', '2026-03-08', '2026-03-09', '2026-08-01'].map((h) => semanaActual('2026-03-02', h, 12)), [0, 1, 1, 2, 13]);
});
test('mapa de la sección 78', () => { for (const o of siguiente['mapa-siguiente'].opciones!) { const l = mapa(o); assert.equal(l.length, 5); for (const x of l) assert.doesNotMatch(x.html + x.frase, /undefined|NaN|null/); } });
test('buscador: sin tildes, por el comienzo de las palabras y con el nombre en inglés', () => {
  const l = prepara([{ t: 'Montículo', u: '/a', s: 'El menor arriba', k: 'Lección' }, { t: 'Dijkstra con montículo', u: '/b', s: 'Caminos', k: 'Lección' }, { t: 'Dos que suman', u: '/c', s: 'Una lista', k: 'Problema', o: 'Two Sum' }]);
  assert.deepEqual(busca(l, 'MONTIC').map((f) => f.u), ['/a', '/b']); assert.deepEqual(busca(l, 'two sum').map((f) => f.u), ['/c']);
  assert.deepEqual(busca(l, 'el monticulo de dijkstra').map((f) => f.u), ['/b']); assert.deepEqual(busca(l, '  '), []); assert.deepEqual(busca(l, 'zzz'), []);
});
test('copia de seguridad: ida y vuelta, une sin perder nada y rechaza otros archivos', () => {
  const almacen = (x: Record<string, string>) => { const m = new Map(Object.entries(x)); return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v), removeItem: (k: string) => void m.delete(k), key: (i: number) => [...m.keys()][i] ?? null, get length() { return m.size; } }; };
  const P = 'domina-algoritmos-', a = almacen({ [`${P}progreso`]: '["/x","/y"]', [`${P}repaso`]: '{"p:a":{"n":3,"toca":"2026-01-01"},"p:b":{"n":1,"toca":"2026-01-01"}}', [`${P}lenguaje`]: 'go', otra: 'no' });
  assert.ok(!copia(a).includes('otra'));
  const b = almacen({ [`${P}progreso`]: '["/z"]', [`${P}repaso`]: '{"p:a":{"n":1,"toca":"2026-02-01"},"p:b":{"n":2,"toca":"2026-02-01"}}', [`${P}lenguaje`]: 'php' });
  assert.equal(recupera(b, copia(a)), 3); assert.deepEqual(JSON.parse(b.getItem(`${P}progreso`)!).sort(), ['/x', '/y', '/z']); const r = JSON.parse(b.getItem(`${P}repaso`)!); assert.deepEqual([r['p:a'].n, r['p:b'].n], [3, 2]); assert.equal(b.getItem(`${P}lenguaje`), 'php');
  for (const mal of ['hola', '{}', '{"web":"otra","datos":{}}', 'null']) assert.throws(() => recupera(b, mal));
  vacia(a); assert.equal(a.length, 1);
});

test('buscador: plurales, singulares y palabras del texto de la lección', () => {
  const l = prepara([{ t: 'Árbol', u: '/a', s: '', k: 'Diccionario' }, { t: 'Árboles B', u: '/b', s: '', k: 'Lección' }, { t: 'Girar la matriz', u: '/c', s: '', k: 'Problema' }, { t: 'Otra', u: '/d', s: 'Un resumen', k: 'Lección', c: [...palabrasDe('import X from "./x";\n<Ojo titulo="Aviso">La **cafetería** del [barrio](/ruta/larga)</Ojo>')].join(' ') }]);
  const da = (q: string) => busca(l, q).map((f) => f.u);
  assert.deepEqual(da('árboles'), ['/a', '/b']); assert.deepEqual(da('arbol'), ['/a', '/b']); assert.deepEqual(da('matrices'), ['/c']);
  assert.deepEqual(da('cafeterias'), ['/d']); assert.deepEqual(da('aviso'), ['/d']); assert.deepEqual(da('import'), []); assert.deepEqual(da('larga'), []);
});

test('buscador: perdona errores al escribir y dice qué buscó en su lugar', () => {
  assert.deepEqual(errores('adatador', 'adaptador'), { comienzo: 1, entera: 1 }); assert.deepEqual(errores('dijsktra', 'dijkstra'), { comienzo: 1, entera: 1 }); assert.deepEqual(errores('adatad', 'adaptador'), { comienzo: 1, entera: 3 });
  const l = prepara([{ t: 'Montículo', u: '/a', s: 'El menor arriba', k: 'Lección' }, { t: 'Dijkstra con montículo', u: '/b', s: 'Caminos', k: 'Lección' }, { t: 'Patrón adaptador', u: '/c', s: 'Une dos piezas', k: 'Lección' }]);
  const da = (q: string) => { const { fichas, por } = encuentra(l, q); return [fichas.map((f) => f.u).join(' '), por]; };
  assert.deepEqual(da('adatador'), ['/c', 'adaptador']); assert.deepEqual(da('adatad'), ['/c', 'adaptador']); assert.deepEqual(da('monticlo de dijsktra'), ['/b', 'montículo de dijkstra']);
  assert.deepEqual(da('monticulo'), ['/a /b', undefined]); // bien escrita: no se toca
  for (const q of ['zzz', 'xilofono', 'mxy', '', 'dijkstra adaptador']) assert.deepEqual(da(q), ['', undefined]);
});

test('Google: el código tiene la forma correcta y las páginas ocultas existen', () => {
  assert.match(GOOGLE, /^[\w-]{43}$/);
  for (const p of SIN_GOOGLE) assert.ok(existsSync(`src/pages${p}.astro`), p);
  assert.match(leer('public/robots.txt'), new RegExp(`^Sitemap: ${SITIO}/sitemap-index\\.xml$`, 'm'));
});
