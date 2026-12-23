import assert from 'node:assert/strict';
import { test } from 'node:test';
import { altura, expresion, recorrido, type B, type T } from '../src/graficos/arboles.ts';
import * as mon from '../src/graficos/monticulos.ts';
import * as tri from '../src/graficos/tries.ts';
import * as ab from '../src/graficos/arbolesb.ts';
import * as ran from '../src/graficos/rangos.ts';
import * as con from '../src/graficos/conjuntos.ts';
import * as ms from '../src/graficos/mas.ts';
import { avl, dosTres, rojinegro, splay, treap } from '../src/graficos/balanceados.ts';
import { borrar, buscar, enOrden, validar, vecinos } from '../src/graficos/abb.ts';

test('los cuatro recorridos', () => {
  assert.deepEqual(recorrido('pre').sale, [4, 2, 1, 3, 6, 5, 7]); assert.deepEqual(recorrido('in').sale, [1, 2, 3, 4, 5, 6, 7]);
  assert.deepEqual(recorrido('post').sale, [1, 3, 2, 5, 7, 6, 4]); assert.deepEqual(recorrido('niveles').sale, [4, 2, 6, 1, 3, 5, 7]);
  const b: B = [1, null, [2, 3, null]]; assert.deepEqual(['pre', 'in', 'post', 'niveles'].map((c) => recorrido(c as 'pre', b).sale.join('')), ['123', '132', '321', '123']);
});
test('la expresión vale 20', () => assert.equal(expresion().sale, 20));
test('árbol de búsqueda: buscar, borrar, vecinos y validar', () => {
  const todos = [1, 3, 4, 6, 7, 8, 10, 13, 14]; for (let x = 0; x < 16; x++) assert.equal(buscar(x).esta, todos.includes(x));
  assert.equal(buscar(13).miradas, 4);
  for (const [o, x] of [['Cero hijos', 4], ['Un hijo', 10], ['Dos hijos', 3]] as const) assert.deepEqual(borrar(o).queda, todos.filter((v) => v !== x));
  assert.deepEqual(['Mínimo', 'Máximo', 'Siguiente de 7', 'Siguiente de 8'].map((o) => vecinos(o).da), [1, 14, 8, 10]);
  assert.equal(validar('Con un error').vale, false); assert.equal(validar('Correcto').vale, true);
});
test('balanceados: mantienen el orden y sus reglas con listas al azar', () => {
  let s = 7; const azar = () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648;
  for (let k = 0; k < 60; k++) {
    const xs = [...new Set(Array.from({ length: 1 + Math.floor(azar() * 14) }, () => Math.floor(azar() * 40)))], bien = [...xs].sort((a, b) => a - b);
    const a = avl(xs).raiz; assert.deepEqual(enOrden(a), bien); const ve = (t: T | null): void => { if (t) { assert.ok(Math.abs(altura(t.h![0]) - altura(t.h![1])) <= 1); t.h!.forEach(ve); } }; ve(a);
    const r = rojinegro(xs).raiz; assert.deepEqual(enOrden(r), bien); const negros = (t: any): number => { if (!t) return 1; assert.ok(!(t.rojo && (t.h[0]?.rojo || t.h[1]?.rojo))); const i = negros(t.h[0]); assert.equal(i, negros(t.h[1])); return i + (t.rojo ? 0 : 1); }; negros(r);
    const t = treap(xs).raiz; assert.deepEqual(enOrden(t), bien); const p = (n: any): void => { if (n) for (const h of n.h) if (h) { assert.ok(h.prio <= n.prio); p(h); } }; p(t);
    const d = dosTres(xs).raiz, hojas = new Set<number>(), sale: number[] = []; const w = (n: any, h: number): void => { if (!n.h.length) { hojas.add(h); sale.push(...n.k); } else { assert.equal(n.h.length, n.k.length + 1); n.h.forEach((c: any, i: number) => { w(c, h + 1); if (i < n.k.length) sale.push(n.k[i]); }); } }; w(d, 0); assert.equal(hojas.size, 1); assert.deepEqual(sale, bien);
  }
  assert.equal(altura(avl([1, 2, 3, 4, 5, 6, 7]).raiz), 2); assert.equal(avl([1, 2, 3, 4, 5, 6, 7]).giros, 4);
  for (const x of [1, 2, 3, 4, 5]) { const r = splay([5, [4, [3, [2, 1, null], null], null], null], x).raiz; assert.equal(r.v, x); assert.deepEqual(enOrden(r), [1, 2, 3, 4, 5]); }
});
test('montículos: la regla se mantiene', () => {
  const vale = (xs: number[]) => xs.every((x, i) => i === 0 || xs[(i - 1) >> 1] <= x); assert.ok(vale(mon.BASE));
  for (const x of [0, 3, 8]) assert.ok(vale(mon.insertar(x).queda)); assert.ok(vale(mon.sacar().queda)); assert.deepEqual(mon.sacar().queda, [2, 4, 3, 9, 5, 7]); assert.ok(vale(mon.construir().queda)); assert.deepEqual(mon.construir().queda, [1, 3, 2, 7, 8, 9, 5]);
  assert.deepEqual(mon.heapsort().queda, [1, 3, 5, 7, 8, 9]); for (const o of ['El 9 pasa a 0', 'El 1 pasa a 6']) assert.ok(vale(mon.cambiar(o).queda));
  assert.deepEqual(mon.kMayores().queda, [7, 8, 9]); assert.deepEqual(mon.mediana().medianas, [5, 3.5, 5, 6.5, 5, 6]); assert.deepEqual(mon.cola().salen, ['fuego', 'pago', 'correo', 'foto', 'copia']);
});
test('tries: buscar, contar, completar, borrar y comprimir', () => {
  assert.equal(tri.construye().nodos, new Set(tri.PALABRAS.flatMap((p) => [...p].map((_, i) => p.slice(0, i + 1)))).size);
  assert.deepEqual(['caso', 'cas', 'cal'].map((p) => tri.buscar(p).esta), [true, false, false]); assert.deepEqual(['ca', 'so', 'mi'].map((p) => tri.prefijo(p).cuantas), [3, 2, 0]); assert.deepEqual(tri.completar().salen, ['cama', 'casa', 'caso']);
  for (const [p, n] of [['cama', 2], ['sola', 1], ['sol', 0]] as const) { const r = tri.borrar(p); assert.equal(r.quitados, n); assert.deepEqual(r.quedan, tri.PALABRAS.filter((x) => x !== p).sort()); }
  assert.deepEqual([tri.comprimido().antes, tri.comprimido().despues], [18, 6]);
});
test('árboles B: lecturas, búsqueda e inserción', () => {
  assert.equal(ab.lecturas('Árbol binario').total, 20); assert.equal(ab.lecturas('Árbol B').total, 3); assert.deepEqual([45, 80, 50, 60].map((x) => ab.buscar(x).esta), [true, true, false, true]);
  let s = 3; for (let k = 0; k < 40; k++) { const xs = [...new Set(Array.from({ length: 30 }, () => (s = (s * 73 + 41) % 997)))], r = ab.insertar(xs).raiz, hojas = new Set<number>(), sale: number[] = []; const ve = (m: ab.M, d: number): void => { assert.ok(m.k.length >= 1 && m.k.length <= 3); if (!m.h.length) { hojas.add(d); sale.push(...m.k); } else { assert.equal(m.h.length, m.k.length + 1); m.h.forEach((h, i) => { ve(h, d + 1); if (i < m.k.length) sale.push(m.k[i]); }); } }; ve(r, 0); assert.equal(hojas.size, 1); assert.deepEqual(sale, xs.sort((a, b) => a - b)); }
});
test('rangos: cada dibujo coincide con la cuenta directa', () => {
  const suma = (xs: number[], a: number, b: number) => xs.slice(a, b + 1).reduce((x, y) => x + y, 0);
  for (let a = 0; a < 8; a++) for (let b = a; b < 8; b++) { const o = `${a} a ${b}`; assert.equal(ran.prefijos(o).suma, suma(ran.OCHO, a, b)); assert.equal(ran.consulta(o).suma, suma(ran.OCHO, a, b)); if (b < 7) assert.equal(ran.dispersa(o).minimo, Math.min(...ran.SIETE.slice(a, b + 1))); }
  assert.equal(ran.consulta('2 a 6').usados, 3); assert.equal(ran.cambia().t[1], suma(ran.OCHO, 0, 7) - 5); assert.deepEqual([ran.perezoso().suma, ran.perezoso().total], [39, 71]);
  for (let i = 1; i <= 8; i++) assert.equal(ran.fenwick(`Primeros ${i}`).valor, suma(ran.OCHO, 0, i - 1)); assert.equal(ran.fenwick('Sumar 10 en la 3').valor, 41);
  for (let a = 0; a < 17; a++) for (let b = a; b < 17; b++) assert.equal(ran.intervalos(`${a} a ${b}`).hay, ran.CITAS.filter(([i, f]) => i <= b && f >= a).length);
  const sube = (v: number): number[] => (v < 0 ? [] : [v, ...sube(ran.PADRES[v])]); for (let a = 0; a < 9; a++) for (let b = 0; b < 9; b++) assert.equal(ran.comun(`${a} y ${b}`).r, sube(a).find((x) => sube(b).includes(x)));
});
test('conjuntos: grupos, alturas y compresión', () => {
  assert.deepEqual(con.etiquetas().g, [0, 0, 0, 0, 4, 5]); assert.deepEqual(con.unir('Tres uniones').p, [1, 3, 3, 3, 4]); assert.deepEqual(con.unir('Ya estaban juntos').p, [1, 2, 2, 3, 4]);
  const alto = (p: number[]) => Math.max(...p.map((_, i) => con.hondo(p, i))); assert.deepEqual([alto(con.comoUnir('Sin mirar').p), alto(con.comoUnir('Por rango').p)], [4, 1]);
  for (const [o, n] of [['Dos pasadas', 1], ['Por mitades', 3]] as const) { const { p } = con.comprime(o); assert.equal(con.hondo(p, 6), n); assert.ok(p.every((_, i) => con.raiz(p, i) === 0)); }
  assert.deepEqual([con.cables().sobran, con.cables().grupos], [['0-3'], 1]);
});
test('más estructuras: atajos, cachés, Bloom, cola indexada, hilos y hueco', () => {
  const v = ms.TORRES.map((t) => t[0]); for (let x = 1; x < 45; x++) assert.equal(ms.saltos(x).esta, v.includes(x)); assert.equal(ms.saltos(26).mirados, 3);
  assert.deepEqual(ms.lru().fuera, ['B', 'C']); assert.deepEqual(ms.lfu().fuera, ['C', 'D']);
  assert.deepEqual([ms.casillas('sol'), ms.casillas('luz'), ms.casillas('rio')], [[0, 2, 6], [1, 15, 3], [8, 14, 2]]); assert.deepEqual(['sol', 'luz', 'rio'].map((p) => ms.bloom(p).quiza), [true, false, true]);
  const { m, pos } = ms.indexada(); assert.equal(m[0], 3); m.forEach((t, i) => assert.equal(pos[t], i));
  assert.deepEqual([ms.hilos('Sin cerrojo').valor, ms.hilos('Con cerrojo').valor, ms.hueco().texto], [6, 7, 'casa']);
});
