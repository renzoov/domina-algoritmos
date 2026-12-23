import assert from 'node:assert/strict';
import { test } from 'node:test';
import { DIBUJOS } from '../src/graficos/lineales.ts';
import { compara, copias, palindromo, utf8 } from '../src/graficos/cadenas.ts';
import { buscar, invertirLista, lentoRapido, ronda } from '../src/graficos/enlazadas.ts';
import { parentesis, posfija } from '../src/graficos/pilas.ts';
import { circular, dosPilas, impresora } from '../src/graficos/colas.ts';
import { choque, comparaciones, crecer, por31, sondeo, sumaLetras } from '../src/graficos/tablas.ts';

for (const [id, d] of Object.entries(DIBUJOS)) test(`dibujo ${id}: todas sus opciones`, () => {
  for (const o of d.opciones ?? ['']) { const l = d.hace(o); assert.ok(l.length >= 2, o); for (const x of l) { assert.doesNotMatch(x.html + x.frase, /undefined|NaN|null|\[object/, o); assert.ok(x.frase); } }
});
const fin = (l: { frase: string }[]) => l.at(-1)!.frase;
test('palíndromos', () => { for (const t of ['reconocer', 'noon', 'a', 'ab', 'casaca']) assert.equal(/es un palíndromo\.$/.test(fin(palindromo(t))) && !/no es/.test(fin(palindromo(t))), t === [...t].reverse().join('')); });
test('copias: con + son 3 + 6 + 9 + 12; con piezas, 12', () => { const p = ['sol', 'mar', 'luz', 'pan']; assert.equal(copias(p, false).total, 30); assert.equal(copias(p, true).total, 12); });
test('utf8: la plantilla coincide con los bytes reales', () => { for (const c of ['a', 'ñ', '€', '👍']) { const l = utf8(c), f = [...l[2].html.matchAll(/<\/small>([01x]{8})/g)].map((m) => m[1]), b = [...l[3].html.matchAll(/<\/small>([01]{8})/g)].map((m) => m[1]); f.forEach((x, i) => assert.match(b[i], new RegExp(`^${x.replaceAll('x', '[01]')}$`))); assert.equal(parseInt(f.map((x, i) => [...b[i]].filter((_, k) => x[k] === 'x').join('')).join(''), 2), c.codePointAt(0)); } });
test('comparar coincide con el lenguaje', () => { for (const [a, b] of [['casa', 'casco'], ['sol', 'soldado'], ['Zorro', 'ana'], ['10', '9']]) assert.match(fin(compara(a, b)), a < b ? new RegExp(`«${a}»|más corto`) : new RegExp(`primero «${b}»`)); });
test('ronda: coincide con quitar de una lista', () => { for (let n = 2; n < 10; n++) for (let k = 1; k < 5; k++) { let r = 0; for (let m = 2; m <= n; m++) r = (r + k) % m; assert.equal(ronda(n, k).queda, r + 1); } });
test('lento y rápido: medio y ciclo', () => { for (let n = 1; n < 9; n++) { assert.match(fin(lentoRapido(n)), new RegExp(`medio, el ${Math.floor(n / 2) + 1}\\.`)); for (let v = 0; v < n; v++) assert.match(fin(lentoRapido(n, v)), /hay un ciclo/); } });
test('invertir y buscar en enlazadas', () => { assert.match(fin(invertirLista()), /5 → 9 → 3 → 7/); assert.match(fin(buscar(5)), /posición 3/); assert.match(fin(buscar(4)), /no está/); });
test('paréntesis', () => { for (const [t, bien] of [['{[()]}', true], ['([)]', false], ['(()', false], ['())', false]] as const) assert.equal(/está bien/.test(fin(parentesis(t))), bien, t); });
test('posfija', () => { for (const [t, r] of [['3 4 2 × +', 11], ['8 2 − 3 ÷', 2], ['5 1 2 + 4 × + 3 −', 14]] as const) assert.match(fin(posfija(t)), new RegExp(`: ${r}\\.`)); });
test('la cola circular y la de dos pilas respetan el orden', () => { assert.deepEqual(circular(4, [7, 3, 9, '-', '-', 5, 8, 2, 6, '-', '-']).queda, [8, 2]); const r = dosPilas([1, 2, 3, '-', 4, '-', '-', '-']); assert.deepEqual(r.salen, [1, 2, 3, 4]); assert.equal(r.pasos, 12); });
test('impresora: esperas', () => { const t = impresora([['tesis', 0, 6], ['foto', 1, 1], ['carta', 2, 2]]).map((l) => l.frase).join(' '); assert.match(t, /tesis, que esperó 0\..*foto, que esperó 5\..*carta, que esperó 5\..*Termina carta/); });
test('hash: la suma choca y el 31 no', () => { assert.equal(sumaLetras('amor'), sumaLetras('roma')); assert.equal(por31('amor'), 42767); assert.equal(por31('roma'), 551057); assert.notEqual(42767 % 7, 551057 % 7); });
test('tablas: choque, sondeo, crecer y ataque', () => {
  assert.match(fin(choque([23, 47, 12, 58, 87], 10)), /colisión, y quedan 6/); assert.match(fin(sondeo('Borrar sin marca')), /¡Pero está en la 5!/); assert.match(fin(sondeo('Borrar con marca')), /En la 5 está/);
  assert.equal(crecer([5, 9, 2, 13, 7]).tamano, 8); assert.equal(comparaciones([8, 16, 24, 32, 40, 48], 8), 15);
});
