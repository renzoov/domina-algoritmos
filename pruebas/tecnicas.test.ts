// Pruebas de los dibujos de la ruta 7.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import * as fu from '../src/graficos/fuerza.ts';
import * as di from '../src/graficos/divide.ts';
import * as vo from '../src/graficos/voraces.ts';
import * as pr from '../src/graficos/prueba.ts';
import * as dn from '../src/graficos/dinamica.ts';
import * as tp from '../src/graficos/tablas-pd.ts';
import * as av from '../src/graficos/avanzada.ts';
import * as bi from '../src/graficos/bits.ts';
import * as nu from '../src/graficos/numeros.ts';

test('42: fuerza bruta', () => {
  assert.deepEqual([fu.parejas(12).probadas, ...fu.parejas(12).par], [11, 5, 7]); assert.equal(fu.parejas(20).probadas, 15); assert.equal(fu.claves(['a', 'b', 'c'], 2).join(' '), 'aa ab ac ba bb bc ca cb cc');
  assert.equal(fu.tiempo(2 ** 40), '3 horas'); assert.equal(fu.lenta([-1, -1]), -2); assert.equal(fu.rapida([-1, -1]), 0);
});
test('43: divide y vencerás', () => {
  assert.deepEqual(di.extremos([7, 2, 9, 4, 1, 8, 6, 3]), [1, 9]); assert.deepEqual(di.niveles(2, 2, 1, 16).map((x) => x.cuesta), [16, 16, 16, 16, 16]); assert.deepEqual(di.niveles(3, 2, 1, 16).map((x) => x.cuesta), [16, 24, 36, 54, 81]);
  assert.equal(di.potencia(3, 13).r, 1594323); assert.equal(di.menor(di.PUNTOS).m, 10);
});
test('44: voraces', () => {
  assert.deepEqual(vo.camino(true), [0, 1, 4]); assert.deepEqual(vo.camino(false), [0, 2, 6]); assert.deepEqual(['La que antes acaba', 'La que antes empieza', 'La más corta'].map((o) => vo.elige(o).si.length), [3, 2, 2]);
  assert.deepEqual(vo.monedas([25, 10, 1], 30), [25, 1, 1, 1, 1, 1]); assert.equal(vo.llena(true).total, 140); assert.equal(vo.llena(false).total, 100); assert.deepEqual(Object.values(vo.huffman(vo.LETRAS).codigo), ['0', '101', '100', '111', '1101', '1100']);
  assert.deepEqual(vo.une().r, [[1, 6], [8, 12], [14, 16]]); assert.equal(vo.espera([6, 1, 4, 2]), 24); assert.equal(vo.espera([1, 2, 4, 6]), 11);
});
test('45: backtracking', () => {
  assert.deepEqual(pr.sinUnos().claves, ['000', '001', '010', '100', '101']); assert.equal(pr.subconjuntos().r.length, 8); assert.equal(new Set(pr.permutaciones().r).size, 6); assert.deepEqual(pr.combinaciones().r, ['12', '13', '14', '23', '24', '34']);
  assert.deepEqual(pr.reinas(4).sol, [1, 3, 0, 2]); assert.deepEqual(pr.sudoku().t, [[1, 3, 2, 4], [4, 2, 3, 1], [2, 4, 1, 3], [3, 1, 4, 2]]);
  assert.deepEqual(pr.suma(true).r, pr.suma(false).r); assert.equal(pr.suma(false).nodos, 31); assert.equal(pr.acota().mejor, 110);
});
test('46: programación dinámica', () => {
  assert.deepEqual(dn.fibArbol(6).veces, [5, 8, 5, 3, 2, 1, 1]); assert.equal(dn.memo(6).llamadas, 11); assert.deepEqual(dn.casas(dn.CASAS).mejor, [6, 7, 7, 10, 15, 15, 19]); assert.deepEqual(dn.casas(dn.CASAS).elegidas, [1, 4, 6]);
  assert.equal(dn.escalera(8, [1, 2, 3]).m[8], 81); assert.equal(dn.cuadricula(true).d[2][3], 4); assert.equal(dn.cuadricula(false).d[2][3], 9); assert.equal(dn.vuelta().camino, 'DDADA');
});
test('47: programación dinámica clásica', () => {
  assert.equal(tp.mochila().mejor, 9); assert.equal(tp.monedas(false).r, 2); assert.equal(tp.monedas(true).r, 4); assert.equal(tp.comun('GASTO', 'GATOS').r, 4); assert.equal(tp.edita('CASA', 'CALLE').r, 3); assert.equal(tp.edita('PATO', 'GATOS').r, 2);
  assert.equal(tp.subida(tp.SUBE).r, 4); assert.equal(tp.finales(tp.SUBE).r, 4); assert.equal(tp.parte([7, 5, 4, 2]).ok, true); assert.equal(tp.parte([7, 5, 4]).ok, false); assert.equal(tp.matrices(tp.LADOS).r, 2200); assert.deepEqual(tp.varilla(tp.PRECIOS).d, [0, 1, 5, 8, 10, 13, 17, 18, 22]); assert.deepEqual(tp.varilla(tp.PRECIOS).trozos, [2, 6]);
});
test('48: programación dinámica avanzada', () => {
  assert.equal(av.palindromo('CARACOL').r, 5); assert.deepEqual(av.fiesta().van, [1, 5]); assert.equal(av.viajante(av.DIST).r, 16); assert.equal(av.unaFila(true).r, 7); assert.equal(av.unaFila(false).r, 9); assert.equal(av.saltos(av.PREMIOS, 3).d.at(-1), 9);
  for (const n of [0, 4, 325, 400, 2745, 9999]) { let c = 0; for (let i = 0; i <= n; i++) if (!String(i).includes('4')) c++; assert.equal(av.sinCuatro(n).r, c); }
});
test('49: manipulación de bits', () => {
  assert.deepEqual(['y (&)', 'o (|)', 'o exclusivo (^)'].map((o) => bi.opera(o, 12, 10)), [8, 14, 6]);
  for (const x of [0, 1, 44, 64, 255]) assert.equal(bi.cuenta(x).r, x.toString(2).replaceAll('0', '').length);
  assert.equal(bi.solitario(bi.PARES).r, 9);
});
test('50: algoritmos con números', () => {
  assert.deepEqual(nu.divisores(36).r, [1, 2, 3, 4, 6, 9, 12, 18, 36]); assert.equal(nu.euclides(48, 18).r, 6); assert.equal(nu.euclides(21, 13).r, 1); assert.equal(nu.primo(97).r, true); assert.equal(nu.primo(91).r, false);
  assert.deepEqual(nu.criba(50).r, [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47]); assert.deepEqual(nu.factores(360).r, [2, 2, 2, 3, 3, 5]); assert.equal(nu.potencia(7, 13, 11).r, 2); assert.equal(nu.fibo(40).r, 102334155); assert.equal(nu.combi(5, 2), 3); assert.equal(new Set(nu.sorteo(7)).size, 16);
});
