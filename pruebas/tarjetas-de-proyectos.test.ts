import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { ALTO, ANCHO, TARJETAS, Tablero } from '../src/data/proyectos.ts';

const temario = JSON.parse(readFileSync('src/data/temario.json', 'utf8'));

test('proyectos: van aparte de las rutas, y las secciones de estas se numeran seguidas', () => {
  assert.ok(!temario.rutas.some((r: { slug: string }) => r.slug === 'proyectos'));
  assert.deepEqual(temario.rutas.map((r: { n: number }) => r.n), temario.rutas.map((_: unknown, i: number) => i + 1));
  const n = temario.rutas.flatMap((r: { secciones: { n: number }[] }) => r.secciones.map((s) => s.n));
  assert.deepEqual(n, n.map((_: number, i: number) => i));
});

test('proyectos: cada uno tiene su tarjeta, sus pasos escritos y una sección para prepararse', () => {
  const secciones = new Set(temario.rutas.flatMap((r: { secciones: { n: number }[] }) => r.secciones.map((s) => s.n)));
  assert.equal(TARJETAS.length, temario.proyectos.secciones.length);
  temario.proyectos.secciones.forEach((s: { slug: string; lecciones: { slug: string }[] }, i: number) => {
    assert.ok(secciones.has(TARJETAS[i].antes));
    for (const l of [...s.lecciones, { slug: 'reto' }]) assert.ok(existsSync(`src/content/lecciones/proyectos/${s.slug}/${l.slug}.mdx`), `${s.slug}/${l.slug}`);
  });
});

test('proyectos: los dibujos caben en el tablero y no están vacíos', () => {
  for (const c of TARJETAS) {
    const t = new Tablero(); c.dibuja(t);
    assert.ok(t.puntos.size > 30, c.describe);
    for (const k of t.puntos.keys()) { const [x, y] = k.split(',').map(Number); assert.ok(x >= 0 && x < ANCHO && y >= 0 && y < ALTO, k); }
  }
});
