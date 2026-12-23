import assert from 'node:assert/strict';
import { test } from 'node:test';
import { altura, cuentaDe, cumple, divisor, elecciones, entero, escalera, euler, formasDe, impares, mitades, modulo, reloj, tira } from '../src/graficos/mates.ts';

test('mitades: tantas como el logaritmo sin decimales', () => { for (let n = 1; n <= 5000; n++) assert.equal(mitades(n).length - 1, 31 - Math.clz32(n)); });
test('la escalera de n tiene n(n+1)/2 cuadrados', () => { for (let n = 1; n <= 9; n++) assert.equal(escalera(n).at(-1)!.html.match(/<rect/g)!.length, (n * (n + 1)) / 2); });
test('el rectángulo doble tiene n(n+1)', () => assert.equal(escalera(6).at(-2)!.html.match(/<rect/g)!.length, 42));
test('el reloj termina en el resto', () => { for (let n = 0; n <= 60; n++) for (let m = 2; m <= 12; m++) assert.match(reloj(n, m).at(-1)!.frase, new RegExp(`entera es ${Math.floor(n / m)} y el módulo, ${n % m}\\.`)); });
test('módulo siempre positivo', () => { assert.equal(modulo(-7, 3), 2); assert.equal(modulo(-3, 3), 0); });
test('contar coincide con enumerar', () => { for (let n = 1; n <= 5; n++) for (let k = 1; k <= n; k++) for (const o of [true, false]) { const e = elecciones([...'ABCDE'].slice(0, n), k, o); assert.equal(new Set(e).size, e.length); assert.equal(e.length, cuentaDe(n, k, o).total); } });
test('dados: 36 formas y todas las tiradas cuentan', () => { assert.equal([2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].reduce((a, s) => a + formasDe(s), 0), 36); const t = tira(1000); assert.equal(t.reduce((a, b) => a + b), 1000); assert.equal(t[0] + t[1], 0); });
test('cumpleaños: con 22 no llega a la mitad; con 23 sí', () => { assert.ok(cumple(22) < .5); assert.ok(cumple(23) > .507 && cumple(23) < .508); assert.equal(cumple(366), 1); });
test('la suma de impares es un cuadrado', () => impares(6).forEach((l, i) => assert.equal(l.html.match(/<rect/g)!.length, (i + 1) ** 2)));
test('n² + n + 41 da primos hasta 39 y falla en 40', () => { for (let n = 0; n < 40; n++) assert.equal(divisor(euler(n)), euler(n)); assert.equal(divisor(euler(40)), 41); assert.equal(euler(40), 1681); });
test('alturas y enteros', () => { assert.equal(altura(2 ** 4), '16 cm'); assert.equal(altura(2 ** 16), '655 m'); assert.equal(altura(2 ** 30), '10\u00a0737 km'); assert.equal(entero('12', 1, 20), 12); assert.equal(entero('-1', 0, 5), null); });
