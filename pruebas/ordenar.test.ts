import assert from 'node:assert/strict';
import { test } from 'node:test';
import { extremo, insertar, lineal, porRespuesta, rotado, ternaria } from '../src/graficos/busqueda.ts';
import { abajoArriba, azar, burbuja, conteo, decisiones, externo, hoare, insercion, lomuto, medio, mezcla, mezclarDos, nivelesQuick, pasos, porCubetas, quickselect, radix, seleccion, shell, timsort, tresPartes, ultimo } from '../src/graficos/ordenar.ts';
const orden = (xs: number[]) => [...xs].sort((a, b) => a - b), listas = [1, 2, 3, 5, 7, 8, 9].flatMap((n) => [azar(n), orden(azar(n)), orden(azar(n)).reverse(), azar(n).map((x) => x % 3)]);
const fs: Record<string, (xs: number[]) => { sale: number[] }> = { burbuja, seleccion, insercion, shell, mezcla, abajoArriba, conteo, radix, timsort, porCubetas, externo: (x) => externo(x, 3), quick: (x) => nivelesQuick([...new Set(x)], ultimo), quickMedio: (x) => nivelesQuick([...new Set(x)], medio) };
for (const [n, f] of Object.entries(fs)) test(`${n} ordena`, () => { for (const xs of listas) assert.deepEqual(f(xs).sale, orden(n.startsWith('quick') ? [...new Set(xs)] : xs), xs.join(' ')); });
test('particiones', () => { for (const xs of listas) { const a = lomuto(xs), v = a.sale[a.p]; assert.ok(a.sale.every((x, i) => (i < a.p ? x < v : x >= v))); if (xs.length > 1) { const h = hoare(xs); assert.ok(h.p < xs.length - 1); assert.ok(Math.max(...h.sale.slice(0, h.p + 1)) <= Math.min(...h.sale.slice(h.p + 1))); } const t = tresPartes(xs, xs[0]); t.sale.forEach((x, i) => assert.equal(Math.sign(x - xs[0]), i < t.a ? -1 : i > t.b ? 1 : 0)); for (const s of [a.sale, t.sale]) assert.deepEqual(orden(s), orden(xs)); } });
test('quickselect', () => { const xs = azar(9); for (let k = 1; k <= 9; k++) assert.equal(quickselect(xs, k).r, k); });
test('inversiones al mezclar', () => { assert.equal(mezclarDos([2, 5, 8], [1, 4, 9], true).cuenta, 5); });
test('decisiones', () => { for (const o of ['3 1 2', '1 2 3', '2 3 1', '3 2 1', '1 3 2', '2 1 3']) assert.match(decisiones(o).at(-1)!.frase, /orden es 1, 2, 3/); });
test('contar pasos: casos conocidos', () => { const up = orden(azar(10)); assert.equal(pasos('Burbuja', up), 9); assert.equal(pasos('Selección', up), 45); assert.equal(pasos('Inserción', up), 9); assert.equal(pasos('Inserción', up.reverse()), 90); });
test('búsquedas', () => {
  const xs = [1, 3, 3, 3, 3, 5, 8, 9]; for (const x of [1, 3, 9]) { assert.equal(extremo(xs, x, true).resp, xs.indexOf(x)); assert.equal(extremo(xs, x, false).resp, xs.lastIndexOf(x)); }
  for (let x = 0; x < 22; x++) assert.deepEqual(insertar([2, 5, 8, 12, 15, 19], x).queda, orden([2, 5, 8, 12, 15, 19, x]));
  for (let g = 0; g < 7; g++) { const b = [5, 10, 20, 30, 40, 50, 60], r = [...b.slice(g), ...b.slice(0, g)]; for (const x of [...b, 7, 99, 0]) assert.equal(rotado(r, x).pos, r.indexOf(x)); }
  assert.equal(porRespuesta([3, 6, 7, 10], 8).k, 4); assert.equal(ternaria([2, 5, 9, 14, 17, 11, 6, 3]).pos, 4); assert.equal(ternaria([1, 2, 3]).pos, 2); assert.equal(ternaria([3, 2, 1]).pos, 0);
  assert.match(lineal([7, 3], 6).at(-1)!.frase, /no está/);
});
