import assert from 'node:assert/strict';
import { test } from 'node:test';
import { OBJETOS, alcanzables, alias, basura, byte, pasar, pilaYMonton, punteros } from '../src/graficos/datos.ts';
import { antesYDespues, arbol, colaContraNormal, conPila, fibonacci, pilaFactorial, sumaAnidada } from '../src/graficos/recursion.ts';
import { PROPIEDADES, bisiesto, bisiestoMal, buscaFallo, collatz, domino, invarianteMayor, seCruzan } from '../src/graficos/demostrar.ts';

test('un byte da la vuelta', () => { assert.deepEqual(byte(127), { bits: '01111111', sin: 127, con: 127 }); assert.deepEqual(byte(128), { bits: '10000000', sin: 128, con: -128 }); assert.deepEqual(byte(256), { bits: '00000000', sin: 0, con: 0 }); });
test('láminas de memoria', () => { for (const f of [alias, basura, pasar, pilaYMonton, punteros]) { const l = f(); assert.ok(l.length >= 5); for (const x of l) assert.doesNotMatch(x.html + x.frase, /undefined|NaN/); } });
test('la basura son D y E', () => assert.deepEqual(alcanzables(OBJETOS, 'raíz').sort(), ['A', 'B', 'C', 'raíz']));
test('pila del factorial', () => { assert.match(pilaFactorial(5).at(-1)!.frase, /5 × 24 = 120/); assert.equal(Math.max(...pilaFactorial(4).map((l) => l.html.match(/<b>/g)!.length)), 5); });
test('antes y después', () => assert.match(antesYDespues(3).at(-1)!.html, /Escrito: 3 2 1 1 2 3</));
test('árbol de Fibonacci', () => { assert.deepEqual([5, 7].map((n) => arbol(n, false).length), [15, 41]); assert.equal(arbol(7, true).length, 13); assert.equal(fibonacci(7), 13); });
test('cola', () => assert.match(colaContraNormal(4).at(-1)!.frase, /resultado: 24/));
test('suma con pila propia', () => { const c = [1, [2, [3, 4]], 5]; assert.equal(sumaAnidada(c), 15); assert.match(conPila(c).at(-1)!.html, /Total: 15/); });
test('bisiestos: coincide con el calendario y el malo falla en 1900', () => { for (let a = 1600; a < 2500; a++) assert.equal(bisiesto(a), new Date(Date.UTC(a, 1, 29)).getUTCMonth() === 1); assert.ok(bisiestoMal(1900) && !bisiesto(1900)); });
test('invariante, dominó y Collatz', () => { assert.match(invarianteMayor([3, 8, 2, 9]).at(-1)!.html, /mayor = 9/); assert.ok(domino(true, true).every(Boolean)); assert.deepEqual(domino(true, false, 3), [true, false, false]); assert.ok(!domino(false, true).some(Boolean)); assert.equal(collatz(27).length, 112); assert.equal(collatz(6).length, 9); });
test('intervalos', () => { assert.ok(seCruzan([1, 5], [4, 8])); assert.ok(!seCruzan([1, 5], [5, 8])); });
test('las pruebas aleatorias reducen el fallo a dos iguales', () => { let s = 7; const azar = () => (s = (s * 16807) % 2147483647) / 2147483647; const r = buscaFallo(PROPIEDADES.tamano.cumple, 100, azar)!; const f = r.pasos.at(-1)!; assert.equal(f.length, 2); assert.equal(f[0], f[1]); assert.equal(buscaFallo(PROPIEDADES.orden.cumple, 100, azar), null); });
