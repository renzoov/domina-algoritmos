import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { CAMPOS, CASOS, EJEMPLO, MARCAS, alAzar, leerDatos, pasos, resultado } from '../src/algoritmos/busqueda-binaria/motor.ts';

const recorre = (lista: number[], objetivo: number) => [...pasos({ lista, objetivo })];
const mirados = (ps: ReturnType<typeof recorre>) => ps.at(-1)!.contadores['Elementos mirados'] as number;

test('encuentra cada elemento y ninguno que no esté, con listas de 0 a 40', () => {
  for (let n = 0; n <= 40; n++) {
    const lista = Array.from({ length: n }, (_, i) => i * 2);
    for (let x = -1; x <= n * 2; x++) {
      const r = resultado({ lista, objetivo: x });
      assert.equal(r, lista.indexOf(x));
    }
  }
});

test('nunca mira más de ⌊log₂ n⌋ + 1 elementos, y alguna vez llega a ese tope', () => {
  for (let n = 1; n <= 64; n++) {
    const lista = Array.from({ length: n }, (_, i) => i);
    const peor = Math.max(...lista.map((x) => mirados(recorre(lista, x))));
    assert.equal(peor, Math.floor(Math.log2(n)) + 1);
  }
});

test('el ejemplo de la lección encuentra el 47 en la posición 8', () => {
  const ps = [...pasos(EJEMPLO)];
  assert.equal(ps.at(-1)!.marca, 'encontrado');
  assert.equal(ps.at(-1)!.variables.medio, 8);
  assert.equal(mirados(ps), 2);
});

test('cada paso usa una marca conocida y entre todos las usan todas', () => {
  const usadas = new Set([...recorre([1, 3, 5, 7], 1), ...recorre([1, 3, 5, 7], 7), ...recorre([1, 3, 5, 7], 4)].map((p) => p.marca));
  assert.deepEqual([...usadas].sort(), [...MARCAS].sort());
});

test('lo descartado no vuelve a entrar en juego', () => {
  const ps = recorre(Array.from({ length: 16 }, (_, i) => i), 11);
  for (let i = 1; i < ps.length; i++) ps[i - 1].celdas.forEach((c, j) => { if (c === 'descartado') assert.equal(ps[i].celdas[j], 'descartado'); });
});

test('salida.txt coincide con lo que calcula el motor', () => {
  const leer = (f: string) => readFileSync(`src/algoritmos/busqueda-binaria/${f}`, 'utf8').split(/\r?\n/).filter(Boolean);
  const esperado = leer('entrada.txt').map((l) => { const [objetivo, ...lista] = l.trim().split(/\s+/).map(Number); return String(resultado({ lista, objetivo })); });
  assert.deepEqual(leer('salida.txt'), esperado);
});

test('los datos del alumno se validan', () => {
  assert.deepEqual(leerDatos({ lista: '1, 2 3', objetivo: '2' }), { datos: { lista: [1, 2, 3], objetivo: 2 }, aviso: '' });
  assert.match(leerDatos({ lista: '3 1 2', objetivo: '2' }).aviso, /Ordenamos/);
  assert.throws(() => leerDatos({ lista: '', objetivo: '2' }), /de 1 a 16/);
  assert.throws(() => leerDatos({ lista: '1 2', objetivo: '' }), /quieres buscar/);
  assert.throws(() => leerDatos({ lista: '1 dos', objetivo: '2' }), /enteros/);
  assert.throws(() => leerDatos({ lista: '1 2.5', objetivo: '2' }), /enteros/);
});

test('los campos iniciales, los casos preparados y los datos al azar son válidos y ya vienen ordenados', () => {
  const todos = [Object.fromEntries(CAMPOS.map((c) => [c.nombre, c.valor])), ...CASOS.map((c) => c.campos), ...Array.from({ length: 50 }, () => alAzar())];
  for (const campos of todos) assert.equal(leerDatos(campos).aviso, '');
});
