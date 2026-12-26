import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { sesion } from '../src/graficos/consola.ts';
import { cuadricula, laberinto, mapaRuta, redSocial, reparto } from '../src/graficos/proyectos.ts';
import { zip } from '../src/lib/zip.ts';
import { PROGRAMA, base, entrada, salida, type Proyecto } from '../src/proyectos/base.ts';
import type { Lenguaje } from '../src/data/lenguajes.ts';

const RAIZ = 'src/proyectos', leer = (f: string) => readFileSync(f, 'utf8').replace(/\r\n/g, '\n');
for (const id of readdirSync(RAIZ, { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => e.name)) {
  const p = JSON.parse(leer(`${RAIZ}/${id}/proyecto.json`)) as Proyecto;
  test(`${id}: las sesiones se pueden mostrar y cada orden existe`, () => {
    for (const f of readdirSync(`${RAIZ}/${id}/pruebas`)) {
      const t = leer(`${RAIZ}/${id}/pruebas/${f}`); assert.ok(t.startsWith('> '), f); assert.ok(sesion(t.trim()).length >= 2, f); assert.ok(salida(t).trim());
      for (const l of entrada(t).trim().split('\n')) assert.ok(p.ordenes.some((o) => o.nombre === l.split(' ')[0]), `${f}: ${l}`);
    }
  });
  test(`${id}: el punto de partida nombra todas las órdenes`, () => { for (const l of Object.keys(PROGRAMA) as Lenguaje[]) for (const o of p.ordenes) assert.ok(base(l, p).includes(`falta: ${o.nombre}`), `${l} ${o.nombre}`); });
  test(`${id}: las partes y sesiones que piden las lecciones existen`, () => {
    const d = `src/content/lecciones/proyectos/${id}`; if (!existsSync(d)) return;
    for (const f of readdirSync(d)) { const t = leer(`${d}/${f}`);
      for (const [, n] of t.matchAll(/<Parte proyecto="[^"]+" parte="([^"]+)"/g)) for (const s of ['principal.py', 'principal.ts', 'Principal.java']) assert.match(leer(`${RAIZ}/${id}/solucion/${s}`), new RegExp(`(#|//) @parte ${n}\\n`), `${f}: ${n} en ${s}`);
      for (const [, n] of t.matchAll(/<Consola proyecto="[^"]+" prueba="([^"]+)"/g)) assert.ok(existsSync(`${RAIZ}/${id}/pruebas/${n}.txt`), `${f}: ${n}`); }
  });
}
test('el zip lleva su firma y su índice', () => { const z = Buffer.from(zip([['a/hola.txt', 'hola'], ['a/ñ.txt', 'x'.repeat(1000)]])); assert.equal(z.readUInt32LE(0), 0x04034b50); assert.equal(z.readUInt32LE(z.length - 22), 0x06054b50); assert.equal(z.readUInt16LE(z.length - 12), 2); });
test('77: el dibujo del barrio coincide con el programa', () => { assert.deepEqual([mapaRuta('Dijkstra').metros, mapaRuta('Dijkstra').mira], [691, 14]); assert.deepEqual([mapaRuta('A*').metros, mapaRuta('A*').mira], [691, 9]); });
test('79: la cuadrícula encuentra el mínimo de cambios', () => { assert.equal(cuadricula('trampa', 'tropas').cambios, 4); assert.equal(cuadricula('casa', 'saca').cambios, 4); assert.equal(cuadricula('sol', 'sol').cambios, 0); });
test('80: los dos laberintos abren una pared menos que celdas', () => { for (const m of ['DFS', 'Kruskal']) for (const s of [1, 7, 2026]) assert.equal(laberinto(m, 5, 5, s).abiertas, 24); });
test('82: el dibujo de la red dice lo mismo que el programa', () => { const fin = (o: string) => redSocial(o).at(-1)!.frase; assert.match(fin('Los grupos'), /^3 grupos/); assert.equal(redSocial('Grados desde ana').length, 7); assert.match(fin('Sugerir a ana'), /2 puntos/); });
test('83: el dibujo del reparto acaba cuando dice el programa', () => { assert.deepEqual([1, 2, 3].map((n) => reparto(n).fin), [101, 65, 65]); });
