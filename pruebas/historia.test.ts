import assert from 'node:assert/strict';
import { test } from 'node:test';
import { ETAPAS, buscaSuma, cambiosDeMaximo, cambiosEsperados, completarCuadrado, dijkstra, duracion, entrevista, euclides, mezclar, notaG, pagerank, sumaUno } from '../src/graficos/historia.ts';

const ultima = (ls: { frase: string }[]) => ls.at(-1)!.frase;
const mcd = (a: number, b: number): number => (b ? mcd(b, a % b) : a);

test('Euclides llega al máximo común divisor con cualquier rectángulo', () => {
  for (let a = 1; a <= 60; a++) for (let b = 1; b <= 60; b++) assert.match(ultima(euclides(a, b)), new RegExp(`es ${mcd(a, b)}:`));
});
test('Euclides: las franjas de 48 y 18', () => {
  assert.deepEqual(euclides(48, 18).slice(1, 4).map((l) => l.frase.split('.')[0]), ['48 = 2 × 18 + 12', '18 = 1 × 12 + 6', '12 = 2 × 6']);
});
test('completar el cuadrado da la raíz positiva', () => {
  for (const [b, c, x] of [[10, 39, 3], [6, 16, 2], [8, 33, 3], [4, 21, 3], [2, 24, 4]]) { assert.equal(x * x + b * x, c); assert.match(ultima(completarCuadrado(b, c)), new RegExp(`= ${x}\\. Compruébalo`)); }
});
test('Nota G: el primer término es −½·(2n−1)/(2n+1)', () => {
  const l = notaG(4);
  assert.equal(l.length, 8);
  assert.match(l[6].html, /V13<\/small>−7\/18/);
  assert.match(notaG(2)[6].html, /V13<\/small>−3\/10/);
});
test('la máquina de Turing suma 1 a todos los números hasta 255', () => {
  for (let n = 0; n < 256; n++) assert.match(ultima(sumaUno(n.toString(2))), new RegExp(`${n} \\+ 1 = ${n + 1}\\.`));
});
test('mezclar deja todo en orden', () => {
  const html = mezclar([3, 12, 26, 41], [8, 17, 34, 47]).at(-1)!.html.split('Salida')[1];
  assert.deepEqual([...html.matchAll(/>(\d+)</g)].map((m) => Number(m[1])), [3, 8, 12, 17, 26, 34, 41, 47]);
  assert.match(ultima(mezclar([1, 2], [8, 9])), /queda de B .* 2 comparaciones para 4/);
});
test('Dijkstra encuentra el camino de 12', () => { assert.match(ultima(dijkstra()), /a 12: .* A → C → E → F\.$/); });
test('el máximo cambia H(n) − 1 veces de promedio', () => {
  // Todas las permutaciones de 6 números
  const permuta = (xs: number[]): number[][] => (xs.length < 2 ? [xs] : xs.flatMap((x, i) => permuta(xs.toSpliced(i, 1)).map((r) => [x, ...r])));
  const todas = permuta([1, 2, 3, 4, 5, 6]), media = todas.reduce((a, l) => a + cambiosDeMaximo(l).length, 0) / todas.length;
  assert.ok(Math.abs(media - cambiosEsperados(6)) < 1e-9);
});
test('buscar la suma prueba todas las combinaciones si no hay', () => {
  assert.deepEqual(buscaSuma([1, 2, 4], 5), { intentos: 6, elegidos: [true, false, true] });
  assert.deepEqual(buscaSuma([2, 4, 6], 5), { intentos: 8, elegidos: null });
});
test('duraciones con 2ⁿ combinaciones a mil millones por segundo', () => {
  assert.equal(duracion(2 ** 20 / 1e9), 'menos de un segundo');
  assert.equal(duracion(2 ** 40 / 1e9), '18 minutos');
  assert.equal(duracion(2 ** 60 / 1e9), '37 años');
});
test('PageRank: los valores suman 1 y el orden es C, A, B, D', () => {
  const { valores } = pagerank();
  assert.ok(Math.abs(Object.values(valores).reduce((a, b) => a + b) - 1) < 1e-9);
  assert.equal(Object.entries(valores).sort((a, b) => b[1] - a[1]).map((x) => x[0]).join(''), 'CABD');
});
test('la entrevista dura 45 minutos', () => { assert.equal(ETAPAS.reduce((a, e) => a + e.minutos, 0), 45); assert.equal(entrevista().length, ETAPAS.length); });
