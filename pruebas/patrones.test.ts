// Pruebas de los gráficos de la ruta 9: cada dibujo tiene que dar el resultado correcto
import assert from 'node:assert/strict';
import { test } from 'node:test';
import * as pu from '../src/graficos/punteros.ts';
import * as ve from '../src/graficos/ventanas.ts';
import * as pr from '../src/graficos/prefijos.ts';
import * as mo from '../src/graficos/monotonas.ts';
import * as iv from '../src/graficos/intervalos.ts';
import * as en from '../src/graficos/enlaces.ts';
import * as ra from '../src/graficos/ramas.ts';
import * as co from '../src/graficos/conexiones.ts';
import * as me from '../src/graficos/mejores.ts';
import * as pd from '../src/graficos/pdin.ts';
import * as di from '../src/graficos/disena.ts';
import * as et from '../src/graficos/entrevista.ts';

test('56: dos punteros', () => {
  assert.deepEqual(pu.cuadrados([-7, -2, 0, 3, 5]).sale, [0, 4, 9, 25, 49]);
  const xs = [1, 3, 4, 6, 8, 11];
  for (let m = 0; m < 25; m++) assert.equal(pu.pareja(xs, m).r !== null, xs.some((a, i) => xs.some((b, j) => i < j && a + b === m)), String(m));
  assert.equal(pu.unicos([1, 1, 2, 2, 2, 5]).n, 3);
  assert.deepEqual(pu.mezcla([1, 4, 7], [2, 5, 6]).sale, [1, 2, 4, 5, 6, 7]); assert.deepEqual(pu.mezcla([5, 6], [1, 2]).sale, [1, 2, 5, 6]);
  assert.equal(pu.agua(pu.PAREDES).mejor, 24); assert.equal(pu.atrapada([4, 1, 3, 0, 2, 5]).total, 10);
  assert.deepEqual(pu.trios([2, -1, 0, 1, -1, 2, -3]).sale, [[-3, 1, 2], [-1, -1, 2], [-1, 0, 1]]);
});
test('57: ventana deslizante', () => {
  assert.equal(ve.fija([2, 1, 5, 1, 3, 2], 3).mejor, 9); assert.equal(ve.larga([3, 1, 2, 1, 4, 1, 1], 7).mejor, 4); assert.equal(ve.larga([3, 1, 2, 1, 4, 1, 1], 4).mejor, 3);
  assert.equal(ve.sinRepetir('casablanca').r, 'blanc'); assert.equal(ve.sinRepetir('abba').r, 'ab');
  assert.equal(ve.corta([1, 4, 2, 5, 1, 3], 7).mejor, 2); assert.equal(ve.corta([1, 4, 2, 5, 1, 3], 100).mejor, 0);
  assert.equal(ve.conTodas('xaybzcab', 'abc').r, 'cab'); assert.equal(ve.hasta([1, 1, 2, 3, 3], 2).total - ve.hasta([1, 1, 2, 3, 3], 1).total, 4);
});
test('58: prefijos y diferencias', () => {
  assert.deepEqual(pr.menosUno([2, 3, 4, 5]).sale, [60, 40, 30, 24]); assert.deepEqual([4, 5].map((k) => pr.suman([2, 3, -1, 4, 1, -2], k).total), [3, 3]);
  assert.equal(pr.rectangulo(pr.TABLA, 1, 1, 2, 2).suma, 22); assert.deepEqual(pr.diferencias(6, [[1, 3, 2], [2, 5, 3], [0, 1, -1]]).sale, [-1, 1, 5, 5, 3, 3]);
  assert.equal(pr.balance([1, 0, 1, 1, 1, 0, 0]).mejor, 6);
});
test('59: pila y cola monótonas', () => {
  assert.deepEqual(mo.vista([3, 5, 2, 4, 1]).quedan, [1, 3, 4]); assert.deepEqual(mo.siguiente([2, 1, 5, 3, 4]).sale, [5, 5, -1, 4, -1]);
  assert.deepEqual(mo.dias([20, 18, 19, 23, 21, 24]).sale, [3, 1, 1, 2, 1, 0]); assert.equal(mo.rectangulo([2, 4, 5, 3, 1, 4]).mejor, 9);
  assert.deepEqual(mo.maximos([4, 2, 1, 5, 3, 2, 1], 3).sale, [4, 5, 5, 5, 3]); assert.deepEqual(mo.maximos([4, 2, 1, 5, 3, 2, 1], 2).sale, [4, 2, 5, 5, 3, 2]);
});
test('60: intervalos', () => {
  assert.deepEqual(iv.choca([[9, 10], [13, 15], [10, 12], [14, 16], [17, 18]]).r, [[13, 15], [14, 16]]); assert.equal(iv.choca([[1, 2], [2, 3]]).r, null);
  assert.deepEqual(iv.huecos([[[1, 3], [6, 7]], [[2, 4]], [[2, 5], [9, 12]]]).libres, [[5, 6], [7, 9]]);
  assert.deepEqual(iv.inserta([[1, 2], [3, 5], [6, 7], [8, 10], [12, 16]], [4, 8]).sale, [[1, 2], [3, 10], [12, 16]]);
  assert.equal(iv.salas([[9, 12], [9, 10], [10, 11], [11, 13], [11, 12]]).n, 3);
  const b = iv.barrido([[9, 12], [10, 11], [11, 14], [11, 13], [13, 15]]); assert.deepEqual([b.mejor, b.cuando], [3, 11]);
  assert.deepEqual(iv.horizonte([[1, 5, 3], [3, 7, 5], [9, 11, 2]]).puntos, [[1, 3], [3, 5], [7, 0], [9, 2], [11, 0]]);
});
test('61: patrones con listas enlazadas', () => {
  assert.equal(en.feliz(19).si, true); assert.equal(en.feliz(4).si, false);
  for (const [a, c] of [[2, 4], [0, 3], [3, 1], [1, 5]]) assert.equal(en.entrada(a, c).en, a + 1);
  assert.equal(en.palindromo([1, 2, 3, 2, 1]).si, true); assert.equal(en.palindromo([1, 2, 2, 1]).si, true); assert.equal(en.palindromo([1, 2, 3]).si, false);
  assert.deepEqual(en.tramos(8, 3).orden, [3, 2, 1, 6, 5, 4, 7, 8]); assert.deepEqual(en.tramos(8, 2).orden, [2, 1, 4, 3, 6, 5, 8, 7]);
  assert.deepEqual(en.mezcla([1, 4, 6], [2, 3, 7]).sale, [1, 2, 3, 4, 6, 7]);
  assert.equal(en.juntan([1, 2], [5], [8, 9]).en, 8); assert.equal(en.juntan([1], [2, 3], []).en, null);
});
test('62: patrones con árboles', () => {
  assert.equal(ra.diametro([1, [2, [4, 6, null], [5, null, 7]], null]).mejor, 4); assert.equal(ra.diametro([1, 2, 3]).mejor, 2);
  assert.equal(ra.sumas([10, [5, [3, 3, -2], [2, null, 1]], [-3, null, 11]], 8).cuantos, 3);
  const c = [3, [5, 6, [2, 7, 4]], [1, 0, 8]] as Parameters<typeof ra.comun>[0]; assert.deepEqual([ra.comun(c, 7, 6).es, ra.comun(c, 5, 4).es, ra.comun(c, 7, 8).es], [5, 5, 3]);
  assert.equal(ra.texto([1, 2, [3, 4, 5]]).sale, '1 2 - - 3 4 - - 5 - -'); assert.equal(ra.construye([3, 9, 1, 2, 7], [1, 9, 2, 3, 7]).raiz!.v, 3);
  assert.deepEqual(ra.lado([1, [2, null, [5, 6, null]], 3]).sale, [1, 3, 5, 6]); assert.equal(ra.camaras([1, [2, 4, 5], [3, null, [6, 7, null]]]).n, 2);
});
test('63: patrones con grafos', () => {
  assert.equal(co.islas(co.MAPA, false).n, 4); assert.equal(co.islas(co.MAPA, true).n, 2);
  assert.deepEqual(co.clona(co.ANILLO, '1').hechos.sort(), ['1', '2', '3', '4']); const c = co.cursos(co.CURSOS); assert.equal(c.orden.length, 5); assert.deepEqual(c.previos['4'], ['0', '1', '3']);
  assert.equal(co.escalera(co.PALABRAS, 'masa', 'peso').largo, 4); assert.deepEqual(co.retrasos(co.RETRASOS, '0').t, { 0: 0, 1: 1, 2: 3, 3: 4 });
  const g = co.ciudades(co.CIUDADES); assert.deepEqual([g.grupos, g.sobran], [2, 1]);
});
test('64: los k mejores', () => {
  assert.deepEqual(me.cubetas([5, 3, 5, 9, 3, 5, 7], 2).sale, [5, 3]); assert.deepEqual(me.puntos([[3, 3], [5, -1], [-2, 4], [1, 1], [0, -3]], 2).sale, [[0, -3], [1, 1]]);
  assert.deepEqual(me.mezcla([[1, 4, 9], [2, 3, 8], [5, 6, 7]]).sale, [1, 2, 3, 4, 5, 6, 7, 8, 9]); for (const [k, v] of [[1, 1], [6, 12], [7, 13], [8, 13], [9, 15]]) assert.equal(me.matriz([[1, 5, 9], [10, 11, 13], [12, 13, 15]], k).es, v);
  assert.equal(me.tareas('AAABBC', 2).n, 7); assert.equal(me.tareas('AAABBBCDE', 2).n, 9); assert.equal(me.invierte([[0, 2], [2, 5], [7, 50], [0, 1]], 3, 0).cap, 57);
});
test('65: programación dinámica', () => {
  assert.equal(pd.palabras('panaltos', ['pan', 'panal', 'al', 'altos']).queda, 'pan altos'); assert.equal(pd.palabras('panalto', ['pan', 'panal']).queda, null);
  assert.deepEqual(['Una vez cada uno', 'Sin límite', 'Contando el orden'].map((o) => pd.mochilas([1, 2, 3], 4, o).r), [1, 4, 7]); assert.equal(pd.cajas([[5, 4], [6, 4], [6, 7], [2, 3], [4, 8]]).r, 3);
  assert.equal(pd.calabozo(pd.SALAS).r, 6); assert.equal(pd.formas('casasa', 'casa').r, 4); assert.equal(pd.acciones([3, 5, 1, 4, 6, 2, 7], true).r, 8); assert.equal(pd.acciones([3, 5, 1, 4, 6, 2, 7], false).r, 12); assert.equal(pd.coge([2, 2, 3, 3, 3, 4]).r, 9);
});
test('66: diseñar estructuras', () => {
  assert.deepEqual(di.bolsa([['meter', 5], ['meter', 7], ['meter', 9], ['sacar', 5], ['sacar', 7]]).xs, [9]); assert.deepEqual(di.lru(2, [['guardar', 'a'], ['guardar', 'b'], ['leer', 'a'], ['guardar', 'c']]).queda, ['a', 'c']);
  const c = di.colaMin([5, 3, 4], 2); assert.deepEqual([c.salen, c.min], [[5, 3], 4]); assert.deepEqual(di.iterador([1, [2, [3]], [], 4]).sale, [1, 2, 3, 4]);
  assert.deepEqual(di.cubo(3, [0, 0, 0, 0, 1, 1, 5]).pasan, [true, true, true, false, true, false, true]); assert.deepEqual(di.linea(['Ana', 'Luis', 'Eva'], di.MENSAJES, 3).sale, ['m5', 'm4', 'm2']);
  const h = [['verde', 5], ['roja', 9]] as [string, number][]; assert.deepEqual([4, 5, 8, 30].map((t) => di.historia(h, t).es), [null, 'verde', 'verde', 'roja']);
});
test('67: cómo enfrentar un problema', () => {
  const xs = [8, 3, 20, 5, 4, 6], b = et.seguidos(xs, true), c = et.seguidos(xs, false); assert.deepEqual([b.mejor, b.miradas, c.mejor, c.miradas], [4, 67, 4, 12]);
  assert.deepEqual([et.traza([3, 9, 2]).sale, et.traza([-4, -2, -7]).sale, et.traza([-4, -2, -7]).bien], [9, 0, -2]); assert.equal(et.MINUTOS.reduce((x, y) => x + y), 45);
  assert.deepEqual(et.ceros([4, 5, 10, 24, 25]).r, [0, 1, 2, 4, 6]); assert.equal(et.vuelta([2, 3, 6, 1, 4], [4, 4, 2, 3, 3]).r, 2); assert.equal(et.vuelta([2, 3, 4], [3, 4, 3]).r, -1);
});
