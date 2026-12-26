// Pruebas de los gráficos de la ruta 10, «Más allá»: lo que se dibuja es lo que da el algoritmo.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as ge from '../src/graficos/geometria.ts';
import * as az from '../src/graficos/azar.ts';
import * as du from '../src/graficos/duros.ts';
import * as ds from '../src/graficos/distribuidos.ts';
import * as mu from '../src/graficos/mundo.ts';
import * as cr from '../src/graficos/contrarreloj.ts';

test('68: geometría', () => {
  assert.deepEqual(['A la izquierda', 'A la derecha', 'Recto'].map((o) => ge.giro(o).z), [11, -6, 0]); assert.deepEqual(['En cruz', 'Separados', 'En una punta'].map((o) => ge.cruce(o).si), [true, false, true]);
  assert.deepEqual(ge.envolvente(ge.ARBOLES).sale, [[0, 1], [2, 0], [6, 1], [5, 4], [1, 4]]); assert.equal(ge.rayo(ge.HERRADURA, [1, 3]).si, true); assert.equal(ge.rayo(ge.HERRADURA, [3, 3]).si, false); assert.equal(ge.rayo(ge.HERRADURA, [7, 3]).si, false);
  assert.equal(ge.area(ge.PARCELA).area, 12.5); let d = Infinity; ge.FAROS.forEach((p, i) => ge.FAROS.slice(0, i).forEach((q) => { d = Math.min(d, (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2); })); assert.equal(ge.rejillas(ge.FAROS).d, d);
});

test('69: azar', () => {
  assert.equal(az.parte(false).cuenta, 28); assert.equal(az.parte(false).hondo, 8); assert.ok(az.parte(true).cuenta < 28);
  assert.deepEqual(az.suertes(true).veces, [1, 1, 1, 1, 1, 1]); assert.deepEqual(az.suertes(false).veces, [4, 5, 5, 5, 4, 4]); assert.equal(az.reservorio().sale.length, 2);
  assert.deepEqual(['C bien', 'C mal, con suerte', 'C mal, sin suerte'].map((o) => az.freivalds(o).igual), [true, false, true]); assert.deepEqual(az.cuentas().veces, { sol: 5, mar: 3, luz: 2, nube: 2 });
  assert.deepEqual(az.rachas().r, [3, 1, 4, 2]); const o = az.llena().ocupados; assert.ok(o.every((x, i) => !i || x > o[i - 1]) && o[0] === 4);
});

test('70: problemas difíciles', () => {
  const v = du.verifica(); assert.equal(v.grupo.reduce((a, b) => a + b), 130); assert.equal(v.probados, 235); assert.deepEqual(du.sat().sale, [0, 1, 0, 1]); assert.deepEqual(du.reduccion().grupo, [0, 3]);
  const c = du.camaras().puestas; assert.deepEqual(c, ['0', '1', '3', '4', '5', '6']); assert.ok(du.CALLES.every(([a, b]) => c.includes(a) || c.includes(b))); assert.equal(du.bastan(2), null); assert.deepEqual(du.bastan(3), ['0', '3', '5']);
  assert.deepEqual([2, 3].map((k) => du.decide(k).si), [false, true]); const d = du.dosopt(); assert.deepEqual([d.antes, d.luego], [32, 26]);
});

test('71: sistemas distribuidos', () => {
  assert.deepEqual(['En un anillo', 'Con el resto'].map((o) => ds.anillo(o).mudan), [2, 10]); assert.deepEqual(ds.relojes().horas, [1, 2, 1, 3, 1, 4, 5]);
  const d = ds.consenso().definitivos; assert.equal(d[2], 2); assert.equal(d[3], 3); assert.ok(d.every((x, i) => !i || x >= d[i - 1]));
  assert.deepEqual(ds.mapreduce().sale, { sol: 3, mar: 3, luz: 1, rio: 1 }); assert.equal(ds.merkle('Encontrar el cambio').halla, 5); assert.equal(ds.merkle('Encontrar el cambio').mirados, 7);
});

test('72: mundo real', () => {
  assert.deepEqual(mu.indice().filas, [4, 0]); assert.equal(mu.indice().miradas, 3); assert.deepEqual(mu.diff().sale, ['= pan', '- leche', '= huevos', '+ te', '= cafe']); assert.equal(mu.rutas().km, 10);
  assert.deepEqual([mu.filtro().antes, mu.filtro().luego], [6, 3]); assert.deepEqual(mu.secreto().claves, [2, 2]); assert.deepEqual(mu.buscador().orden, [2, 0, 1]); assert.deepEqual([mu.gustos().otro, mu.gustos().peli], [2, 3]);
  const r = mu.recta(); assert.ok(Math.abs(r.w - 0.5) < 0.001 && Math.abs(r.b - 1) < 0.001);
});

test('73: contrarreloj', () => {
  assert.deepEqual(cr.tabla().orden, [['Quito', 2, 95], ['Lima', 2, 105], ['Cusco', 0, 0]]); assert.deepEqual(cr.limites().elige, ['n!', '2ⁿ', 'n³', 'n²', 'n log n', 'n', 'log n']); assert.deepEqual(cr.lectura().sale, [7, 4]);
  assert.match(cr.compara('Con un fallo').at(-1)!.frase, /Con -2 no coinciden/); assert.match(cr.veredicto('Todas las parejas').at(-1)!.frase, /imposible/);
});
