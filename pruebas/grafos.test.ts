import assert from 'node:assert/strict';
import { test } from 'node:test';
import * as gr from '../src/graficos/grafos.ts';
import * as an from '../src/graficos/anchura.ts';
import * as pr from '../src/graficos/profundidad.ts';
import * as to from '../src/graficos/topologico.ts';
import * as ca from '../src/graficos/caminos.ts';
import * as ex from '../src/graficos/expansion.ts';
import * as cn from '../src/graficos/conectividad.ts';
import * as fl from '../src/graficos/flujo.ts';
import * as cl from '../src/graficos/clasicos.ts';

test('33: matriz, lista y alcance', () => {
  const { m } = gr.matriz(), { v } = gr.listas(); m.forEach((f, i) => { assert.deepEqual(f.flatMap((x, j) => (x ? [j] : [])), [...v[i]].sort()); f.forEach((x, j) => assert.equal(x, m[j][i])); });
  assert.deepEqual([gr.kms(['A', 'B', 'E']), gr.kms(['A', 'C', 'D', 'E'])], [17, 9]); assert.equal(gr.vecinas(4, 5, 0, 0).length, 2);
});
test('34: anchura', () => {
  const r = an.bfs(an.SIETE, ['0']); assert.deepEqual(r.orden, ['0', '2', '4', '3', '1', '5', '6']); assert.deepEqual(an.camino(r.padre, '5'), ['0', '2', '3', '5']); assert.deepEqual(an.camino(an.bfs(an.SIETE, ['5']).padre, '6'), ['5', '3', '4', '1', '6']);
  assert.deepEqual(Object.values(an.bfs(an.SIETE, ['5', '6']).dist), [3, 1, 2, 1, 2, 0, 0]);
  assert.equal(an.pasea(an.MAPA, [[0, 0]]).d[4][5], 13); assert.equal(an.pasea(an.CERRADO, [[0, 0]]).d[4][5], undefined);
  assert.equal(an.jarras(3, 5, 4).pasos.length, 7); assert.equal(an.jarras(2, 4, 3).pasos.length, 0); assert.ok(an.ondas(true).vistas < an.ondas(false).vistas);
});
test('35: profundidad', () => {
  assert.deepEqual(pr.dfs(an.SIETE, '0'), ['0', '2', '3', '4', '1', '6', '5']); assert.deepEqual(pr.conPila(an.SIETE, '0').orden, pr.dfs(an.SIETE, '0'));
  assert.deepEqual(Object.values(pr.trozos().g), [0, 0, 0, 0, 1, 1, 1, 2, 3]); assert.equal(pr.ciclo('Con ciclo').hay, true); assert.equal(pr.ciclo('Sin ciclo').hay, false);
  const t = pr.tiempos(); assert.deepEqual(Object.values(t.en), [1, 2, 8, 3, 5, 9]); assert.deepEqual(Object.values(t.sa), [12, 7, 11, 4, 6, 10]); assert.equal(pr.islas(pr.ISLAS).cuantas, 5);
  const [a, p] = [pr.compara('Anchura'), pr.compara('Profundidad')]; assert.equal(a.pasos, 5); assert.ok(p.pasos > a.pasos);
});
test('36: orden topológico', () => {
  const k = to.kahn(to.TAREAS).orden, d = to.porDfs(to.TAREAS).orden; assert.ok(to.respeta(to.TAREAS, k)); assert.ok(to.respeta(to.TAREAS, d)); assert.equal(to.respeta(to.TAREAS, ['2', '0', '1', '3', '4', '5']), false);
  const l = to.largo(); assert.deepEqual(l.critico, ['0', '2', '4', '5']); assert.equal(l.fin['5'], 14); assert.deepEqual(to.kahn(to.CIRCULAR).orden, ['0', '1']);
});
test('37: caminos más cortos', () => {
  const a = ca.dijkstra(ca.MAPA6, '0'); assert.deepEqual(Object.values(a.dist), [0, 5, 3, 9, 11, 12]); assert.deepEqual(an.camino(a.padre, '5'), ['0', '2', '1', '3', '4', '5']);
  const b = ca.bellman('Sin ciclo'); assert.deepEqual(b.dist, [0, 2, 5, 4]); assert.equal(b.ciclo, false); assert.equal(ca.bellman('Con ciclo').ciclo, true);
  const f = ca.floyd().d; assert.equal(f[0][3], 6); assert.equal(f[2][1], 8); const [x, y] = [ca.estrella('A*'), ca.estrella('Dijkstra')]; assert.equal(x.largo, y.largo); assert.ok(x.vistas < y.vistas);
});
test('38: expansión mínima', () => {
  const peso = (xs: { 2?: unknown }[]) => xs.map((a) => Number(a[2])); assert.deepEqual(peso(ex.kruskal(ex.CABLES).elegidas), [1, 2, 3, 5, 7]); assert.deepEqual(peso(ex.prim(ex.CABLES).elegidas), [5, 2, 7, 3, 1]);
  assert.equal(peso(ex.prim(ex.CABLES, '5').elegidas).reduce((a, b) => a + b), 18); assert.ok(ex.grupos(3).sep > 90);
});
test('39: conectividad', () => {
  assert.deepEqual(Object.values(cn.kosaraju().grupo), [0, 0, 0, 1, 1, 1, 2, 2]); assert.deepEqual(Object.values(cn.tarjan().grupo).length, 8); const t = cn.tarjan().grupo; assert.deepEqual([0, 1, 2, 3, 4, 5, 6, 7].map((x) => t[x]), [2, 2, 2, 1, 1, 1, 0, 0]);
  assert.deepEqual(cn.puentes().hay, ['1-3', '5-6']); assert.deepEqual(Object.keys(cn.RED7.n).filter((x) => cn.trozosSin(cn.RED7, x).length > 1), ['1', '3', '5']);
});
test('40: flujo', () => {
  const pasa = (xs: { pasa: number }[]) => xs.map((x) => x.pasa); assert.deepEqual(pasa(fl.caminosDe(fl.TUBOS, '5', 'bfs')), [5, 6, 1, 1]); assert.deepEqual(pasa(fl.caminosDe(fl.ROMBO, '3', 'dfs')), [3, 3]); assert.ok(fl.caminosDe(fl.ROMBO, '3', 'dfs')[1].tramos.some((t) => t[1]));
  const suma = (A: string[]) => fl.cortar(A).reduce((s, i) => s + Number(fl.TUBOS.a[i][2]), 0), todos = Array.from({ length: 16 }, (_, m) => ['0', ...['1', '2', '3', '4'].filter((_, i) => m & (1 << i))]).map(suma); assert.equal(Math.min(...todos), 13); assert.equal(todos.filter((x) => x === 13).length, 1);
  assert.deepEqual(fl.empareja().dueno, { 0: 'B', 1: 'A', 2: 'D', 3: 'C' }); assert.deepEqual(fl.asigna(fl.COSTO).dueno, [1, 0, 2]);
});
test('41: problemas clásicos', () => {
  assert.equal(cl.dosLados(false).bien, true); assert.equal(cl.dosLados(true).bien, false); assert.deepEqual(cl.colorea('ACDBE').color, { A: 1, B: 3, C: 1, D: 2, E: 4 }); assert.deepEqual(cl.colorea('BDEAC').color, { A: 3, B: 1, C: 2, D: 2, E: 3 });
  assert.equal(cl.euler(cl.CASITA, '0').join(''), '134230210'); assert.equal(cl.hamilton().ruta.join(''), '013542'); assert.equal(cl.mide(cl.viaje('El más cercano').ruta), 102); assert.equal(cl.mide(cl.viaje('La mejor').ruta), 73); assert.equal(cl.mide(cl.viaje('Con la red mínima').ruta), 88); assert.deepEqual(cl.pc(50), [37, 20, 39, 4]);
});
