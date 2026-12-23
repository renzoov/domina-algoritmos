import assert from 'node:assert/strict';
import { test } from 'node:test';
import { VAIVEN, borrar, direccion, encoger, enFila, insertar, queEs, recorrer, recorrido, rotar, type Recorrido } from '../src/graficos/arreglos.ts';
import cantidad from '../src/ejercicios/cantidad-y-capacidad.ts';

const numeros = (html: string) => [...html.matchAll(/<span[^>]*>(-?\d+)</g)].map((m) => Number(m[1]));
const limpias = (ls: { html: string; frase: string }[]) => { for (const l of ls) assert.doesNotMatch(l.html + l.frase, /undefined|NaN|null/); };

test('qué es: la suma de las temperaturas', () => { limpias(queEs()); assert.match(queEs().at(-1)!.frase, /113/); });
test('dirección', () => assert.deepEqual([direccion(0, 4), direccion(3, 4), direccion(5, 8)], [2000, 2012, 2040]));
test('insertar en cada posición', () => { const l = [5, 8, 2, 6]; for (let p = 0; p <= 4; p++) { const r = insertar(l, p, 9); limpias(r); assert.deepEqual(numeros(r.at(-1)!.html), l.toSpliced(p, 0, 9)); assert.match(r.at(-1)!.html, new RegExp(`>${4 - p} movimiento`)); } });
test('borrar en cada posición', () => { const l = [5, 8, 2, 6]; for (let p = 0; p < 4; p++) { const r = borrar(l, p); limpias(r); assert.deepEqual(numeros(r.at(-1)!.html), l.toSpliced(p, 1)); assert.match(r.at(-1)!.html, new RegExp(`>${3 - p} movimiento`)); } });
test('encoger a la mitad copia sin parar; a la cuarta parte, no', () => { assert.equal(encoger('mitad').copias, 7 + 6 * 4); assert.equal(encoger('cuarta').copias, 7); limpias(encoger('mitad').laminas); });
test('la regla de la cuarta parte coincide con el ejercicio', () => { const f = new Function(`${cantidad.solucion}; return cantidadYCapacidad`)(); for (const o of [VAIVEN, [1, 1, 1, 1, 1, -1, -1, -1], [1, 1, 1, 1, 1, 1, 1, 1, 1, -1, -1, -1, -1, -1, -1, -1]]) { const r = encoger('cuarta', o); assert.deepEqual(f(o), [r.cantidad, r.capacidad]); } });
test('fila × columnas + columna', () => { let k = 0; for (let f = 0; f < 3; f++) for (let c = 0; c < 4; c++) assert.equal(enFila(f, c, 4), k++); });
test('los tres recorridos visitan todo una vez', () => {
  for (const t of ['filas', 'columnas', 'espiral'] as Recorrido[]) for (let f = 1; f <= 5; f++) for (let c = 1; c <= 5; c++) { const v = recorrido(t, f, c).flatMap((x) => x.casillas.map(([a, b]) => a * c + b)); assert.equal(v.length, f * c); assert.equal(new Set(v).size, f * c); limpias(recorrer(t, f, c)); }
  assert.deepEqual(recorrido('espiral', 3, 4).flatMap((x) => x.casillas.map(([a, b]) => a * 4 + b + 1)), [1, 2, 3, 4, 8, 12, 11, 10, 9, 5, 6, 7]);
});
test('rotar', () => { const l = [1, 2, 3, 4, 5, 6, 7]; for (let k = 0; k < 16; k++) { const r = rotar(l, k), m = k % 7; limpias(r); assert.deepEqual(numeros(r.at(-1)!.html), m ? [...l.slice(-m), ...l.slice(0, -m)] : l); } });
