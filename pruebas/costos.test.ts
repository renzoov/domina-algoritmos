import assert from 'node:assert/strict';
import { test } from 'node:test';
import { CLASES, LISTA, corto, desdeDonde, dosMaquinas, filas, miradas, pasosDe, repetidos, tiempo } from '../src/graficos/costos.ts';

test('la máquina lenta gana cuando n crece', () => { const g = (n: number) => { const t = dosMaquinas(n); return t.lenta < t.rapida; }; assert.equal(g(1000), false); assert.equal(g(10_000), false); assert.equal(g(100_000), true); });
test('tiempos', () => { assert.equal(tiempo(1e-9), '1 nanosegundo'); assert.equal(tiempo(.001), '1 milisegundo'); assert.equal(tiempo(.0025), '2,5 milisegundos'); assert.equal(tiempo(1000), '17 minutos'); assert.equal(tiempo(1e30), 'más que la edad del universo'); });
test('la cota c·n vale justo desde n₀', () => { for (let c = 1; c <= 8; c++) { const d = desdeDonde(c); if (d === null) { assert.ok(pasosDe(1e6) > c * 1e6); continue; } assert.ok(pasosDe(d) <= c * d); assert.ok(d === 1 || pasosDe(d - 1) > c * (d - 1)); } });
test('las clases van de menor a mayor desde n = 4', () => { for (const n of [4, 10, 20, 100]) CLASES.forEach((c, i) => i && assert.ok(c.f(n) >= CLASES[i - 1].f(n), `${c.nombre} ${n}`)); });
test('números cortos', () => { assert.equal(corto(3.32), '3,3'); assert.equal(corto(1e6), '1\u00a0000\u00a0000'); assert.equal(corto(2 ** 100), '10³⁰, más o menos'); assert.equal(corto(Infinity), 'más de 10³⁰⁰'); });
test('vueltas de cada forma', () => { const t = (f: Parameters<typeof filas>[0], n: number) => filas(f, n).reduce((a, b) => a + b, 0); assert.deepEqual([t('uno', 8), t('seguidos', 8), t('anidados', 8), t('triangulo', 8), t('mitades', 8)], [8, 16, 64, 36, 4]); });
test('miradas: el promedio de los que están es 5,5', () => { assert.equal(LISTA.reduce((a, x) => a + miradas(LISTA, x), 0) / LISTA.length, 5.5); assert.equal(miradas(LISTA, 99), 10); });
test('repetidos: el peor caso son todas las parejas', () => { assert.match(repetidos([1, 2, 3, 4, 5]).at(-1)!.frase, /10 comparaciones/); assert.match(repetidos([4, 4]).at(-1)!.frase, /1 comparación\./); });
