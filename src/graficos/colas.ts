// Gráficos de la sección 15: colas.
import { celdas, type Lamina } from './base.ts';
import { nodos } from './enlazadas.ts';
import type { Dibujo } from './lineales.ts';

const operacion = (t: string) => `<p class="operacion">${t}</p>`;
const fila = (xs: (string | number)[], e: (i: number) => string = (i) => (i ? '' : 'actual')) => celdas(xs.length ? xs.map((t, i) => ({ t, e: e(i) })) : [{ t: '·', e: 'vacia' }]);

/* 15.1 · Una cola */
function basica(): Lamina[] {
  const c: string[] = [], l: Lamina[] = [{ html: operacion('La cola') + fila([]), frase: 'Una cola vacía. Se entra por la derecha y se sale por la izquierda.' }];
  for (const o of ['Ana', 'Beto', 'Caro', '-', '-', 'Dani']) {
    if (o === '-') { const x = c.shift(); l.push({ html: operacion('sacar()') + fila(c), frase: `Sale ${x}, que llevaba más tiempo esperando. Ahora va primero ${c[0]}.` }); }
    else { c.push(o); l.push({ html: operacion(`meter(${o})`) + fila(c), frase: c.length === 1 ? `${o} llega y es la primera persona.` : `${o} se pone al final, detrás de ${c.at(-2)}.` }); }
  }
  return l;
}

/* 15.2 · Cola circular */
export function circular(capacidad: number, ops: (number | '-')[]): { laminas: Lamina[]; queda: number[] } {
  const d: (number | null)[] = Array(capacidad).fill(null); let frente = 0, n = 0;
  const laminas: Lamina[] = [];
  const foto = (t: string, frase: string, e = -1) => laminas.push({ html: operacion(t) + `<div class="memoria">${d.map((v, i) => `<p><small>${i}</small><b data-e="${i === e ? 'encontrado' : ''}">${v ?? '·'}</b><span>${n && i === frente ? 'frente' : ''}</span></p>`).join('')}</div>`, frase });
  foto(`frente ${frente} · cantidad ${n}`, `Un arreglo de ${capacidad} casillas y dos números: dónde está el primero y cuántos hay.`);
  for (const o of ops) {
    if (o === '-') { const x = d[frente]; d[frente] = null; const antes = frente; frente = (frente + 1) % capacidad; n--; foto(`frente ${frente} · cantidad ${n}`, `Sale el ${x}. Nadie se mueve: el frente pasa de ${antes} a ${frente}${frente < antes ? ', dando la vuelta' : ''}.`); }
    else if (n === capacidad) foto(`frente ${frente} · cantidad ${n}`, `Quiere entrar el ${o}, pero está llena.`);
    else { const p = (frente + n) % capacidad; d[p] = o; n++; foto(`frente ${frente} · cantidad ${n}`, `Entra el ${o} en (${frente} + ${n - 1}) mod ${capacidad} = ${p}${frente + n - 1 >= capacidad ? ': da la vuelta y aprovecha el hueco del principio' : ''}.`, p); }
  }
  return { laminas, queda: Array.from({ length: n }, (_, i) => d[(frente + i) % capacidad]!) };
}

/* 15.3 · Cola con lista enlazada */
function conLista(): Lamina[] {
  const d = (xs: number[], e = -1) => nodos(xs.map((v, i) => ({ v, e: i === e ? 'encontrado' : '', marca: [i === 0 ? 'frente' : '', i === xs.length - 1 ? 'final' : ''].filter(Boolean).join(' y ') })), xs.slice(1).map((_, i) => [i, i + 1]));
  return [
    { html: d([7], 0), frase: 'Entra el 7. Es a la vez el frente y el final.' },
    { html: d([7, 3], 1), frase: 'Entra el 3: el que era final lo señala, y el 3 pasa a ser el final.' },
    { html: d([7, 3, 9], 2), frase: 'Entra el 9, igual. No se recorre nada: ya se sabe dónde está el final.' },
    { html: d([3, 9]), frase: 'Sale el 7: el frente pasa a ser su siguiente.' },
    { html: d([9]), frase: 'Sale el 3. Queda uno, que vuelve a ser las dos cosas.' },
    { html: operacion('vacía'), frase: 'Sale el 9. El frente queda en nada, y el final también tiene que quedar en nada.' },
  ];
}

/* 15.4 · Cola doble */
function deque(): Lamina[] {
  const c: number[] = [], l: Lamina[] = [{ html: operacion('vacía') + fila([]), frase: 'Se puede entrar y salir por los dos lados.' }];
  const f = (t: string, frase: string, i = -1) => l.push({ html: operacion(t) + fila(c, (k) => (k === i ? 'actual' : '')), frase });
  c.push(7); f('meter por detrás: 7', 'Entra el 7.', 0);
  c.push(3); f('meter por detrás: 3', 'Como en una cola.', 1);
  c.unshift(9); f('meter por delante: 9', 'Esto una cola no lo permite.', 0);
  let x = c.pop(); f('sacar por detrás', `Sale el ${x}, como en una pila.`);
  x = c.shift(); f('sacar por delante', `Sale el ${x}, como en una cola.`);
  return l;
}

/* 15.5 · Cola con dos pilas */
export function dosPilas(ops: (number | '-')[]): { laminas: Lamina[]; salen: number[]; pasos: number } {
  const a: number[] = [], b: number[] = [], salen: number[] = []; let pasos = 0;
  const laminas: Lamina[] = [];
  const p = (xs: number[]) => `<div class="pila">${xs.length ? [...xs].reverse().map((t) => `<span>${t}</span>`).join('') : '<span data-e="vacia">vacía</span>'}</div>`;
  const foto = (frase: string) => laminas.push({ html: operacion(`Movimientos: ${pasos}`) + `<div class="zonas"><div><h4>Entrada</h4>${p(a)}</div><div><h4>Salida</h4>${p(b)}</div></div>`, frase });
  foto('Dos pilas vacías. Una recibe y la otra entrega.');
  for (const o of ops) {
    if (o !== '-') { a.push(o); pasos++; foto(`Entra el ${o}: se pone en la pila de entrada.`); continue; }
    if (!b.length) { const n = a.length; while (a.length) { b.push(a.pop()!); pasos++; } foto(`Hay que sacar y la salida está vacía. Se pasan los ${n}, de uno en uno: quedan al revés, con el más antiguo arriba.`); }
    const x = b.pop()!; salen.push(x); pasos++; foto(`Sale el ${x}, la cima de la salida: es el que entró primero.`);
  }
  return { laminas, salen, pasos };
}

/* 15.6 · Una impresora atiende por turnos */
export function impresora(llegadas: [string, number, number][]): Lamina[] {
  const l: Lamina[] = [], cola: string[] = []; let libre = 0, actual = '';
  const foto = (t: number, frase: string) => l.push({ html: operacion(`Segundo ${t}`) + `<p class="vistos">Imprime: <b>${actual || 'nada'}</b></p>` + fila(cola, () => ''), frase });
  const fin = llegadas.reduce((s, x) => s + x[2], 0) + llegadas[0][1], dura = new Map(llegadas.map((x) => [x[0], x[2]])), llega = new Map(llegadas.map((x) => [x[0], x[1]]));
  for (let t = 0; t <= fin + 1; t++) {
    const f: string[] = [];
    if (actual && t === libre) { f.push(`Termina ${actual}.`); actual = ''; }
    for (const [n, c] of llegadas) if (c === t) { cola.push(n); f.push(`Llega ${n}.`); }
    if (!actual && cola.length) { actual = cola.shift()!; libre = t + dura.get(actual)!; f.push(`Empieza ${actual}, que esperó ${t - llega.get(actual)!}.`); }
    if (f.length) foto(t, f.join(' '));
  }
  return l;
}

export const colas: Record<string, Dibujo> = {
  'cola-basica': { nombre: 'Entrar y salir de una cola', hace: basica },
  'cola-circular': { nombre: 'Una cola en un arreglo circular', hace: () => circular(4, [7, 3, 9, '-', '-', 5, 8, 2, 6, '-', '-']).laminas },
  'cola-lista': { nombre: 'Una cola con lista enlazada', hace: conLista },
  deque: { nombre: 'Una cola doble', hace: deque },
  'dos-pilas': { nombre: 'Una cola hecha con dos pilas', hace: () => dosPilas([1, 2, 3, '-', 4, '-', '-', '-']).laminas },
  impresora: { nombre: 'Una impresora atiende por orden de llegada', hace: () => impresora([['tesis', 0, 6], ['foto', 1, 1], ['carta', 2, 2]]) },
};
