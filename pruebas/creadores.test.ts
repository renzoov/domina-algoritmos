import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { limpia } from '../src/scripts/busca.ts';

const lineas = readFileSync('src/data/creadores.txt', 'utf8').replace(/\r/g, '').trim().split('\n').map((l) => l.split(' | '));

test('creadores: cada aporte tiene sus seis datos, fuente segura y una lección que existe', () => {
  for (const c of lineas) {
    assert.equal(c.length, 6, c.join(' | '));
    assert.ok(Number.isInteger(Number(c[0])), c[0]);
    assert.match(c[4], /^([^>]+ > )?https:\/\/\S+$/);
    for (const u of c[5].split(', ')) assert.ok(existsSync(`src/content/lecciones${u}.mdx`), u);
    assert.ok(!c[3].endsWith('.'), `Sin punto final: ${c[3]}`);
    if (/^\d+$/.test(c[1])) assert.equal(c[0], c[1]);
  }
});

test('creadores: ninguna lección enlazada es un reto ni tiene ya su propio recuadro', () => {
  for (const u of lineas.flatMap((c) => c[5].split(', '))) {
    assert.ok(!u.endsWith('/reto'), u);
    assert.doesNotMatch(readFileSync(`src/content/lecciones${u}.mdx`, 'utf8'), /^origen:/m, u);
  }
});

test('creadores: nadie está escrito de dos maneras', () => {
  const nombres = [...new Set(lineas.flatMap((c) => c[2].split('; ')))];
  assert.equal(new Set(nombres.map(limpia)).size, nombres.length);
});
