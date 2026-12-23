import assert from 'node:assert/strict';
import { test } from 'node:test';
import { acumulados, agregar, amdahl, arregloDinamico, banquero, cambiosDelContador, doble, invertir, llamadas, masDiez, pilaMultiple, tramos } from '../src/graficos/memoria.ts';

test('duplicar cuesta menos de 3 por elemento; crecer de 10 en 10, mucho más', () => { for (let n = 1; n <= 3000; n++) assert.ok(agregar(n, doble).total < 3 * n); const f = agregar(3000, masDiez, 10); assert.ok(f.total / 3000 > 100); });
test('el arreglo dinámico: costos conocidos', () => { assert.deepEqual(agregar(9, doble).costos, [1, 2, 3, 1, 5, 1, 1, 1, 9]); assert.match(arregloDinamico(9).at(-1)!.frase, /arreglo de 16, se copian 8/); });
test('el banquero nunca queda en deuda', () => { for (const l of banquero(33)) assert.ok(Number(l.html.match(/Ahorro: (-?\d+)/)![1]) >= 0); });
test('la pila múltiple quita lo que puso', () => assert.match(pilaMultiple().at(-1)!.frase, /quitaron 9, los mismos/));
test('el contador cambia menos de 2n cifras', () => { assert.deepEqual([1, 2, 4, 10, 1000].map(cambiosDelContador), [1, 3, 7, 18, 1994]); for (let n = 1; n < 500; n++) assert.ok(cambiosDelContador(n) < 2 * n); });
test('sumas acumuladas', () => { assert.match(acumulados([3, 1, 4, 1, 5, 9]).at(-1)!.frase, /14 − 4 = 10/); assert.deepEqual(tramos(1000, 1000), { directo: { pasos: 1e6, memoria: 1 }, tabla: { pasos: 2000, memoria: 1000 } }); });
test('invertir en el lugar', () => { const v = (l: number[]) => [...invertir(l).at(-1)!.html.matchAll(/>(\d+)</g)].map((m) => Number(m[1])); assert.deepEqual(v([1, 2, 3, 4, 5]), [5, 4, 3, 2, 1]); assert.deepEqual(v([1, 2, 3, 4]), [4, 3, 2, 1]); });
test('la pila de llamadas llega a 3', () => assert.equal(Math.max(...llamadas().map((l) => l.html.match(/<b>/g)!.length)), 3));
test('Amdahl', () => { assert.ok(Math.abs(amdahl(.5, 1e9) - 2) < 1e-6); assert.ok(amdahl(.05, 100) < 1.06); });
test('las dos tareas de cada duelo dan lo mismo', async () => { const { DUELOS } = await import('../src/graficos/cronometro.ts'); for (const d of Object.values(DUELOS)) assert.equal(d.a.prepara()(), d.b.prepara()()); });
