// Pruebas de los dibujos de la ruta 8.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import * as tx from '../src/graficos/textos.ts';
import * as pa from '../src/graficos/patrones.ts';
import * as su from '../src/graficos/sufijos.ts';
import * as au from '../src/graficos/automatas.ts';
import * as co from '../src/graficos/compresion.ts';

test('51: problemas con cadenas', () => {
  assert.deepEqual(['Luz azul', 'La ruta natural', 'Casa roja'].map((t) => tx.frase(t).ok), [true, true, false]);
  assert.equal(tx.anagrama('roma', 'amor').ok, true); assert.equal(tx.anagrama('casa', 'cosa').ok, false);
  assert.deepEqual(tx.cuenta('banana').veces, { b: 1, a: 3, n: 2 });
  assert.deepEqual([['casa', 'caza'], ['plato', 'pato'], ['sol', 'sola'], ['gato', 'pata']].map(([a, b]) => tx.unCambio(a, b).ok), [true, true, true, false]);
  assert.deepEqual(['mulo', 'lomo', 'cielo'].map((p) => tx.subsecuencia(p, 'murcielago').ok), [true, false, true]);
  assert.equal(tx.centros('ana').r, 4); assert.equal(tx.centros('noon').r, 6);
});
test('52: buscar patrones', () => {
  assert.deepEqual(pa.ingenua('banana', 'ana').donde, [1, 3]); assert.equal(pa.ingenua('banana', 'ana').comparadas, 8);
  assert.deepEqual(pa.bordes('ABABC').b, [0, 0, 1, 2, 0]); assert.deepEqual(pa.kmp('ABABABC', 'ABABC').donde, [2]);
  assert.deepEqual([pa.huellas('3141592653', '265'), pa.huellas('3141592653', '926')].map((x) => [x.donde, x.falsas]), [[6, 0], [5, 1]]);
  assert.deepEqual(pa.zeta('ABABCABAB').z, [9, 0, 2, 0, 0, 4, 0, 2, 0]); assert.deepEqual(pa.zeta('AAAAA').z, [5, 4, 3, 2, 1]);
  const s = pa.saltos('UN GATO Y UN PERRO', 'PERRO'); assert.deepEqual([s.donde, s.comparadas, pa.ingenua('UN GATO Y UN PERRO', 'PERRO').comparadas], [13, 8, 18]); assert.equal(pa.saltos('UN GATO Y UN PERRO', 'GATO').donde, 3);
  assert.deepEqual(pa.varios('celar').sale, ['el en 1', 'cela en 0', 'la en 2', 'lar en 2']);
});
test('53: cadenas avanzadas', () => {
  assert.deepEqual(su.ordenados('banana'), [5, 3, 1, 0, 4, 2]); assert.deepEqual(['ana', 'nan', 'bar'].map((p) => su.sufijos('banana', p).donde), [[1, 3], [2], []]);
  assert.deepEqual(su.lcp('banana').r, [0, 1, 3, 0, 0, 2]); assert.equal(su.trie('banana').nodos, 15);
  const m = su.manacher('banana'); assert.deepEqual(m.r.slice(7, 12), [5, 0, 3, 0, 1]); assert.equal(m.mejor, 'anana'); assert.equal(su.manacher('noon').mejor, 'noon');
  const p = su.prefijos('31415'); assert.deepEqual([p.tramo(2, 5), p.tramo(1, 4)], [415, 141]);
});
test('54: expresiones regulares por dentro', () => {
  assert.deepEqual(['-42', '4-2', '-', '7'].map((t) => au.entero(t).ok), [true, false, false, true]);
  for (const t of ['aab', 'aba', 'ab', 'b', 'abab', 'abb']) for (const det of [true, false]) assert.equal(au.conjuntos(t, det).ok, t.endsWith('ab'), t);
  assert.equal(au.retroceso(3).pasos, 7); assert.equal(au.retroceso(4).pasos, 15);
});
test('55: compresión', () => {
  assert.equal(co.rachas('.....##....#').sale, '5.2#4.1#'); assert.equal(co.rachas('casa').sale, '1c1a1s1a');
  assert.equal(co.lee('110100100').sale, 'banana');
  assert.deepEqual(co.lz('tres tristes tigres').piezas.filter((p) => typeof p !== 'string'), [[8, 4], [15, 3]]); assert.deepEqual(co.lz('nananana').piezas, ['n', 'a', [2, 6]]);
  for (const t of ['ABABABA', 'AAAAAA', 'ABBABBA']) { const letras = [...new Set(t)].sort().join(''); assert.equal(co.deslzw(co.lzw(t).codigos, letras).sale, t); }
  assert.deepEqual(co.redondea([98, 103, 180, 186], 32), [96, 96, 192, 192]); assert.deepEqual(co.deflate().piezas, ['n', 'a', ' ', [3, 11]]);
});
