import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { CONSEJOS, PREGUNTAS, sigue } from '../src/data/conviene.ts';
import { CASOS, Carrera, FAMILIAS, genera, lee, veredicto } from '../src/data/laboratorio.ts';

const hay = (url: string) => assert.ok(existsSync(`src/content/lecciones${url}.mdx`), url);
let s = 7; const azar = () => (s = (s * 48271) % 2147483647) / 2147483647;

test('laboratorio: todos ordenan bien, con cualquier caso y tamaño', () => {
  for (const [id, a] of Object.entries(FAMILIAS.ordenar)) {
    hay(a.url);
    for (const [caso] of CASOS.ordenar) if (caso !== 'mios') for (const n of [2, 5, 6, 17, 60]) {
      const d = genera('ordenar', caso, n, azar), antes = [...d.lista], c = new Carrera(a, d).hasta(Infinity);
      assert.equal(d.lista.length, n); assert.deepEqual(c.a, [...antes].sort((x, y) => x - y), `${id}, ${caso}, ${n}`);
      assert.deepEqual(d.lista, antes); // cada uno trabaja en su copia
    }
  }
});
test('laboratorio: todos encuentran lo que está y saben cuándo no está', () => {
  for (const [id, a] of Object.entries(FAMILIAS.buscar)) {
    hay(a.url);
    for (let n = 1; n <= 30; n++) for (let meta = 1; meta <= 2 * n + 1; meta++) { const { lista } = genera('buscar', 'azar', n, azar); assert.equal(new Carrera(a, { lista, meta }).hasta(Infinity).donde, lista.indexOf(meta), `${id}, ${n}, ${meta}`); }
  }
  assert.equal(genera('buscar', 'primero', 9).meta, 2); assert.equal(genera('buscar', 'ultimo', 9).meta, 18); const f = genera('buscar', 'falta', 9); assert.ok(!f.lista.includes(f.meta));
});
test('laboratorio: las cuentas salen como dice la teoría', () => {
  const c = (id: string, caso: string, n: number) => new Carrera(FAMILIAS.ordenar[id], genera('ordenar', caso, n, azar)).hasta(Infinity);
  assert.deepEqual([c('burbuja', 'listos', 50).pasos, c('insercion', 'listos', 50).pasos], [49, 49]);
  assert.deepEqual([c('seleccion', 'azar', 50).comparaciones, c('quicksort', 'listos', 50).comparaciones, c('burbuja', 'reves', 50).comparaciones], [1225, 1225, 1225]);
  assert.ok(c('mezcla', 'azar', 1000).pasos < 21000); assert.ok(c('insercion', 'casi', 40).pasos < c('mezcla', 'casi', 40).pasos);
  const b = new Carrera(FAMILIAS.buscar.binaria, genera('buscar', 'falta', 1000)).hasta(Infinity); assert.ok(b.pasos <= 10);
  const mitad = new Carrera(FAMILIAS.ordenar.burbuja, genera('ordenar', 'reves', 20)).hasta(5); assert.ok(mitad.pasos >= 5 && mitad.pasos <= 6 && !mitad.acabo);
});
test('laboratorio: lee los datos de la persona y explica qué está mal', () => {
  assert.deepEqual(lee('ordenar', '3, 1 2', ''), { lista: [3, 1, 2], meta: 0, aviso: '' });
  const d = lee('buscar', '3,1,2', '2'); assert.deepEqual([d.lista, d.meta], [[1, 2, 3], 2]); assert.match(d.aviso, /Ordené/);
  for (const [t, b] of [['', '1'], ['5', '1'], ['1, a', '1'], ['1, -2', '1'], ['1, 2.5', '1'], ['1, 2', ''], ['1, 2', 'x']]) assert.throws(() => lee('buscar', t, b), /Escribe|Usa/);
});
test('laboratorio: el veredicto', () => {
  const c = (id: string, caso: string) => new Carrera(FAMILIAS.ordenar[id], genera('ordenar', caso, 10)).hasta(Infinity);
  assert.match(veredicto(c('insercion', 'listos'), c('seleccion', 'listos')), /gana Inserción: 9 pasos frente a 45, unas 5 veces menos/);
  assert.match(veredicto(c('insercion', 'listos'), c('burbuja', 'listos')), /^Empate: los dos dan 9 pasos/); assert.match(veredicto(c('shell', 'reves'), c('shell', 'reves')), /mismo dos veces/);
});

test('¿qué estructura?: todo camino acaba en un consejo y se llega a todos en tres respuestas o menos', () => {
  const vistos = new Set<string>(), preguntas = new Set<string>();
  const baja = (camino: number[]) => {
    const { donde, hechas } = sigue(camino); assert.equal(hechas.length, camino.length); assert.ok(camino.length <= 3, donde);
    if (CONSEJOS[donde]) { vistos.add(donde); return; }
    assert.ok(PREGUNTAS[donde], donde); preguntas.add(donde); PREGUNTAS[donde].opciones.forEach((_, i) => baja([...camino, i]));
  };
  baja([]);
  assert.deepEqual([...vistos].sort(), Object.keys(CONSEJOS).sort()); assert.deepEqual([...preguntas].sort(), Object.keys(PREGUNTAS).sort());
  for (const c of Object.values(CONSEJOS)) hay(c.url);
  assert.equal(sigue([99]).donde, 'inicio'); assert.equal(sigue([2, 0, 5]).donde, 'pila');
});
