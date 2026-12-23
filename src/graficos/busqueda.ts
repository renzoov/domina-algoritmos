// Gráficos de la sección 18: búsqueda.
import type { Lamina } from './base.ts';
import { barras } from './ordenar.ts';
import type { Dibujo } from './lineales.ts';

const operacion = (t: string) => `<p class="operacion">${t}</p>`;
/** Casillas con sus marcas izq, med y der; lo descartado se ve apagado */
function rango(xs: (number | string)[], izq: number, der: number, med = -1, e = 'actual', base = 0): string {
  return `<div class="memoria">${xs.map((v, i) => `<p${i < izq || i > der ? ' style="opacity:.35"' : ''}><small>${i + base}</small><b data-e="${i === med ? e : ''}">${v}</b><span>${[i === izq ? 'izq' : '', i === med ? 'med' : '', i === der ? 'der' : ''].filter(Boolean).join(' ')}</span></p>`).join('')}</div>`;
}
const mitad = (a: number, b: number) => Math.floor((a + b) / 2);

/* 18.1 */
export function lineal(xs: number[], x: number): Lamina[] {
  const foto = (k: number, e: string, frase: string): Lamina => ({ html: operacion(`buscar ${x}`) + `<div class="memoria">${xs.map((v, i) => `<p${i < k ? ' style="opacity:.35"' : ''}><small>${i}</small><b data-e="${i === k ? e : ''}">${v}</b><span></span></p>`).join('')}</div>`, frase });
  const l = [foto(-1, '', 'La lista no está ordenada: no hay ninguna pista de dónde puede estar.')];
  for (let i = 0; i < xs.length; i++) { if (xs[i] === x) { l.push(foto(i, 'encontrado', `Es el ${x}. Está en la posición ${i}, tras ${i + 1} ${i ? 'miradas' : 'mirada'}.`)); return l; } l.push(foto(i, 'actual', `${xs[i]} no es ${x}: sigue.`)); }
  l.push(foto(xs.length, '', `Se acabó la lista: el ${x} no está. Hubo que mirar los ${xs.length}.`));
  return l;
}

/* 18.3 */
export function extremo(xs: number[], x: number, primera: boolean): { laminas: Lamina[]; resp: number } {
  let izq = 0, der = xs.length - 1, resp = -1; const l: Lamina[] = [];
  const foto = (frase: string, m = -1, e = 'actual') => l.push({ html: operacion(`respuesta: ${resp < 0 ? 'ninguna' : resp}`) + rango(xs, izq, der, m, e), frase });
  foto(`Buscamos ${primera ? 'el primer' : 'el último'} ${x}.`);
  while (izq <= der) {
    const m = mitad(izq, der);
    if (xs[m] === x) { resp = m; foto(`Hay un ${x} en la ${m}. Se anota, y se sigue por la ${primera ? 'izquierda, por si hay otro antes' : 'derecha, por si hay otro después'}.`, m, 'encontrado'); if (primera) der = m - 1; else izq = m + 1; }
    else { foto(`${xs[m]} es ${xs[m] < x ? 'menor' : 'mayor'} que ${x}: se descarta esa mitad.`, m); if (xs[m] < x) izq = m + 1; else der = m - 1; }
  }
  l.push({ html: operacion(`respuesta: ${resp}`) + rango(xs, 0, -1, resp, 'encontrado'), frase: `No queda nada por mirar. ${primera ? 'El primer' : 'El último'} ${x} está en la ${resp}.` });
  return { laminas: l, resp };
}

/* 18.4 */
export function insertar(xs: number[], x: number): { laminas: Lamina[]; pos: number; queda: number[] } {
  let izq = 0, der = xs.length - 1; const l: Lamina[] = [];
  const foto = (frase: string, m = -1) => l.push({ html: operacion(`insertar ${x}`) + rango(xs, izq, der, m), frase });
  foto(`¿Dónde va el ${x} para que la lista siga en orden?`);
  while (izq <= der) { const m = mitad(izq, der); foto(xs[m] < x ? `${xs[m]} es menor que ${x}: va a su derecha.` : `${xs[m]} no es menor que ${x}: va a su izquierda, o en ese mismo sitio.`, m); if (xs[m] < x) izq = m + 1; else der = m - 1; }
  const queda = xs.toSpliced(izq, 0, x), n = xs.length - izq;
  l.push({ html: operacion(`posición ${izq}`) + rango(queda, 0, queda.length - 1, izq, 'encontrado').replace(/<span>[^<]*<\/span>/g, '<span></span>'), frase: `Va en la posición ${izq}. ${n ? `Antes se ${n === 1 ? 'corre 1 dato' : `corren ${n} datos`} para hacerle sitio.` : 'Es el final: no se mueve nadie.'}` });
  return { laminas: l, pos: izq, queda };
}

/* 18.5 */
export function rotado(xs: number[], x: number): { laminas: Lamina[]; pos: number } {
  let izq = 0, der = xs.length - 1; const l: Lamina[] = [];
  const foto = (frase: string, m = -1, e = 'actual') => l.push({ html: operacion(`buscar ${x}`) + rango(xs, izq, der, m, e), frase });
  foto('Estaba en orden y se giró: sube, cae una vez y vuelve a subir.');
  while (izq <= der) {
    const m = mitad(izq, der);
    if (xs[m] === x) { foto(`Es el ${x}: está en la ${m}.`, m, 'encontrado'); return { laminas: l, pos: m }; }
    const izqOrden = xs[izq] <= xs[m], a = izqOrden ? xs[izq] : xs[m], b = izqOrden ? xs[m] : xs[der], dentro = izqOrden ? a <= x && x < b : a < x && x <= b;
    foto(`De ${a} a ${b} está en orden${dentro ? `, y el ${x} cabe ahí: se queda esa parte` : `, pero el ${x} no cabe ahí: se va a la otra parte`}.`, m);
    if (izqOrden === dentro) der = m - 1; else izq = m + 1;
  }
  l.push({ html: operacion(`buscar ${x}`) + rango(xs, 0, -1), frase: `No queda nada: el ${x} no está.` });
  return { laminas: l, pos: -1 };
}

/* 18.6 */
export function porRespuesta(pilas: number[], horas: number): { laminas: Lamina[]; k: number } {
  const max = Math.max(...pilas), ks = Array.from({ length: max }, (_, i) => i + 1); let izq = 0, der = max - 1; const l: Lamina[] = [];
  const foto = (frase: string, m = -1, e = 'actual') => l.push({ html: operacion(`pilas ${pilas.join(', ')} · ${horas} horas`) + rango(ks.map((k) => k), izq, der, m, e, 1).replace(/<small>\d+<\/small>/g, '<small></small>'), frase });
  foto(`¿Cuántos platos por hora hacen falta? La respuesta está entre 1 y ${max}.`);
  while (izq <= der) { const m = mitad(izq, der), k = m + 1, hs = pilas.map((p) => Math.ceil(p / k)), t = hs.reduce((a, b) => a + b); foto(`Con ${k}: ${hs.join(' + ')} = ${t} horas. ${t <= horas ? 'Llega. ¿Y con menos?' : 'No llega: hace falta más.'}`, m, t <= horas ? 'encontrado' : 'actual'); if (t <= horas) der = m - 1; else izq = m + 1; }
  l.push({ html: operacion(`respuesta: ${izq + 1}`) + rango(ks, 0, max - 1, izq, 'encontrado', 1).replace(/<small>\d+<\/small>/g, '<small></small>').replace(/<span>[^<]*<\/span>/g, '<span></span>'), frase: `Con ${izq} no llega y con ${izq + 1} sí: la menor es ${izq + 1}.` });
  return { laminas: l, k: izq + 1 };
}

/* 18.7 */
export function ternaria(xs: number[]): { laminas: Lamina[]; pos: number } {
  let izq = 0, der = xs.length - 1; const l: Lamina[] = [];
  const foto = (frase: string, a = -1, b = -1) => l.push({ html: barras(xs, (i) => (i < izq || i > der ? 'fuera' : i === a || i === b ? 'actual' : ''), (i) => (i === a ? 'a' : i === b ? 'b' : '')), frase });
  foto('Sube hasta la cima y después baja. ¿Dónde está la cima?');
  while (izq < der) { const t = Math.floor((der - izq) / 3), a = izq + t, b = der - t; foto(xs[a] < xs[b] ? `${xs[a]} es menor que ${xs[b]}: en «a» todavía se sube. Fuera «a» y todo lo de su izquierda.` : `${xs[a]} no es menor que ${xs[b]}: en «b» ya se baja. Fuera «b» y todo lo de su derecha.`, a, b); if (xs[a] < xs[b]) izq = a + 1; else der = b - 1; }
  l.push({ html: barras(xs, (i) => (i === izq ? 'encontrado' : 'fuera')), frase: `Queda una: la cima es ${xs[izq]}, en la posición ${izq}.` });
  return { laminas: l, pos: izq };
}

/* 18.8 */
function errores(o: string): Lamina[] {
  const l: Lamina[] = [];
  if (o === 'El ciclo que no termina') {
    const xs = [1, 3, 5, 7]; let izq = 0;
    l.push({ html: operacion('buscar 8 · izq ← med') + rango(xs, 0, 3), frase: 'El código dice izq ← med, sin el + 1.' });
    for (let v = 0; v < 4; v++) { const m = mitad(izq, 3); l.push({ html: operacion('buscar 8 · izq ← med') + rango(xs, izq, 3, m), frase: v === 3 ? 'Otra vez izq = 2 y med = 2. Nada cambia: dará vueltas para siempre.' : `med = ${m}. ${xs[m]} es menor que 8: izq pasa a ${m}.` }); izq = m; }
    return l;
  }
  const falta = o === 'El último que nadie mira', xs = falta ? [1, 3, 5, 7] : [5, 1, 9, 3, 7], x = falta ? 7 : 1; let izq = 0, der = xs.length - 1;
  l.push({ html: operacion(`buscar ${x}`) + rango(xs, izq, der), frase: falta ? 'El código dice «mientras izq < der», sin el igual.' : 'La lista no está ordenada, y nadie avisa.' });
  while (falta ? izq < der : izq <= der) { const m = mitad(izq, der); l.push({ html: operacion(`buscar ${x}`) + rango(xs, izq, der, m), frase: `${xs[m]} es ${xs[m] < x ? 'menor' : 'mayor'} que ${x}: fuera esa mitad.` }); if (xs[m] < x) izq = m + 1; else der = m - 1; }
  l.push({ html: operacion('no está') + rango(xs, izq, der, xs.indexOf(x)), frase: falta ? 'izq y der son 3, así que el ciclo para. El 7 estaba justo ahí, sin mirar.' : 'Dice que no está. El 1 estaba en la mitad que se descartó.' });
  return l;
}

const num = (t: string) => Number(t.match(/\d+/)![0]);
export const busqueda: Record<string, Dibujo> = {
  lineal: { nombre: 'Búsqueda lineal', etiqueta: 'Buscar', opciones: ['El 9', 'El 6'], hace: (o) => lineal([7, 3, 8, 9, 2, 5], num(o)) },
  extremo: { nombre: 'Primera y última aparición', etiqueta: 'Buscar', opciones: ['La primera', 'La última'], hace: (o) => extremo([1, 3, 3, 3, 3, 5, 8, 9], 3, o === 'La primera').laminas },
  'insertar-orden': { nombre: 'Insertar en orden', etiqueta: 'Insertar', opciones: ['El 6', 'El 20', 'El 8, que ya está'], hace: (o) => insertar([2, 5, 8, 12, 15, 19], num(o)).laminas },
  rotado: { nombre: 'Búsqueda en un arreglo rotado', etiqueta: 'Buscar', opciones: ['El 10', 'El 40', 'El 7'], hace: (o) => rotado([30, 40, 50, 60, 5, 10, 20], num(o)).laminas },
  respuesta: { nombre: 'Búsqueda por la respuesta', hace: () => porRespuesta([3, 6, 7, 10], 8).laminas },
  ternaria: { nombre: 'Búsqueda ternaria', hace: () => ternaria([2, 5, 9, 14, 17, 11, 6, 3]).laminas },
  'errores-binaria': { nombre: 'Tres errores de la búsqueda binaria', etiqueta: 'Error', opciones: ['El ciclo que no termina', 'El último que nadie mira', 'La lista desordenada'], hace: errores },
};
