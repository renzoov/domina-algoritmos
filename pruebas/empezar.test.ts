import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { test } from 'node:test';
import { DESORDENADA, ROTOS, cincoPasos, comunesConConjunto, comunesConLista, dosBusquedas, estructuras, hayPar, leerLista, mayor, repasos, seguirPseudocodigo } from '../src/graficos/empezar.ts';

const ultima = (ls: { frase: string }[]) => ls.at(-1)!.frase;
test('mayor: una lámina por número y el resultado correcto', () => {
  for (const l of [[12, 7, 25, 9, 31, 4], [5], [-8, -3, -20], [4, 4]]) { const r = mayor(l); assert.equal(r.length, l.length + 1); assert.match(ultima(r), new RegExp(`mayor es ${Math.max(...l)},`)); }
});
test('hay cinco estructuras', () => assert.equal(estructuras().length, 5));
test('las dos búsquedas: la desordenada mira hasta encontrarlo; la ordenada, 4 veces como mucho', () => {
  assert.equal(new Set(DESORDENADA).size, 15);
  for (const x of [...DESORDENADA, 40, 0, 100]) {
    const [, a, b] = ultima(dosBusquedas(x)).match(/necesitó (\d+) \w+ y la ordenada, (\d+)/)!.map(Number);
    assert.equal(a, DESORDENADA.includes(x) ? DESORDENADA.indexOf(x) + 1 : 15);
    assert.ok(b <= 4);
  }
});
test('las dos formas de contar comunes coinciden', () => { assert.equal(comunesConLista([1, 2, 3], [3, 1, 9]), 2); assert.equal(comunesConConjunto([1, 2, 3], [3, 1, 9]), 2); });
test('el pseudocódigo suma los pares', () => { assert.match(ultima(seguirPseudocodigo([3, 8, 5, 2])), /Devuelve 10\./); assert.match(ultima(seguirPseudocodigo([1])), /Devuelve 0\./); });
test('cinco pasos: el par es 7 y 3', () => {
  assert.deepEqual(hayPar([2, 11, 7, 4, 9, 3], 10), { par: [7, 3], miradas: 6 });
  assert.equal(hayPar([5, 1], 10).par, null); assert.deepEqual(hayPar([5, 5], 10).par, [5, 5]);
  const l = cincoPasos(); assert.match(l[2].frase, /intento 12 de 15/); assert.equal(l.length, 10);
});
test('los programas rotos fallan solo en su caso borde', () => {
  const falla = (i: number, l: number[]) => ROTOS[i].hace(l) !== ROTOS[i].correcto(l);
  assert.deepEqual([falla(0, [1, 5, 2]), falla(0, [-4, -2]), falla(1, [2, 4]), falla(1, []), falla(2, [1, 2]), falla(2, [3, 1]), falla(2, [2, 2, 5]), falla(2, [])], [false, true, false, true, false, false, true, false]);
});
test('leer listas', () => { assert.deepEqual(leerLista('3, -1  4'), [3, -1, 4]); assert.deepEqual(leerLista(' '), []); assert.equal(leerLista('3, hola'), null); });
test('los repasos cruzan de mes', () => assert.deepEqual(repasos(new Date(2026, 11, 30)).map((d) => `${d.getMonth() + 1}-${d.getDate()}`), ['12-31', '1-2', '1-6', '1-13', '1-29']));
for (const f of readdirSync('src/ejercicios').filter((x) => x !== 'tipos.ts')) test(`ejercicio ${f}: la solución pasa y la plantilla no`, async () => {
  const { default: e } = await import(`../src/ejercicios/${f}`);
  const pasa = (codigo: string) => { const g = new Function(`${codigo}; return ${e.enPagina.javascript.funcion}`)(); return e.pruebas.every((p: { argumentos: unknown[]; espera: unknown }) => JSON.stringify(g(...structuredClone(p.argumentos))) === JSON.stringify(p.espera)); };
  assert.ok(pasa(e.solucion)); assert.ok(!pasa(e.enPagina.javascript.plantilla));
});
